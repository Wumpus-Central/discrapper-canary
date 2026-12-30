let l, r, i;
n.d(t, { A: () => vN });
var a,
    s,
    o = n(477900),
    u = n(582128),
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
    j = n(43990),
    y = n(259730),
    w = n(604525),
    k = n(534514),
    A = n(834730),
    I = n(64656),
    C = n(646973),
    S = n(742589),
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
function O(e) {
    return (
        R.add(e),
        () => {
            R.delete(e);
        }
    );
}
function F(e) {
    let t = u.useCallback(() => (null == e ? _ : (P.get(e) ?? _)), [e]);
    return u.useSyncExternalStore(O, t, t);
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
function z(e) {
    return e.some((e) => "erase" !== e.kind);
}
function B(e, t) {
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
    return z(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let X = [3, 6, 12],
    Y = [10, 20, 40],
    Z = new Map(),
    J = (0, E.D)(() => ({ byProject: {} })),
    Q = {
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
    return J.getState().byProject[e] ?? null;
}
function et(e, t) {
    let n = ee(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = J.getState();
    J.setState({ byProject: { ...r, [e]: l } });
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
    let { [e]: t, ...n } = J.getState().byProject;
    (J.setState({ byProject: n }), D(e));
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
function eo(e) {
    et(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function eu(e) {
    return J.useState((t) => null != e && t.byProject[e]?.active === !0);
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
    let n = u.useRef(t);
    (u.useLayoutEffect(() => {
        n.current = t;
    }),
        u.useEffect(() => {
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
var eC = n(573083),
    eS = n(899434);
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
    eO = n(735769),
    eF = n(513845),
    eq = n(802905),
    eG = n(111256),
    eU = n(951178);
let e$ = { width: 320, height: 240 };
function ez(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : e$;
}
function eB(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eW(e) {
    return ez(e?.preview_overlay_widget ?? null);
}
var eK = n(463660),
    eH = n(855859),
    eV = n(238490),
    eX = n(355028),
    eY = n(71393),
    eZ = n(576705),
    eJ = n(260498),
    eQ = n(814662),
    e0 = n(738604),
    e1 = n(378749),
    e2 = n(652215),
    e4 = n(991690),
    e3 = n(294323),
    e5 = n(627363),
    e6 = n(457827),
    e7 = n(25451),
    e8 = n(46653),
    e9 = n(373677),
    te = n(754027);
let tt = [],
    tn = [];
var tl = n(289873),
    tr = n(782134),
    ti = n(722701),
    ta = n(894443),
    ts = n(73153),
    to = n(878014),
    tu = n(233470),
    tc = n(624048),
    td = n(357858),
    tf = n(429582),
    tm = n(343030),
    th = n(625180),
    tp = n(91242),
    tg = n(759829),
    tx = n(11411),
    tv = n(206600),
    tb = n(771293),
    tj = n(646514),
    ty = n(306788),
    tw = n(140735),
    tk = n(775602),
    tA = n(218394);
function tI(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var tC = n(245179),
    tS = n(886540);
function tN(e) {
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
var tE = n(178630),
    t_ = n(798556);
let tM = [
        [ep.default["3eDPxr"], ep.default["9roTln"]],
        [ep.default.swzUJ3, ep.default.h9rT1n],
        [ep.default["UNrBO+"], ep.default["S/2dV7"]],
        [ep.default["5BJABd"], ep.default.jJEtPS],
        [ep.default.UIr83d, ep.default["3MFXfs"]],
    ],
    tP =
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
function tR(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, tA.j)(),
        a = (0, m.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
        s = (0, m.bG)(
            [tC.A, eb.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = tC.A.getMessages(r);
                return e.length > 0
                    ? null != tN(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        tI({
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
        [h, p] = u.useState(f),
        g = c && h === r && !a;
    g || h === f || p(f);
    let [x, v] = u.useState(!1),
        [b, j] = u.useState(!1),
        y = x || b || !i || c,
        { rotation: w, continued: k } = (function (e) {
            let [t] = u.useState(tP.take),
                [n, l] = u.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * tM.length),
                    previous: null,
                })),
                r = u.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                u.useLayoutEffect(() => tP.hold(), []),
                u.useEffect(() => {
                    if (e) {
                        ((r.current = null), tP.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), tP.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % tM.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, i]),
                { rotation: n, continued: null != t }
            );
        })(y),
        [I, C] = u.useState(k);
    c && (I || x || b) && (C(!1), v(!1), j(!1));
    let S = u.useCallback((e) => {
        e.target.matches(":focus-visible") && j(!0);
    }, []);
    return (0, o.jsxs)("div", {
        className: d()(t, t_.zr, { [tE.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, o.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(t_.Qs, { [t_.Gc]: g }),
                      onAnimationEnd: () => p(null),
                      children: [
                          (0, o.jsx)("div", {
                              className: t_.L0,
                              children: (0, o.jsx)(ty.TopicsIcon, {
                                  size: "md",
                                  color: tj.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, o.jsx)(A.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eg.intl.string(ep.default.YkMlvW),
                          }),
                          (0, o.jsx)(A.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: eg.intl.string(ep.default["6JvkWE"]),
                          }),
                      ],
                  })
                : null,
            "tips" === s || g
                ? (0, o.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: d()(t_.Qs, t_.Xq, { [t_.Hu]: !I && !c, [t_.dv]: g }),
                      inert: c,
                      "aria-hidden": c,
                      "aria-label": eg.intl.string(ep.default.apJvcn),
                      "aria-live": y ? "polite" : "off",
                      tabIndex: c ? -1 : 0,
                      onMouseOver: () => v(!0),
                      onMouseLeave: () => v(!1),
                      onFocus: S,
                      onBlur: () => j(!1),
                      children: [
                          (0, o.jsx)(A.E, {
                              className: t_.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eg.intl.string(ep.default["J/dKqN"]),
                          }),
                          (0, o.jsx)("div", {
                              className: t_.t$,
                              children: tM.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, o.jsxs)(
                                      "div",
                                      {
                                          className: t_.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, o.jsx)(A.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: eg.intl.string(n),
                                              }),
                                              (0, o.jsx)(A.E, {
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
            l ? (0, o.jsx)(tw.A, { tag: "div", role: "status", children: eg.intl.string(eg.t.ZTNur7) }) : null,
        ],
    });
}
function tT(e) {
    let { plain: t } = e;
    return t
        ? (0, o.jsx)("div", { className: tE.u1, role: "status", children: (0, o.jsx)(tl.y, {}) })
        : (0, o.jsx)(tw.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eg.intl.string(eg.t.ZTNur7),
          });
}
var tL = n(111534);
function tD(e) {
    return { width: e ? 844 : 390, height: e ? 390 : 844 };
}
var tO = n(685364),
    tF = n(944100);
function tq(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let tG = { opacity: "", visibility: "", clipPath: "" };
var tU = n(924464);
function t$(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function tz(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1, scalable: a = !0 } = e,
        { mobile: s, landscape: c } = (0, m.cf)([tL.A], () => ({
            mobile: tL.A.isBuilderPreviewMobile(),
            landscape: tL.A.isBuilderPreviewLandscape(),
        })),
        f = u.useRef(null),
        h = u.useRef(null),
        p = u.useRef(null),
        g = u.useRef(null),
        x = u.useRef(null),
        [v, b] = u.useState(null),
        [j, y] = u.useState({ mobile: s, landscape: c });
    u.useLayoutEffect(() => {
        let e = h.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = tG;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, tG), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = tF.A.getFrameEntry(n)?.container ?? null,
                        o = tF.A.getWinningTarget(n),
                        u = null != e && null != s && null != o && e.contains(o) && !e.contains(s);
                    ((u && s === l) || a(),
                        u &&
                            ((l = s),
                            i(
                                s,
                                (function (e, t) {
                                    let n = 1;
                                    for (
                                        let l = t;
                                        null != l && ((n *= tq(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                o = l.top + e.clientTop * i,
                                                u = s + e.clientWidth * i,
                                                c = o + e.clientHeight * i,
                                                d = [o - r.top, r.right - u, r.bottom - c, s - r.left]
                                                    .map((e) => `${Math.max(0, Math.round((e / a) * 100) / 100)}px`)
                                                    .join(" "),
                                                f =
                                                    Math.round(
                                                        ((Math.max(0, tq(n.borderTopLeftRadius, 0) - e.clientLeft) *
                                                            i) /
                                                            a) *
                                                            100,
                                                    ) / 100;
                                            return `inset(${d} round ${f}px)`;
                                        })(e, t),
                                    };
                                })(e, o),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let o = tF.A.subscribe(s);
        return (
            s(),
            () => {
                (o(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, h]);
    let w = j.mobile !== s || j.landscape !== c,
        k = w && !i && !r;
    w && !k && y({ mobile: s, landscape: c });
    let A = l && !j.mobile;
    (u.useLayoutEffect(() => {
        let e = f.current,
            t = h.current;
        if (null == e || null == t) return;
        function n() {
            if (null == e || null == t) return;
            let n = getComputedStyle(e),
                l = t$(n.paddingLeft) + t$(n.paddingRight),
                r = t$(n.paddingTop) + t$(n.paddingBottom),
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
        u.useLayoutEffect(() => {
            let e = h.current;
            if (null != e)
                return (
                    i || (x.current = (0, tO.Tr)(e)),
                    () => {
                        e.classList.contains(tE.I0) || (0, tO.jp)(e);
                    }
                );
        }, [i]),
        u.useLayoutEffect(() => {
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
        u.useLayoutEffect(() => {
            let e = h.current,
                t = x.current;
            null != e && null != t && null != v && ((x.current = null), (0, tO.JR)(e, t, !1));
        }, [j, v]));
    let I = null != v && v.width > 0 && v.height > 0 ? v : null,
        C = null == I ? void 0 : { width: I.width - I.borderWidth, height: I.height - I.borderHeight },
        S = j.mobile
            ? (function (e, t) {
                  let n = tD(e);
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
              })(j.landscape, a ? C : void 0)
            : null,
        N =
            null == S || a || null == C
                ? null
                : { width: Math.min(S.viewport.width, C.width), height: Math.min(S.viewport.height, C.height) },
        E =
            null == S
                ? void 0
                : {
                      "--custom-conjure-phone-lens-width": `${(N?.width ?? S.width) + (I?.borderWidth ?? 0)}px`,
                      "--custom-conjure-phone-lens-height": `${(N?.height ?? S.height) + (I?.borderHeight ?? 0)}px`,
                      ...(a
                          ? {
                                "--custom-conjure-phone-viewport-width": `${S.viewport.width}px`,
                                "--custom-conjure-phone-viewport-height": `${S.viewport.height}px`,
                                "--custom-conjure-phone-viewport-scale": String(S.scale),
                            }
                          : {}),
                  };
    return (0, o.jsx)("div", {
        ref: f,
        className: d()(tU.dw, { [tU.PQ]: j.mobile }),
        children: (0, o.jsx)("div", {
            ref: h,
            className: d()(tU.hq, { [tU.FP]: null != S, [tE.Gt]: l, [tE.kH]: !i, [tE.I0]: r, [tE.Zy]: k }),
            "data-conjure-preview-full-bleed": A ? "" : void 0,
            "data-conjure-preview-phone": l && j.mobile ? "" : void 0,
            style: E,
            children: (0, o.jsx)("div", {
                ref: g,
                className: d()(tU.R9, tE.hv, { [tU.Vg]: null != S && a }),
                children: t,
            }),
        }),
    });
}
var tB = n(347927);
function tW(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, o.jsxs)("div", {
        className: d()(tB.Bf, l && tB.Qx),
        children: [
            (0, o.jsxs)("div", {
                className: tB.Ux,
                children: [
                    (0, o.jsx)(k.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, o.jsx)(A.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var tK = n(9039),
    tH = n(332383),
    tV = n(165610),
    tX = n(957272);
let tY = d()(tX.qs, tE.Gt);
function tZ(e) {
    let [t, n] = u.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, o.jsx)(tJ, { ...e, onRetry: l }, i) : (0, o.jsx)(tQ, { ...e, onRetry: l }, i);
}
function tJ(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tV.VA)(t, n),
        c = null != (0, tg.A)(s),
        { data: d, isLoading: f } = (0, e5.YY)(t),
        m = null != d && !(0, to.D)(d),
        h = m || (null == d && f),
        [p, g] = u.useState(!1),
        [x, v] = u.useState(!1),
        b = u.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tu.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = u.useRef({ surface: n, launch: l });
    return (u.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    u.useEffect(() => {
        if (h || null != tp.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await th.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, o.jsx)(tQ, { ...e })
        : m
          ? (0, o.jsx)(t1, { state: tv.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, o.jsx)(t1, { state: p ? tv.n.Error : tv.n.Loading, framed: r, plainLoading: i, onRetry: a });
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
        { frame: m, state: h } = (0, tv.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = u.useState(!1),
        x = u.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tu.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, tb.A)(t, n), h === tv.n.Launched)) {
        let e = (0, o.jsx)(tx.A, { frameId: m.id, level: tm.A.WithinAppContent, className: tX.Z7, overlay: r });
        return (0, te.Q5)(n) || (0, te.UT)(m)
            ? (0, o.jsx)(t0, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === tv.n.DoesNotSupportSurface
        ? (0, o.jsx)(t1, { state: tv.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: p })
        : (0, o.jsx)(t1, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function t0(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, tH.X7)(t),
        u = i || a,
        c = (0, o.jsxs)(o.Fragment, { children: [i && !a ? (0, o.jsx)(tK.Sl, {}) : null, r] });
    return (0, te.UT)(t)
        ? c
        : (0, o.jsxs)(o.Fragment, {
              children: [
                  u ? null : (0, o.jsx)("div", { className: tX.bX, children: (0, o.jsx)(tT, { plain: l || !n }) }),
                  (0, o.jsx)(tz, {
                      frameId: t.id,
                      framed: n,
                      hidden: !u,
                      instant: s,
                      scalable: !s || (0, tf.GS)(),
                      children: c,
                  }),
              ],
          });
}
function t1(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        u = n ? tY : tX.qs;
    switch (t) {
        case tv.n.RenderingElsewhere:
            return (0, o.jsx)("div", {
                className: u,
                children: (0, o.jsx)(tW, {
                    title: eg.intl.string(ep.default["9kpdo7"]),
                    body: eg.intl.string(ep.default.iIA8Nj),
                }),
            });
        case tv.n.NoApplication:
            return (0, o.jsx)(tR, { className: tX.qs, framed: n, projectId: l ? null : i });
        case tv.n.DoesNotSupportSurface:
            return (0, o.jsxs)("div", {
                className: u,
                children: [
                    r ? (0, o.jsx)(tK.Sl, {}) : null,
                    (0, o.jsx)(tW, {
                        wide: r,
                        title: eg.intl.string(r ? ep.default.JZvIcM : ep.default["7k4GyN"]),
                        body: eg.intl.string(r ? ep.default.VXcQmF : ep.default.zdIy3R),
                    }),
                ],
            });
        case tv.n.Error:
            return (0, o.jsxs)("div", {
                className: u,
                children: [
                    (0, o.jsx)(k.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eg.intl.string(ep.default.lTPbnG),
                    }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: tX.tj,
                        children: eg.intl.string(ep.default.e6GiAZ),
                    }),
                    (0, o.jsx)("div", {
                        className: tX.pb,
                        children: (0, o.jsx)(j.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eg.intl.string(ep.default["WFJ/vb"]),
                            onClick: a,
                            loading: s,
                        }),
                    }),
                ],
            });
        case tv.n.AwaitingLaunch:
        case tv.n.Loading:
            return (0, o.jsx)(tT, { plain: l || !n });
    }
}
var t2 = n(308528),
    t4 = n(334738),
    t3 = n(5206),
    t5 = n(355622),
    t6 = n(734057),
    t7 = n(531685),
    t8 = n(365971);
let t9 = null,
    ne = new Map();
var nt = n(703462);
function nn(e) {
    let { message: t } = e;
    return (0, o.jsxs)("div", {
        className: d()(nt.fB, tE.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, o.jsx)(x.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function nl(e) {
    let { channel: t } = e,
        n = u.useRef(null);
    return (
        (0, tO.Ay)(n),
        (0, o.jsx)("div", {
            ref: n,
            className: d()(nt.gK, tE.Gt, tE.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, o.jsxs)("div", {
                className: d()(nt.$w, tE.hv),
                children: [
                    (0, o.jsx)(tK.Sl, {}),
                    (0, o.jsx)(t3.A, { channel: t, guild: null, chatInputType: t5.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function nr(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eE("ConjureDmPreview"),
        [a, s] = u.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, m.bG)(
            [t6.A, e8.default],
            () =>
                null != c
                    ? t6.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== t9) return null;
                            let l = ne.get(`${t}:${n}`),
                                r = null != l ? t6.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e8.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        u.useEffect(() => {
            null != t && t2.default.preload(e2.ME, t);
        }, [t]),
        (n = (0, m.bG)([t7.A], () => t7.A.isFocused())),
        u.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, t8.Xg)();
            return (
                (0, t4.yl)(t, e),
                () => {
                    (0, t4.dm)(t, e);
                }
            );
        }, [t, n]));
    let [h, p] = u.useState(null),
        g = h === r;
    return (u.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (i
                ? (async function (e, t) {
                      let n = e8.default.getId(),
                          l = await (0, eF.CN)(e);
                      if (null == n || e8.default.getId() !== n) return l;
                      t9 !== n && (ne.clear(), (t9 = n));
                      let r = `${e}:${t}`;
                      (ne.delete(r), ne.set(r, l));
                      let i = ne.keys().next();
                      return (ne.size > 8 && !0 !== i.done && ne.delete(i.value), l);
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
        ? (0, o.jsx)(nn, { message: eg.intl.string(ep.default["VP/O8s"]) })
        : null == f
          ? (0, o.jsx)("div", {
                className: d()(nt.fB, tE.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, o.jsx)(tl.y, {}),
            })
          : (0, o.jsx)(nl, { channel: f });
}
var ni = n(765671),
    na = n(596977),
    ns = n(493490),
    no = n(17742);
let nu = [];
function nc(e) {
    let t = (0, m.bG)([ns.A], () => (null != e ? ns.A.getCaptures(e) : nu)),
        n = (0, m.bG)([ns.A], () => (null != e ? ns.A.getSelectedCapture(e) : null)),
        [l, r] = u.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        u.useEffect(() => {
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
var nd = n(866665),
    nf = n(408278),
    nm = n(921853),
    nh = n(320448),
    np = n(582063);
function ng(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eF.vX)(t, n?.id ?? null);
    }
    let s = eg.intl.string(ep.default.Gl3XtE),
        u = eg.intl.string(ep.default["3FvcrY"]);
    return (0, o.jsxs)("div", {
        className: np.aF,
        children: [
            (0, o.jsx)(nd.m, {
                text: s,
                position: "top",
                children: (0, o.jsx)(nf.K, {
                    icon: nm.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, o.jsx)("div", {
                className: np.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, o.jsx)(A.E, {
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
                        : (0, o.jsx)(A.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eg.intl.string(ep.default.wVJL0P),
                          }),
            }),
            (0, o.jsx)(nd.m, {
                text: u,
                position: "top",
                children: (0, o.jsx)(nf.K, {
                    icon: nh.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
var nx = n(714917),
    nv = n(970211);
function nb(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, m.bG)([nx.A], () => (null != e ? nx.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, i] = u.useState(null),
                [a, s] = u.useState(null),
                [o, c] = u.useState(!1);
            (u.useEffect(() => {
                if (null != n) return;
                let e = setTimeout(() => c(!0), 2e3);
                return () => clearTimeout(e);
            }, [n]),
                u.useEffect(() => {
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
                h = u.useCallback(() => {
                    f === d && s(d);
                }, [f, d]);
            return { src: null == e || null != n || o ? f : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        a = nc(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, o.jsx)("img", { className: nv.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, o.jsx)("img", {
                className: d()(nv.LO, { [nv.Ty]: r }),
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
let nC = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function nS() {
    (0, h.P0)({ text: eg.intl.string(ep.default.jj3abP), variant: "critical" });
}
function nN(e) {
    let { projectId: t } = e,
        n = u.useRef(null),
        l = u.useRef(null),
        r = eg.intl.string(ep.default["xd/1IW"]);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(nj.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, o.jsx)(nE, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, o.jsx)("div", {
                        ref: n,
                        className: np.m2,
                        children: (0, o.jsx)(nd.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, o.jsx)(nf.K, {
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
            (0, o.jsx)("input", {
                ref: l,
                type: "file",
                accept: nC.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (nC.includes(n.type)
                                ? n.size > nI.aI
                                    ? (0, h.P0)({ text: eg.intl.string(ep.default.T8Spiu), variant: "critical" })
                                    : (0, eK.M$)(t, n).catch(nS)
                                : (0, h.P0)({ text: eg.intl.string(ep.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function nE(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, m.bG)([nx.A], () => nx.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, o.jsxs)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eg.intl.string(ep.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, o.jsxs)(nw.rX, {
                children: [
                    (0, o.jsx)(nw.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eg.intl.string(ep.default.uQpDky),
                        icon: nk.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, o.jsx)(nw.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eg.intl.string(ep.default.AiAz8J),
                        icon: nA.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, eK.Og)(t).catch(nS));
                        },
                    }),
                ],
            }),
            (0, o.jsx)(nw.rX, {
                children: (0, o.jsx)(nw.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eg.intl.string(ep.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, eK.Y1)(t, !i) || nS();
                    },
                }),
            }),
        ],
    });
}
function n_(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, ni.Ay)(),
        { captures: c, selected: f } = nc(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eB({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                o = eB({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: o * s };
        })({ width: a, height: s }, f, l),
        h = u.useRef(null);
    return (
        (0, tO.Tf)(h),
        u.useEffect(() => (0, na.L0)(), []),
        (0, o.jsxs)("div", {
            ref: h,
            className: d()(np.JH, tE.Gt),
            children: [
                (0, o.jsx)(nb, { projectId: n, gameCaptures: !0 }),
                (0, o.jsx)("div", {
                    ref: i,
                    className: np.dw,
                    children: (0, o.jsx)("div", {
                        className: np.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, o.jsx)(tZ, {
                            applicationId: t,
                            surface: te.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, o.jsx)(nN, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, o.jsx)(ng, { projectId: n, captures: c, selected: f }) : null,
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
        let l = (0, m.yK)([tp.A], () => (0, te.Mm)(e, tp.A.getAllFrames()), [e]),
            r = (0, tH.Fh)(l, t),
            i = (0, m.bG)([nP.A], () => nP.A.getWindowOpen(e2.MLl.ACTIVITY_POPOUT)),
            [a] = u.useState(() => new Set()),
            s =
                l.some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                r &&
                !i &&
                l.length <= 3
                    ? n.find((t) => {
                          let n = (0, tV.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == s ? null : (0, tV.VA)(e, s),
            c = u.useRef(s);
        (u.useLayoutEffect(() => {
            c.current = s;
        }),
            u.useEffect(() => {
                if (null == o) return;
                let t = setTimeout(async function () {
                    let t = c.current;
                    if (null == t || null == o) return;
                    a.add(o);
                    let n = "instanceKey" in t ? t.instanceKey : void 0;
                    try {
                        await th.A.launchFrame({
                            applicationId: e,
                            surface: t,
                            launch: null == n ? void 0 : { customId: n },
                            showErrorModal: !1,
                        });
                    } catch {}
                }, 750);
                return () => clearTimeout(t);
            }, [e, a, o]));
    })(t, n, l);
    let r = (0, m.yK)(
        [tp.A],
        () =>
            (0, te.Mm)(t, tp.A.getAllFrames())
                .filter((e) => (0, tV.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, nM.createPortal)(
        (0, o.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, o.jsx)(tx.A, { frameId: e, level: tm.A.Backstage, className: nL }, e)),
        }),
        document.body,
    );
}
function nO(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, o.jsx)(tW, {
        title: eg.intl.string(ep.default.xlEjZ8),
        body: eg.intl.string(ep.default["4ByPbd"]),
        children: (0, o.jsx)(j.$, {
            size: "sm",
            variant: "primary",
            text: eg.intl.string(ep.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var nF = n(187097),
    nq = n(388664),
    nG = n(384739);
function nU(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: i,
        } = (function (e, t) {
            let [n, l] = u.useState(!1),
                [r, i] = u.useState(!1),
                a = u.useRef(!0);
            u.useEffect(
                () => (
                    (a.current = !0),
                    () => {
                        a.current = !1;
                    }
                ),
                [],
            );
            let s = u.useCallback(async () => {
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
    return (0, o.jsxs)(tW, {
        wide: !0,
        title: eg.intl.string(ep.default.HSmn1d),
        body: eg.intl.string(ep.default["5ptUPz"]),
        children: [
            (0, o.jsx)(j.$, {
                size: "sm",
                variant: "primary",
                text: eg.intl.string(ep.default.vYIlne),
                loading: l,
                onClick: i,
            }),
            r
                ? (0, o.jsx)("div", {
                      role: "alert",
                      children: (0, o.jsx)(A.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eg.intl.string(ep.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var n$ = n(652227);
let nz = d()(n$.qs, tE.Gt);
function nB(e) {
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
            overlayWidgetSize: p = e$,
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, m.bG)([ta.A], () => null != g && null != ta.A.getSetupStartedAt(g), [g]),
        w = (0, m.bG)([ta.A], () => null != g && ta.A.isStarting(g), [g]),
        k = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, e5.YY)(n ? t : null),
                i = null != l && (0, to.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                u.useEffect(() => {
                    i && null != e && ts.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                u.useEffect(() => {
                    if (a && null != t)
                        return (
                            ts.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => ts.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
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
        })(g, t, (y || w) && "frame" === f && k),
        C = (0, m.bG)(
            [eJ.Ay, ti.A],
            () => {
                if (null == g) return !1;
                let e = ti.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : eJ.Ay.getProject(g)?.preview_supported_surfaces?.includes(eU.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        S = (0, tc.ss)(g),
        N = "settling" === S;
    if (s?.type === "checking") return (0, o.jsx)(tT, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, o.jsx)("div", {
            className: nz,
            children: (0, o.jsx)(nO, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, o.jsx)(tT, { plain: !0 })
            : (0, o.jsx)(tR, { className: n$.qs, framed: !0, loading: y, projectId: g });
    if (null == t) return null;
    if (N)
        return (0, o.jsxs)("div", {
            className: d()(nz, n$.Lk),
            role: "status",
            children: [
                (0, o.jsx)(tl.y, {}),
                (0, o.jsx)(A.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eg.intl.string(ep.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, o.jsx)(tT, { plain: j });
    let E = (0, eV.yf)(c, f);
    return (0, o.jsxs)(nW, {
        children: [
            (0, te.Q5)(l) && !v
                ? (0, o.jsx)(nD, {
                      applicationId: t,
                      shownFrameId: E ? (0, tV.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, o.jsx)(nK, { projectId: g, onResume: b })
                    : (0, o.jsx)(tZ, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: k,
                          moved: "settled" === S && k,
                          isAutomod: C,
                          projectId: g,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != h
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, o.jsx)("div", {
                          className: nz,
                          children: (0, o.jsx)(tW, {
                              wide: !0,
                              title: eg.intl.string(ep.default["08U+YO"]),
                              body: eg.intl.string(ep.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != g
                      ? (0, o.jsx)("div", {
                            className: n$.qs,
                            children: (0, o.jsx)(nU, { projectId: g, applicationId: h }),
                        })
                      : (0, o.jsx)(nF.A, { applicationId: h })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, o.jsx)(n_, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(te.p$) })
                : null,
            "bot" === f && null != n && null != g ? (0, o.jsx)(nr, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function nW(e) {
    let { children: t } = e,
        [n] = u.useState(() => null == tP.take());
    return (0, o.jsx)("div", { "data-conjure-entrance": !0, className: d()(n$.RG, { [n$.Lj]: n }), children: t });
}
function nK(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, td.Pu)(t),
        (0, o.jsx)("div", {
            className: nz,
            children: (0, o.jsx)(tW, {
                wide: !0,
                title: eg.intl.string(ep.default.MMWEH2),
                body: eg.intl.string(ep.default.iKSu55),
                children:
                    null != n
                        ? (0, o.jsx)(j.$, {
                              size: "sm",
                              variant: "primary",
                              icon: tr.PlayIcon,
                              text: eg.intl.string(ep.default.ZKd2Cw),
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
    nJ = n(983851),
    nQ = n(794083),
    n0 = n(861004),
    n1 = n(687966),
    n2 = n(430392);
let n4 = { [e4.U.APP_CHANNEL]: x.AppsIcon, [e4.U.VOICE_CHANNEL]: nJ.VoiceNormalIcon, [e4.U.MAIN]: nQ.ActivitiesIcon };
function n3(e) {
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
var n5 = n(989171);
let n6 = [
    {
        id: "app-channel",
        icon: n3({ mode: "frame", surface: e4.U.APP_CHANNEL }),
        label: ep.default.giV2I7,
        prompt: ep.default.cmSEup,
    },
    { id: "bot", icon: n3({ mode: "bot" }), label: ep.default.hPEQqZ, prompt: ep.default.we48he },
    { id: "profile-widget", icon: n3({ mode: "widget" }), label: ep.default.UZRBAV, prompt: ep.default.fQjSfg },
    { id: "overlay-widget", icon: n3({ mode: "overlay" }), label: ep.default.SvQFfA, prompt: ep.default["2mTz98"] },
];
function n7(e) {
    return eg.intl.string(!0 === e ? ep.default.SWSZlt : ep.default.h2z6Lc);
}
function n8(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, o.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": n7(l),
        onClose: r,
        onSelect: r,
        children: (0, o.jsx)(nw.rX, {
            children: n6.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, o.jsx)(
                    nw.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eg.intl.string(r),
                        action: () => t(`${eg.intl.string(i)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function n9(e) {
    let t = u.useRef(null),
        n = n7(e.solid);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: nj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, o.jsx)(n8, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, o.jsx)("div", {
                ref: t,
                className: n5.W,
                children: (0, o.jsx)(nd.m, {
                    text: i ? null : n,
                    children: (0, o.jsx)(nf.K, {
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
var le = n(388155);
let lt = "--custom-conjure-tab-x";
function ln(e, t) {
    return `${e}-tab-${(0, eX.F_)(t).replace(/\s+/g, "-")}`;
}
function ll(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function lr(e) {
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
        m = null == n ? null : (0, eX.F_)(n),
        h = t.some((e) => (0, eX.F_)(e) === m) ? m : t.length > 0 ? (0, eX.F_)(t[0]) : null,
        p = u.useRef(null),
        g = u.useRef(null),
        x = u.useRef(null),
        v = u.useRef(new Map()),
        b = u.useRef(null),
        j = u.useRef(null),
        y = u.useRef(!1),
        w = u.useRef(null),
        k = u.useRef(null),
        [I, C] = u.useState(null);
    u.useEffect(() => {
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
    let S = (function (e, t) {
        let [n, l] = u.useState(!1),
            [r, i] = u.useState(!1);
        return (
            u.useLayoutEffect(() => {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${le.Mf}`))) a.observe(e);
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
        let a = (0, eX.R)(t, e, n);
        return (
            !1 !== i(a) &&
            (nV.O.announce(
                eg.intl.formatToPlainString(ep.default.ycJyGw, {
                    label: (0, eX.MA)(r, l),
                    position: n + 1,
                    total: a.length,
                }),
                "polite",
            ),
            !0)
        );
    }
    function E(e) {
        (j.current?.(), (j.current = null));
        let t = b.current;
        for (let e of ((b.current = null), v.current.values())) e.style.removeProperty(lt);
        null != t &&
            t.started &&
            (t.element.hasPointerCapture?.(t.pointerId) && t.element.releasePointerCapture(t.pointerId),
            C(null),
            e && t.targetIndex !== t.fromIndex && N(t.fromIndex, t.targetIndex),
            null != w.current && clearTimeout(w.current),
            (w.current = setTimeout(() => {
                ((y.current = !1), (w.current = null));
            }, 0)));
    }
    function _(e) {
        let t = p.current,
            n = e.currentTarget.closest(`.${le.Mf}`);
        null != t && null != n && ll(t, n);
    }
    return (
        u.useLayoutEffect(() => {
            let e = p.current,
                t = x.current;
            null != e && null != t && ll(e, t);
        }, [m]),
        u.useLayoutEffect(() => {
            let e = k.current;
            if (null == e) return;
            k.current = null;
            let t = g.current;
            if (null == t) return;
            let n = t.ownerDocument.getElementById(e);
            null != n && t.contains(n) && n.focus();
        }, [t]),
        u.useEffect(
            () => () => {
                (j.current?.(), (j.current = null), null != w.current && clearTimeout(w.current));
            },
            [],
        ),
        (0, o.jsxs)("div", {
            className: d()(le.Os, { [le.F$]: c }),
            children: [
                (0, o.jsx)("div", {
                    ref: p,
                    className: d()(le.vR, { [le.e$]: S.left, [le.Rh]: S.right, [le.uM]: null != I }),
                    children: (0, o.jsx)("div", {
                        ref: g,
                        className: le.gj,
                        role: "tablist",
                        "aria-label": eg.intl.string(ep.default.I2ucou),
                        children: t.map((e, n) => {
                            let i = (0, eX.F_)(e),
                                a = i === m,
                                u = (0, eX.MA)(e, l),
                                p = n3(e);
                            return (0, o.jsx)(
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
                                                let t = (0, eX.F_)(e),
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
                                                o = Math.max(0, s ? a[0].left - a[1].right : a[1].left - a[0].right),
                                                u = Math.min(...a.map((e) => e.left)),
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
                                                    C(t.key);
                                                }
                                                let l = Math.max(t.minDeltaX, Math.min(t.maxDeltaX, n));
                                                t.element.style.setProperty(lt, `${l}px`);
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
                                                                    ? i.style.removeProperty(lt)
                                                                    : i.style.setProperty(lt, `${a}px`));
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
                                                gap: o,
                                                minDeltaX: u - d.left,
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
                                                u = i >= 0 && i < t.length,
                                                c = a >= 0 && a < t.length,
                                                d = ln(s, n);
                                            (0, nY.jA)(e, () =>
                                                (0, o.jsxs)(ny.W, {
                                                    "data-menu-migrated": !0,
                                                    navId: `conjure-preview-tab-order-${d}`,
                                                    "aria-label": eg.intl.string(eg.t.ogxXGq),
                                                    onClose: nY.Z_,
                                                    onSelect: nY.Z_,
                                                    children: [
                                                        l > 0
                                                            ? (0, o.jsx)(nw.Dr, {
                                                                  id: "set-first",
                                                                  label: eg.intl.string(ep.default["G/TRv6"]),
                                                                  action: () => N(l, 0),
                                                              })
                                                            : null,
                                                        u
                                                            ? (0, o.jsx)(nw.Dr, {
                                                                  id: "move-left",
                                                                  label: eg.intl.string(ep.default["2FUwwJ"]),
                                                                  action: () => N(l, i),
                                                              })
                                                            : null,
                                                        c
                                                            ? (0, o.jsx)(nw.Dr, {
                                                                  id: "move-right",
                                                                  label: eg.intl.string(ep.default["974G+P"]),
                                                                  action: () => N(l, a),
                                                              })
                                                            : null,
                                                    ],
                                                }),
                                            );
                                        })(l, e, n),
                                    className: d()(le.Mf, { [le.yR]: a, [le.Vh]: c, [le.VS]: I === i }),
                                    children: (0, o.jsxs)(nX.D, {
                                        id: ln(s, e),
                                        className: le.eg,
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
                                                    r >= 0 && r < t.length && N(l, r) && (k.current = ln(s, n));
                                                    return;
                                                }
                                                let o = (0, nH.C)({
                                                    getFocusableElements: () =>
                                                        Array.from(i.querySelectorAll('[role="tab"]')),
                                                    getActiveElement: () => i.ownerDocument.activeElement,
                                                });
                                                switch (e.key) {
                                                    case "ArrowLeft":
                                                    case "ArrowRight":
                                                        r =
                                                            ("ArrowRight" === e.key) !== a
                                                                ? o.getNextFocusableElement({ wrap: !0 })
                                                                : o.getPreviousFocusableElement({ wrap: !0 });
                                                        break;
                                                    case "Home":
                                                        r = o.getFirstFocusableElement();
                                                        break;
                                                    case "End":
                                                        r = o.getLastFocusableElement();
                                                        break;
                                                    default:
                                                        return;
                                                }
                                                (e.preventDefault(), (await r)?.focus());
                                            })(l, e, n),
                                        onFocus: _,
                                        children: [
                                            (0, o.jsx)(p, { size: "xs", color: "currentColor", className: le.Ll }),
                                            (0, o.jsx)(A.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: le.Gn,
                                                children: u,
                                            }),
                                        ],
                                    }),
                                },
                                i,
                            );
                        }),
                    }),
                }),
                (0, o.jsx)(n9, { onAdd: a, panelId: s, solid: c }),
            ],
        })
    );
}
var li = n(27184),
    la = n(153207),
    ls = n(672929),
    lo = n(401549),
    lu = n(811587),
    lc = n(719593),
    ld = n(827813),
    lf = n(331779),
    lm = n(697712),
    lh = n(373766),
    lp = n(828175),
    lg = n(844043),
    lx = n(137801),
    lv = n(95264),
    lb = n(616334),
    lj = n(606128);
function ly(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, m.cf)(
            [eJ.Ay, la.A, ti.A, lo.A],
            () => {
                let e = eJ.Ay.getProject(t),
                    n = eJ.Ay.getIntegrationStatus(t) ?? la.A.getIntegrationStatus(t),
                    l = (0, lu.YF)(ti.A.getPublishStatus(t), lo.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eJ.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, lu.lE)(l)) };
            },
            [t],
        ),
        [r] = u.useState(l),
        i = u.useRef(null),
        a = u.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(441532),
                n.e(422716),
                n.e(909915),
                n.e(268622),
            ]).then(n.bind(n, 140445));
            return () => (0, o.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, o.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : lj.CI,
              children: (0, o.jsx)(nj.Q, {
                  targetElementRef: i,
                  position: "bottom",
                  animationPosition: "top",
                  align: "right",
                  ignoreModalClicks: !0,
                  renderPopout: a,
                  children: (e) =>
                      (0, o.jsx)(j.$, {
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
var lw = n(450030),
    lk = n(812771),
    lA = n(909735),
    lI = n(58736),
    lC = n(743898),
    lS = n(621466),
    lN = n(192308),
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
        I = u.useRef(null),
        C = (f || b.length > 0) && k && !m,
        S = u.useCallback(() => {
            if (!C) return;
            let e = A();
            s(e.length > 0 ? e : void 0);
        }, [C, A, s]),
        [N, E] = u.useState(!1);
    u.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => E(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let _ = u.useRef(null),
        [M, P] = u.useState(null);
    u.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        D = Math.max(n.x, T),
        O = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, o.jsxs)("div", {
        ref: _,
        className: d()(lL.M0, { [lL.ho]: N && !m, [lL.ET]: m }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, o.jsxs)(o.Fragment, {
                      children: [
                          (0, o.jsx)("input", {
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
                          (0, o.jsx)(nd.m, {
                              position: "bottom",
                              text: eg.intl.string(ep.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, o.jsx)("button", {
                                  type: "button",
                                  className: lL.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eg.intl.string(ep.default.lgvqSB),
                                  children: (0, o.jsx)(lP.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: lL.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, o.jsx)(lR.y, {
                autoFocus: !0,
                rows: 1,
                className: lL.hF,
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
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), S());
                },
            }),
            b.length > 0
                ? (0, o.jsx)("div", {
                      className: lL.ZO,
                      children: b.map((e) => (0, o.jsx)(lT.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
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
function lF(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function lq(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = u.useState(() => (t ? lO(e()) : null));
    return (
        u.useEffect(() => {
            if (!t) return;
            function n() {
                let t = lO(e());
                l((e) => (lF(e, t) ? e : t));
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
    lz = n(744898),
    lB = n(803656),
    lW = n(241326),
    lK = n(972213);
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
            return (0, o.jsx)("svg", {
                className: n,
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                "aria-hidden": !0,
                children: (0, o.jsx)("circle", {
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
let lX = lV("red", lH(tj.A.unsafe_rawColors.RED_400), () => eg.intl.string(ep.default.tvXfjt)),
    lY = [
        lX,
        lV("yellow", lH(tj.A.unsafe_rawColors.YELLOW_300), () => eg.intl.string(ep.default.FYuaJ1)),
        lV("green", lH(tj.A.unsafe_rawColors.GREEN_360), () => eg.intl.string(ep.default["Vv+paS"])),
        lV("blue", lH(tj.A.unsafe_rawColors.BLUE_345), () => eg.intl.string(ep.default.k9b1QJ)),
        lV("white", lH(tj.A.unsafe_rawColors.WHITE), () => eg.intl.string(ep.default["1sOXwH"])),
    ];
function lZ(e) {
    return lY.find((t) => t.id === e) ?? lX;
}
var lJ = n(39416);
function lQ(e) {
    let { colorClass: t } = e;
    return (0, o.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, o.jsx)("path", {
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
    return (0, o.jsxs)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: [
            (0, o.jsx)("path", {
                d: "M10 4H5.5A1.5 1.5 0 0 0 4 5.5V10M4 14v4.5A1.5 1.5 0 0 0 5.5 20H10M14 4h4.5A1.5 1.5 0 0 1 20 5.5V10",
                stroke: "currentColor",
                strokeWidth: 1.8,
                strokeLinecap: "round",
            }),
            (0, o.jsx)("path", { d: "M13 13v8l2.3-2.2 1.6 3.2 1.6-.8-1.6-3.1 3.1-.1L13 13Z", fill: "currentColor" }),
        ],
    });
}
function l1(e) {
    let { colorClass: t } = e;
    return (0, o.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, o.jsx)("path", {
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
        return (0, o.jsx)("svg", {
            className: n,
            width: 20,
            height: 20,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: (0, o.jsx)("circle", { cx: 12, cy: 12, r: e / 2, fill: "currentColor" }),
        });
    };
}
let l4 = X.map((e) => l2(Math.min(16, e + 3))),
    l3 = Y.map((e) => l2(Math.min(16, e / 2.5))),
    l5 = [ep.default.jZtZUr, ep.default.cTQdD0, ep.default.J3ucEg],
    l6 = {
        circle: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, o.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, o.jsx)("circle", { cx: 12, cy: 12, r: 8, stroke: "currentColor", strokeWidth: 2 }),
                });
            },
            label: () => eg.intl.string(ep.default.oIZQbm),
        },
        square: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, o.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, o.jsx)("rect", {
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
function l7(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, o.jsx)(nd.m, {
        text: n,
        position: "left",
        children: (0, o.jsx)("span", {
            className: lJ.z6,
            "data-active": l ? "" : void 0,
            children: (0, o.jsx)(lG.k, {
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
    return (0, o.jsx)(nd.m, {
        text: n,
        position: "left",
        children: (0, o.jsx)(nf.K, {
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
        [i, a] = u.useState(!1),
        s = u.useCallback(() => a(!1), []),
        c = u.useCallback(() => a((e) => !e), []);
    return (0, o.jsxs)("div", {
        className: lJ.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, o.jsx)("div", {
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
function re(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: u, markerSize: c, eraserSize: d, history: f } = n,
        m = lZ(n.colorId),
        h = l6[u],
        p = eg.intl.string(ep.default.hUm825),
        g = eg.intl.string(ep.default.n5IA3a),
        x = eg.intl.string(ep.default.r5dX6t),
        v = eg.intl.string(ep.default.VfYqDq);
    return (0, o.jsxs)("div", {
        className: lJ.t$,
        children: [
            (0, o.jsx)("div", {
                className: lJ.NT,
                children: (0, o.jsx)(l7, {
                    icon: l0,
                    label: eg.intl.string(ep.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ea(t, "pick"),
                }),
            }),
            (0, o.jsxs)("div", {
                className: lJ.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eg.intl.string(ep.default["0IAEFf"]),
                children: [
                    (0, o.jsx)(l7, {
                        icon: lQ,
                        label: eg.intl.string(ep.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ea(t, "move"),
                    }),
                    (0, o.jsx)(l7, {
                        icon: lU.LettersIcon,
                        label: eg.intl.string(ep.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ea(t, "text"),
                    }),
                    (0, o.jsx)(l9, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, o.jsx)(l7, {
                                icon: l$.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ea(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            l4.map((n, l) =>
                                (0, o.jsx)(
                                    l7,
                                    {
                                        icon: n,
                                        label: eg.intl.string(l5[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, o.jsx)(l9, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, o.jsx)(l7, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ea(t, u), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(l6).map((n) =>
                                (0, o.jsx)(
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
                    (0, o.jsx)(l9, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, o.jsx)(l7, {
                                icon: l1,
                                label: g,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ea(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            l3.map((n, l) =>
                                (0, o.jsx)(
                                    l7,
                                    {
                                        icon: n,
                                        label: eg.intl.string(l5[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, o.jsx)(l9, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, o.jsx)(l8, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            lY.map((n) =>
                                (0, o.jsx)(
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
                    (0, o.jsx)("div", { className: lJ.Gz, role: "separator" }),
                    (0, o.jsx)(l8, {
                        icon: lz.UndoIcon,
                        label: eg.intl.string((0, N.cX)() ? ep.default["j/XmBQ"] : ep.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, o.jsx)(l8, {
                        icon: lB.RedoIcon,
                        label: eg.intl.string((0, N.cX)() ? ep.default.C7jhpn : ep.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, o.jsx)(l8, {
                        icon: lW.TrashIcon,
                        label: eg.intl.string(ep.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, o.jsx)("div", { className: lJ.Gz, role: "separator" }),
                    (0, o.jsx)(l8, { icon: lK.XLargeIcon, label: eg.intl.string(ep.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let rt = tj.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    rn = tj.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    rl = tj.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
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
    ro = 1;
function ru(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = J.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = F(i),
        c = (0, lN.Rv)(),
        d = (0, m.bG)([l_.A], () => l_.A.hasLayers()),
        [f, h] = u.useState(!1);
    u.useEffect(() => {
        if (null != i)
            return () => {
                ee(i)?.active === !0 && ei(i);
            };
    }, [i]);
    let p = a?.active === !0 && "pick" === a.tool;
    u.useEffect(() => {
        null == i || !p || s || c || d || L(i);
    }, [i, p, s, c, d]);
    let g = u.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, li.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, nM.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, li.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (u.useEffect(() => {
        if (null != i) return (en(i, g), () => en(i, null));
    }, [i, g]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, o.jsx)(rc, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function rc(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = lq(r),
        [a, s] = u.useState(null),
        [c, d] = u.useState(0),
        [f, m] = u.useState(null),
        [h, p] = u.useState(ra),
        g = u.useRef(null),
        x = u.useRef(null),
        v = u.useRef(null),
        b = u.useRef(null),
        j = u.useRef(null),
        { tool: y, history: w } = n,
        k = lZ(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? X[n.markerSize] : "eraser" === n.tool ? Y[n.eraserSize] : null,
        C = "eraser" === y ? null : k.value,
        S = u.useMemo(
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
                      })(I, C),
            [I, C],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E =
            null != i &&
            i.left + i.width > 0 &&
            i.top + i.height > 0 &&
            i.left < window.innerWidth &&
            i.top < window.innerHeight;
    (u.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        u.useLayoutEffect(() => {
            j.current = a;
        }, [a]));
    let _ = u.useCallback(() => {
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
            o = v.current;
        rr(r, null == o ? s : [...s, o], { width: i.width, height: i.height });
    }, [i, w.present, h]);
    u.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let M = u.useCallback(
            (e) =>
                null == i ? { x: 0, y: 0 } : { x: (e.clientX - i.left) / i.width, y: (e.clientY - i.top) / i.height },
            [i],
        ),
        P = u.useCallback(() => {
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
            (B(n, i) && es(t, { type: "commit", shape: n }), s(null), eo(t));
        }, [t, k, i]),
        R = u.useCallback(() => {
            ((j.current = null), s(null), eo(t));
        }, [t]),
        T = u.useCallback(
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
                                                                  o = (t.y + r.y) / 2;
                                                              return (
                                                                  Math.abs(
                                                                      Math.hypot((l.x - s) / i, (l.y - o) / a) - 1,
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
                        if (!z(w.present)) return;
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
        L = u.useCallback(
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
        D = u.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(ra), es(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && B(n, i) ? (es(t, { type: "commit", shape: n }), eo(t)) : _());
        }, [t, i, h, _]),
        O = u.useCallback(() => er(t), [t]),
        F = u.useCallback(() => es(t, { type: "undo" }), [t]),
        q = u.useCallback(() => es(t, { type: "redo" }), [t]),
        G = u.useCallback(() => es(t, { type: "clear" }), [t]),
        U = u.useRef({ tool: y, selected: N, exit: O, undo: F, redo: q });
    if (
        (u.useLayoutEffect(() => {
            U.current = { tool: y, selected: N, exit: O, undo: F, redo: q };
        }),
        u.useEffect(() => {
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
                let o = rs[s];
                null != o && (e.preventDefault(), ea(t, o));
            }
        }, [t, E]),
        u.useEffect(() => {
            if (A && E) return (lE.A.disable(), () => lE.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let V = Math.max(8, i.left - c - 8),
        Z = null == N ? null : H(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, nM.createPortal)(
        (0, o.jsxs)("div", {
            children: [
                (0, o.jsx)("div", {
                    className: lJ.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, o.jsxs)("div", {
                    className: lJ.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, o.jsx)("canvas", {
                            ref: g,
                            className: lJ.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eg.intl.string(ep.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : S },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: D,
                            onPointerCancel: D,
                        }),
                        null == Z
                            ? null
                            : (0, o.jsxs)("div", {
                                  className: lJ.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, o.jsx)("span", { className: lJ.p$, "data-corner": "nw" }),
                                      (0, o.jsx)("span", { className: lJ.p$, "data-corner": "ne" }),
                                      (0, o.jsx)("span", { className: lJ.p$, "data-corner": "sw" }),
                                      (0, o.jsx)("span", { className: lJ.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, o.jsx)(lD, {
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
                          onUploadFile: (e) => (0, lM.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, o.jsx)("div", {
                    ref: x,
                    className: lJ.ej,
                    style: { left: V, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, o.jsx)(re, { projectId: t, state: n, onExit: O, onUndo: F, onRedo: q, onClear: G }),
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
    let [t, n] = u.useState(e),
        [l, r] = u.useState("idle"),
        [i, a] = u.useState(e),
        s = (0, tA.j)();
    return (
        i !== e
            ? (a(e), r(s && e !== t ? "exit" : "idle"), s || n(e))
            : s || ("idle" === l && t === i) || (n(i), r("idle")),
        u.useEffect(() => {
            if ("exit" !== l) return;
            let e = setTimeout(() => {
                (n(i), r("enter"));
            }, 150);
            return () => clearTimeout(e);
        }, [l, i]),
        u.useEffect(() => {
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
        [m, h] = u.useState(!1),
        p = u.useRef(null);
    u.useLayoutEffect(() => {
        l && p.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let g = u.useId(),
        x = u.useCallback(() => h((e) => !e), []),
        { text: v, phase: b } = rw(n),
        j = m ? ry.ChevronSmallDownIcon : nh.ChevronSmallRightIcon,
        y = null != a,
        w = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)("span", { className: rk.hd, children: t }),
                (0, o.jsx)(A.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(rk.qo, { [rk._q]: "exit" === b, [rk.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, o.jsx)(j, { size: "xs", color: "currentColor", className: rk.nD }) : null,
            ],
        }),
        k = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)("span", { className: rk.$m, children: w }),
                l
                    ? (0, o.jsx)("span", {
                          className: rk.pw,
                          "aria-hidden": !0,
                          children: (0, o.jsx)("span", { className: d()(rk.$m, rk.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, o.jsxs)("li", {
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
                ? (0, o.jsx)(nX.D, {
                      tag: "div",
                      className: d()(rk.ep, rk.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": eg.intl.formatToPlainString(ep.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: k,
                  })
                : (0, o.jsx)("div", { className: rk.ep, children: k }),
            (0, o.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: rk.BA, children: a }),
        ],
    });
}
var rI = n(738188),
    rC = n(256905),
    rS = n(922329),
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
var rO = n(602674);
let rF = Promise.resolve();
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
        o = "function" == typeof IntersectionObserver,
        [c, d] = u.useState(l && !o),
        [f, m] = u.useState(null),
        h = u.useRef(s);
    return (
        u.useEffect(() => {
            h.current = s;
        }),
        u.useEffect(() => {
            if (!l || c || !o) return;
            let e = r.current;
            if (null == e) return;
            let t = new IntersectionObserver(
                (e) => {
                    e.some((e) => e.isIntersecting) && (d(!0), t.disconnect());
                },
                { rootMargin: "200px 0px" },
            );
            return (t.observe(e), () => t.disconnect());
        }, [l, c, o, r]),
        u.useEffect(() => {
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
        { blobUrl: f, loading: c && null == f, requestLoad: u.useCallback(() => d(!0), []) }
    );
}
(n(323874), n(14289), n(35956));
let r$ = 'button:not([tabindex="-1"]), [role="button"]:not([tabindex="-1"])';
function rz(e) {
    let { ready: t, loading: n, containerRef: l, hostRef: r } = e,
        i = u.useRef(!1);
    u.useEffect(() => {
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
    let a = u.useCallback(() => {
        i.current = l.current?.contains(document.activeElement) ?? !1;
    }, [l]);
    return {
        armFocusRestore: a,
        handleTriggerFocus: u.useCallback(() => {
            n && (i.current = !0);
        }, [n]),
        handleTriggerBlur: u.useCallback((e) => {
            document.activeElement !== e.currentTarget && (i.current = !1);
        }, []),
    };
}
var rB = n(182330);
function rW(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = `conjure-audio:${t}:${a}`,
        m = c <= nI.ap,
        h = u.useRef(null),
        p = u.useRef(null),
        g = u.useMemo(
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
        [x, v] = u.useState(g),
        [b, j] = u.useState(void 0),
        [y, w] = u.useState(!1),
        {
            blobUrl: k,
            loading: I,
            requestLoad: C,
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
                    let n = (0, rO.v)();
                    return null == n || "function" != typeof n.decodeAudioData
                        ? { waveform: void 0, durationSecs: void 0 }
                        : await (async function (e) {
                              let t = rF,
                                  n = () => void 0;
                              ((rF = new Promise((e) => {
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
    u.useEffect(() => {
        if (y && null == k)
            return (
                rR._.subscribe(e2.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                () => {
                    rR._.unsubscribe(e2.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                }
            );
        function e(e) {
            let { src: t } = e;
            t !== f && w(!1);
        }
    }, [y, k, f]);
    let {
            armFocusRestore: S,
            handleTriggerFocus: N,
            handleTriggerBlur: E,
        } = rz({ ready: null != k, loading: I, containerRef: h, hostRef: p }),
        _ = u.useCallback(() => {
            I || (w(!0), S(), rR._.dispatch(e2.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: f }), C());
        }, [I, S, f, C]),
        M = (0, rG.BI)(t, a, l),
        P = u.useCallback(() => {
            r(a);
        }, [a, r]),
        R = eg.intl.formatToPlainString(ep.default["tar/j3"], { name: s }),
        T = eg.intl.formatToPlainString(ep.default.pTdlPp, { name: s }),
        L = I ? eg.intl.formatToPlainString(ep.default.g53mTE, { name: s }) : R;
    return (0, o.jsxs)("div", {
        ref: h,
        className: d()(rB.cZ, { [rB.l0]: i }),
        role: "group",
        "aria-label": s,
        "data-testid": "conjure-inline-audio",
        children: [
            (0, o.jsxs)("div", {
                className: rB.G_,
                children: [
                    (0, o.jsx)(A.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        className: rB.gG,
                        children: s,
                    }),
                    (0, o.jsxs)("div", {
                        className: rB.nn,
                        children: [
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nI.id)(c),
                            }),
                            (0, o.jsx)(nX.D, {
                                className: rB.hf,
                                onClick: M,
                                "aria-label": eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: s }),
                                children: (0, o.jsx)(rE.DownloadIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, o.jsx)("div", {
                ref: p,
                tabIndex: -1,
                className: rB.Y,
                children:
                    null != k
                        ? (0, o.jsx)(rP.A, {
                              src: k,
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
                          ? (0, o.jsx)("div", {
                                className: rB.xs,
                                role: "status",
                                "aria-label": eg.intl.formatToPlainString(ep.default.g53mTE, { name: s }),
                                children: (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE }),
                            })
                          : (0, o.jsxs)(nX.D, {
                                className: rB.Xh,
                                onClick: _,
                                onFocus: N,
                                onBlur: E,
                                "aria-label": L,
                                "aria-busy": I,
                                children: [
                                    (0, o.jsx)("span", {
                                        className: rB.Td,
                                        "aria-hidden": "true",
                                        children: I
                                            ? (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE })
                                            : (0, o.jsx)(tr.PlayIcon, { size: "sm", color: "currentColor" }),
                                    }),
                                    (0, o.jsx)(A.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: rB.gG,
                                        children: L,
                                    }),
                                ],
                            }),
            }),
        ],
    });
}
var rK = n(447991);
function rH(e) {
    let { onDownload: t, onClose: n = nY.Z_, onSelect: l } = e;
    return (0, o.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-video-context",
        onClose: n,
        onSelect: l,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        children: (0, o.jsx)(nw.rX, {
            children: (0, o.jsx)(nw.Dr, {
                id: "download-video",
                label: eg.intl.string(ep.default.jg2MqY),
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
        m = u.useRef(null),
        h = u.useRef(null),
        [p, g] = u.useState(!1),
        {
            blobUrl: x,
            loading: v,
            requestLoad: b,
        } = rU({ projectId: t, attachmentId: a, eager: f, containerRef: m, markUnavailable: l, markFallback: r }),
        {
            armFocusRestore: j,
            handleTriggerFocus: y,
            handleTriggerBlur: w,
        } = rz({ ready: null != x, loading: v, containerRef: m, hostRef: h }),
        k = u.useCallback(() => {
            v || (g(!0), j(), b());
        }, [v, j, b]),
        I = (0, rG.BI)(t, a, l),
        C = u.useCallback(
            (e) => {
                (e.stopPropagation(), (0, nY.jA)(e, (e) => (0, o.jsx)(rH, { ...e, onDownload: I })));
            },
            [I],
        ),
        S = u.useCallback(() => {
            r(a);
        }, [a, r]),
        N = v
            ? eg.intl.formatToPlainString(ep.default.tbvgaB, { name: s })
            : eg.intl.formatToPlainString(ep.default["b+Wa7A"], { name: s });
    return (0, o.jsxs)("div", {
        ref: m,
        className: d()(rB.GX, { [rB.vq]: i }),
        onContextMenu: C,
        "data-testid": "conjure-inline-video",
        children: [
            null != x
                ? (0, o.jsx)("div", {
                      ref: h,
                      tabIndex: -1,
                      className: d()(rB.Lz, { [rB.Cd]: i }),
                      children: (0, o.jsx)(rK.A, {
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
                          onError: S,
                      }),
                  })
                : f
                  ? (0, o.jsx)("div", {
                        className: d()(rB.ZS, { [rB.cc]: i }),
                        role: "status",
                        "aria-label": eg.intl.formatToPlainString(ep.default.tbvgaB, { name: s }),
                        children: (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE }),
                    })
                  : (0, o.jsxs)(nX.D, {
                        className: d()(rB.ps, { [rB.cc]: i }),
                        onClick: k,
                        onFocus: y,
                        onBlur: w,
                        "aria-label": N,
                        "aria-busy": v,
                        children: [
                            (0, o.jsx)("span", {
                                className: rB.qe,
                                "aria-hidden": "true",
                                children: v
                                    ? (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE })
                                    : (0, o.jsx)(tr.PlayIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                className: rB.e0,
                                children: s,
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nI.id)(c),
                            }),
                        ],
                    }),
            (0, o.jsx)("div", {
                className: rB.Lv,
                children: (0, o.jsx)(rM.Ay, {
                    children: (0, o.jsx)(rM.qv, {
                        label: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: s }),
                        tooltipText: eg.intl.string(ep.default.jg2MqY),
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
        [r, i] = u.useState(() => new Set()),
        [a, s] = u.useState(() => new Set()),
        c = u.useCallback((e) => {
            i((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        f = u.useCallback((e) => {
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
    return (0, o.jsxs)("div", {
        className: rB.kL,
        children: [
            m.length > 0
                ? (0, o.jsx)("div", {
                      className: x ? d()(rB.aX, { [rB.FH]: l }) : d()(rB.Qc, { [rB.cE]: v, [rB.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: m.map((e, n) =>
                          (0, o.jsx)(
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
                ? (0, o.jsx)("div", {
                      className: rB.R_,
                      "data-testid": "conjure-inline-videos",
                      children: h.map((e) =>
                          (0, o.jsx)(
                              rV,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, o.jsx)("div", {
                      className: rB.R_,
                      "data-testid": "conjure-inline-audios",
                      children: p.map((e) =>
                          (0, o.jsx)(
                              rW,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            g.length > 0
                ? (0, o.jsx)("div", {
                      className: rB.Bv,
                      children: g.map((e, n) =>
                          null == e.id
                              ? (0, o.jsx)(rZ, { name: e.name }, n)
                              : r.has(e.id)
                                ? (0, o.jsx)(rZ, { name: e.name, unavailable: !0 }, e.id)
                                : (0, o.jsx)(rJ, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function rZ(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eg.intl.formatToPlainString(ep.default.nd81jR, { name: t }) : t;
    return (0, o.jsx)(rS.p, { name: l, compact: !0 });
}
function rJ(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = u.useState(!1),
        a = u.useCallback(() => i(!0), []),
        s = (0, rG.BI)(t, n, a);
    return r
        ? (0, o.jsx)(rZ, { name: l, unavailable: !0 })
        : (0, o.jsx)(rS.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: l }),
              onClick: s,
          });
}
function rQ(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = nY.Z_, onSelect: i } = e;
    return (0, o.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        children: (0, o.jsxs)(nw.rX, {
            children: [
                t
                    ? (0, o.jsx)(nw.Dr, {
                          id: "copy-image",
                          label: eg.intl.string(ep.default.oHX1gh),
                          icon: rN.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, o.jsx)(nw.Dr, {
                    id: "download-image",
                    label: eg.intl.string(ep.default.jg2MqY),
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
        [g, x] = u.useState(null),
        [v, b] = u.useState(0),
        [j, y] = u.useState(!1),
        w = u.useRef(0),
        k = N.isPlatformEmbedded
            ? rX.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (u.useEffect(() => () => window.clearTimeout(w.current), []),
        u.useEffect(() => {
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
    let A = u.useCallback(async () => {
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
                (0, rC.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = u.useCallback(async () => {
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
                    (0, h.P0)({ text: eg.intl.string(eg.t.bhUpvC), variant: "success" }));
            } catch {
                (0, h.P0)({ text: eg.intl.string(eg.t.PTPbjx), variant: "critical" });
            }
        }, [t, f, p]),
        C = (0, rG.BI)(t, f, i),
        S = u.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, nY.jA)(e, (e) => (0, o.jsx)(rQ, { ...e, canCopy: k, onCopy: I, onDownload: C })));
            },
            [k, I, C],
        ),
        E = u.useCallback(async () => {
            x(null);
            try {
                (await (0, lM.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, o.jsxs)("div", {
        className: d()(rB.Qb, { [rB.qI]: !s }),
        onContextMenu: S,
        "data-testid": "conjure-inline-image",
        children: [
            (0, o.jsx)(nX.D, {
                className: rB.QY,
                onClick: A,
                "aria-label": eg.intl.formatToPlainString(ep.default.GtNukg, { name: m }),
                children:
                    null != g
                        ? (0, o.jsx)("img", {
                              src: g,
                              alt: m,
                              className: s ? d()(rB.H3, { [rB.u3]: c }) : rB.fB,
                              onError: E,
                          })
                        : (0, o.jsx)("div", { className: s ? d()(rB.h2, { [rB.Ik]: c }) : rB.XD }),
            }),
            null != g
                ? (0, o.jsx)("div", {
                      className: rB.Lv,
                      children: (0, o.jsxs)(rM.Ay, {
                          children: [
                              k
                                  ? (0, o.jsx)(rM.qv, {
                                        label: eg.intl.string(j ? ep.default["4x3Dkr"] : ep.default.oHX1gh),
                                        icon: j ? r_.CheckmarkSmallIcon : rN.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, o.jsx)(rM.qv, {
                                  label: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: m }),
                                  tooltipText: eg.intl.string(ep.default.jg2MqY),
                                  icon: rE.DownloadIcon,
                                  onClick: C,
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
    r3 = n(427262);
function r5(e) {
    let { userId: t } = e,
        n = (0, m.bG)([r4.default], () => r4.default.getUser(t), [t]),
        l = (0, r3.tx)(n);
    if (null == n || null == l) return null;
    let r = eg.intl.formatToPlainString(ep.default["664n2O"], { name: l });
    return (0, o.jsx)(nd.m, {
        text: r,
        ariaHidden: !0,
        children: (0, o.jsx)("span", {
            className: rk.jz,
            role: "img",
            "aria-label": r,
            children: (0, o.jsx)(r2.A, { user: n, size: r1._3.SIZE_16, "aria-hidden": !0 }),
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
        ? (0, o.jsxs)("span", { className: rk.SS, children: [(0, o.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, o.jsxs)(o.Fragment, {
                children: [
                    (0, o.jsx)(A.E, { tag: "span", variant: ie[t], color: "none", children: n[0] }),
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
        : (0, o.jsxs)(o.Fragment, {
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
                            (0, o.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var ir = n(162052);
function ii(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = u.useState(!1),
        a = u.useId(),
        s = u.useCallback(() => i((e) => !e), []),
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
        return (0, o.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: rk.Dx,
            children: (0, o.jsx)(A.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, o.jsx)(il, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? ry.ChevronSmallDownIcon : nh.ChevronSmallRightIcon;
    return (0, o.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: rk.Dx,
        children: [
            (0, o.jsxs)(nX.D, {
                tag: "div",
                className: rk.kG,
                "aria-expanded": r,
                "aria-controls": a,
                "aria-label": eg.intl.formatToPlainString(ep.default["KE1KI+"], { step: c }),
                onClick: s,
                children: [
                    (0, o.jsx)(A.E, {
                        tag: "span",
                        variant: x,
                        color: p,
                        className: g,
                        children: (0, o.jsx)(il, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, o.jsx)(y, { size: "xs", color: "currentColor", className: rk.Ue }),
                ],
            }),
            (0, o.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: rk.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, o.jsxs)(
                            "div",
                            {
                                className: rk.l6,
                                children: [
                                    (0, o.jsx)(A.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [ir.Hz]: l && h }),
                                        children: (0, o.jsx)(il, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, o.jsx)(r5, { userId: r }) : null,
                                    null != i
                                        ? (0, o.jsx)(nd.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, o.jsx)("span", {
                                                  className: rk.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, o.jsx)(rI.WarningIcon, {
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
                        ? (0, o.jsx)("div", {
                              className: rk.y8,
                              children: b.map((e) => (0, o.jsx)(is, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, o.jsx)(rY, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function ia() {}
function is(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = u.useState(null),
        [i, a] = u.useState(!1);
    u.useEffect(() => {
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
    let s = eg.intl.string(ep.default["5kjnI/"]),
        c = u.useCallback(() => {
            (0, eK.aF)(t, n).then((e) => {
                (0, rC.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, ia);
        }, [t, n, s]);
    return i ? null : (0, o.jsx)(rS.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var io = n(895253);
function iu(e) {
    let { className: t, size: n = 20 } = e;
    return (0, o.jsxs)("svg", {
        className: t,
        width: n,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        focusable: !1,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, o.jsx)("path", { fill: "currentColor", d: io.fy }),
            (0, o.jsx)("path", { fill: "currentColor", d: io.tE, className: d()(rk.Z$, rk.KH) }),
            (0, o.jsx)("path", { fill: "currentColor", d: io.tW, className: d()(rk.Z$, rk.Q_) }),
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
            tier: u,
        } = e,
        c = (0, rg.SY)(n),
        d = (0, rb.Q7)(eg.intl.string(ep.default.uk6jhJ), u),
        f = r ? void 0 : i,
        m = null != f ? (0, rj.nY)(f) : null != c ? (0, rg.WQ)(c) : (l ?? eg.intl.string(ep.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, o.jsx)(rA, {
        glyph: (0, o.jsx)(rv.u, {
            asset: (0, o.jsx)(iu, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, o.jsx)("span", { className: rk.nC, children: (0, o.jsx)(iu, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, o.jsx)("ol", {
                  className: rk.dO,
                  children: n.map((e) => (0, o.jsx)(ii, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var id = n(643278),
    im = n(138212);
function ih(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        u = d()(im.wx, null != n && im.o5, i),
        c = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(A.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, o.jsxs)("section", {
        className: d()(im.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, o.jsx)(nX.D, { className: u, ...a, children: c })
                : (0, o.jsx)("header", { className: u, children: c }),
            l,
        ],
    });
}
var ip = n(148590);
function ig(e) {
    let { children: t } = e;
    return (0, o.jsx)(A.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function ix(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = u.useId(),
        [f, m] = u.useState(!l),
        [h, p] = u.useState(l);
    h !== l && (p(l), m(!l));
    let g = u.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, o.jsxs)(ih, {
        ...s,
        title: t,
        trailing: x
            ? (0, o.jsxs)("span", {
                  className: ip.ZY,
                  children: [
                      n,
                      l
                          ? (0, o.jsx)(nh.ChevronSmallRightIcon, {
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
            (0, o.jsx)("div", {
                id: c,
                className: d()(l && ip.PH, !f && ip.yB),
                inert: !f,
                children: (0, o.jsx)("div", {
                    className: ip.p7,
                    children: (0, o.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
var iv = n(883646);
let ib = [];
function ij(e) {
    let { status: t } = e;
    return (0, o.jsxs)("span", {
        className: d()(iv.xL, {
            [iv.Vb]: "in_progress" === t,
            [iv.cT]: "completed" === t,
            [iv.GZ]: "unfinished" === t,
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
            (0, o.jsx)(tl.y, {
                type: tl.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: iv.Qd,
                itemClassName: iv.xB,
                "aria-hidden": !0,
            }),
            (0, o.jsx)("svg", {
                className: iv.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, o.jsx)("path", { className: iv.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function iy(e) {
    let { agents: t, active: n } = e,
        l = u.useMemo(() => (n ? t : ib), [n, t]),
        r = u.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        i = l.map((e) => e.key).join("\0"),
        [a, s] = u.useState(l),
        [c, d] = u.useState(i),
        [f, m] = u.useState(!1);
    c !== i && (d(i), s([...l, ...a.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
    let h = a.some((e) => !r.has(e.key));
    if (
        (u.useEffect(() => {
            if (!h) return;
            let e = setTimeout(() => s(l), n ? 200 : 250);
            return () => clearTimeout(e);
        }, [h, l, n]),
        u.useEffect(() => {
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
    return (0, o.jsxs)("span", {
        className: iv.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, o.jsx)(
                    rv.u,
                    {
                        asset: (0, o.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, o.jsx)("span", {
                            className: iv.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, o.jsx)(a, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            g > 0
                ? (0, o.jsx)(A.E, {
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
                [n, l] = u.useState(() => new Set(e)),
                [r, i] = u.useState(t),
                [a, s] = u.useState(() => new Set());
            return (
                r !== t && (i(t), l(new Set(e)), s(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                u.useEffect(() => {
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
        })(u.useMemo(() => n.map((e) => e.id), [n])),
        s =
            ((t = (r ?? ib).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
            u.useMemo(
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
    return (0, o.jsxs)("ul", {
        className: iv.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, o.jsxs)(
                    "li",
                    {
                        className: d()(iv.AS, { [iv.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, o.jsx)(ij, { status: n }),
                            (0, o.jsx)(A.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: iv.iV,
                                selectable: !0,
                                children: (0, o.jsx)("span", {
                                    className: iv.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, o.jsx)(iy, { agents: s.get(e.id) ?? ib, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, o.jsxs)("li", {
                      className: iv.AS,
                      "data-provisional": !0,
                      children: [
                          (0, o.jsx)(ij, { status: "pending" }),
                          (0, o.jsx)(A.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: iv.iV,
                              selectable: !0,
                              children: (0, o.jsx)("span", { className: iv.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function ik(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: u } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === u) return null;
    let c = eg.intl.formatToPlainString(ep.default["P/I+JW"], { completed: s, total: u }),
        d = eg.intl.formatToPlainString(ep.default["7tzwKB"], { completed: s, total: u });
    return (0, o.jsx)(ix, {
        title: eg.intl.string(ep.default.RtzECX),
        meta: (0, o.jsx)(ig, { children: c }),
        superseded: a,
        className: iv.Nr,
        bodyClassName: iv.rf,
        beforeBody: r && !a ? (0, o.jsx)(tw.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, o.jsx)(iw, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var iA = n(903847);
function iI(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: i, agents: a, onJumpToActivity: s } = e,
        c = null != n,
        [f, m] = u.useState(n ?? "top"),
        [h, p] = u.useState(c),
        [g, x] = u.useState(!1),
        [v, b] = u.useState(!1),
        [j, y] = u.useState(c);
    (j !== c && (y(c), null != n ? (m(n), p(!0)) : (x(!1), b(!1))),
        u.useEffect(() => {
            if (c || !h) return;
            let e = setTimeout(() => p(!1), 150);
            return () => clearTimeout(e);
        }, [c, h]),
        u.useEffect(() => {
            if (!h || !c) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => x(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [h, c]));
    let [w, k] = u.useState(!1),
        [A, I] = u.useState(!1),
        [C, S] = u.useState(v);
    (C !== v && (S(v), v ? k(!0) : I(!1)),
        u.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        u.useEffect(() => {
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
        E = u.useCallback(() => b((e) => !e), []);
    return h
        ? (0, o.jsxs)("div", {
              className: iA.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, o.jsxs)("div", {
                      className: d()(iA.vK, { [iA.ho]: g && c, [iA.ET]: !c }),
                      children: [
                          null == s
                              ? (0, o.jsx)("ol", {
                                    className: d()(iA.Rk, rk.pj),
                                    "data-live": "true",
                                    children: (0, o.jsx)(rA, {
                                        glyph: (0, o.jsx)(iu, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, o.jsx)(nX.D, {
                                    className: iA.pZ,
                                    onClick: s,
                                    "aria-label": eg.intl.string(ep.default.hEK6qu),
                                    children: (0, o.jsx)("ol", {
                                        className: d()(iA.Rk, rk.pj),
                                        "data-live": "true",
                                        children: (0, o.jsx)(rA, {
                                            glyph: (0, o.jsx)(iu, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, o.jsx)(nd.m, {
                                    text: eg.intl.string(ep.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, o.jsx)(nX.D, {
                                        className: iA.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eg.intl.string(ep.default.RtzECX),
                                        children: (0, o.jsx)(id.ClipboardListIcon, {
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
                      ? (0, o.jsx)("div", {
                            className: d()(iA.vB, { [iA.pg]: v && A, [iA.ui]: !v }),
                            children: (0, o.jsx)(ik, {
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
    iS = (0, E.D)(() => ({ byMessageKey: {} }));
function iN(e, t) {
    let { [e]: n, ...l } = iS.getState().byMessageKey;
    iS.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var iE = n(195880),
    i_ = n(287111),
    iM = n(16619);
function iP(e) {
    let t = (0, iM.qh)("ConjureClarificationProjectPicker");
    return u.useMemo(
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
function iO() {
    for (let e of iL) e();
}
function iF(e) {
    let t = iT.get(e);
    null != t && (clearTimeout(t.timer), iT.delete(e), iO());
}
function iq(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...iT.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? iF(e.callerProjectId)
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
                                              ? iF(t.callerProjectId)
                                              : ((t.phase = "connecting"), iO()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => iF(t.callerProjectId), 36e4)),
                                          iO());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, iR.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (iT.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), iO());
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void iO());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), iO());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? iF(t.callerProjectId)
                                          : ((t.phase = "connecting"), iO());
                                  })(e)
                                : ((e.phase = "connecting"), iO())));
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
            let [t, n] = u.useState(() => iG(e));
            return (
                u.useEffect(() => {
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
        ? (0, o.jsx)("div", {
              className: iU.lm,
              children: (0, o.jsx)(rm.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, o.jsxs)("div", {
              className: iU.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE, className: iU.u1 }),
                  (0, o.jsx)(A.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: iU.Pf,
                      children: l,
                  }),
                  (0, o.jsx)(nf.K, {
                      icon: rh.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eg.intl.string(ep.default.KQUuAZ),
                      onClick: () => {
                          iF(t);
                      },
                  }),
              ],
          });
}
var iz = n(890497),
    iB = n(103557),
    iW = n(331322),
    iK = n(150934),
    iH = n(123292),
    iV = n(845079),
    iX = n(29073),
    iY = n(590077);
function iZ(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: h, onSent: p } = e,
        g = (function (e, t, n, l, r) {
            let i = iP(e),
                [a, s] = u.useState(null),
                [o, c] = u.useState([]),
                [d, f] = u.useState(t.prompt),
                [h, p] = u.useState(!0),
                [g, x] = u.useState(!1),
                [v, b] = u.useState(!1),
                j = u.useRef(new Map()),
                y = u.useRef(!1),
                w = u.useRef(!1),
                k = u.useMemo(() => i.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [i, o]),
                A = u.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                I = u.useMemo(() => {
                    let e = a ?? A;
                    return k.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [a, A, k]),
                C = u.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                S = (0, m.cf)(
                    [eJ.Ay],
                    () => Object.fromEntries(C.map((e) => [e.projectId, eJ.Ay.getProject(e.projectId) ?? null])),
                    [C],
                ),
                N = (0, m.cf)(
                    [ti.A],
                    () => Object.fromEntries(C.map((e) => [e.projectId, ti.A.getPublishStatus(e.projectId)])),
                    [C],
                ),
                E = u.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = u.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                M = u.useMemo(
                    () =>
                        null != r
                            ? []
                            : C.filter((e) => {
                                  let t = S[e.projectId];
                                  if (null == t || !(0, eJ.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, S, N, C],
                ),
                P = u.useMemo(
                    () => M.filter((e) => _.has(e.projectId) || N[e.projectId]?.publishState === "live_outdated"),
                    [_, M, N],
                ),
                R = M.length > 0,
                T = u.useCallback((e) => {
                    s(e.slice(0, 10));
                }, []),
                L = d.trim(),
                D = n && !g && (C.length > 0 ? "" !== L : o.length > 0),
                O = u.useCallback(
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
                                        ts.h.subscribe("CONJURE_TURN_SETTLED", iq),
                                        ts.h.subscribe("CONJURE_TURN_NOTIFICATION", iq),
                                        ts.h.subscribe("CONJURE_CHAT_TURN_FINISHED", iq)),
                                        iF(e));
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
                                        timer: setTimeout(() => iF(e), 6e5),
                                    };
                                    (iT.set(e, i), iO());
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
                F = u.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === C.length) return void O(o);
                    (x(!0), b(!1));
                    let l =
                        ((t = eJ.Ay.getProject(e)?.name ?? e),
                        (n = eg.intl.formatToPlainString(ep.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        C.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, iE.m)() }), j.current.set(e.projectId, t)),
                                (0, iR.so)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = C.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === C.length || y.current) {
                            n.length > 0 && O(n);
                            return;
                        }
                        (c(n), s(C.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, O, o, e, C, L]),
                q = u.useCallback(() => {
                    ((y.current = !0), o.length > 0 && !g && O(o), l());
                }, [O, o, l, g]);
            return {
                projects: k,
                targets: C,
                targetProjects: S,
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
                submit: F,
                dismiss: q,
            };
        })(s, c, f, h, p),
        v = g.targets.length > 0 && "" !== g.prompt.trim() && null == p,
        [b, y] = u.useState(!v),
        w = b || !v || g.failed,
        k = g.driftTargets.length > 0,
        I = g.canPublishTargets && g.publishAfterUpdate,
        C = u.useMemo(
            () =>
                g.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [g.projects],
        ),
        S = `${c.id}-heading`,
        N =
            w && 0 === g.targets.length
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
    return (0, o.jsxs)("section", {
        className: d()(iX.nd, iX.jx),
        "aria-labelledby": S,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, o.jsxs)("div", {
                className: iX.wx,
                children: [
                    (0, o.jsx)(A.E, {
                        tag: "span",
                        id: S,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: iX.TK,
                        children: N,
                    }),
                    (0, o.jsx)(nf.K, {
                        icon: rh.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: g.dismiss,
                        "aria-label": eg.intl.string(ep.default.KQUuAZ),
                    }),
                ],
            }),
            (0, o.jsxs)("div", {
                className: iY.rf,
                children: [
                    w
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  0 === C.length
                                      ? (0, o.jsx)(A.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: eg.intl.string(ep.default.TbbzW5),
                                        })
                                      : (0, o.jsx)(iz.Z, {
                                            label: eg.intl.string(ep.default["29gr8j"]),
                                            placeholder: eg.intl.string(ep.default.twlOb6),
                                            options: C,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...g.targetIds],
                                            onSelectionChange: g.setTargetIds,
                                            disabled: g.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, o.jsx)(iB.f, {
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
                        : (0, o.jsxs)(iW.B, {
                              gap: 10,
                              children: [
                                  (0, o.jsx)("div", {
                                      className: iY.zV,
                                      children: g.targets.map((e) => {
                                          let t = g.targetProjects[e.projectId];
                                          return (0, o.jsxs)(
                                              "div",
                                              {
                                                  className: iY.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, o.jsx)(iV.A, { project: t, size: "header" })
                                                          : (0, o.jsx)("span", {
                                                                className: iY.Pz,
                                                                children: (0, o.jsx)(x.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: tj.A.colors.INTERACTIVE_ICON_DEFAULT,
                                                                }),
                                                            }),
                                                      (0, o.jsx)(A.E, {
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
                                  (0, o.jsx)(A.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: c.summary,
                                  }),
                              ],
                          }),
                    k
                        ? (0, o.jsxs)(iW.B, {
                              gap: 4,
                              children: [
                                  (0, o.jsx)(iK.S, {
                                      label:
                                          1 === (r = g.driftTargets).length
                                              ? eg.intl.formatToPlainString(ep.default.lOHlck, { name: r[0].name })
                                              : eg.intl.string(ep.default["6rbn4J"]),
                                      checked: g.publishAfterUpdate,
                                      disabled: g.sending,
                                      onChange: g.setPublishAfterUpdate,
                                  }),
                                  I
                                      ? (0, o.jsx)(A.E, {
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
                                        ? (0, o.jsx)(A.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: E,
                                          })
                                        : null,
                              ],
                          })
                        : g.canPublishTargets || w || null == E
                          ? null
                          : (0, o.jsx)(A.E, { variant: "body-xs/normal", color: "text-muted", children: E }),
                ],
            }),
            (0, o.jsxs)("div", {
                className: iX.qr,
                children: [
                    v
                        ? (0, o.jsx)(iH.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: w
                                  ? eg.intl.string(ep.default["h/6q4B"])
                                  : ((a = g.targets),
                                    eg.intl.string(1 === a.length ? ep.default.Yj0oT9 : ep.default.hGUZMk)),
                              disabled: g.sending,
                              onClick: () => y((e) => !e),
                          })
                        : null,
                    (0, o.jsx)("div", {
                        className: iX.zt,
                        children: (0, o.jsx)(j.$, {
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
    iQ = n(994500),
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
function i5(e, t) {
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
    [e2.rbe.GUILD_TEXT]: "text",
    [e2.rbe.GUILD_VOICE]: "voice",
    [e2.rbe.GUILD_CATEGORY]: "category",
    [e2.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [e2.rbe.GUILD_STAGE_VOICE]: "stage",
    [e2.rbe.GUILD_FORUM]: "forum",
    [e2.rbe.GUILD_MEDIA]: "media",
};
function i8(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = t6.A.getChannel(t)?.type) ? void 0 : i7[n];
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
        channel: [ep.default["9+dfPT"], ep.default.pGSJqE],
        role: [ep.default["2VkCoD"], ep.default.c8YlX8],
        user: [ep.default.GZIAxl, ep.default["4bptbQ"]],
        project: [ep.default.twlOb6, ep.default.twlOb6],
        server: [ep.default.ZWXDeI, ep.default.ZWXDeI],
    };
function at(e, t, n) {
    return "channel" === e && "category" === n
        ? eg.intl.string(t ? ep.default.PGwenO : ep.default["8sgO6Y"])
        : eg.intl.string(ae[e][+!!t]);
}
var an = n(658675),
    al = n(22231),
    ar = n(900797),
    ai = n(762026),
    aa = n(377626);
function as(e) {
    let { flow: t, play: n } = e;
    return (0, o.jsxs)("span", {
        className: aa.M3,
        "aria-hidden": !0,
        children: [
            (0, o.jsx)("span", { className: aa.n8 }),
            "gets" === t || "both" === t
                ? (0, o.jsx)("span", {
                      className: aa.xk,
                      children: (0, o.jsx)(nm.ChevronSmallLeftIcon, { size: "xxs", color: tj.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, o.jsx)("span", {
                      className: aa.WO,
                      children: (0, o.jsx)(nh.ChevronSmallRightIcon, { size: "xxs", color: tj.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, o.jsx)("span", { className: aa.xA, "data-flow": t }, n) : null,
        ],
    });
}
var ao = n(900276);
function au(e) {
    let { name: t, project: n } = e;
    return (0, o.jsxs)("div", {
        className: ao.yA,
        children: [
            null != n
                ? (0, o.jsx)(iV.A, { project: n, size: "header" })
                : (0, o.jsx)("div", {
                      className: ao.Pz,
                      children: (0, o.jsx)(x.AppsIcon, { size: "xxs", color: tj.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, o.jsx)(A.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function ac(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = u.useState(0);
    return (0, o.jsxs)("div", {
        className: ao.wx,
        role: "img",
        "aria-label": (0, ai.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, o.jsx)(au, { name: t, project: l }),
            (0, o.jsx)(as, { flow: i, play: a }),
            (0, o.jsx)(au, { name: n, project: r }),
        ],
    });
}
var ad = n(985965),
    af = n(831819);
function am(e) {
    let { link: t } = e;
    return (0, o.jsx)("div", {
        className: af.N,
        children: (0, o.jsxs)(iW.B, {
            gap: 4,
            children: [
                (0, o.jsx)(ac, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, o.jsx)(ad.A, { purpose: t.purpose }) : null,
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
          ? eg.intl.string(ep.default.ZZ641e)
          : eg.intl.string(1 === e.options.length ? ep.default["2g3gk9"] : ep.default.dkzChE);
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
    aC = n(136722),
    aS = n(778858),
    aN = n(808728),
    aE = n(696451),
    a_ = n(488926),
    aM = n(426035),
    aP = n(246338);
let aR = aC.kg(e2.xBc.VIEW_CHANNEL, e2.xBc.SEND_MESSAGES);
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
            options: u,
            placeholder: c,
            onQueryChange: d,
            matchSorterOptions: f,
        } = e,
        m = !0 === n.multi_select,
        h = l.map((e) => e.id);
    function p(e) {
        return i8(n.input ?? "channel", e, (e) => u.find((t) => t.value === e)?.label, l);
    }
    let g = {
        options: u,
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
    return (0, o.jsx)("div", {
        className: aT.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, o.jsx)(iz.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, o.jsx)(iz.Z, {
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
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: o } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, m.bG)(
                    [eJ.Ay],
                    () => {
                        let e = t ? eJ.Ay.getProject(l) : null;
                        return null == e ? null : (0, aM.ug)(e);
                    },
                    [l, t],
                )),
                u.useEffect(() => {
                    null == r || null == n || aE.Ay.isMember(r, n) || aS.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, m.bG)(
                    [aN.A, aE.Ay, eY.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eY.A.getGuild(r)?.safetyAlertsChannelId,
                            l = aN.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, aP.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && aE.Ay.isMember(r, n))
                            return a_.$3({ permission: aR, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? aC.BY;
                        return aC.X8(s, aR) ? null : a;
                    },
                    [r, n, t, i.channel_filter],
                )),
            d = u.useRef(null),
            f = u.useRef(!1);
        u.useEffect(() => {
            if (!f.current && !s && null != r) {
                if (null == d.current) {
                    if (a.length > 0) f.current = !0;
                    else if (null != c) {
                        var e;
                        ((d.current = c.id),
                            o(((e = []), i8("channel", [c.id], () => (0, iJ.m1)(c, r4.default, iQ.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), o([], r));
            }
        }, [c, s, r, o, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, o.jsx)(aL, {
              ...r,
              guildId: n,
              options: i,
              placeholder: at("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function aO(e) {
    let { guildId: t, ...n } = e,
        l = (0, aA.A)(t);
    return (0, o.jsx)(aL, { ...n, guildId: t, options: l, placeholder: at("role", !0 === n.question.multi_select) });
}
function aF(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, ak.A)(t);
    return (0, o.jsx)(aL, {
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
        i = u.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === i.length ? n : (0, o.jsx)(aL, { ...l, options: i, placeholder: at("project", !1) });
}
function aG(e) {
    let t = e.target;
    (0, lS.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function aU(e) {
    let { fallback: t, ...n } = e,
        l = (0, iM.z9)("ConjureClarificationEntityPicker"),
        r = u.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, o.jsx)(ay.Ay, { guild: e, size: ay.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, o.jsx)("div", {
              onFocus: aG,
              onMouseUp: aG,
              children: (0, o.jsx)(aL, { ...n, options: r, placeholder: at("server", !1) }),
          });
}
function a$(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, aI.Tj)(t, !0);
    if ("project" === l.question.input) return (0, o.jsx)(aq, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, o.jsx)(aU, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, o.jsx)(aD, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, o.jsx)(aO, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, o.jsx)(aF, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var az = n(87221),
    aB = n(771871),
    aW = n(26430),
    aK = n(173936),
    aH = n(95477),
    aV = n(490707),
    aX = n(907702);
function aY(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, n),
        [c, f] = u.useState(null),
        m = null != i && c === i;
    return a
        ? (0, o.jsxs)("span", {
              className: d()(aX.Gt, aX.b6),
              children: [
                  (0, o.jsx)(az.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, o.jsx)(A.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eg.intl.string(ep.default.lhgD88),
                  }),
              ],
          })
        : (0, o.jsx)("span", {
              className: d()(aX.Gt, { [aX.iP]: !m }),
              children:
                  null != i
                      ? (0, o.jsx)("img", {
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
            reachable: u,
            tabbable: c,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: p,
            onRemove: g,
        } = e,
        x = eg.intl.formatToPlainString(ep.default.JGjZMs, { answer: r.label });
    return (0, o.jsxs)("div", {
        className: d()(aX.Vs, { [aX.Q9]: a, [aX.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, o.jsxs)(nX.D, {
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
                "aria-label": eg.intl.formatToPlainString(ep.default.AQbxhf, { answer: r.label }),
                "aria-disabled": s,
                tabIndex: u && c ? 0 : -1,
                children: [
                    (0, o.jsxs)("span", {
                        className: aX.$_,
                        children: [
                            null != r.image
                                ? (0, o.jsx)(aY, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, o.jsx)("span", { className: aX.Gt }),
                            (0, o.jsx)("span", {
                                className: aX.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, o.jsx)(an.P, { checked: a, disabled: s })
                                    : (0, o.jsx)(aB.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, o.jsx)(A.E, {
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
                ? (0, o.jsx)("span", {
                      className: aX.B4,
                      children: (0, o.jsx)(nd.m, {
                          text: eg.intl.string(ep.default.HQEXJM),
                          children: (0, o.jsx)(nf.K, {
                              icon: lW.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: g,
                              disabled: s,
                              "aria-label": eg.intl.string(ep.default.HQEXJM),
                              tabIndex: u ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, o.jsx)("span", {
                        className: aX.B4,
                        children: (0, o.jsx)(nd.m, {
                            text: eg.intl.string(ep.default["4/eeDD"]),
                            children: (0, o.jsx)(nf.K, {
                                icon: aW.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => m(r),
                                "aria-label": x,
                                tabIndex: u && c ? 0 : -1,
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
        h = u.useRef(null),
        p = u.useRef(new Map()),
        [g, x] = u.useState(null),
        v = null != g && f.some((e) => e.id === g) ? g : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = u.useMemo(() => {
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
        j = u.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, lM.PK)(t, e.image.attachment_id))).then(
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
        y = u.useCallback(
            (e, t) => {
                let n = (f.findIndex((t) => t.id === e.id) + t + f.length) % f.length,
                    l = f[n];
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), c || r || a(l));
            },
            [r, c, a, f],
        );
    return (0, o.jsxs)("div", {
        className: aX.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, o.jsxs)("div", {
                      ref: h,
                      className: d()(aX.fF, "gallery" === m ? aX.nV : aX.nM, { [aX.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, o.jsx)(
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
                              ? (0, o.jsx)(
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
            (0, o.jsx)(aQ, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eg.intl.string(/\bicons?\b/i.test(n.question) ? ep.default.qU4WN6 : ep.default.cbMDDB),
            }),
        ],
    });
}
function aQ(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: i } = e,
        a = u.useRef(null),
        [s, c] = u.useState(!1),
        [d, f] = u.useState(""),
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
    return (0, o.jsxs)("div", {
        className: aX.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, o.jsxs)("div", {
                className: aX.QJ,
                children: [
                    (0, o.jsx)(j.$, {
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
                        : (0, o.jsx)(j.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: aK.LinkIcon,
                              text: eg.intl.string(ep.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, o.jsx)("input", {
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
                ? (0, o.jsxs)("div", {
                      className: aX.vG,
                      children: [
                          (0, o.jsx)("div", {
                              className: aX.Hs,
                              children: (0, o.jsx)(aH.k, {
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
                          (0, o.jsxs)("div", {
                              className: aX.gd,
                              children: [
                                  (0, o.jsx)(j.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eg.intl.string(ep.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, o.jsx)(iH.Q, {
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
                ? (0, o.jsx)(A.E, {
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
        s = u.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, o.jsxs)(nX.D, {
        className: d()(aT.uK, { [aT.ue]: l, [aT.h4]: !0 === a }),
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
                ? (0, o.jsx)("span", { className: aT.dy, children: (0, o.jsx)(an.P, { checked: a, disabled: l }) })
                : (0, o.jsx)("span", { className: aT.Gy, "aria-hidden": !0, children: n }),
            (0, o.jsxs)("span", {
                className: aT.qO,
                children: [
                    (0, o.jsx)("span", {
                        className: aT.l8,
                        children: (0, o.jsx)(A.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: aT.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, o.jsx)(A.E, {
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
                ? (0, o.jsx)(A.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: aT.rM,
                      children: eg.intl.string(ep.default.zku6r1),
                  })
                : null,
        ],
    });
}
function a1(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        u = !0 === n.multi_select;
    return ap(n)
        ? (0, o.jsx)(aJ, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, o.jsx)(o.Fragment, {
              children: n.options.map((e, t) =>
                  (0, o.jsx)(
                      a0,
                      {
                          option: e,
                          position: t + 1,
                          disabled: r,
                          selected: u ? l.includes(e.id) : void 0,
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
function a3(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: i,
            disabled: a,
            ownImage: s,
            ownSelected: u,
        } = e,
        c = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? eg.intl.string(ep.default.tE8qbz) : ax(n);
    return (0, o.jsxs)("div", {
        className: d()(aT.Ge, aT.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, o.jsx)(A.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: aT.aK,
                      children: f,
                  }),
            (0, o.jsx)(a1, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: aj(s, u),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && ap(n))
                ? null
                : (0, o.jsxs)("div", {
                      className: aT.Xy,
                      children: [
                          (0, o.jsx)("span", {
                              className: aT.Gy,
                              "aria-hidden": !0,
                              children: (0, o.jsx)(al.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, o.jsx)("span", { className: d()(aT.Pu, aT.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, o.jsx)("div", {
                      className: aT.$0,
                      children: (0, o.jsx)(iH.Q, {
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
function a5(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: i } = e,
        [a, s] = u.useState({}),
        [c, f] = u.useState({}),
        [h, p] = u.useState({}),
        [g, x] = u.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [v, b] = u.useState({}),
        { builds: y, linkFor: w } = (function (e, t, n) {
            let l = u.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = i1(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, i] = u.useState({}),
                a = u.useRef(new Set());
            u.useEffect(() => {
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
                [eJ.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, eJ.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: av,
                linkFor: u.useCallback(
                    (i) => {
                        let a = l[i],
                            o = null == a ? null : r[a.key],
                            u = n[i]?.[0]?.name,
                            c = s[e]?.name;
                        if (null == a || null == o || null == u || null == c) return null;
                        let d = a.caller === e,
                            f = s[a.caller],
                            m = {
                                caller: d ? c : u,
                                target: d ? u : c,
                                targetLive: o.live,
                                targetHasPreview: o.hasPreview,
                                callerHasPreview: null == f || (0, eU._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? o.flow,
                            purpose: (0, ai.xP)(h?.link_purpose ?? o.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, g),
        [k, I] = u.useState(!1),
        [C, S] = u.useState(0),
        [N, E] = u.useState(null),
        [_, M] = u.useState(null),
        [P, R] = u.useState(null),
        [T, L] = u.useState(!1),
        D = u.useRef(null),
        [O, F] = u.useState(null),
        q = u.useRef(null),
        G = u.useRef(0),
        U = null == r,
        $ = l.questions.length,
        z = Math.min(C, $ - 1),
        B = l.questions[z],
        [W, K] = u.useState({ id: B.id, expanded: !1 }),
        H = W.id === B.id && W.expanded,
        [V, X] = u.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        J = ap(B),
        Q = Z ? eg.intl.string(ep.default.tE8qbz) : ax(B),
        ee = Z
            ? (h[B.id] ?? a2)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : ag),
        et = (function (e, t, n) {
            let [l, r] = u.useState({}),
                [i, a] = u.useState({}),
                [s, o] = u.useState({}),
                c = eg.intl.string(ep.default.wTsP5l),
                d = u.useCallback((e) => l[e] ?? null, [l]),
                f = u.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : ab(t[e.id])),
                    [t, l, s],
                ),
                m = u.useCallback(
                    (e) => {
                        let t = l[e.id];
                        return null != t && !0 === s[e.id] ? { attachment: t.attachment, text: c } : void 0;
                    },
                    [c, l, s],
                ),
                h = u.useCallback(
                    (s, u) => {
                        let d = s.id,
                            m = !0 === s.multi_select,
                            h = l[d] ?? null;
                        if (u) return aj(h, f(s));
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
                                m ? o((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: g(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(s),
                            busy: i[d]?.busy ?? null,
                            error: i[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? o((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: g(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, lM.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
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
                                                error: { source: "upload", text: eg.intl.string(ep.default["kUw/b1"]) },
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
        en = et.imageFor(B.id),
        el = et.selectedFor(B),
        { text: er, phase: ei } = rw(B.question),
        ea = er === B.question,
        es = ea && V?.id === B.id && V.truncated;
    u.useLayoutEffect(() => {
        if (null == O || H || !ea) return;
        function e() {
            if (null == O) return;
            let e = O.scrollHeight > O.clientHeight + 1;
            X((t) => (t?.id === B.id && t.truncated === e ? t : { id: B.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(O), () => t.disconnect());
    }, [ea, O, B.id, H]);
    let eo = eg.intl.string(H ? eg.t.iTcuma : eg.t.dcl9MQ),
        eu = u.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = i5(t, n);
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
                    })(n, l, e, y, r);
            },
            [l, y, r, n],
        ),
        ec = u.useCallback(
            (e, t) => {
                G.current += 1;
                let n = G.current;
                (E({ direction: t, moves: n }),
                    M({ question: B, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    S(e));
            },
            [Y, en, el, B, ee],
        ),
        ed = u.useCallback(() => {
            let e = D.current,
                t = q.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    u.useLayoutEffect(() => {
        let e = D.current,
            t = q.current;
        if (null == e || null == t) return;
        ed();
        let n = new ResizeObserver(ed);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ed]);
    let ef = N?.moves;
    u.useEffect(() => {
        if (null == ef) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ef]);
    let em = u.useCallback(
            (e) => {
                let t = i3(l, e, z);
                null == t ? eu(e) : ec(t, t < z ? "back" : "forward");
            },
            [l, z, eu, ec],
        ),
        eh = u.useCallback(
            (e) => {
                if (U) return;
                let t = { ...a, [B.id]: e };
                (s(t), em(t));
            },
            [em, a, U, B.id],
        ),
        ex = u.useCallback(() => {
            U || 0 === z || ec(z - 1, "back");
        }, [U, z, ec]),
        ev = z > 0 && !U,
        eb = u.useCallback(
            (e) => {
                f((e) => ({ ...e, [B.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                J ? U || s((e) => ({ ...e, [B.id]: t })) : eh(t);
            },
            [U, J, B.id, eh],
        ),
        ej = u.useCallback(() => {
            (f((e) => ({ ...e, [B.id]: "" })), eh({ kind: "custom", text: eg.intl.string(ep.default.zxSq2q) }));
        }, [B.id, eh]),
        { multiPartFor: ey } = et,
        ew = u.useMemo(() => (Z ? i6(B, ee, Y, ey(B)) : null), [Y, Z, ey, B, ee]),
        ek = g[B.id] ?? a4,
        eA = w(B.id),
        eI = u.useMemo(() => {
            var e, t;
            let n;
            return null != B.input
                ? ((e = B.input),
                  (t = v[B.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: ek,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...ek.map((t) => {
                              let n = "channel" === e && "category" === t.channel_type ? "" : i9[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, ek, B.id, B.input]),
        eC = u.useCallback(
            (e, t) => {
                (x((t) => ({ ...t, [B.id]: e })), b((e) => ({ ...e, [B.id]: t })));
            },
            [B.id],
        ),
        eS = u.useCallback(() => I(!0), []),
        eN = u.useCallback(() => I(!1), []),
        eE = et.controlsFor(B, U),
        e_ = u.useMemo(() => {
            var e;
            let t;
            return (
                (e = a[B.id]),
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
                })(B, e))
                    ? null
                    : "" === Y.trim()
                      ? e?.kind === "multi"
                          ? t
                          : null
                      : "option" === t.kind
                        ? i6(B, [t.optionId], Y)
                        : i6(B, [], Y, t)
            );
        }, [a, Y, B]),
        eM = u.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, ew ?? e_, Y),
            [Y, ew, e_, eI],
        ),
        eP = u.useCallback(() => {
            null != eM && eh(eM);
        }, [eM, eh]),
        [eR, eT] = u.useState(!1),
        [eL, eD] = u.useState(!1);
    u.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eT(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eO = u.useCallback(() => {
            null != i && (eD(!0), setTimeout(i, 150));
        }, [i]),
        eF = eM ?? (null == eI && null == ew ? (a[B.id] ?? null) : null),
        eq = u.useMemo(
            () =>
                null == eF
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == i3(e, r, n) && "" === i5(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eF],
        ),
        eG = null != eq,
        e$ = (null != eF || eG) && !U,
        ez = z === $ - 1,
        eB = u.useCallback(() => {
            U || (null != eF ? eh(eF) : null != eq && (s(eq), em(eq)));
        }, [em, U, eF, eh, eq]),
        eW = u.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, lS.vq)(e.target, HTMLTextAreaElement) ||
                    (0, lS.vq)(e.target, HTMLInputElement) ||
                    ((!(0, lS.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ev
                            ? (e.preventDefault(), ex())
                            : "ArrowRight" === e.key && e$ && (e.preventDefault(), eB())));
            },
            [ev, e$, ex, eB],
        ),
        eK =
            J && !0 !== B.upload
                ? null
                : (0, o.jsxs)("div", {
                      className: aT.Xy,
                      children: [
                          (0, o.jsx)("span", {
                              className: aT.Gy,
                              "aria-hidden": !0,
                              children: (0, o.jsx)(al.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, o.jsx)(lR.y, {
                              value: Y,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  f((e) => ({ ...e, [B.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eP());
                              },
                              placeholder: eg.intl.string(i2(B) ? ep.default.yLN1x6 : ep.default["tOC+tn"]),
                              "aria-label": eg.intl.formatToPlainString(ep.default["4JeYPB"], { question: B.question }),
                              disabled: U,
                              rows: 1,
                              className: aT.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, o.jsxs)("section", {
        className: d()(aT.$O, { [aT.fI]: eR && !eL, [aT.Oh]: eL }),
        role: "dialog",
        "aria-label": B.question,
        "data-conjure-clarification": l.id,
        "data-state": U ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": k && !T ? "true" : void 0,
        "data-step": z,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, o.jsxs)("div", {
                className: aT.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, o.jsxs)("div", {
                        ref: D,
                        className: aT.wx,
                        children: [
                            (0, o.jsx)(A.E, {
                                ref: F,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(iX.TK, aT.R_, { [aT.TB]: "exit" === ei, [aT.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, o.jsx)("div", {
                                      className: iX.Q7,
                                      children: (0, o.jsx)(nd.m, {
                                          text: eo,
                                          children: (0, o.jsx)(nf.K, {
                                              icon: H ? ar.ChevronSmallUpIcon : ry.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => K({ id: B.id, expanded: !H }),
                                              "aria-label": eo,
                                              "aria-controls": `${B.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, o.jsx)(nX.D, {
                                      className: d()(iX.gb, iX.Q7),
                                      onClick: eO,
                                      "aria-label": eg.intl.string(ep.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, o.jsx)(rh.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, o.jsx)("div", {
                        className: aT.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, o.jsxs)("div", {
                            className: aT.I,
                            children: [
                                (0, o.jsxs)("div", {
                                    ref: q,
                                    className: aT.Ge,
                                    role: "group",
                                    "aria-labelledby": `${B.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == Q
                                            ? null
                                            : (0, o.jsx)(A.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: aT.aK,
                                                  children: Q,
                                              }),
                                        (0, o.jsx)(a1, {
                                            projectId: n,
                                            question: B,
                                            selected: ee,
                                            disabled: U,
                                            onPick: (e) =>
                                                Z
                                                    ? p((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [B.id]:
                                                                  ((n = t[B.id] ?? a2),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  B.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : eb(e),
                                            own: eE,
                                        }),
                                        null != B.input
                                            ? (0, o.jsx)(a$, {
                                                  projectId: n,
                                                  question: B,
                                                  value: ek,
                                                  disabled: U,
                                                  onChange: eC,
                                                  onFocus: eS,
                                                  onBlur: eN,
                                                  fallback: i4(B) ? null : eK,
                                              })
                                            : null,
                                        null != eA ? (0, o.jsx)(am, { link: eA, disabled: U }) : null,
                                        null != B.note
                                            ? (0, o.jsx)(A.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: aT.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        i4(B) ? eK : null,
                                        !0 === B.upload
                                            ? (0, o.jsx)("div", {
                                                  className: aT.$0,
                                                  children: (0, o.jsx)(iH.Q, {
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
                                    : (0, o.jsx)(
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
            $ > 1 || Z || J || null != B.input || !0 === B.optional || i2(B)
                ? (0, o.jsxs)("div", {
                      className: iX.qr,
                      children: [
                          (0, o.jsx)(A.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  $ > 1
                                      ? eg.intl.formatToPlainString(ep.default.yzYUjq, { index: z + 1, total: $ })
                                      : null,
                          }),
                          (0, o.jsxs)("div", {
                              className: iX.zt,
                              children: [
                                  ev
                                      ? (0, o.jsx)(iH.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eg.intl.string(ep.default.Pk5lfA),
                                            onClick: ex,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, o.jsx)(j.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? eg.intl.string(eg.t.geKm7t)
                                          : eg.intl.string(eG ? ep.default.ZcrbKz : ep.default.w1nRmT),
                                      disabled: !e$,
                                      onClick: eB,
                                      "data-conjure-clarification-next": !0,
                                      "data-submits": ez ? "true" : void 0,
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
    let [t, n] = u.useState(!1),
        [l, r] = u.useState(e);
    return (
        l !== e && (r(e), "connecting" !== e && n(!1)),
        u.useEffect(() => {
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
        ? (0, o.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: se.lm,
              children: (0, o.jsx)(rm.w, {
                  type: t.tone,
                  role: "critical" === t.tone ? "alert" : "status",
                  message: t.title,
                  action: null != r && n ? { text: r.label, onClick: () => l(r.prompt) } : void 0,
              }),
          })
        : (0, o.jsxs)("section", {
              "data-conjure-copy-bar": t.tone,
              role: "status",
              "aria-label": t.title,
              className: se.M0,
              children: [
                  (0, o.jsx)("span", {
                      className: se.Kk,
                      children: (0, o.jsx)(p.RefreshIcon, {
                          size: "md",
                          color: tj.A.colors.ICON_SUBTLE,
                          "aria-hidden": !0,
                      }),
                  }),
                  (0, o.jsxs)("div", {
                      className: se.Pf,
                      children: [
                          (0, o.jsx)(A.E, {
                              tag: "span",
                              variant: "body-sm/semibold",
                              color: "text-default",
                              children: t.title,
                          }),
                          null == t.subtitle
                              ? null
                              : (0, o.jsx)(A.E, {
                                    tag: "span",
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    children: t.subtitle,
                                }),
                      ],
                  }),
                  null != t.onCheckNow
                      ? (0, o.jsx)(j.$, {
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
let sn = !1;
var sl = n(557744),
    sr = n(223347),
    si = n(611599);
n(205816);
var sa = n(155718),
    ss = n(886094);
function so(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let su = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function sc(e) {
    let t = Object.hasOwn(su, e) ? su[e] : e;
    return Object.hasOwn(e2.xBc, t) ? e2.xBc[t] : null;
}
function sd(e) {
    return e.type === sa.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === sa.kc.USER || e.type === sa.kc.MESSAGE
          ? ""
          : "/";
}
let sf = new si.Vy("allowConjurePlanPermissions"),
    sm = new Map();
async function sh(e, t) {
    if (sm.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = eJ.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, eQ.Qq)(eJ.Ay.getIntegrationStatus(e)))
            try {
                await (0, tu.U1)(e);
            } catch (e) {
                sf.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eJ.Ay.getProject(e),
                r = l?.guild_id == null ? null : eY.A.getGuild(l.guild_id),
                i = eJ.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, eQ.Qq)(i)) return null;
            let a = aC.WQ(aC.iu(i?.approved_bot_permissions ?? "0"), aC.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = sc(t);
                    return null == n || aC.aI(n, e2.xBc.ADMINISTRATOR) || aC.X8(a, n) ? e : aC.WQ(e, n);
                }, aC.BY);
            return aC.aI(s, aC.BY) ? null : (0, aM.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tu.rj)(e, l);
            } catch (e) {
                sf.warn("Could not allow the plan permissions", e);
            }
    })();
    sm.set(e, n);
    try {
        return (await n, !0);
    } finally {
        sm.get(e) === n && sm.delete(e);
    }
}
var sp = n(890698),
    sg = n(27232),
    sx = n(505930);
let sv = [1, 2, 3, 4, 5];
n(786986);
var sb = n(693654);
function sj(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = u.useId(),
        a = u.useId();
    return (0, o.jsxs)("div", {
        className: sb.zm,
        children: [
            (0, o.jsx)(A.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, sp.wy)(t) }),
            (0, o.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: sb.uf,
                children: sv.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? sg.StarIcon : sx.StarOutlineIcon;
                    return (0, o.jsxs)(
                        "label",
                        {
                            className: sb.uK,
                            children: [
                                (0, o.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: sb.hF,
                                    "aria-label": (0, sp.MF)(t, e),
                                }),
                                (0, o.jsx)("span", {
                                    className: d()(sb.d4, { [sb.cO]: i }),
                                    children: (0, o.jsx)(s, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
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
function sy(e) {
    let { pending: t } = e,
        n = (0, sp.PM)(t),
        l = u.useId();
    return (0, o.jsxs)("section", {
        className: sb.Nr,
        "aria-labelledby": l,
        children: [
            (0, o.jsx)("div", {
                className: sb.X8,
                children: (0, o.jsx)(nd.m, {
                    text: eg.intl.string(eg.t.WAI6xu),
                    asContainer: !0,
                    children: (0, o.jsx)(nf.K, {
                        "aria-label": eg.intl.string(eg.t.WAI6xu),
                        icon: rh.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, o.jsxs)(iW.B, {
                gap: 12,
                children: [
                    (0, o.jsxs)(iW.B, {
                        gap: 4,
                        className: sb.wx,
                        children: [
                            (0, o.jsx)(k.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eg.intl.string(ep.default.GVLtfq),
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, o.jsxs)(iW.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, o.jsx)(
                                    sj,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, o.jsx)(iB.f, {
                        label: eg.intl.string(ep.default.d28g0o),
                        placeholder: eg.intl.string(ep.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, o.jsx)(iW.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, o.jsx)(j.$, {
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
var sw = n(525530),
    sk = n(688954);
function sA(e, t) {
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
        let o = s.secretRequest?.fields ?? [];
        if (0 === o.length || !(0, tS.BL)(s)) continue;
        let u = a;
        for (let e of (s.setupRequestCanceled
            ? l.set(s.render_id, "canceled")
            : u && null == n
              ? l.set(s.render_id, "pending")
              : u && null != n && o.every((e) => n.has(e.name))
                ? l.set(s.render_id, "received")
                : i
                  ? l.set(s.render_id, o.some((e) => r.has(e.name)) ? "superseded" : "inactive")
                  : l.set(s.render_id, "open"),
        o))
            r.add(e.name);
        ((i = !0), (a = !1));
    }
    return l;
}
function sI(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var sC = n(442331);
function sS(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eg.intl.string(ep.default.F2yVHg) };
}
var sN = n(512976),
    sE = n(661095);
let s_ = new Set(),
    sM = new Set();
function sP(e) {
    return (
        sM.add(e),
        () => {
            sM.delete(e);
        }
    );
}
function sR(e) {
    if (!s_.has(e)) for (let t of ((s_ = new Set([...s_, e])), sM)) t();
}
function sT() {
    return u.useSyncExternalStore(sP, () => s_);
}
function sL(e) {
    if ("assistant" !== e.role) return null;
    let t = sS(e.projectEvent);
    return null != t ? t : (0, tS.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function sD(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? sL(a) : null;
        if (null == a || null == s) continue;
        let o = s.keys ?? [];
        for (let e of ((r || (0 === o.length ? l : o.some((e) => n.has(e)))) && t.add(a.id), o)) n.add(e);
        ((l = !0), (r = r || 0 === o.length));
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
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != sL(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let sF = [];
function sq(e, t, n) {
    let l = sT(),
        r = (0, m.bG)([tC.A], () => null != n && sO(n, tC.A.getMessages(e), l), [e, n, l]),
        i = (0, m.bG)(
            [tC.A],
            () => null != n && tC.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, m.bG)([tC.A], () => null != n && sD(tC.A.getMessages(e)).has(n), [e, n]),
        summary: (0, m.yK)(
            [sC.A, t6.A],
            () => {
                var n;
                let l = sC.A.getSettings(e);
                return null == t || null == l
                    ? sF
                    : ((n = (e) => t6.A.getChannel(e)?.name ?? null),
                      (0, sN.f8)(t, l).flatMap((e) => {
                          let t = (0, sN.Fk)(e, l);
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
                                                      })(t.def, (0, sE.MQ)(l, t.def), n),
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
var sG = n(290798);
function sU(e, t) {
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
            let l = (0, sN.f8)(e, t);
            return l.length > 0 && 0 === (0, sN.C3)({ keys: l }, t, !0);
        })(n, t, r),
        s = e.canceled ? "canceled" : a ? "saved" : i ? "superseded" : "open";
    return {
        status: s,
        presentation: (0, sN.xn)(n, t),
        needed: "open" === s ? (0, sN.C3)(n, t, r) : 0,
        form: { kind: "settings", request: n, askId: l },
    };
}
let s$ = new Set();
function sz(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, lN.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, o.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, lb.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => sR(i) : void 0,
    });
}
var sB = n(694264);
function sW(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = u.useCallback(() => sz(t, n.form), [n, t]),
        i = eg.intl.string(ep.default.DLw3tf);
    return (0, o.jsxs)("section", {
        className: sB.M,
        "aria-label": i,
        children: [
            (0, o.jsxs)("div", {
                className: sB.P,
                children: [
                    (0, o.jsx)(A.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: i }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eg.intl.formatToPlainString(ep.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, o.jsx)(j.$, { variant: "primary", size: "sm", text: eg.intl.string(ep.default.OCzOAI), onClick: r }),
            (0, o.jsx)(nd.m, {
                text: eg.intl.string(ep.default["920tul"]),
                asContainer: !0,
                children: (0, o.jsx)(nf.K, {
                    "aria-label": eg.intl.string(ep.default["920tul"]),
                    icon: rh.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var sK = n(975571),
    sH = n(427123);
let sV = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var sX = n(874421),
    sY = n(932111),
    sZ = n(940874);
function sJ(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, sZ.tp)(e, t.id, n);
}
var sQ = n(404373),
    s0 = n(89222);
function s1(e) {
    return "" !== s0.A.getDraft(e).trim();
}
var s2 = n(29080);
function s4(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: o } = e,
        u = (0, rg.B4)(r),
        c = u.filter((e) => "message" === e.type).at(-1),
        d =
            !a &&
            null != c &&
            ((t = c.content),
            (n = t.trim()),
            (l = i.trim()),
            "" !== n && "" !== l && (n === l || (t.length >= 16e3 && l.startsWith(n))))
                ? c
                : null,
        f = u.filter((e) => e !== d),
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
        })({ hasAttachments: o, showsClosingMessage: h, endsOnStreamedMessage: (0, rg.Lf)(r) }),
    };
}
var s3 = n(62617);
function s5(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s6(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s7(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s8(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s9(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function oe(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ot(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function on(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ol(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function or(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = u.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, o.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((s5.asset = { kind: "illocon", width: 64, height: 64 }),
    (s6.asset = { kind: "illocon", width: 64, height: 64 }),
    (s7.asset = { kind: "illocon", width: 64, height: 64 }),
    (s8.asset = { kind: "illocon", width: 64, height: 64 }),
    (s9.asset = { kind: "illocon", width: 64, height: 64 }),
    (oe.asset = { kind: "illocon", width: 64, height: 64 }),
    (ot.asset = { kind: "illocon", width: 64, height: 64 }),
    (on.asset = { kind: "illocon", width: 64, height: 64 }),
    (ol.asset = { kind: "illocon", width: 64, height: 64 }),
    (or.asset = { kind: "illocon", width: 64, height: 64 }));
var oi = n(182368);
let oa = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    os = {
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
    oo = {
        snail: { Illocon: s5, tint: "var(--illo-yellow-40)" },
        goat: { Illocon: s6, tint: "var(--illo-orange-40)" },
        frog: { Illocon: s7, tint: "var(--illo-green-40)" },
        bunny: { Illocon: s8, tint: "var(--illo-pink-40)" },
        cat: { Illocon: s9, tint: "var(--illo-pink-40)" },
        caterpillar: { Illocon: oe, tint: "var(--illo-green-40)" },
        butterfly: { Illocon: ot, tint: "var(--illo-purple-40)" },
        dog: { Illocon: on, tint: "var(--illo-yellow-40)" },
        spider: { Illocon: ol, tint: "var(--illo-orange-40)" },
        bee: { Illocon: or, tint: "var(--illo-yellow-40)" },
        bot: { Illocon: oi.u, tint: "var(--illo-purple-40)" },
    };
function ou(e) {
    return { ...oo[e], name: eg.intl.string(os[e]()) };
}
function oc(e) {
    return oa.includes(e) ? ou(e) : void 0;
}
function od(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % oa.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, oa[(t + n) % oa.length]);
            }),
            l
        );
    })(e))
        t.set(n, ou(l));
    return t;
}
function of(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eg.intl.string(ep.default.KcFvbo);
}
function om(e) {
    let t = (0, rg.SY)(e.steps);
    return null != t ? (0, rg.WQ)(t) : of(e.task);
}
function oh(e) {
    let t = od(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? oc(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: of(e.task),
                      todoId: e.task.todoId,
                      line: om(e),
                  },
              ];
    });
}
function op(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        u = "running" === s.status,
        c = (0, rg.SY)(n.steps),
        d = u
            ? om(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(of(e));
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
                                  duration: (0, rj.MB)(e.durationMs),
                              });
                          return eg.intl.formatToPlainString(ep.default.nmI9Uh, { task: t });
                      default:
                          return eg.intl.formatToPlainString(ep.default.nmI9Uh, { task: t });
                  }
              })(s),
        f = u ? c : void 0,
        m =
            s.detail.length > 0 ||
            n.steps.some((e) => {
                var t;
                return e !== f || (t = e).detail.length > 0 || t.screenshots.length > 0 || t.attachments.length > 0;
            })
                ? (0, o.jsxs)(o.Fragment, {
                      children: [
                          n.steps.length > 0
                              ? (0, o.jsx)("ol", {
                                    className: rk.dO,
                                    children: n.steps.map((e) =>
                                        (0, o.jsx)(ii, { projectId: t, node: e, active: u && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, o.jsx)(
                                  "div",
                                  {
                                      className: rk.iq,
                                      children: (0, o.jsx)(il, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, o.jsx)(rA, {
        glyph: (0, o.jsx)(rv.u, {
            asset: (0, o.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: of(s),
            position: "left",
            children: (0, o.jsx)("span", {
                className: rk.nC,
                children: (0, o.jsx)(l, { size: 24, alt: "", ariaHidden: !0 }),
            }),
        }),
        line: d,
        live: u,
        settled: !u,
        tint: r,
        detail: m,
        connected: !0,
        connectsDown: a,
    });
}
var og = n(998445),
    ox = n(643210),
    ov = n(648127),
    ob = n(372795),
    oj = n(163897);
let oy = "conjure-browser-viewer";
function ow(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, m.yK)(
            [ox.A],
            () =>
                n.flatMap((e) => {
                    let n = ox.A.getTab(t, e);
                    return null == n ? [] : [n];
                }),
            [t, n],
        );
    if (0 === l.length) return null;
    let r = l.map((e) => {
        let { session: t } = e;
        return t.id;
    });
    return (0, o.jsx)("ul", {
        className: oj.kR,
        "aria-label": eg.intl.string(ep.default.Uvkr1G),
        children: l.map((e) =>
            (0, o.jsx)("li", { children: (0, o.jsx)(ok, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function ok(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [i, a] = (function () {
            let [e, t] = u.useState(null),
                [n, l] = u.useState(!1);
            return (
                u.useEffect(() => {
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
        s = (0, lN.Ry)(oy),
        [c, f] = u.useState(!1),
        m = u.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, ov.i)(l.session);
    return (0, o.jsxs)(nX.D, {
        innerRef: i,
        className: d()(oj.Nr, h && oj.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, lN.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, o.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: oy },
                )
            );
        },
        "aria-label": eg.intl.formatToPlainString(ep.default.G3a822, { title: p }),
        children: [
            (0, o.jsxs)("div", {
                className: oj.Gt,
                children: [
                    (0, o.jsx)(ob.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: oj.Ji,
                        "aria-label": eg.intl.formatToPlainString(ep.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, o.jsx)("div", {
                              className: oj.qf,
                              children: (0, o.jsx)(og.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, o.jsx)("div", {
                              className: oj.HS,
                              children: (0, o.jsx)(A.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eg.intl.string(ep.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, o.jsxs)("span", {
                className: oj.pG,
                children: [
                    (0, o.jsx)("span", { className: d()(oj.W9, h && oj.oM) }),
                    (0, o.jsx)(A.E, {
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
var oA = n(268409);
let oI = new WeakMap(),
    oC = new WeakMap();
function oS(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        i = u.useMemo(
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
                    let t = oI.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = oC.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), oC.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (oI.set(e, n), n);
                })(tC.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, o.jsx)("li", { className: oA.h, children: (0, o.jsx)(ow, { projectId: t, sessionIds: a }) });
}
var oN = n(413334);
function oE(e) {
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
                [s, o] = u.useState(null),
                c = a ?? s,
                d = u.useRef(!1),
                [f, h] = u.useState(!1),
                [p, g] = u.useState(null),
                x = n && null == c,
                v = u.useCallback(async () => {
                    if (null != l && !d.current) {
                        ((d.current = !0), h(!0), g(null));
                        try {
                            await (0, tu.r)(e);
                        } catch {
                            ((d.current = !1), h(!1));
                            let e = eg.intl.string(ep.default["xSbZZ/"]);
                            (g(e), nV.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            nV.O.announce(eg.intl.string(ep.default["3uwqln"]), "polite"),
                            l(eg.intl.string(ep.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = u.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        o("declined"),
                        nV.O.announce(eg.intl.string(ep.default["7xEld5"]), "polite"),
                        l(eg.intl.string(ep.default.peWVwI)));
                }, [l]);
            return {
                answer: c,
                actions: x && r && null != l ? { allow: v, decline: b, pending: f } : null,
                ownerOnly: x && !r,
                error: x ? p : null,
            };
        })(t, n, l, r),
        d = u.useRef(null),
        f = u.useRef(!1);
    u.useEffect(() => {
        null != i && f.current && d.current?.focus();
    }, [i]);
    let h = null;
    return (
        "allowed" === i
            ? (h = eg.intl.string(ep.default["3uwqln"]))
            : "declined" === i
              ? (h = eg.intl.string(ep.default["7xEld5"]))
              : s && (h = eg.intl.string(ep.default.h9mXYY)),
        (0, o.jsx)(ih, {
            title: eg.intl.string(ep.default["6dsBR+"]),
            children: (0, o.jsx)("div", {
                className: oN.r,
                children: (0, o.jsxs)(iW.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, o.jsx)(A.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, o.jsx)(A.E, { variant: "body-sm/normal", children: eg.intl.string(ep.default.VKVKOD) }),
                        (0, o.jsx)(A.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eg.intl.string(ep.default["/dd3Tc"]),
                        }),
                        null != a
                            ? (0, o.jsxs)(iW.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, o.jsx)(j.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eg.intl.string(ep.default.O3neW5),
                                          loading: a.pending,
                                          disabled: a.pending,
                                          onClick: async () => {
                                              ((f.current = !0), await a.allow());
                                          },
                                      }),
                                      (0, o.jsx)(j.$, {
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
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: c,
                              })
                            : null,
                        null != h
                            ? (0, o.jsx)("div", {
                                  ref: d,
                                  tabIndex: -1,
                                  children: (0, o.jsx)(A.E, {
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
var o_ = n(469393);
function oM(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eP.lG)(t.authored_at);
    return (0, o.jsx)(ih, {
        title: eg.intl.string(ep.default["t+b0rz"]),
        children: (0, o.jsxs)("div", {
            className: o_.r,
            children: [
                (0, o.jsxs)("div", {
                    className: o_.z,
                    children: [
                        (0, o.jsx)(A.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, o.jsx)(j.$, {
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
var oP = n(288610);
function oR(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let oT = ["command", "user_command", "message_command", "message"],
    oL = new Set([sa.kc.CHAT, sa.kc.USER, sa.kc.MESSAGE]);
function oD(e) {
    return e.type ?? sa.kc.CHAT;
}
function oO(e) {
    return oL.has(oD(e));
}
function oF(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function oq(e, t) {
    let n = oT.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !oF(e)), ...n.filter(oF)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || oF(r) || l.push(r);
    }
    return oT.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function oG(e, t, n) {
    let l = e.bot?.example_exchanges ?? [],
        r = { kind: "event", user: "", bot: n.event };
    if ("events" === t) {
        let e = l.slice(0, 3).map((e) => {
            let { bot: t } = e;
            return "" !== t.trim() ? { ...r, bot: t } : r;
        });
        return e.length > 0 ? e : [r];
    }
    let i = l.flatMap((e) => {
            let { user: n, bot: l } = e;
            return "" === n.trim()
                ? []
                : [
                      {
                          kind: "messages" !== t && n.trimStart().startsWith("/") ? "command" : "message",
                          user: n,
                          bot: l,
                      },
                  ];
        }),
        a = { kind: "message", user: n.message, bot: n.reply };
    if ("messages" === t && 0 === i.length) return [a];
    let s = e.commands.filter(oO).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (oD(e)) {
                    case sa.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case sa.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        o = "messages" === t ? [] : s.filter(oF),
        u = i.length > 0 ? oq([...i, ...o], !0) : oq("both" === t ? [...s, a] : s, !1);
    return u.length > 0 ? u : [r];
}
var oU = n(595198),
    o$ = n.n(oU);
let oz = {
        [eU.q7.APP_CHANNEL]: ep.default["3/aHX6"],
        [eU.q7.VOICE_CHANNEL]: ep.default["3/aHX6"],
        [eU.q7.ACTIVITY]: ep.default["3/aHX6"],
        [eU.q7.OVERLAY]: ep.default["rPpf5/"],
        [eU.q7.PROFILE_WIDGET]: null,
        [eU.q7.AUTOMOD]: null,
        [eU.q7.BOT]: null,
        [eU.q7.APPLICATION_COMMANDS]: null,
    },
    oB = [eU.q7.ACTIVITY, eU.q7.APP_CHANNEL, eU.q7.VOICE_CHANNEL, eU.q7.OVERLAY];
function oW(e) {
    return oB.find((t) => oR(e, t)) ?? null;
}
var oK = n(358652);
let oH = 1920 / 1018;
function oV(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let oX = oV(24, 1018),
    oY = oV(24, 1920);
function oZ(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var oJ = n(90947),
    oQ = (((a = {}).IMAGE = "image"), a),
    o0 = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    o1 = n(142288),
    o2 = n(773669);
let o4 = [],
    o3 = {},
    o5 = {};
function o6(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function o7(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: oQ.IMAGE,
        visibility: o0.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var o8 = n(127258),
    o9 = n(803306),
    ue = n(587895),
    ut = n(432005),
    un = n(963852),
    ul = n(95701),
    ur = n(619019);
let ui = new ul.nA({ id: "1337", guild_id: "1337", type: e2.rbe.GUILD_TEXT, name: "preview" });
function ua(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, m.bG)([r4.default], () => r4.default.getUser(e), [e]);
    return (
        u.useEffect(() => {
            r && i?.username !== t && (0, o9.nj)(new ur.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let us = /^@\S+/,
    uo = /\s*\(Preview\)$/i,
    uu = /^[\p{L}\p{N}\p{M}_-]/u,
    uc = [ep.default["3eTjcV"], ep.default.l3j5nS];
var ud = n(97808),
    uf = n(486020),
    um = n(46054),
    uh = n(200700);
let up = {
        alert: { label: () => eg.intl.string(ep.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eg.intl.string(ep.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eg.intl.string(ep.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eg.intl.string(ep.default.RGzFNK), blockedStyle: !1 },
    },
    ug = {
        blocked: { label: () => eg.intl.string(ep.default.YdnZ8q), tone: "red" },
        alert: { label: () => eg.intl.string(ep.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eg.intl.string(ep.default.RGzFNK), tone: "green" },
    },
    ux = ["blocked", "alert", "allowed"],
    uv = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function ub(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eg.intl.formatToPlainString(eg.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, uh.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? eg.intl.formatToPlainString(eg.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? eg.intl.formatToPlainString(eg.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? eg.intl.formatToPlainString(eg.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? eg.intl.formatToPlainString(eg.t.opVZ9q, { mins: n / 60 })
                                      : eg.intl.formatToPlainString(eg.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var uj = n(984097),
    uy = n(13673);
let uw = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function uk(e) {
    let { example: t } = e,
        n = ub(t);
    return null == n
        ? null
        : (0, o.jsx)(A.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let uA = ["glazedgamer", "sprinkles", "donutking"];
function uI(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = up[n.outcome];
    return (0, o.jsxs)("li", {
        className: d()(uj.nM, { [d()(uj.HV, uy.DX)]: a }),
        children: [
            (0, o.jsx)(tw.A, { children: `${i()}: ` }),
            (0, o.jsx)("span", {
                className: uj.my,
                children: (0, o.jsx)(ud.eu, {
                    src: (0, uf.AE)(void 0, void 0),
                    size: r1._3.SIZE_24,
                    "aria-label": eg.intl.string(ep.default["1yI0xV"]),
                }),
            }),
            (0, o.jsxs)("div", {
                className: uj.fw,
                children: [
                    (0, o.jsx)(A.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), um.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, o.jsx)(uk, { example: n }) : null,
                ],
            }),
        ],
    });
}
function uC(e) {
    let { group: t, firstIndex: n } = e,
        l = u.useId(),
        r = ug[t.section],
        i = new Set(t.examples.map(ub)),
        a = 1 === i.size ? t.examples.map(ub)[0] : null;
    return (0, o.jsxs)("div", {
        className: uj.UO,
        children: [
            (0, o.jsxs)("div", {
                className: uj.RZ,
                children: [
                    (0, o.jsx)(A.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: uw[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != a
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  (0, o.jsx)(A.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: uj.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, o.jsx)(A.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: a,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, o.jsx)("ul", {
                className: uj.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, o.jsx)(uI, { example: e, username: uA[(n + t) % uA.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function uS(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            ux
                .map((e) => ({ section: e, examples: t.filter((t) => uv[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, o.jsxs)("div", {
        className: uj.Nr,
        children: [
            "" !== r
                ? (0, o.jsx)("div", {
                      className: uj.hk,
                      children: (0, o.jsx)(A.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, o.jsx)(
                    uC,
                    {
                        group: e,
                        firstIndex: l.slice(0, t).reduce((e, t) => {
                            let { examples: n } = t;
                            return e + n.length;
                        }, 0),
                    },
                    e.section,
                ),
            ),
        ],
    });
}
var uN = n(276293),
    uE = n(460905),
    u_ = n(110384),
    uM = n(365199),
    uP = n(633018),
    uR = n(763754),
    uT = n(267508),
    uL = n(20851),
    uD = n(692508),
    uO = n(798819);
function uF(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, o.jsxs)("div", {
        className: d()(uO.item, uO.labelContainer, uO.colorDefault, {
            [uO.focused]: !0 === t.highlighted,
            [uO.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, o.jsx)("div", {
                      className: uO.iconContainerLeft,
                      children: (0, o.jsx)(n, { color: "currentColor", className: uO.icon }),
                  })
                : null,
            (0, o.jsx)("div", { className: d()(uO.label, uD.Gy), children: t.label }),
            null != l
                ? (0, o.jsx)("div", {
                      className: uO.iconContainer,
                      children: (0, o.jsx)(l, { color: "currentColor", className: uO.icon }),
                  })
                : null,
        ],
    });
}
function uq(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = u.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, o.jsx)("img", { src: l, alt: "", className: d()(t, uD.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eg.intl.string(eg.t["5IEsGx"]), icon: u_.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eg.intl.string(eg.t.LYju5J), muted: !0 };
    return (0, o.jsx)("div", {
        className: d()(uO.menu, uD.MK),
        "aria-hidden": !0,
        children: (0, o.jsxs)("div", {
            className: uO.scroller,
            children: [
                (0, o.jsx)(uF, { item: i }),
                (0, o.jsx)("div", { className: uO.separator }),
                (0, o.jsx)(uF, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function uG() {}
function uU(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        h,
        p,
        { projectId: g, exchanges: x } = e,
        {
            items: v,
            botIcon: b,
            appIconSrc: j,
        } = ((t = (0, m.bG)([r4.default], () => r4.default.getCurrentUser())),
        (n = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(g))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, m.bG)([ue.A], () => ue.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eg.intl.string(ep.default.JEYq8M)),
        (a = (0, m.bG)([r4.default], () => (null != l ? r4.default.getUser(l) : void 0), [l])),
        (c = ua("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (h = ua("31338", eg.intl.string(ep.default["9iAOsw"]), { discriminator: "0003" })),
        (p = ua("31339", (0, r3.mG)(t) ?? "", { enabled: null != t })),
        {
            items: u.useMemo(
                () =>
                    null == t || null == p || null == f || null == h
                        ? []
                        : (function (e, t, n, l) {
                              var r, i;
                              let { bot: a, currentUser: s, viewer: o, member: u } = t,
                                  c = [];
                              function d(e, t) {
                                  let {
                                          interactionName: n,
                                          messageType: l,
                                          menu: r,
                                      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                      i = String(c.length + 1),
                                      a = (0, ut.rh)({
                                          ...(0, un.Ay)({
                                              channelId: ui.id,
                                              content: e,
                                              author: t,
                                              type: l ?? e2.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: e2.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: o8.G.APPLICATION_COMMAND,
                                                        user: (0, un.Vi)(s),
                                                    },
                                                }
                                              : {}),
                                      });
                                  c.push({ key: i, record: a, isCommandReply: null != n, menu: r });
                              }
                              for (let t of e)
                                  switch (t.kind) {
                                      case "command":
                                          d(t.bot, a, {
                                              interactionName: t.user.trim().replace(/^\//, "").split(/\s+/)[0] ?? "",
                                              messageType: e2.lAJ.CHAT_INPUT_COMMAND,
                                          });
                                          break;
                                      case "user_command":
                                      case "message_command": {
                                          let e = "user_command" === t.kind;
                                          (d(e ? n.memberMessage : n.targetMessage, e ? u : s, {
                                              menu: { target: e ? "user" : "message", commandName: t.user },
                                          }),
                                              d(t.bot, a, {
                                                  interactionName: t.user,
                                                  messageType: e2.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(
                                              (function (e, t, n) {
                                                  let l = e.trim();
                                                  if (!l.startsWith("@")) return l;
                                                  let r = l.slice(1),
                                                      i = r.toLowerCase();
                                                  for (let e of [t.username, t.username.replace(uo, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!uu.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(us, `<@${t.id}>`);
                                              })(t.user, a, l),
                                              s,
                                          ),
                                              d(((r = t.bot), r.includes("<@") ? r : `<@${o.id}> ${r}`), a));
                                          break;
                                      case "event":
                                          d(((i = t.bot), i.split(`@${u.username}`).join(`<@${u.id}>`)), a);
                                  }
                              return c;
                          })(
                              x,
                              { bot: f, currentUser: t, viewer: p, member: h },
                              {
                                  targetMessage: eg.intl.string(ep.default["y+QYes"]),
                                  memberMessage: eg.intl.string(ep.default.BUTRDc),
                              },
                              i,
                          ),
                [x, f, i, t, p, h],
            ),
            botIcon: r,
            appIconSrc: r ?? f?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let y = ui.name;
    return (0, o.jsxs)("div", {
        className: uD.Ix,
        children: [
            (0, o.jsxs)("div", {
                className: uD.ZO,
                "aria-hidden": !0,
                children: [
                    (0, o.jsx)(uN.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, o.jsx)(A.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, o.jsx)("ol", {
                className: d()(uD.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, o.jsxs)(
                        "li",
                        {
                            className: null != r ? uD.Rz : void 0,
                            children: [
                                (0, o.jsx)(uL.A, {
                                    message: n,
                                    channel: ui,
                                    author: (0, uR.FT)(n.author, ui),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, o.jsx)(uT.A, { message: n, channel: ui }) : void 0,
                                    usernameClassName: r?.target === "user" ? uD.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, o.jsx)("div", {
                                          className: uD.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, o.jsxs)(rM.Ay, {
                                              children: [
                                                  (0, o.jsx)(rM.qv, {
                                                      label: eg.intl.string(eg.t.lfIHs4),
                                                      icon: uE.ReactionIcon,
                                                      onClick: uG,
                                                  }),
                                                  (0, o.jsx)(rM.qv, {
                                                      label: eg.intl.string(eg.t["5IEsGx"]),
                                                      icon: u_.ArrowAngleLeftUpIcon,
                                                      onClick: uG,
                                                  }),
                                                  (0, o.jsx)(rM.qv, {
                                                      label: eg.intl.string(eg.t["UKOtz+"]),
                                                      icon: uM.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: uG,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, o.jsx)("div", {
                                          className: "user" === r.target ? uD.ET : uD.je,
                                          inert: !0,
                                          children: (0, o.jsx)(uq, {
                                              target: r.target,
                                              commandName: r.commandName,
                                              appIconSrc: j,
                                          }),
                                      })
                                    : null,
                            ],
                        },
                        t,
                    );
                }),
            }),
            (0, o.jsxs)("div", {
                className: uD.DA,
                "aria-hidden": !0,
                children: [
                    (0, o.jsx)(uP.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: eg.intl.formatToPlainString(eg.t["8lzR/R"], { channel: `#${y}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var u$ = n(332173);
function uz(e) {
    let { name: t } = e;
    return (0, o.jsxs)(u$.A, { children: ["/", t] });
}
function uB(e) {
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
            u.useMemo(
                () =>
                    (function (e) {
                        if (0 === e.length) return null;
                        let t = [...e].sort((e, t) => t.length - e.length).map(o$());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, o.jsx)(uz, { name: e.name }, e.start) : e.text));
}
n(827669);
var uW = n(757789),
    uK = n(26137),
    uH = n(231483),
    uV = n(558393);
let uX = { frame: ep.default.Z2bt4u, bot: ep.default.EbvC13, commands: ep.default.EbvC13, automod: ep.default.tiMvei },
    uY = {
        user_widget: { server: ep.default.VlI3et, personal: ep.default.njJ4YL },
        overlay_widget: { server: ep.default.nUcjJ1, personal: ep.default.RDpKqP },
    };
function uZ(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var uJ = n(573634);
let uQ = {
    frame: n1.GameControllerIcon,
    overlay_widget: uW.WindowTopIcon,
    user_widget: uK.UserCircleIcon,
    bot: n2.RobotIcon,
    commands: n2.RobotIcon,
    automod: uH.ShieldIcon,
};
function u0(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, o.jsxs)("div", {
        className: d()(uJ.e7, l),
        children: [(0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function u1(e) {
    let { labels: t } = e;
    return (0, o.jsx)("ul", {
        className: uJ.Ip,
        children: t.map((e) =>
            (0, o.jsx)(
                "li",
                {
                    className: uJ.jw,
                    children: (0, o.jsx)(A.E, {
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
function u2(e) {
    let { name: t, description: n } = e;
    return (0, o.jsxs)("li", {
        className: uJ.lj,
        children: [
            (0, o.jsx)("span", {
                className: d()(uJ.Vo, uJ.G),
                children: (0, o.jsx)(x.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, o.jsxs)("div", {
                className: uJ.aV,
                children: [
                    (0, o.jsx)(A.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function u4(e) {
    let { commands: t } = e;
    return (0, o.jsx)("ul", {
        className: uJ.wZ,
        children: t.map((e, t) => {
            let n = sd(e),
                l = e.description?.trim() ?? "";
            return (0, o.jsx)(
                "li",
                {
                    children: (0, o.jsxs)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, o.jsx)(uz, { name: e.name })
                                : (0, o.jsx)(u$.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function u3(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, o.jsx)("ul", {
        className: uJ.p_,
        children: t.map((e, t) =>
            (0, o.jsx)(
                "li",
                {
                    className: uJ.Aw,
                    children: (0, o.jsx)(A.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, o.jsx)(uB, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function u5(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uZ(t) ? x.AppsIcon : uQ[t.kind],
        u = (function (e, t) {
            if (uZ(e)) return eg.intl.string(ep.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = uY[e.kind];
                return eg.intl.string(t ? n.server : n.personal);
            }
            return eg.intl.string(uX[e.kind]);
        })(t, n),
        c = n && t.kind in uY ? eg.intl.string(ep.default.UXJCSG) : null;
    return (0, o.jsxs)("section", {
        className: uJ.s9,
        "aria-label": u,
        children: [
            (0, o.jsxs)("div", {
                className: uJ.JQ,
                children: [
                    (0, o.jsx)("span", {
                        className: uJ.Vo,
                        children: (0, o.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, o.jsx)(A.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: u }),
                ],
            }),
            null != c ? (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, o.jsx)("div", { className: uJ.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, o.jsx)(A.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, o.jsx)(uB, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, o.jsx)(u3, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, o.jsx)("div", { className: uJ.PG, children: i }) : null,
        ],
    });
}
function u6(e) {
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
                                let n = t.map(o$()).join("|");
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
    return (0, o.jsxs)("div", {
        className: uJ.aN,
        children: [
            (0, o.jsxs)("div", {
                className: uJ.Lv,
                children: [(0, o.jsx)(k.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, o.jsxs)(
                    u.Fragment,
                    {
                        children: [
                            (0, o.jsx)("div", { className: uJ.yF, role: "separator" }),
                            (0, o.jsx)(u5, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? uV.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ep.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = sc(e)) ? (0, ss.A)(t, r) : so(e);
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
                                                  return (0, o.jsx)(
                                                      u0,
                                                      { caption: n, children: (0, o.jsx)(u1, { labels: l }) },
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
                                                        if (t.surfaces.includes(eU.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: (0, oK.A)(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eU.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eU.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, o.jsx)(
                                                                u0,
                                                                {
                                                                    className: uJ.Iw,
                                                                    caption: eg.intl.formatToPlainString(
                                                                        ep.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, o.jsx)("ul", {
                                                                        className: uJ.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, o.jsx)(
                                                                                u2,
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
                                                                (0, o.jsx)(
                                                                    u0,
                                                                    {
                                                                        caption: eg.intl.string(ep.default.MY6UGJ),
                                                                        children: (0, o.jsx)(u1, { labels: r }),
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
                                                          (0, o.jsx)(
                                                              u0,
                                                              {
                                                                  caption: eg.intl.string(eg.t["0hKkS+"]),
                                                                  children: (0, o.jsx)(u4, { commands: e.commands }),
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
var u7 = n(633075),
    u8 = n(268925),
    u9 = n(27399);
function ce(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()),
        r = u.useMemo(() => new u7.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, o.jsx)("div", {
              className: u9.H,
              children: (0, o.jsx)(u8.A, {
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
var ct = n(443863);
function cn(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: oV(i.width * t, 1920), height: oV(i.height * t, 1018) });
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(nb, { projectId: n }),
            (0, o.jsx)("div", {
                className: ct.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": oX,
                    "--custom-conjure-plan-overlay-widget-end": oY,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, o.jsx)("img", { src: l, alt: r, className: ct.M7, onError: a }),
            }),
        ],
    });
}
function cl(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, lM.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rC.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rG.B0)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function cr(e) {
    return new Promise((t) => setTimeout(t, e));
}
function ci(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: i } = e,
        a = u.useRef(null);
    return (
        u.useEffect(() => {
            let e = a.current;
            if (null == e) return;
            let t = !1,
                n = [];
            return (
                !(async function (e) {
                    (await (async function (e) {
                        let t = Date.now() + 3e3;
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await cr(50);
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
        (0, o.jsx)("div", {
            ref: a,
            className: d()(ct.nj, ct.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(oH) },
            children: (0, o.jsx)(cn, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function ca(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, r);
    return a
        ? null
        : (0, o.jsx)(nX.D, {
              className: ct.xX,
              onClick: () => cl(t, [{ id: r, alt: l }], 0),
              "aria-label": eg.intl.string(ep.default.TvAPIm),
              children: null == i ? null : (0, o.jsx)("img", { src: i, alt: l, className: ct.sN, onError: s }),
          });
}
function cs(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, r),
        [c, f] = u.useState(!1),
        [h, p] = u.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, m.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
                [r, i] = u.useState(0),
                [a, s] = u.useState(!1),
                o = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            u.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % uc.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let d = u.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = u.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: uc.map((e) => eg.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || h }),
        b = eg.intl.string(ep.default.mjryK4),
        j = eg.intl.string(ep.default["rPpf5/"]),
        { generateImage: y } = (0, oP.R)({
            renderComponent: (e) =>
                null == i ? null : (0, o.jsx)(ci, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, o.jsxs)("div", {
              className: ct.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, o.jsx)(nX.D, {
                      className: d()(ct.xX, ct.nj, { [ct.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(oH) },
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
                              let o = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), cr(8e3)]);
                                      null != e && (o = URL.createObjectURL(e));
                                  } catch {}
                              let u = o;
                              (0, rC.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rG.B0)(n, l) },
                                      ...(null == u ? [] : [{ type: "IMAGE", url: u, alt: i }]),
                                  ],
                                  startingIndex: null == u ? 0 : a,
                                  shouldHideMediaOptions: !0,
                                  location: "ConjureChat",
                                  onClose: null == u ? void 0 : () => URL.revokeObjectURL(u),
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
                                ? (0, o.jsx)("img", { src: i, alt: b, className: ct.Ac, onError: s })
                                : (0, o.jsx)(cn, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, o.jsx)("div", {
                      className: ct._4,
                      role: "group",
                      "aria-label": eg.intl.string(ep.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, o.jsx)(
                              nX.D,
                              {
                                  className: d()(ct.c, { [ct.Cw]: g === t }),
                                  "aria-pressed": g === t,
                                  onClick: () => v(t),
                                  children: (0, o.jsx)(A.E, {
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
function co(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, n);
    return a
        ? null
        : (0, o.jsx)("li", {
              children: (0, o.jsx)(nX.D, {
                  className: ct.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, o.jsx)("img", { src: i, alt: "", className: ct.rA, onError: s }),
              }),
          });
}
function cu(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eg.intl.formatToPlainString(ep.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, o.jsx)("section", {
              className: ct.Op,
              children: (0, o.jsxs)("div", {
                  className: ct.uW,
                  children: [
                      (0, o.jsx)(A.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eg.intl.string(ep.default.ubBJcy),
                      }),
                      (0, o.jsx)("ul", {
                          className: ct.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, o.jsx)(co, { projectId: t, id: r, alt: i, onOpen: () => cl(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function cc(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        f,
        h,
        { projectId: p, proposal: g, version: x, onApprove: v } = e,
        [b, y] = u.useState(!1),
        w = u.useRef(!1),
        k = u.useRef(!1),
        I = u.useRef(!0);
    u.useEffect(
        () => (
            (I.current = !0),
            () => {
                I.current = !1;
            }
        ),
        [],
    );
    let C = null != v;
    (u.useEffect(() => {
        C || ((k.current = !1), (w.current = !1), y(!1));
    }, [C]),
        u.useEffect(() => {
            ((k.current = !1), (w.current = !1), y(!1));
        }, [p, g]));
    let { botExchanges: S } =
            ((n = oR(g, eU.q7.APPLICATION_COMMANDS)),
            (l =
                oR(g, eU.q7.BOT) || n
                    ? null != g.bot
                        ? g.bot.interaction
                        : n && g.commands.some(oO)
                          ? "commands"
                          : null
                    : null),
            (r = u.useMemo(
                () =>
                    null == l
                        ? []
                        : oG(g, l, {
                              message: eg.intl.string(ep.default.J7qggf),
                              reply: eg.intl.string(ep.default.nqYtiy),
                              event: eg.intl.string(ep.default["05lU9W"]),
                          }),
                [g, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = o5 } = t,
                r = (0, m.bG)([o2.default], () => o2.default.locale),
                i = (0, m.bG)([eJ.Ay], () => {
                    let t = eJ.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = u.useState(o3);
                    return (
                        u.useEffect(() => {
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
                s = u.useMemo(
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
                                                          ...o6(n),
                                                          ...(null != n.fallback ? { fallback: o6(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = oJ.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  if (!(0, o1.n7)(a)) return null;
                                  let s = Object.keys(t.sample_data ?? {}).length > 0,
                                      o = Object.keys(t.images ?? {}).some((e) => null == n[e]);
                                  return {
                                      locale: l,
                                      surfaceConfigs: a,
                                      isLoading: !1,
                                      hasIdentity: !0,
                                      showPlaceholders: !s || o,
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
                                                              type: oJ.oG.MEDIA,
                                                              media: { url: t, width: 256, height: 256 },
                                                          });
                                                  } else
                                                      "number" == typeof i
                                                          ? (r[e] = { type: oJ.oG.NUMBER, value: i })
                                                          : (r[e] = { type: oJ.oG.STRING, value: i });
                                              return r;
                                          })(e, t, n),
                                          applicationAssets: Object.keys(n).map(o7),
                                          getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                          localizedStrings: o4,
                                      },
                                  };
                              })(n, l, a, r),
                    [n, l, a, r],
                );
            return u.useMemo(() => (null == i || null == s ? null : { applicationId: i, rendererProps: s }), [i, s]);
        })(p, g),
        E = x?.superseded === !0,
        _ = u.useRef({ projectId: p, proposal: g, superseded: E, onApprove: v });
    _.current = { projectId: p, proposal: g, superseded: E, onApprove: v };
    let M = g.what_changed?.trim() ?? "",
        P =
            ((t = g.commands),
            u.useMemo(
                () =>
                    t
                        .filter((e) => "/" === sd(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = oW(g))
                    ? null
                    : (g.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (s = g.design_image) && s.id !== oZ(g)?.id ? s : null),
            (d = oZ(g)),
            (f =
                g.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? a),
            (h =
                g.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? a),
            {
                ui: null != c && null != f ? { experienceId: f, design: c } : null,
                overlay:
                    null != d && null != h ? { experienceId: h, design: d, size: ez(g.overlay_widget ?? null) } : null,
            }),
        T = u.useMemo(
            () =>
                g.commands.some(oO)
                    ? oG({ ...g, bot: void 0 }, "commands", {
                          message: eg.intl.string(ep.default.J7qggf),
                          reply: eg.intl.string(ep.default.nqYtiy),
                          event: eg.intl.string(ep.default["05lU9W"]),
                      })
                    : [],
            [g],
        ),
        L = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(p)?.name, [p]),
        D = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(p)?.install_scope === "guild", [p]),
        O = (0, m.bG)(
            [eJ.Ay, eY.A],
            () => {
                let e = eJ.Ay.getProject(p)?.guild_id;
                return null != e ? (eY.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        F =
            E && null != x
                ? eg.intl.formatToPlainString(ep.default.YZ3qJs, { version: x.version })
                : eg.intl.string(ep.default["3b6e7o"]),
        q = E ? (0, o.jsx)(ig, { children: eg.intl.string(ep.default.hF2c41) }) : null;
    return (0, o.jsxs)(ix, {
        title: F,
        meta: q,
        superseded: E,
        bodyClassName: ct.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, o.jsx)("div", {
                className: ct.Qs,
                children: (0, o.jsx)(u6, {
                    appName: L ?? g.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: O,
                    intro: (0, o.jsxs)(o.Fragment, {
                        children: [
                            (0, o.jsx)(A.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, o.jsx)(uB, { text: g.summary, commandNames: P }),
                            }),
                            (0, o.jsx)(cu, { projectId: p, proposal: g }),
                            "" !== M
                                ? (0, o.jsxs)("section", {
                                      className: ct.uW,
                                      children: [
                                          (0, o.jsx)(A.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eg.intl.string(ep.default.iNS4dl),
                                          }),
                                          (0, o.jsx)(A.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, o.jsx)(uB, { text: M, commandNames: P }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    proposal: g,
                    renderPreview: function (e) {
                        switch (e.kind) {
                            case "frame":
                            case "overlay_widget": {
                                let t,
                                    n =
                                        e.id === R.ui?.experienceId
                                            ? (0, o.jsx)(ca, {
                                                  projectId: p,
                                                  design: R.ui.design,
                                                  alt: eg.intl.string(
                                                      null == (t = oW(g)) ? ep.default["3/aHX6"] : oz[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, o.jsx)(cs, {
                                                  projectId: p,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, o.jsxs)(o.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, o.jsx)(ce, { ...N }) : null;
                            case "automod":
                                return null != g.automod && g.automod.examples.length > 0
                                    ? (0, o.jsx)(uS, { automod: g.automod })
                                    : null;
                            case "commands":
                            case "bot": {
                                let t = (function (e, t, n) {
                                    var l;
                                    let r;
                                    if ("commands" === e.kind) return n;
                                    let i = (e.example_exchanges ?? [])
                                        .filter((e) => {
                                            let { bot: t } = e;
                                            return "" !== t.trim();
                                        })
                                        .slice(0, 3)
                                        .map((e) => {
                                            let { user: t, bot: n } = e,
                                                l = t.trim();
                                            return "" === l
                                                ? { kind: "event", user: "", bot: n }
                                                : { kind: l.startsWith("/") ? "command" : "message", user: l, bot: n };
                                        });
                                    return (
                                        (l = i.length > 0 ? i : t),
                                        (r = l.some((e) => "command" === e.kind || oF(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, o.jsx)(uU, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == v || E
                ? null
                : (0, o.jsxs)("div", {
                      className: ct.qr,
                      children: [
                          (0, o.jsx)(j.$, {
                              variant: "primary",
                              size: "sm",
                              text: eg.intl.string(ep.default["6S+wRM"]),
                              disabled: b,
                              onClick: async () => {
                                  if (!w.current && !k.current) {
                                      ((w.current = !0), y(!0));
                                      try {
                                          let e = await sh(p, g),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !I.current ||
                                              t.projectId !== p ||
                                              t.proposal !== g ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((k.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === p &&
                                              e.proposal === g &&
                                              ((w.current = !1), I.current && !k.current && y(!1));
                                      }
                                  }
                              },
                          }),
                          (0, o.jsx)(A.E, {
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
function cd(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function cf(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && cd(t, e.status);
}
let cm = new WeakMap();
var ch = n(585412);
function cp(e) {
    let { projectId: t, publish: n } = e,
        l = (0, ch.A)(t, n);
    return (0, o.jsx)(j.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function cg(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e0.Ay)(t);
    return null != l && cf(l, n)
        ? (0, o.jsxs)(iW.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, o.jsx)(cp, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, o.jsx)(A.E, {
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
var cx = n(303345),
    cv = n(416473),
    cb = n(289830);
function cj(e) {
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
                [r, i] = u.useState("idle"),
                [a, s] = u.useState(null),
                o = u.useCallback(async () => {
                    (i("sending"), s(null));
                    try {
                        (await (0, cv.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof cx.A ? e.message : eg.intl.string(ep.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [c] = u.useState(() => Date.now()),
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
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, o.jsx)(ih, {
        title: eg.intl.string(ep.default.ZtfX9V),
        children: (0, o.jsxs)("div", {
            className: cb.r,
            children: [
                (0, o.jsxs)("div", {
                    className: cb.z,
                    children: [
                        (0, o.jsx)(A.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, o.jsx)(A.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eg.intl.string(ep.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eg.intl.string(ep.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, o.jsx)(j.$, {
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
var cy = n(989271);
function cw(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = u.useId(),
        i = null == l;
    return (0, o.jsxs)(nX.D, {
        className: d()(cy.nM, { [cy.f1]: i, [cy.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eg.intl.formatToPlainString(ep.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, o.jsxs)("div", {
                className: cy.jo,
                children: [
                    n
                        ? (0, o.jsx)(r_.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: cy.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, o.jsx)(A.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: cy.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, o.jsx)(A.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function ck(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = u.useState(() => new Set()),
        a = u.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, o.jsx)(ih, {
        title: eg.intl.string(ep.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, o.jsx)(
                cw,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var cA = n(313537),
    cI = n(125372);
let cC = {
        add_to_server: ep.default["7SD3ul"],
        remove_from_server: ep.default.ErhKil,
        change_server: ep.default["1E5/ay"],
    },
    cS = {
        add_to_server: ep.default["Wy+mGW"],
        remove_from_server: ep.default.vUWHZe,
        change_server: ep.default.MfnSEe,
    };
var cN = n(404938),
    cE = n(905399),
    c_ = n(733791),
    cM = n(680032),
    cP = n(141227),
    cR = n(127062),
    cT = n(280645),
    cL = n(177953),
    cD = n(950305),
    cO = n(152367),
    cF = n(664121),
    cq = n(32924);
let cG = {
    bots: n2.RobotIcon,
    channels: x.AppsIcon,
    test_app: cR.BeakerIcon,
    profile_widget: cT.IdCardIcon,
    overlay: n1.GameControllerIcon,
    automod: uH.ShieldIcon,
    collaboration: cL.GroupIcon,
    only_you: cD.UserIcon,
    location: cO.MagicWandIcon,
    server: cF.ServerIcon,
    settings: b.SettingsIcon,
};
function cU(e) {
    let { rows: t } = e;
    return (0, o.jsxs)(iW.B, {
        gap: 8,
        children: [
            (0, o.jsx)(A.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eg.intl.string(ep.default["kG/2e8"]),
            }),
            (0, o.jsx)("div", {
                className: cq.aP,
                children: t.map((e) => {
                    let t = cG[e.key];
                    return (0, o.jsxs)(
                        "div",
                        {
                            className: cq.nM,
                            children: [
                                (0, o.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: cq.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, o.jsx)(A.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function c$(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = u.useState(!1),
                [l, r] = u.useState(null);
            u.useEffect(() => (0, tu.GO)(e.id), [e.id]);
            let i = (0, c_.Bs)(e.id),
                a = (0, m.bG)(
                    [eJ.Ay, ti.A],
                    () => {
                        let t = ti.A.getPublishStatus(e.id)?.publishState;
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
                [s, o] = u.useState(null),
                c = null == s ? i : s.target,
                d = null == s ? a : s.hasPreviewBuild,
                f = null != c || d,
                h = c?.appName ?? e.name,
                p = u.useMemo(() => (0, cM.wJ)(e, c, d), [e, c, d]),
                g = u.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: a }), (0, tc.u6)(e.id));
                    try {
                        await (0, tu.kY)(e.id);
                    } catch {
                        return ((0, tc.MX)(e.id), r(eg.intl.string(ep.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, cP.Ay)(e, "removed"));
                    let t = eJ.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eg.intl.formatToPlainString(t ? ep.default.tOu7uv : ep.default.TWYUzf, { app: h });
                }, [h, a, i, e]);
            return {
                appName: h,
                rows: p,
                destructive: f,
                keptChannels: null == c ? null : (0, c_.Mi)(c),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, o.jsx)(cN.a, {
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
                    null != e && ((0, h.P0)({ text: e, variant: "success" }), (0, lN.s7)(), (0, cE.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, o.jsxs)(iW.B, {
            gap: 12,
            children: [
                (0, o.jsx)(cU, { rows: a }),
                null != c ? (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var cz = n(691885);
function cB(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, cI.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        p = u.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, o.jsx)(ay.Ay, { guild: e, size: ay.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, o.jsx)(cN.a, {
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
                    ((0, h.P0)({ text: e, variant: "success" }), (0, lN.s7)(), null != n && (0, cE.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, o.jsxs)(iW.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, o.jsx)(cz.l, {
                          label: eg.intl.string(ep.default.Uq5hU9),
                          options: p,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, o.jsx)(cU, { rows: d }) : null,
            ],
        }),
    });
}
function cW(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        u,
        c,
        d,
        f,
        h,
        p,
        g,
        { projectId: x, change: v, current: b, onReply: y } = e,
        {
            project: w,
            action: k,
            latest: I,
            done: C,
            note: S,
        } = ((n = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(x), [x])),
        (l = (0, cA.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, m.bG)([eY.A], () => eY.A.getGuild(t)?.name, [t]) ?? eg.intl.string(ep.default["6bhivN"])),
        (a = (0, cI.Y3)(x).length > 0),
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
        (u =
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
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !u),
        (f = null != n && (0, eJ.PV)(n)),
        (h = "remove_from_server" !== v.action),
        (p = d && f ? { kind: v.action, label: eg.intl.string(cC[v.action]), disabled: h && !a } : null),
        (g = null),
        d && !f
            ? (g = eg.intl.string(ep.default.Kt9exT))
            : p?.disabled === !0 && (g = eg.intl.string(ep.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: s,
            done: u ? eg.intl.formatToPlainString(cS[v.action], { server: i }) : null,
            note: g,
        }),
        N = v.keep_label,
        E = b || I,
        _ = E && null != k,
        M = b && _ && null != N && null != y,
        P = C ?? (E ? S : null);
    return null != P || _
        ? (0, o.jsxs)(iW.B, {
              gap: 8,
              children: [
                  _
                      ? (0, o.jsxs)(iW.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, o.jsx)(j.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: k.label,
                                    disabled: k.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != w &&
                                            (k?.kind === "remove_from_server"
                                                ? ((e = { project: w }),
                                                  (0, lN.qf)((t) => (0, o.jsx)(c$, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, lN.qf)((e) => (0, o.jsx)(cB, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, o.jsx)(j.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => y(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var cK = n(431527),
    cH = n(530557),
    cV = n(628284),
    cX = n(811359),
    cY = n(383668),
    cZ = n(782973),
    cJ = n(971824),
    cQ = n(114339);
function c0(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, m.bG)([sC.A], () => sC.A.getSettings(e), [e]),
                i = sq(e, l?.request ?? null, l?.askId),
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
                s = sU(a.ask, r),
                o = (function (e, t) {
                    let [n, l] = u.useState(() => sI(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(sI(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = u.useCallback(() => {
                    null != c && sR(c);
                }, [c]),
                { keys: f } = a,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && f?.length === 1 && f[0] === cZ.B;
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
                entering: o && "open" !== s.status && "pending" !== s.status,
                transitionId: a.transitionId,
                markSaved: d,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: i, form: a } = l.state,
        { copy: s } = l,
        c = d()(cQ.Nr, ir.XR, { [cJ.O]: l.awaiting }),
        f = d()(c, { [cQ.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, o.jsx)(cK.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: cH.KeyIcon })),
                  })
                : null;
    if ("superseded" === r || "canceled" === r)
        return (0, o.jsx)(
            "article",
            {
                className: f,
                children: (0, o.jsx)(A.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: "canceled" === r ? s.canceled : s.superseded,
                }),
            },
            r,
        );
    if ("inactive" === r)
        return (0, o.jsxs)(
            "article",
            {
                className: f,
                children: [
                    (0, o.jsx)(A.E, {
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
    if ("pending" === r) return (0, o.jsx)("article", { className: c, children: h }, r);
    if ("saved" === r)
        return (0, o.jsxs)(
            "article",
            {
                className: f,
                children: [
                    (0, o.jsxs)("div", {
                        className: cQ.Ol,
                        children: [
                            (0, o.jsx)("span", {
                                className: cQ.bG,
                                "aria-hidden": !0,
                                children: (0, o.jsx)(cV.CircleCheckIcon, {
                                    size: "xs",
                                    color: tj.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: s.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, o.jsx)("div", {
                        className: cQ.o1,
                        children: (0, o.jsx)(j.$, {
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
    let p = (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(A.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: s.title,
            }),
            null != l.note
                ? (0, o.jsx)(cY.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === i
        ? (0, o.jsxs)("article", {
              className: c,
              children: [
                  p,
                  (0, o.jsx)("div", {
                      className: cQ.o1,
                      children: (0, o.jsx)(j.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => sz(t, a),
                      }),
                  }),
              ],
          })
        : (0, o.jsx)(cX.A, {
              projectId: t,
              scopeKeys: a.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, saveError: r, submit: i } = e;
                  return (0, o.jsxs)("form", {
                      className: c,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await i());
                      },
                      children: [
                          p,
                          t,
                          null != r
                              ? (0, o.jsx)(A.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, o.jsx)("div", {
                              className: cQ.o1,
                              children: (0, o.jsx)(j.$, {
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
var c1 = n(505932),
    c2 = n(165648);
function c4(e) {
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
        x = u.useMemo(() => (0, rg.Jf)(n, l), [n, l]),
        v = u.useMemo(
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
        return (0, o.jsx)("ol", {
            className: rk.pj,
            "data-live": !1,
            children: (0, o.jsx)(rA, {
                glyph: (0, o.jsx)(s2.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eg.intl.string(ep.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, rg.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = od(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = oh(w);
    return (0, o.jsxs)("ol", {
        className: rk.pj,
        "data-live": A,
        children: [
            (0, o.jsx)(ic, {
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
                let l = null != e.task.helperMark ? oc(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, o.jsx)(
                          op,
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
            (0, o.jsx)(oS, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, o.jsx)("li", {
                      className: rk.YO,
                      children: (0, o.jsx)(ik, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function c3(e) {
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
            sideReplyAcknowledges: k,
            hoistedProse: I = !1,
            hoistedAttachmentsHost: C,
            restoreProposal: S,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: M,
            serverChangeCurrent: P = !1,
            discordAccessRequest: R,
            discordAccessRequestCurrent: T = !1,
            onCardReply: L,
        } = e,
        D = u.useMemo(
            () => s4({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: O, lastStreamedMessage: F, showsClosingMessage: q, closingContent: G } = D,
        U = (0, m.bG)([sC.A], () => null != sC.A.getSettings(t), [t]),
        $ = (I ? C : void 0) ?? D.attachmentsHost,
        z = q && !I,
        B = null == s ? null : (0, o.jsx)(rY, { projectId: t, attachments: s }),
        W = null == B ? null : (0, o.jsx)("div", { className: rk.MT, children: B }),
        K = w
            ? (0, o.jsx)(A.E, {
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
                  })(k),
              })
            : null;
    return (0, o.jsxs)("div", {
        className: rk.ue,
        children: [
            O.length > 0 && !I
                ? (0, o.jsx)("ol", {
                      className: rk.dO,
                      children: O.filter((e) => "todos" !== e.type).map((e) =>
                          (0, o.jsxs)(
                              "li",
                              {
                                  className: rk.DV,
                                  children: [
                                      (0, o.jsx)("div", {
                                          className: c2.PT,
                                          children: (0, c1.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === $ && e === F ? W : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, o.jsx)(cc, { projectId: t, proposal: r, version: i, onApprove: y })
                : z
                  ? (0, o.jsxs)("div", {
                        className: d()(rk.ky, ir.XR),
                        children: [
                            (0, o.jsx)("div", {
                                className: d()(c2.PT, rk.cW),
                                children: (0, c1.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === $ ? W : null,
                            K,
                        ],
                    })
                  : null,
            null != c
                ? (0, o.jsx)(c0, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: p,
                      awaiting: "open" === p ? h : void 0,
                  })
                : null,
            null != g && U ? (0, o.jsx)(c0, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== $ && ("closing" !== $ || z) ? null : B,
            null != v ? (0, o.jsx)(cg, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, o.jsx)(ck, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != S ? (0, o.jsx)(oM, { proposal: S, onRestore: N }) : null,
            null != M ? (0, o.jsx)(cW, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, o.jsx)(oE, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, o.jsx)(cj, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : K,
        ],
    });
}
var c5 = n(235599),
    c6 = n(408634),
    c7 = n(783977),
    c8 = n(140177),
    c9 = n(339200),
    de = n(234320),
    dt = n(191023),
    dn = n(285796),
    dl = n(153171);
function dr(e) {
    let { projectId: t } = e;
    return (0, o.jsx)(rS.p, {
        name: eg.intl.string(ep.default.xhFsEP),
        thumb: (0, o.jsxs)("span", {
            className: lJ.PA,
            "aria-hidden": !0,
            children: [
                (0, o.jsx)(dt.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, o.jsx)("span", {
                    className: lJ.OY,
                    children: (0, o.jsx)(al.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, o.jsx)(A.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: eg.intl.string(ep.default["9y+Dae"]),
        }),
        children: (0, o.jsx)("button", {
            type: "button",
            className: dl.o1,
            onClick: () => {
                ee(t)?.active === !1 ? ei(t) : et(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eg.intl.string(ep.default.N852dj),
            children: (0, o.jsx)(dn.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function di(e) {
    let { send: t } = e,
        n = eg.intl.string(ep.default.xhFsEP),
        l = u.useCallback(() => {
            null != t.thumbUrl &&
                (0, rC.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, o.jsxs)(rS.p, {
        compact: !0,
        name: n,
        thumbSrc: t.thumbUrl,
        onOpen: null != t.thumbUrl ? l : void 0,
        openAriaLabel: null != t.thumbUrl ? eg.intl.formatToPlainString(ep.default.GtNukg, { name: n }) : void 0,
        subText:
            "failed" === t.status
                ? (0, o.jsx)(A.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eg.intl.string(ep.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE, className: dl.Rk }) : null,
            "failed" === t.status
                ? (0, o.jsx)(iH.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eg.intl.string(ep.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var da = n(831544),
    ds = n(933832),
    du = n(490454),
    dc = n(434899),
    dd = n(681531);
function df(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eg.intl.string(ep.default.tnTX4N);
    return (0, o.jsx)(nd.m, {
        text: r,
        keyboardShortcut: du.tc.binds["0"],
        ariaHidden: !0,
        children: (0, o.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            "aria-keyshortcuts": du.wC,
            children: (0, o.jsx)(da.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function dm(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, m.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
        a = u.useRef(null);
    u.useEffect(() => a.current?.focus(), []);
    let s = "finishing" === t,
        c = eg.intl.string(ep.default.b8I0p0),
        d = eg.intl.string(ep.default.N3K0Bb);
    return (0, o.jsxs)("div", {
        className: dd.M,
        role: "group",
        "aria-label": eg.intl.string(ep.default.C7gsU1),
        onKeyDown: function (e) {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
        },
        children: [
            (0, o.jsx)(nd.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, o.jsx)(nf.K, {
                    icon: lK.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, o.jsx)(dc.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, o.jsx)(nd.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, o.jsx)(nf.K, {
                    buttonRef: a,
                    icon: ds.CheckmarkLargeIcon,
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
var dh = n(674966),
    dp = n(719442),
    dg = n(408018),
    dx = n(186306),
    dv = n(323350),
    db = n(35277),
    dj = n(306749),
    dy = n(267102),
    dw = n(259691);
let dk = (0, ul.createChannelRecord)({ id: "1", type: e2.rbe.DM });
function dA(e) {
    let t = c9.VW.end(e, []);
    return { anchor: t, focus: t };
}
function dI(e) {
    return (0, dv.WO)(c9.VW.richValue(e), { mode: "raw" });
}
function dC(e, t) {
    ((e.children = (0, dg.x7)(t)), (e.selection = dA(e)), e.onChange());
}
function dS(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(sY.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, o.jsxs)("span", { ...t, contentEditable: !1, children: [(0, o.jsx)(dw.A, { attachmentId: r }), n] });
}
var dN = n(382541);
class dE {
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
        let { ticket: e, baseUrl: t } = await (0, dN.dv)(this.options.projectId);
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
var d_ = n(24898);
let dM = n.p + "worklet.bc3f3052e4ffcd05.js";
async function dP() {
    let e = d_.Ay.getInputDeviceId(),
        t = d_.Ay.getInputDevices()[e]?.name,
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
function dR(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function dT(e) {
    for (let t of e.getTracks()) t.stop();
}
var dL = n(765682),
    dD = n(839998),
    dO = n(950189),
    dF = n(347111),
    dq = n(417461),
    dG = n(120234),
    dU = n(901173),
    d$ = n(161431),
    dz = n(695184),
    dB = n(661191),
    dW = n(503275);
function dK(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s,
        o,
        c = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        d = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(e), [e]),
        { creator: f, collaborators: h } =
            ((n = d?.id),
            (l = d?.owner_user_id),
            (r = (0, eU._C)(d)),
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
            u.useEffect(() => {
                (null != l && (0, dW.Y_)(l), null != r && (0, dW.Y_)(r), i.forEach(dW.Y_));
            }, [l, r, i]),
            (a = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l])),
            (s = (0, m.bG)([r4.default], () => (null == r ? null : r4.default.getUser(r)), [r])),
            (o = (0, m.yK)([r4.default], () => i.map((e) => r4.default.getUser(e)).filter((e) => null != e), [i])),
            u.useMemo(() => ({ creator: a ?? null, originalCreator: s ?? null, collaborators: o }), [a, s, o])),
        p = (0, m.bG)([e8.default], () => e8.default.getId()),
        g = null != d && (0, eU.pL)(d) ? d.guild_id : void 0,
        x = t?.toLowerCase() ?? null;
    return (
        u.useEffect(() => {
            c && null != g && null != x && dz.A.requestMembers(g, x, 100);
        }, [c, g, x]),
        (0, m.yK)(
            [aE.Ay, eY.A, r4.default],
            () => {
                if (null == x) return [];
                let e = null != g ? eY.A.getGuild(g) : null,
                    t = (t) => (0, dU.mO)(t, x, null != e ? aE.Ay.getNick(e.id, t.id) : null),
                    n = new Set(d?.collaborator_role_ids ?? []),
                    l = null != e && n.has(dB.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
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
                                              a_.$3({ permission: e2.xBc.MANAGE_GUILD, user: r, context: e })),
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
var dH = n(143129),
    dV = n(573435),
    dX = n(570597),
    dY = n(723678),
    dZ = n(537538);
let dJ = r1._3.SIZE_16,
    dQ = (0, r1.FT)(dJ);
function d0(e) {
    let { projectId: t, disabled: n = !1, attachedBelow: l = !1 } = e,
        r = (0, dY.Ay)(t),
        i = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(t)?.guild_id ?? void 0, [t]),
        a = (0, dq.Us)(t),
        s = (0, dq.zT)(),
        c = r.length > 0 && !s,
        [f, h] = u.useState(c),
        [p, g] = u.useState(!1),
        [x, v] = u.useState(c);
    x !== c && (v(c), c ? h(!0) : g(!1));
    let [b, j] = u.useState(r);
    r.length > 0 &&
        !(function (e, t) {
            if (e.length !== t.length) return !1;
            for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
            return !0;
        })(b, r) &&
        j(r);
    let y = r.length > 0 ? r : b;
    if (
        (u.useEffect(() => {
            if (c || !f) return;
            let e = setTimeout(() => h(!1), 150);
            return () => clearTimeout(e);
        }, [c, f]),
        u.useEffect(() => {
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
        k = y.length - w.length,
        I = (0, dX.X)(
            y.map((e) => (0, r3.mG)(e)),
            y.length,
        ),
        C = eg.intl.string(eg.t.WAI6xu);
    return (0, o.jsx)("div", {
        className: d()(dZ.ap, { [dZ.NN]: l, [dZ.wE]: c && p, [dZ.hG]: !c }),
        "data-testid": "conjure-collaborator-chat-bar",
        children: (0, o.jsx)("div", {
            className: dZ.vW,
            children: (0, o.jsxs)("div", {
                className: dZ.M0,
                children: [
                    (0, o.jsx)(A.E, {
                        tag: "div",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: dZ.C,
                        children: eg.intl.format(ep.default.VG39Xm, {
                            users: I,
                            avatarsHook: (e, t) =>
                                (0, o.jsxs)(
                                    "span",
                                    {
                                        className: dZ.HD,
                                        children: [
                                            (0, o.jsx)(tw.A, { children: I }),
                                            w.map((e, t) => {
                                                let n = t < w.length - 1;
                                                return (0, o.jsx)(
                                                    dV.Ay,
                                                    {
                                                        className: d()(dZ.h$, { [dZ.Ah]: n }),
                                                        width: dQ,
                                                        height: dQ,
                                                        mask: n ? dV.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                                                        children: (0, o.jsx)(ud.eu, {
                                                            src: e.getAvatarURL(i, dQ),
                                                            size: dJ,
                                                            "aria-hidden": !0,
                                                        }),
                                                    },
                                                    e.id,
                                                );
                                            }),
                                            k > 0
                                                ? (0, o.jsxs)(A.E, {
                                                      tag: "span",
                                                      variant: "body-xs/semibold",
                                                      color: "text-default",
                                                      className: dZ.OS,
                                                      "aria-hidden": !0,
                                                      children: ["+", k],
                                                  })
                                                : null,
                                        ],
                                    },
                                    t,
                                ),
                        }),
                    }),
                    (0, o.jsxs)("div", {
                        className: dZ.ne,
                        children: [
                            (0, o.jsx)(dH.d, {
                                label: eg.intl.string(ep.default["GXR2+3"]),
                                hideLabel: !0,
                                checked: a,
                                disabled: n,
                                onChange: (e) => (0, dq.h0)(t, e),
                            }),
                            (0, o.jsx)(nd.m, {
                                text: C,
                                ariaHidden: !0,
                                children: (0, o.jsx)(nX.D, {
                                    className: dZ.b,
                                    onClick: dq.l7,
                                    "aria-label": C,
                                    "data-testid": "conjure-collaborator-chat-bar-dismiss",
                                    children: (0, o.jsx)(rh.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var d1 = n(957071),
    d2 = n(927659),
    d4 = n(351906),
    d3 = n(407653),
    d5 = n(322915);
function d6(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, m.bG)([d4.A], () => d4.A.hidePersonalInformation ?? !1),
        u = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, o.jsx)(
                      d2.Ay.User,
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
                : (0, o.jsx)(
                      d2.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, o.jsx)(d3.A, { projectId: n, file: e.file, className: d5.Vk }),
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
    return (0, o.jsx)(d2.Ay, {
        id: t,
        className: d5.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, o.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eg.intl.string(ep.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, o.jsx)(d7, { titleId: u, title: eg.intl.string(ep.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, o.jsx)(d7, { titleId: c, title: eg.intl.string(ep.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function d7(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, o.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, o.jsx)(A.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: d5.Gf, children: n }),
            l,
        ],
    });
}
var d8 = n(514042),
    d9 = n(50311);
function fe(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
        i = (0, m.bG)([tC.A], () => !tC.A.isSaving(n), [n]);
    if (
        ((t = u.useRef([])),
        u.useEffect(() => {
            let e = t.current;
            ((t.current = l),
                l.some(
                    (t) =>
                        !e.some((e) => {
                            let { id: n } = e;
                            return n === t.id;
                        }),
                ) && nV.O.announce(eg.intl.formatToPlainString(ep.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, o.jsx)("div", {
            className: d9.NY,
            role: "region",
            "aria-label": eg.intl.string(ep.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, o.jsx)("ul", {
                className: d9.p_,
                children: (0, o.jsx)(fn, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: sJ(n, e, r),
                }),
            }),
        });
    }
    return (0, o.jsx)(ft, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function ft(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = u.useState(!0),
        s = n[0],
        c = eg.intl.formatToPlainString(ep.default.FcsvKd, { count: n.length }),
        d = eg.intl.string(ep.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, o.jsx)("div", {
            className: d9.NY,
            role: "region",
            "aria-label": eg.intl.string(ep.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, o.jsxs)(nX.D, {
                className: d9.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, o.jsxs)("div", {
                        className: d9.cQ,
                        children: [
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: d9.Pl,
                                children: c,
                            }),
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: d9.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, o.jsx)("span", {
                                      className: d9.t8,
                                      "aria-hidden": !0,
                                      children: (0, o.jsx)(u_.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: d9.Qs,
                                children: "" !== s.content ? s.content : eg.intl.string(ep.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, o.jsxs)("span", {
                                      className: d9.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, o.jsx)(d8.FileIcon, { size: "xxs", color: "currentColor" }),
                                          (0, o.jsx)(A.E, {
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
                    (0, o.jsx)(ar.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: d9.ai }),
                ],
            }),
        });
    }
    return (0, o.jsxs)("div", {
        className: d9.NY,
        role: "region",
        "aria-label": eg.intl.string(ep.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, o.jsxs)(nX.D, {
                className: d9.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, o.jsxs)("div", {
                        className: d9.TK,
                        children: [
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: d9.DD,
                                children: c,
                            }),
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: d9.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, o.jsx)(A.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: d9.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, o.jsx)(ry.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: d9.ai }),
                ],
            }),
            (0, o.jsx)(rf.Ch, {
                className: d9.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, o.jsx)("ul", {
                    className: d9.p_,
                    children: n.map((e) =>
                        (0, o.jsx)(fn, { message: e, steerable: r, onAction: sJ(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function fn(e) {
    let { message: t, steerable: n, showQueuedPrefix: l = !1, isSingle: r = !1, onAction: i } = e,
        { content: a, attachments: s, in_reply_to: c } = t,
        f = u.useId(),
        [m, h] = u.useState(null),
        [p, g] = u.useState(!1),
        [x, v] = u.useState(!1),
        [b, j] = u.useState(!1),
        y = s?.length ?? 0,
        w = b && (p || x);
    u.useLayoutEffect(() => {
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
    let k = eg.intl.string(ep.default.urZwpN),
        I = eg.intl.string(ep.default.CXtLD2),
        C = eg.intl.string(ep.default.DOb1HM),
        S = y > 0 ? eg.intl.formatToPlainString(ep.default.JYmH0X, { count: y }) : null;
    return (0, o.jsxs)("li", {
        className: d()(d9.nM, { [d9.n6]: r, [d9.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => g(!0) : void 0,
        onMouseLeave: b ? () => g(!1) : void 0,
        children: [
            (0, o.jsxs)("div", {
                className: d()(d9.cQ, { [d9.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  (0, o.jsx)(nd.m, {
                                      text: eg.intl.string(ep.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, o.jsx)("span", {
                                          className: d9.Pl,
                                          children: (0, o.jsx)(A.E, {
                                              tag: "span",
                                              variant: "body-sm/semibold",
                                              color: "text-muted",
                                              children: eg.intl.string(ep.default["8gvVyp"]),
                                          }),
                                      }),
                                  }),
                                  (0, o.jsx)(A.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: d9.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, o.jsx)(nd.m, {
                              text: eg.intl.string(ep.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, o.jsx)("span", {
                                  className: d()(d9.t8, { [d9.c$]: w }),
                                  children: (0, o.jsx)(u_.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, o.jsx)(A.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: d9.Qs,
                              children: eg.intl.string(ep.default["07XimM"]),
                          })
                        : (0, o.jsx)("span", {
                              className: d9.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, o.jsx)("span", {
                                  ref: h,
                                  className: d()(d9.Qs, { [d9.Rh]: w }),
                                  children: (0, o.jsx)(A.E, {
                                      id: f,
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: a,
                                  }),
                              }),
                          }),
                    null != S
                        ? (0, o.jsx)(nd.m, {
                              text: S,
                              ariaHidden: !0,
                              children: (0, o.jsxs)("span", {
                                  className: d9.be,
                                  "aria-label": S,
                                  children: [
                                      (0, o.jsx)(d8.FileIcon, { size: "xxs", color: "currentColor" }),
                                      (0, o.jsx)(A.E, {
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
                ? (0, o.jsxs)("div", {
                      className: d9.o1,
                      children: [
                          n
                              ? (0, o.jsx)(nd.m, {
                                    text: C,
                                    ariaHidden: !0,
                                    children: (0, o.jsx)(nX.D, {
                                        className: d9.xy,
                                        "aria-describedby": f,
                                        "data-testid": "conjure-queued-row-steer",
                                        onClick: () => i("steer"),
                                        children: (0, o.jsx)(A.E, {
                                            tag: "span",
                                            variant: "body-xs/medium",
                                            color: "none",
                                            children: I,
                                        }),
                                    }),
                                })
                              : null,
                          (0, o.jsx)(nd.m, {
                              text: k,
                              ariaHidden: !0,
                              children: (0, o.jsx)(nX.D, {
                                  className: d9.DT,
                                  "aria-label": k,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, o.jsx)(rh.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let fl = Object.freeze({ x: 0.5, y: 0.5 });
function fr(e) {
    return "" !== e.trim();
}
function fi(e) {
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
let fa = "[conjure:selected] ",
    fs = " \u2014 ";
function fo(e) {
    if (!e.startsWith(fa)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(fa.length),
        i = r.indexOf(fs),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var fu = n(300024);
function fc(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, dW.vm)("user" === t.role ? t.userId : void 0),
        a = (0, r3.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eg.intl.string(eg.t.KD6OJJ)),
        c = u.useMemo(() => fo(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, dU.Lj)(f) : (t.previewFallback ?? "");
    return (0, o.jsxs)("div", {
        className: d()(fu.eU, { [fu.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, o.jsxs)(nX.D, {
                className: fu.aC,
                onClick: l,
                "aria-label": eg.intl.formatToPlainString(eg.t.EpJL4E, { username: s }),
                children: [
                    (0, o.jsx)(A.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: fu.Pf,
                        children: eg.intl.format(eg.t["8E4GxS"], {
                            userHook: (e, n) =>
                                (0, o.jsx)(
                                    A.E,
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
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  (0, o.jsx)(A.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: fu.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, o.jsx)(A.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: fu.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, o.jsx)(nd.m, {
                text: eg.intl.string(eg.t.jSnJGT),
                ariaHidden: !0,
                children: (0, o.jsx)(nX.D, {
                    className: fu.b,
                    onClick: n,
                    "aria-label": eg.intl.string(eg.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, o.jsx)(dn.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var fd = n(50583),
    ff = n(719818),
    fm = n(465410);
let fh = null;
function fp(e) {
    let { text: t, typed: n, onBlur: l } = e,
        r = u.useRef(null),
        i = u.useRef(l);
    u.useEffect(() => {
        i.current = l;
    });
    let [a, s] = u.useState(0);
    return (
        u.useEffect(() => {
            function e() {
                (i.current?.(), s((e) => e + 1));
            }
            return (window.addEventListener("blur", e), () => window.removeEventListener("blur", e));
        }, []),
        u.useEffect(() => {
            a > 0 && r.current?.stop();
        }, [a]),
        (0, o.jsx)(c6.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(ff.xM, { [ff.s2]: n }),
        })
    );
}
let fg = u.memo(function (e) {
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
                questionOpen: k = !1,
                secretPending: I = !1,
                onDraftHasTextChange: C,
                modelSettings: S,
                onModelSettingsChange: N,
                queued: E = [],
                visible: _ = !0,
            } = e,
            M = n && !r,
            P = (0, dq.Us)(t),
            [R, T] = u.useState(!1),
            L = u.useRef(null),
            D = u.useRef(null),
            O = (function (e) {
                let t = u.useContext(dy.Ay),
                    [n] = u.useState(() => {
                        let n = (0, dp.ie)();
                        return (
                            (n.children = (0, dg.x7)(e)),
                            (n.selection = dA(n)),
                            (0, dj.a)({
                                editor: n,
                                chatInputType: t5.oU.GENERIC_RICH_TEXTAREA,
                                channel: dk,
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
                                    for (let [t, l] of c9.VW.nodes(e, { at: [], match: c9.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(sY.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        dx.o.withMergedEntry(e, () =>
                                            c9.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    db.b.textToVoid(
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
                return (u.useLayoutEffect(() => n.onChange(), [n]), n);
            })(s0.A.getDraft(t)),
            [F, G] = u.useState(() => dI(O));
        (0, dG.N$)(F);
        let U = u.useRef(F),
            [$, z] = u.useState(null),
            B = u.useCallback(() => {
                let e = dI(O);
                (e !== U.current && ((U.current = e), (0, dF.I)(t, e), G(e)),
                    z(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !c9.ZF.isCollapsed(t)) return null;
                            let [n] = c9.VW.node(e, t.anchor.path);
                            return c9.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(O),
                    ));
            }, [O, t]),
            W = u.useCallback((e) => dC(O, e), [O]),
            K = "" !== F.trim(),
            H = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.isStaff() === !0),
            X = (function (e) {
                let { editor: t, projectId: n } = e,
                    [l, r] = u.useState("idle"),
                    i = u.useRef(null),
                    a = u.useRef([]),
                    s = u.useCallback(() => a.current, []),
                    o = u.useCallback(() => {
                        let e = i.current;
                        return ((i.current = null), e?.closeMicrophone?.(), e?.socket.close(), e);
                    }, []),
                    c = u.useCallback(() => {
                        if (null != i.current) return;
                        a.current = [];
                        let e = (function (e) {
                                let t = e.children,
                                    n = c9.VW.end(e, []),
                                    l = e.selection?.focus ?? n,
                                    { path: r, offset: i } = null == c9.VW.void(e, { at: l }) ? l : n,
                                    [a] = c9.VW.node(e, r),
                                    s = c9.l5.isText(a) ? a.text : "",
                                    o = (0 === i && r[r.length - 1] > 0) || /\S/.test(s.charAt(i - 1)) ? " " : "",
                                    u = /[^\s.,!?;:)]/.test(s.charAt(i)) ? " " : "",
                                    c = null;
                                function d(n) {
                                    c9.VW.withoutNormalizing(e, () => {
                                        if (null != c) {
                                            for (let t of [...e.children])
                                                e.apply({ type: "remove_node", path: [0], node: t });
                                            t.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                        }
                                        "" !== n && e.apply({ type: "insert_text", path: r, offset: i, text: n });
                                        let l = { path: r, offset: i + Math.max(0, n.length - u.length) };
                                        db.b.select(e, { anchor: l, focus: l });
                                    });
                                }
                                return (t) => {
                                    let n = "" === t ? "" : `${o}${t}${u}`;
                                    n !== (c ?? "") &&
                                        (null == c
                                            ? dx.o.withSingleEntry(e, () => d(n))
                                            : dx.o.withMergedEntry(e, () => d(n)),
                                        (c = n));
                                };
                            })(t),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new dE({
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
                            i.current === l && (o(), r("idle"), null != e && (0, h.P0)({ text: e }));
                        }
                        ((i.current = l),
                            r("listening"),
                            (async function () {
                                try {
                                    await (async function () {
                                        if (!(await dh.A.requestPermission(dL.iL.AUDIO))) return void s(null);
                                        if (i.current !== l) return;
                                        let e = await (async function (e) {
                                            let t = (0, rO.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await dP(),
                                                        t = await dR(e);
                                                    if (null != e) return t;
                                                    let n = await dP();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (dT(t), dR(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function o() {
                                                return (dT(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(dM),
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
                                                throw (o(), e);
                                            }
                                            return o;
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
                    }, [t, n, o]),
                    d = u.useCallback(() => {
                        let e = o();
                        null != e && (r("idle"), e.write(""));
                    }, [o]),
                    f = u.useCallback(() => {
                        let e = i.current;
                        if (null != e) {
                            if (null == e.closeMicrophone) return void d();
                            (r("finishing"), e.socket.finish(e.closeMicrophone()));
                        }
                    }, [d]);
                return (
                    u.useLayoutEffect(
                        () => () => {
                            null != o() && r("idle");
                        },
                        [n, o],
                    ),
                    { phase: l, getLevels: s, start: c, confirm: f, cancel: d }
                );
            })({ editor: O, projectId: t }),
            Y = "idle" !== X.phase,
            Z = X.confirm;
        u.useEffect(() => {
            _ || Z();
        }, [_, Z]);
        let Q = u.useRef(!1);
        u.useEffect(() => {
            (Q.current && !Y && fy(tl.current) && c9.VW.focus(O), (Q.current = Y));
        }, [Y, O]);
        let en = Y
                ? X.confirm
                : M
                  ? function () {
                        (c5.rL.blur(O), X.start());
                    }
                  : null,
            ea = u.useRef(null);
        u.useEffect(() => C?.(K), [K, C]);
        let es = u.useRef(t);
        u.useLayoutEffect(() => {
            es.current !== t && ((es.current = t), T(!1), dC(O, s0.A.getDraft(t)));
        }, [O, t]);
        let eo = (0, m.bG)([tk.Ay], () => tk.Ay.isSubmitButtonEnabled),
            [eu, ec] = u.useState(!1),
            [ed, ef] = u.useState(!1);
        (u.useEffect(() => {
            i ? ef(!1) : (eu && ef(!0), ec(!1));
        }, [i, eu]),
            u.useEffect(() => {
                if (!ed) return;
                let e = setTimeout(() => ef(!1), fv);
                return () => clearTimeout(e);
            }, [ed]));
        let {
                drafts: em,
                addFiles: eh,
                pasteFiles: ex,
                removeDraft: ej,
                settled: ey,
                takeRefs: ew,
            } = (0, lT.FM)({ projectId: t, surface: "chat", onUploadFile: b }),
            ek = J.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && V(n);
            }),
            eA = J.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eI = u.useRef(eA);
        (u.useEffect(() => {
            let e = eI.current;
            ((eI.current = eA), M && null != e && null != eA && eA !== e && c9.VW.focus(O));
        }, [eA, M, O]),
            u.useEffect(() => {
                M && g > 0 && c9.VW.focus(O);
            }, [g, M, O]));
        let eC = u.useRef(0),
            [eS, eN] = u.useState(0),
            eE = u.useRef(0),
            e_ = u.useCallback(() => {
                ((eE.current += 1), eN(eE.current));
            }, []),
            eM = u.useCallback(() => eN(0), []),
            eP = (0, lN.Rv)();
        ((0, ev.mL)(t, _ && !eP && !Y, (e) => {
            (W((0, ev.hC)(U.current, e)), M)
                ? (cancelAnimationFrame(eC.current),
                  (eC.current = requestAnimationFrame(() => {
                      (c9.VW.focus(O), (O.selection = dA(O)), O.onChange(), e_());
                  })))
                : e_();
        }),
            u.useEffect(() => () => cancelAnimationFrame(eC.current), []));
        let eR = u.useRef(!1);
        u.useEffect(() => {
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
                ((eR.current = !0), fy(tl.current) && c9.VW.focus(O));
            });
            return () => cancelAnimationFrame(e);
        }, [_, M, eP, O]);
        let eT = "" !== F.trim() || em.length > 0 || ek,
            eL = M && eT && ey && !Y,
            [eD, eO] = u.useState(null),
            eF = u.useCallback(() => eO(null), []);
        u.useEffect(() => {
            if (null == eD) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eO(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eD]);
        let eq = (0, d$.rU)(t),
            [eG, eU] = u.useState(null),
            [e$, ez] = u.useState(0),
            eB = u.useMemo(() => (null != $ && M ? (0, dU.OG)($, $.length) : null), [$, M]),
            eW = eB?.start ?? null;
        u.useEffect(() => {
            null == eW ? eU(null) : (0, d$.IP)(t);
        }, [eW, t]);
        let eK = eW === eG ? null : eB,
            eH = dK(t, eK?.text ?? null),
            eV = dK(t, F.includes("@") ? "" : null, !1),
            eX = u.useMemo(() => (null == eK ? [] : (0, dU.l$)(eH, eq, eK.text)), [eK, eH, eq]),
            eY = eK?.text;
        u.useEffect(() => ez(0), [eY]);
        let eZ = eX.length > 0,
            eJ = Math.min(e$, Math.max(0, eX.length - 1)),
            eQ = u.useId(),
            e0 = u.useCallback(
                (e) => {
                    let t = eX[e];
                    null != eK &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (db.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                db.b.insertText(e, `${n} `));
                        })(O, eK.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eX, eK, O],
            ),
            e1 = u.useCallback(() => {
                if (!eL) return;
                let e = (0, dU.wl)(F, eV),
                    n = P ? (0, dq.kn)(e) : e;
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
                                              o = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (iC.set(s, o),
                                              (o.job = (function (e) {
                                                  let t = 0,
                                                      n = null,
                                                      l = null,
                                                      r = null,
                                                      i = !1,
                                                      a = !1,
                                                      s = !1;
                                                  function o() {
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
                                                      o(),
                                                      {
                                                          retry: o,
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
                                                      (0, eb.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == o.thumbUrl &&
                                                          (o.thumbUrl = URL.createObjectURL(t)),
                                                          iN(s, {
                                                              status: e,
                                                              thumbUrl: o.thumbUrl,
                                                              retry: () => o.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (iC.delete(s),
                                                              window.setTimeout(() => {
                                                                  (iN(s, null),
                                                                      null != o.thumbUrl &&
                                                                          URL.revokeObjectURL(o.thumbUrl));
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
                        null == fh && (fh = document.createElement("canvas").getContext("2d"));
                        let o = fh;
                        if (null == o) return s;
                        let u = getComputedStyle(e);
                        o.font = "" !== u.font ? u.font : `${u.fontWeight} ${u.fontSize} ${u.fontFamily}`;
                        let c =
                            t > 0
                                ? t
                                : ((l = parseFloat(u.paddingInlineStart)),
                                  (r = parseFloat(u.paddingInlineEnd)),
                                  e.clientWidth - (Number.isNaN(l) ? 0 : l) - (Number.isNaN(r) ? 0 : r));
                        if (c <= 0 || o.measureText(s).width <= c) return s;
                        let d = 0,
                            f = s.length;
                        for (; d < f;) {
                            let e = Math.ceil((d + f) / 2);
                            o.measureText(s.slice(0, e)).width <= c ? (d = e) : (f = e - 1);
                        }
                        let m = s.slice(0, d),
                            h = m.lastIndexOf(" ");
                        return (h > 0 ? m.slice(0, h) : m).trimEnd();
                    })(fj(tl.current), tf.current, (0, dU.Lj)(F));
                    ("" !== a && eO(a), W(""), eU(null));
                }
                null == x || (0, dq.bc)(n) ? l() : x(l);
            }, [eL, ek, t, F, eV, P, s, c, f, x, ew, W]),
            e4 = u.useCallback(
                (e) => {
                    (e.preventDefault(), e1());
                },
                [e1],
            ),
            e3 = u.useCallback(() => {
                null != v && !eu && (ec(!0), v(), M && c9.VW.focus(O));
            }, [v, eu, M, O]),
            e5 = (i && null != v) || ed,
            e6 = Y || e5,
            e7 = null != S && null != N;
        !(e7 && (!e6 || P)) && R && T(!1);
        let e8 = u.useCallback(
                (e) => {
                    ((0, dq.h0)(t, e), e6 && !e && (T(!1), M && !Y && c9.VW.focus(O)));
                },
                [t, e6, M, Y, O],
            ),
            e9 = u.useCallback(() => {
                D.current = R;
            }, [R]),
            te = u.useCallback(
                (e) => {
                    let n = D.current;
                    ((D.current = null), e7) ? T(!(0 !== e.detail && null != n ? n : R)) : (0, dq.h0)(t, !1);
                },
                [e7, t, R],
            ),
            tt = u.useCallback(
                (e) => {
                    if (eZ && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eX.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), ez((eJ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), e0(eJ));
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
                [e1, j, eZ, eX.length, eJ, e0, eK, t, c, f],
            ),
            tn = u.useCallback(
                (e) => {
                    M && ex(e);
                },
                [M, ex],
            );
        (0, de.Vo)({
            event: e2.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return tn(t);
            },
        });
        let tl = u.useRef(null),
            tr = u.useCallback(() => {
                let e = U.current;
                w?.((0, dU.Lj)(e), () => {
                    U.current !== e || Q.current || W("");
                });
            }, [w, W]),
            [ti, ta] = u.useState(0),
            [ts, to] = u.useState(!1);
        u.useEffect(() => {
            if (0 === F.length) return void to(!1);
            let e = fj(tl.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && ta(t);
            }
            to(!0);
            let t = setTimeout(() => to(!1), fx);
            return () => clearTimeout(t);
        }, [F]);
        let tu = u.useMemo(() => ({ "--custom-glow-x": `${ti}px` }), [ti]),
            tc = ts ? ` ${ff.EB}` : "",
            td = a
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
                            : k
                              ? eg.intl.string(ep.default.IevBEw)
                              : eg.intl.string(i ? ep.default["0BJa/0"] : ep.default.TEeU7z)
                    : eg.intl.string(ep.default.zZ9NgM),
            tf = u.useRef(0),
            tm = u.useRef(null),
            th = u.useCallback((e) => {
                if ((tm.current?.disconnect(), null == e)) return;
                tf.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    tf.current = e.clientWidth;
                });
                (t.observe(e), (tm.current = t));
            }, []),
            tp = u.useId(),
            tg = u.useId(),
            tx = eD ?? td,
            tv = "" === F && "" !== tx;
        return (0, o.jsxs)("form", {
            onSubmit: e4,
            onFocus: () => ea.current?.bumpDispatchPriority(),
            className: ff.DA,
            children: [
                (0, o.jsx)(de.Ah, {
                    ref: ea,
                    children: (0, o.jsx)(de.EG, { event: e2.jej.RECORD_VOICE_MESSAGE, handler: H && _ ? en : null }),
                }),
                eZ
                    ? (0, o.jsx)(d6, {
                          id: eQ,
                          projectId: t,
                          suggestions: eX,
                          selectedIndex: eJ,
                          onHover: ez,
                          onSelect: e0,
                      })
                    : null,
                E.length > 0 ? (0, o.jsx)(fe, { projectId: t, queued: E }) : null,
                null != c && null != f
                    ? (0, o.jsx)(fc, { replyingTo: c, onCancel: f, onJumpTo: p, attachedBelow: E.length > 0 })
                    : null,
                (0, o.jsx)(d0, { projectId: t, disabled: !M, attachedBelow: E.length > 0 || (null != c && null != f) }),
                em.length > 0 || ek
                    ? (0, o.jsxs)("div", {
                          className: ff.lN,
                          children: [
                              em.map((e) => (0, o.jsx)(lT.Nl, { draft: e, drafts: em, onRemove: ej }, e.localId)),
                              ek ? (0, o.jsx)(dr, { projectId: t }) : null,
                          ],
                      })
                    : null,
                eS > 0
                    ? (0, o.jsx)("span", {
                          className: ff.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, o.jsx)(dD.A, { onDone: eM }, eS),
                      })
                    : null,
                (0, o.jsx)("span", { className: `${ff.wg} ${ff.LP}${tc}`, style: tu, "aria-hidden": !0 }),
                (0, o.jsx)("span", { className: `${ff.wg} ${ff.L3}${tc}`, style: tu, "aria-hidden": !0 }),
                (0, o.jsxs)("div", {
                    className: ff.VA,
                    ref: tl,
                    children: [
                        (0, o.jsx)(d1.A, {
                            navId: "conjure-composer-attach",
                            disabled: !M || Y,
                            buttonClassName: `${ff.Y0} ${ff.nu}`,
                            iconClassName: ff.Qu,
                            onAddFiles: eh,
                            onImport: y,
                            onSendToOtherProjects: null != w ? tr : void 0,
                        }),
                        P
                            ? (0, o.jsx)(nd.m, {
                                  text: eg.intl.string(ep.default["5GI2Z0"]),
                                  shouldShow: !R,
                                  ariaHidden: !0,
                                  children: (0, o.jsx)(nX.D, {
                                      innerRef: L,
                                      className: ff.SC,
                                      onMouseDown: e9,
                                      onClick: te,
                                      "aria-label": eg.intl.string(ep.default["Qcs+fU"]),
                                      "aria-haspopup": e7 ? "dialog" : void 0,
                                      "aria-expanded": e7 ? R : void 0,
                                      "data-testid": "conjure-collaborator-chat-pill",
                                      children: (0, o.jsx)(A.E, {
                                          tag: "span",
                                          variant: "body-sm/semibold",
                                          color: "none",
                                          children: "!!",
                                      }),
                                  }),
                              })
                            : null,
                        (0, o.jsxs)("div", {
                            className: ff.$b,
                            children: [
                                tv
                                    ? (0, o.jsx)("div", {
                                          ref: th,
                                          className: ff.ar,
                                          "aria-hidden": "true",
                                          children: (0, o.jsx)(
                                              fp,
                                              { text: tx, typed: null != eD, onBlur: eF },
                                              _ ? "visible" : "hidden",
                                          ),
                                      })
                                    : null,
                                (0, o.jsx)(tw.A, { id: tg, children: eg.intl.string(ep.default.ldNl9x) }),
                                (0, o.jsx)(sY.Fu.Provider, {
                                    value: t,
                                    children: (0, o.jsx)(c8.A, {
                                        editor: O,
                                        containerClassName: d()(ff.sq, fm.dv),
                                        className: ff.jp,
                                        readOnly: !M || Y,
                                        canFocus: M && !Y,
                                        onChange: B,
                                        onBlur: () => z(null),
                                        onKeyDown: tt,
                                        onPaste: tn,
                                        renderExtraElement: dS,
                                        "aria-labelledby": tg,
                                        "aria-describedby": tv ? tp : void 0,
                                        "aria-autocomplete": "list",
                                        "aria-haspopup": "listbox",
                                        "aria-expanded": eZ,
                                        "aria-controls": eZ ? eQ : void 0,
                                        "aria-activedescendant": eZ ? ((0, d2.aI)(eJ) ?? void 0) : void 0,
                                    }),
                                }),
                                tv ? (0, o.jsx)(tw.A, { id: tp, children: td }) : null,
                            ],
                        }),
                        (0, o.jsxs)("div", {
                            className: ff.Sz,
                            onMouseDown: e5 ? fb : void 0,
                            children: [
                                H && !Y ? (0, o.jsx)(df, { className: ff.Y0, disabled: !M, onClick: X.start }) : null,
                                Y
                                    ? (0, o.jsx)(dm, { dictation: X })
                                    : e5
                                      ? (0, o.jsx)(nd.m, {
                                            text: eg.intl.string(ep.default.wiguT0),
                                            ariaHidden: !0,
                                            children: (0, o.jsx)("button", {
                                                type: "button",
                                                className: `${ff.Y0} ${ff.$E} ${ff.PG}`,
                                                disabled: eu || !i,
                                                onClick: e3,
                                                "aria-label": eg.intl.string(ep.default.wiguT0),
                                                children: (0, o.jsx)(s2.StopIcon, {
                                                    size: "custom",
                                                    width: 20,
                                                    height: 20,
                                                    color: "currentColor",
                                                }),
                                            }),
                                        })
                                      : e7
                                        ? (0, o.jsx)(dO.A, {
                                              settings: S.tierSettings,
                                              tiers: S.tiers,
                                              choices: S.choices,
                                              disabled: !M,
                                              onChange: N,
                                              collaboratorChatEnabled: P,
                                              onCollaboratorChatChange: e8,
                                              open: R,
                                              onOpenChange: T,
                                              className: `${ff.Y0} ${ff.$E}`,
                                              icon: (0, o.jsx)(c7.FiltersHorizontalIcon, {
                                                  size: "custom",
                                                  width: 20,
                                                  height: 20,
                                                  color: "currentColor",
                                              }),
                                          })
                                        : null,
                                e6 && e7 && P
                                    ? (0, o.jsx)(dO.A, {
                                          settings: S.tierSettings,
                                          tiers: S.tiers,
                                          choices: S.choices,
                                          disabled: !M,
                                          onChange: N,
                                          collaboratorChatEnabled: P,
                                          onCollaboratorChatChange: e8,
                                          open: R,
                                          onOpenChange: T,
                                          anchorRef: L,
                                          align: "left",
                                          hideTrigger: !0,
                                      })
                                    : null,
                            ],
                        }),
                        eo
                            ? (0, o.jsx)("div", {
                                  className: ff.fF,
                                  children: (0, o.jsx)(fd.A, { type: "submit", shape: "square", disabled: !eL }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    fx = 1500,
    fv = 1e3;
function fb(e) {
    e.preventDefault();
}
function fj(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
function fy(e) {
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
var fw = n(560652),
    fk = n(772461),
    fA = n(825484);
function fI(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, o.jsxs)(iW.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eg.intl.string(ep.default.W4DsVo),
        children: [
            (0, o.jsx)(A.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eg.intl.string(ep.default.W4DsVo),
            }),
            (0, o.jsx)(A.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eg.intl.format(ep.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, o.jsx)(A.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eg.intl.format(ep.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, o.jsxs)(fA.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, o.jsx)(j.$, {
                        variant: "primary",
                        onClick: () => (0, fk.kA)(t, l, "once"),
                        text: eg.intl.string(ep.default.B05C3K),
                    }),
                    (0, o.jsx)(j.$, {
                        variant: "secondary",
                        onClick: () => (0, fk.kA)(t, l, "always"),
                        text: eg.intl.string(ep.default["rGv+om"]),
                    }),
                    (0, o.jsx)(j.$, {
                        variant: "secondary",
                        onClick: () => (0, fk.kA)(t, l, "deny"),
                        text: eg.intl.string(ep.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var fC = n(986109);
let fS = u.createContext(null);
function fN(e) {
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
        f = u.useContext(fS),
        [m, h] = u.useState(() => tk.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
        p = u.useCallback((e) => {
            e.target === e.currentTarget && h(!0);
        }, []);
    return (0, o.jsx)("li", {
        onContextMenu: c,
        onAnimationEnd: m ? void 0 : p,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: d()(fC.xk, { [fC.g5]: m, [fC.Qo]: i, [fC.jL]: a, [fC.q3]: s }),
        children: n,
    });
}
function fE(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function f_(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != fE(e) || r);
}
var fM = n(506774);
let fP = "conjureTipDismissals",
    fR = new Set(),
    fT = new Set(),
    fL = 0;
function fD() {
    let e = fM.w.get(fP);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function fO(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return fR.has(((n = e.id), `${t}:${n}`));
        case "app":
            return fD().app[t]?.includes(e.id) === !0;
        case "forever":
            return fD().forever.includes(e.id);
    }
}
function fF(e, t) {
    if (null == e.dismissal || fO(e, t)) return;
    let n = fD();
    switch (e.dismissal) {
        case "session":
            var l;
            fR.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            fM.w.set(fP, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            fM.w.set(fP, { ...n, forever: [...n.forever, e.id] });
    }
    (fL++, fT.forEach((e) => e()));
}
function fq(e) {
    return (fT.add(e), () => fT.delete(e));
}
let fG = {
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
            if (!t || n || r || i || a || f_(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    fU = new Map(),
    f$ = "live_behind";
var fz = n(880084),
    fB = n(722268);
function fW(e, t, n) {
    let l = u.useMemo(() => sS(t), [t]),
        { saved: r, canceled: i, superseded: a } = sq(e, l, n),
        s = (0, m.bG)(
            [sC.A],
            () => {
                let t = sC.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : sU({ kind: "settings", request: l, askId: n, saved: r, canceled: i, superseded: a }, t).status;
            },
            [l, n, e, r, i, a],
        );
    return u.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var fK = n(985751);
function fH(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function fV(e) {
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
function fX(e) {
    return fV(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let fY = [6e4, 9e4, 12e4];
var fZ = n(292771);
function fJ(e) {
    let { presentation: t, render: n } = e,
        l = (0, m.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
        [r, i] = u.useState([{ presentation: t, leaving: !1 }]),
        a = r.find((e) => !e.leaving)?.presentation;
    a !== t &&
        i([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let s = u.useRef(null),
        c = u.useRef(null),
        f = u.useRef(null),
        h = u.useRef(a);
    u.useLayoutEffect(() => {
        let e,
            t,
            n = s.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            i = r?.querySelector("[data-conjure-tip-icon]"),
            o = c.current,
            u = f.current,
            d = r?.offsetHeight ?? 0,
            m =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((c.current = m), (f.current = d));
        let p = h.current !== a;
        if (((h.current = a), !p || l || null == u || null == o || null == i || null == m)) return;
        let g = o.width / Math.max(1, m.width);
        (i.animate(
            [
                {
                    transform: `translate(${o.left - m.left}px, ${o.top - m.top}px) scale(${g})`,
                    transformOrigin: "top left",
                },
                { transform: "none", transformOrigin: "top left" },
            ],
            { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        ),
            n.animate([{ height: `${u}px` }, { height: `${d}px` }], {
                duration: 260,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
            }));
    });
    let p = r.some((e) => e.leaving);
    return (
        u.useEffect(() => {
            if (!p) return;
            let e = setTimeout(() => i((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [p, r]),
        (0, o.jsx)("div", {
            ref: s,
            className: fZ.wg,
            children: r.map((e) =>
                (0, o.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(fZ.qd, e.leaving ? fZ.dv : fZ.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var fQ = n(247171);
function f0(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, o.jsxs)("div", {
        className: d()(fQ.row, r),
        children: [
            (0, o.jsx)(A.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(fQ.gutter, fQ[n]),
                "aria-hidden": !0,
                children: (0, o.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, o.jsx)("div", { className: fQ.content, children: i }),
        ],
    });
}
var f1 = n(830205);
function f2(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, o.jsx)(f0, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: f1.aK,
        children: (0, o.jsxs)("div", {
            className: f1.n8,
            children: [
                (0, o.jsx)(A.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: f1.Qq,
                    children: l,
                }),
                null != n
                    ? (0, o.jsx)("div", {
                          className: f1.X8,
                          children: (0, o.jsx)(nd.m, {
                              text: eg.intl.string(eg.t.WAI6xu),
                              asContainer: !0,
                              children: (0, o.jsx)(nf.K, {
                                  "aria-label": eg.intl.string(eg.t.WAI6xu),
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
function f4(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = u.useRef(!1),
        a = u.useRef(!1);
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
                    eg.intl.formatToPlainString(ep.default.tPn7DK, { permissions: (0, eQ.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, o.jsx)(f2, {
        icon: uH.ShieldIcon,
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
var f3 = n(443865),
    f5 = n(716502);
function f6(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, o.jsx)(f0, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: f5.Nr,
        children: (0, o.jsxs)("section", {
            className: f5.Qs,
            children: [
                l,
                null != n
                    ? (0, o.jsx)("div", {
                          className: f5.X8,
                          children: (0, o.jsx)(nd.m, {
                              text: eg.intl.string(eg.t.WAI6xu),
                              asContainer: !0,
                              children: (0, o.jsx)(nf.K, {
                                  "aria-label": eg.intl.string(eg.t.WAI6xu),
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
function f7(e) {
    let { children: t } = e;
    return (0, o.jsx)(A.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: f5.DD,
        children: t,
    });
}
function f8(e) {
    let { children: t } = e;
    return (0, o.jsx)(A.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: f5.rf,
        children: t,
    });
}
function f9(e) {
    let { children: t } = e;
    return (0, o.jsx)("div", { className: f5.o1, children: t });
}
let me = {
    ...fG,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, o.jsxs)(f6, {
            icon: f3.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, o.jsx)(f7, { children: eg.intl.string(ep.default.OJlbhX) }),
                (0, o.jsx)(f8, { children: eg.intl.string(ep.default["3vJBni"]) }),
                (0, o.jsx)(f9, {
                    children: (0, o.jsx)(j.$, {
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
var mt = n(95635);
function mn(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, ch.A)(t, n);
    return (0, o.jsx)(f2, {
        icon: mt.UploadIcon,
        onDismiss: l,
        children: eg.intl.format(ep.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let ml = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && f_(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, o.jsx)(f4, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: fE(n),
                copy: (function (e) {
                    if (!f_(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = fE(e);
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
        id: f$,
        priority: 2,
        resolve: function (e) {
            var t;
            let { turn: n, publish: l, draftHasText: r, idleMs: i } = e;
            return null == n ||
                r ||
                l?.state !== "action_needed" ||
                !l.isUpdate ||
                null != l.disabledReason ||
                l.status?.safetyHold === !0 ||
                i < 12e4 ||
                (null != n.publishCta && cf(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(f$)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, o.jsx)(mn, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    me,
];
var mr = n(817921);
function mi(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, e0.Ay)(e),
                        s = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        c = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        d = (0, fB.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        h = Math.max((0, fK.r)(c, r), (0, fK.r)(f, r)),
                        p = null != (0, sp.pL)(e),
                        g = (0, fB.$p)(e),
                        x = (0, m.bG)(
                            [ti.A],
                            () => ti.A.isProjectPublishing(e) || ti.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, m.bG)(
                            [ti.A],
                            () => {
                                let t = ti.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, lu.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, m.yK)(
                            [eJ.Ay, fz.Ay],
                            () => {
                                if (eJ.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, eQ.Zu)(eJ.Ay.getIntegrationStatus(e)),
                                    n = fz.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, eQ.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = u.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || fH(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, tS.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!fH(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, tS.BL)(n)) return n;
                                    if (!(0, tS.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != tN(t),
                        A = null == w || fX(w) ? null : w,
                        I = null == w || fV(w) || k ? null : w,
                        C = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        S = fW(e, C, o?.id),
                        N = C?.settings_keys?.length ?? 0,
                        E = (0, m.bG)([sC.A], () => N > 0 && null == sC.A.getSettings(e), [N, e]),
                        _ = (0, fk.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, tS.Ji)(t)) || !!(0, tS.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !fX(w)) &&
                            !k &&
                            S?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != c ? Math.max(0, h - c) : 0,
                        quietMs: null != f ? Math.max(0, h - f) : 0,
                        justRemixed: null != C,
                        publishEvalPending: p,
                        publishEvalShown: g,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = fU.get(`${e}:${n}`);
                            return null != l
                                ? (function (e, t, n) {
                                      let l = 0;
                                      for (let r = e.length - 1; r >= 0 && e[r].created_at > t; r--) {
                                          let t = e[r];
                                          "user" === t.role && (null == t.user_id || t.user_id === n) && l++;
                                      }
                                      return l;
                                  })(t, l, s)
                                : null;
                        },
                        isDismissed: (t) => fO(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, fY);
            (u.useSyncExternalStore(fq, () => fL),
                (i = u.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                u.useEffect(() => {
                    i && fF(fG, t);
                }, [i, t]));
            let { callout: s, hint: o } = (function (e, t, n) {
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
                c = [s, o].filter((e) => null != e);
            return (
                u.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of c)
                        0 !== a.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                fU.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => fF(e.tip, t) : void 0 },
                }))
            );
        })(ml, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, o.jsx)(fN, {
              role: "assistant",
              continuation: !0,
              children: (0, o.jsx)("div", {
                  className: mr.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, o.jsx)(fJ, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let ma = /^m\d+$/;
function ms(e) {
    return !ma.test(e) && !e.startsWith("optimistic:");
}
function mo(e) {
    return (
        !0 === e.interrupted ||
        !0 === e.continued ||
        ("side_reply" === e.kind && !e.id.startsWith("at:")) ||
        "publish_notice" === e.kind ||
        ("project_event" === e.kind &&
            (e.projectEvent?.type !== "upstream_update_notice" || !0 === e.projectEvent.auto_applied))
    );
}
function mu(e) {
    return "assistant" !== e.role || !0 === e.continued || null == e.turn_id || e.id.startsWith("turn:")
        ? e.id
        : `turn:${e.turn_id}`;
}
function mc(e, t) {
    if (mo(e) || !ms(mu(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, tS.BL)(e) &&
              ("" !== n ||
                  null != e.proposal ||
                  (null != e.attachments && e.attachments.length > 0) ||
                  (e.projectEvent?.type === "upstream_update_notice" && !0 !== e.projectEvent.auto_applied));
}
function md(e, t) {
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
                          return null != t
                              ? eg.intl.formatToPlainString(ep.default["uYy/XJ"], { source: t })
                              : eg.intl.string(ep.default.wut0GX);
                      }
                  })(e)
                : void 0;
    return {
        id: mu(e),
        role: e.role,
        content: n,
        ...("user" === e.role && null != e.user_id ? { userId: e.user_id } : {}),
        createdAt: e.created_at,
        ...(null != l ? { previewFallback: l } : {}),
    };
}
var mf = n(52133);
function mm(e) {
    let { guildId: t, update: n } = e;
    return (0, o.jsxs)(o.Fragment, {
        children: [
            " ",
            eg.intl.format(n ? ep.default.esEGL5 : ep.default["XrN+Bg"], {
                onOpen: () => (0, eS.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var mh = n(521277);
function mp(e) {
    return (0, m.bG)([eJ.Ay, ue.A], () => {
        let t = eJ.Ay.getProject(e);
        return null == t ? "" : (ue.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var mg = n(951465),
    mx = n(369455);
function mv(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        u = mp(a),
        c =
            null ==
            (i = (0, m.bG)([eJ.Ay, eY.A], () => {
                let e = eJ.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (eY.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, m.cf)([eJ.Ay, ti.A, eY.A, eZ.A], () => {
            let e = eJ.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eU.q7.AUTOMOD) === !0 ||
                    ti.A.getPublishStatus(a)?.surface === "automod",
                n = eY.A.getGuild(e.guild_id),
                l = null != n && eZ.A.can(e2.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, o.jsxs)(A.E, {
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
                    name: u,
                    server: c?.name ?? "",
                    onOpenServer: () => {
                        null != c && (0, eS.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, o.jsx)(mm, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, o.jsx)(mb, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function mb(e) {
    let { projectId: t, notice: n } = e,
        l = (0, mh.Ay)(t, n);
    return null == l
        ? null
        : (0, o.jsxs)(o.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eg.intl.format(ep.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, o.jsx)(
                                    nX.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: mx.Z,
                                        onClick: () => (0, mh.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eg.intl.format(ep.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, mh.tA)(t, l);
                                null != e && (0, mg.A)(e);
                            },
                        }),
              ],
          });
}
var mj = n(505527),
    my = n(367790),
    mw = n(354777),
    mk = n(491182),
    mA = n(74096),
    mI = n(549587),
    mC = n(448368),
    mS = n(21299),
    mN = n(538355),
    mE = n(715628),
    m_ = n(752636),
    mM = n(9842),
    mP = n(589022),
    mR = n(967198),
    mT = n(863071),
    mL = n(943444);
let mD = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    mO =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function mF(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function mq(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function mG(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = mq(e, t),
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
    if (mF(r) && mF(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && mF(mq(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function mU(e, t) {
    let { streaming: n } = t,
        l = (0, m.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
        r = n && !l,
        [i, a] = u.useState(() => ({ target: e, length: e.length })),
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
                      for (; i > 0 && mG(t, i);) i--;
                      return i;
                  })(s.target, e, s.length)
                : e.length,
        }),
        r || s.length === e.length || (s = { target: e, length: e.length }),
        s !== i && a(s));
    let o = r && s.length < e.length,
        c = u.useRef(s);
    u.useLayoutEffect(() => {
        c.current = s;
    });
    let d = u.useRef(0),
        f = u.useRef(0);
    (u.useEffect(() => {
        if (o)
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
                                        for (; l > t + 1 && n - l < 12 && mD.has(e.charAt(l - 1));) l--;
                                        return mD.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var o = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    mO.lastIndex = 0;
                                    let a = mO.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = mO.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let u = o;
                                for (; u < t.length && u - o < 32 && mG(t, u);) u++;
                                return u;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && a({ target: e.target, length: l });
                    }
                    d.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(d.current)
            );
    }, [o]),
        u.useEffect(() => {
            if (o)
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
        }, [o]));
    let h = Math.min(s.length, e.length);
    return { text: h >= e.length ? e : e.slice(0, h), revealing: r && h < e.length };
}
var m$ = n(890377),
    mz = n(92446),
    mB = n(957565),
    mW = n(180227);
function mK(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, o.jsx)("div", {
              className: d()(mW.QE, { [mW.Rn]: t }),
              children: (0, o.jsx)(rM.Ay, {
                  children: n.map((e) =>
                      (0, o.jsx)(
                          rM.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function mH(e) {
    return null == e
        ? []
        : [{ id: "reply", label: eg.intl.string(eg.t["5IEsGx"]), icon: u_.ArrowAngleLeftUpIcon, onClick: e }];
}
function mV(e) {
    return mB.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eg.intl.string(eg.t.JrGD7E),
                  icon: rN.CopyIcon,
                  onClick: () => (0, mB.C)((0, mT.ON)(e)),
              },
          ]
        : [];
}
function mX(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eg.intl.string(ep.default.CXtLD2),
                          tooltip: eg.intl.string(ep.default.DOb1HM),
                          icon: m$.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eg.intl.string(ep.default.urZwpN),
                          icon: rh.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, o.jsx)(mK, { groupStart: n, actions: [...i, ...mH(r), ...mV(t)] });
}
function mY(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eg.intl.string(ep.default.H8Jfhu), icon: lz.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: mz.BugIcon, onClick: i }];
    return (0, o.jsx)(mK, { groupStart: n, actions: [...mH(l), ...a, ...mV(t), ...s] });
}
var mZ = n(767059);
let mJ = (0, ul.createChannelRecord)({ id: "conjure-builder", type: e2.rbe.DM }),
    mQ = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    m0 = { ...mQ, id: "0" };
function m1(e, t) {
    return null == e ? e : (0, o.jsx)("div", { className: d()(mW.Yq, { [mW.x1]: t }), children: e });
}
function m2(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let m4 = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function m3(e, t, n) {
    let l = u.useMemo(() => (0, sY.aW)(e.content) || (0, mT.mU)(e.content) || (0, mL.qG)(e.content), [e.content]),
        { content: r } = (0, mN.A)(l ? null : e, m4),
        i = u.useMemo(() => (l ? (0, mw.z2)(c1.U, e, m4).content : null), [l, e]) ?? r,
        a = u.useMemo(() => ({ message: e, channel: mJ, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, o.jsx)(mA.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, mE.A)(a, i);
}
function m5(e) {
    let [t, n] = u.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = u.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = u.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, mS.m)(e, null, t.usernameProfile, l),
        a = (0, mS.Jo)(t.avatarProfile, l),
        s = (0, m.bG)([mR.A], () => mR.A.getGuildId()),
        c = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()),
        d = u.useCallback(
            (t) => {
                let n = r4.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, o.jsx)(mP.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let m6 = { formatInline: !0, allowGameMentions: !0 };
function m7(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = u.useMemo(() => "" !== n.content && ((0, sY.aW)(n.content) || (0, mT.mU)(n.content)), [n.content]),
        { content: s } = (0, mN.A)(a ? null : n, m6),
        c = u.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, mw.z2)(c1.U, n, m6).content : s;
            return null == r
                ? e
                : (0, o.jsxs)(o.Fragment, {
                      children: [
                          (0, o.jsxs)("span", {
                              className: mW.GV,
                              children: [
                                  (0, o.jsx)(w.ExperimentalDirectSelectIcon, {
                                      className: mW.Rj,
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
            [iQ.A],
            () => ({
                isReplyAuthorBlocked: !l && iQ.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && iQ.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        h = u.useMemo(() => (0, uR.FT)(null, null), []),
        p = u.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        g = (0, uR.X4)(l ? null : n),
        x = (0, uR.X4)(t),
        v = m5(n),
        b = (0, o.jsx)(mC.A, {
            repliedAuthor: l ? p : g,
            baseAuthor: x,
            baseMessage: t,
            channel: mJ,
            referencedMessage: { state: mM.a.LOADED, message: n },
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
        ? (0, o.jsxs)("div", {
              className: mW.UP,
              children: [b, (0, o.jsx)("img", { className: mW._E, src: mZ, alt: "" })],
          })
        : b;
}
function m8(e) {
    let t = e?.role === "assistant",
        n = (0, dW.vm)(null == e || t ? void 0 : e.userId),
        l = u.useMemo(() => (null == e ? null : fo(e.content)), [e]);
    return {
        referenced: u.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, un.Ay)({ channelId: mJ.id, content: i, author: t ? m0 : n });
            return (0, ut.rh)({ ...a, id: e.id, timestamp: m2(e.createdAt, a.timestamp), state: e2.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function m9(e) {
    let { message: t, author: n } = e,
        l = m5(t);
    return (0, o.jsx)(mI.Ay, {
        message: t,
        channel: mJ,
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
function he(e) {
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
        f = (0, dW.vm)(l),
        m = u.useMemo(() => (0, uR.FT)(f, null), [f]),
        { referenced: h, selected: p, isAssistantTarget: g } = m8(a),
        x = u.useMemo(() => fo(t), [t]),
        v = x?.body ?? t,
        b = (0, dU.Qu)(v),
        j = u.useMemo(() => (null == a ? void 0 : { channel_id: mJ.id, message_id: a.id }), [a]),
        y = u.useMemo(() => {
            if (null == f) return null;
            let e = (0, un.Ay)({ channelId: mJ.id, content: v, author: f });
            return (0, ut.rh)({
                ...e,
                timestamp: m2(n, e.timestamp),
                state: e2.cmJ.SENT,
                ...(null != j ? { type: e2.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, o.jsx)(
              ht,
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
function ht(e) {
    let {
            message: t,
            author: n,
            content: l,
            selected: r,
            referenced: i,
            replySelected: a,
            isAssistantReplyTarget: s,
            onJumpToReplied: u,
            accessories: c,
            groupStart: d = !0,
            onQueuedAction: f,
            onReply: m,
        } = e,
        h = m3(t, l);
    return (0, o.jsx)(mk.A, {
        className: mW.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, o.jsx)(m7, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: u,
                  }),
        childrenHeader: d || null != i ? (0, o.jsx)(m9, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, o.jsxs)("div", {
                      className: mW.zq,
                      children: [
                          (0, o.jsxs)("span", {
                              className: mW.GV,
                              children: [
                                  (0, o.jsx)(w.ExperimentalDirectSelectIcon, {
                                      className: mW.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, o.jsx)("span", { className: mW.WO, children: h }),
                      ],
                  }),
        childrenAccessories: m1(c, "" !== l),
        childrenButtons: (0, o.jsx)(mX, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function hn(e) {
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
        { text: d, revealing: f } = mU(t, { streaming: (0, m.bG)([t7.A], () => s && t7.A.isFocused(), [s]) }),
        h = u.useMemo(() => (0, uR.FT)(null, null), []),
        p = u.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        { referenced: g, selected: x, isAssistantTarget: v } = m8(r),
        b = u.useMemo(() => (null == r ? void 0 : { channel_id: mJ.id, message_id: r.id }), [r]),
        [j] = u.useState(() => (0, un.Ay)({ channelId: mJ.id, content: "", author: mQ })),
        y = u.useMemo(
            () =>
                (0, ut.rh)({
                    ...j,
                    timestamp: m2(n, j.timestamp),
                    state: e2.cmJ.SENT,
                    ...(null != b ? { type: e2.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = u.useMemo(() => y.set("content", d), [y, d]),
        k = u.useMemo(
            () => (0, m_.A)({ message: y, channel: mJ, author: p, guildId: void 0, isGroupStart: a }),
            [y, p, a],
        ),
        A = m3(w, d, mW.OS);
    return (0, o.jsxs)("div", {
        className: mW.$4,
        "data-replying": null != g ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, o.jsx)(mk.A, {
                className: mW.yE,
                author: p,
                childrenRepliedMessage:
                    null == g
                        ? null
                        : (0, o.jsx)(m7, {
                              baseMessage: y,
                              referenced: g,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: m1(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, o.jsx)("img", { className: mW.st, src: mZ, alt: "" }) : null,
        ],
    });
}
var hl = n(981879);
function hr(e) {
    let { messageId: t, reaction: n } = e,
        l = u.useMemo(
            () =>
                (0, ut.rh)(
                    { ...(0, un.Ay)({ channelId: mJ.id, content: "" }), id: `conjure:${t}`, state: e2.cmJ.SENT },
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
        u.useEffect(() => {
            let e = { id: n.emojiId, name: n.emoji };
            function t() {
                (ts.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: mJ.id,
                    messageId: l.id,
                    users: [mQ],
                    emoji: e,
                    reactionType: mj.v6.NORMAL,
                }),
                    ts.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: mJ.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: mj.v6.NORMAL,
                    }));
            }
            return (
                t(),
                ts.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    ts.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, o.jsx)("div", {
            className: hl.H,
            children: (0, o.jsx)(my.A, {
                message: l,
                channel: mJ,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var hi = n(990779),
    ha = n(155899);
function hs(e) {
    let { onSelect: t, onClose: n = nY.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, o.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        onSelect: t,
        children: (0, o.jsxs)(nw.rX, {
            children: [
                null != l
                    ? (0, o.jsx)(nw.Dr, {
                          id: "reply",
                          label: eg.intl.string(eg.t["5IEsGx"]),
                          icon: u_.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, o.jsx)(nw.Dr, {
                          id: "restore-version",
                          label: eg.intl.string(ep.default.H8Jfhu),
                          icon: lz.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, o.jsx)(nw.Dr, { id: "view-trace", label: "View Trace", icon: mz.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function ho(e) {
    let t,
        {
            row: n,
            projectId: l,
            highlighted: r = !1,
            replying: i = !1,
            replyTo: a,
            onJumpTo: s,
            onReply: u,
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
        w = null != y && null != v ? () => hu(y, v) : void 0,
        k =
            ((t =
                eI() && "assistant" === j.role && (0, tS.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, m.bG)(
                [hi.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : hi.A.getTimingTraces(l).findLast((e) => {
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
        I = null != u && mc(j, n.content) ? () => u(md(j, "" !== n.content ? n.content : void 0)) : void 0,
        C = mu(j),
        S = a?.id ?? j.in_reply_to,
        N = j.restoreProposal;
    return (0, o.jsx)(fN, {
        rowKey: n.key,
        role: "assistant",
        anchorId: C,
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
                              (0, o.jsx)(hs, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, o.jsx)(hn, {
            groupStart: n.groupStart,
            buttons: (0, o.jsx)(mY, {
                groupStart: n.groupStart,
                content: n.content,
                onReply: I,
                onRestoreVersion: w,
                onViewTrace: A,
            }),
            content: n.content,
            createdAt: j.created_at,
            replyTo: a,
            onJumpToReplied: null != S && null != s ? () => s(S) : void 0,
            accessories: (0, o.jsx)(c3, {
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
                              hu(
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
function hu(e, t) {
    (0, ha.F)({ onConfirm: () => t(e) });
}
var hc = n(288539),
    hd = n(677683),
    hf = n(677690),
    hm = n(159711);
function hh(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, m.bG)([hd.A], () => hd.A.getOutcome(l))),
            (n = (0, m.bG)(
                [t6.A, r4.default, iQ.A],
                () => {
                    let e = t?.status === "pinned" ? t6.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, iJ.m1)(e, r4.default, iQ.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eg.intl.string(ep.default.UGAfl9);
    return null != r
        ? (0, o.jsx)(ih, {
              title: a,
              children: (0, o.jsx)(A.E, {
                  className: hm.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eg.intl.formatToPlainString(ep.default.gKe6Lw, { channelName: i ?? "" })
                          : eg.intl.string(ep.default["+kpQ3v"]),
              }),
          })
        : (0, o.jsx)(ih, { title: a, children: (0, o.jsx)(hp, { projectId: l }) });
}
function hp(e) {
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
                        [aN.A, eZ.A],
                        () =>
                            null == t
                                ? []
                                : aN.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === e2.rbe.GUILD_VOICE && eZ.A.can(e2.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, i] = u.useState(null),
                [a, s] = u.useState(!1),
                [o, c] = u.useState(!1),
                d = l.find((e) => e.id === r) ?? null,
                f = n?.application_id,
                h = u.useCallback(async () => {
                    if (null == d || null == f) return;
                    (s(!0), c(!1));
                    let t = await (0, hf.pk)(d.id, f);
                    (s(!1), t ? (0, hf.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                p = u.useCallback(() => (0, hf.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: d,
                setPicked: i,
                pinning: a,
                failed: o,
                pin: h,
                skip: p,
            };
        })(t),
        f = (0, aw.A)(n, "voice"),
        h = u.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, o.jsx)("div", {
        className: hm.r,
        children: (0, o.jsxs)(iW.B, {
            gap: 12,
            children: [
                (0, o.jsx)(A.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eg.intl.string(ep.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, o.jsx)(iz.Z, {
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
                    : (0, o.jsx)(A.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eg.intl.string(ep.default.JVUsIY),
                      }),
                (0, o.jsxs)("div", {
                    className: hm.o,
                    children: [
                        (0, o.jsx)(j.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eg.intl.string(ep.default.Iw0l8o),
                            disabled: a,
                            onClick: d,
                        }),
                        h.length > 0
                            ? (0, o.jsx)(j.$, {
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
var hg = n(504972);
function hx(e, t, n) {
    return (0, o.jsx)(hc.A, { userId: e, content: `@${t}` }, n);
}
function hv(e) {
    let { items: t } = e;
    return (0, o.jsx)("ul", {
        className: hg.e,
        children: t.map((e, t) =>
            (0, o.jsx)(
                "li",
                {
                    className: hg.y,
                    children: (0, o.jsx)(A.E, { variant: "body-md/normal", color: "text-default", children: e }),
                },
                t,
            ),
        ),
    });
}
function hb(e) {
    var t;
    let { projectId: n, askId: l, event: r, canSend: i = !1 } = e,
        a = (function (e, t, n) {
            let l = t.actor_user_id;
            u.useEffect(() => {
                (0, dW.Y_)(l);
            }, [l]);
            let r = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l]),
                i = (0, r3.tx)(r),
                a = mp(e),
                s =
                    (0, m.bG)([eY.A], () => (null == t.guild_id ? null : eY.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eg.intl.string(ep.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, m.bG)([eY.A], () => (null == o ? null : eY.A.getGuild(o)?.name), [o]),
                d = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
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
        })(n, r, hx),
        s = fW(n, r, l),
        c = (0, m.bG)([a7.A], () => null != a7.A.getCopy(n), [n]),
        d = u.useCallback(() => {
            (0, eb.dv)(n, eg.intl.string(ep.default.IzTY5k), void 0, { inReplyTo: l });
        }, [l, n]);
    if ("voice_channel_pin" === r.type) return (0, o.jsx)(hh, { projectId: n });
    if ("upstream_update_notice" === r.type)
        return (0, o.jsxs)(iW.B, {
            gap: 8,
            align: "start",
            children: [
                (0, o.jsx)(A.E, { variant: "body-md/normal", color: "text-default", children: a }),
                (0, o.jsx)(hv, { items: r.summary }),
                !0 === r.auto_applied
                    ? null
                    : (0, o.jsx)(j.$, {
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
                ? (0, o.jsxs)(iW.B, {
                      gap: 8,
                      children: [
                          (0, o.jsx)(A.E, { variant: "body-md/normal", color: "text-default", children: a }),
                          (0, o.jsx)(hv, { items: f }),
                      ],
                  })
                : (0, o.jsx)(A.E, { variant: "body-md/normal", color: "text-default", children: a });
    return null == s
        ? h
        : (0, o.jsxs)(iW.B, {
              gap: 8,
              children: [h, (0, o.jsx)(c0, { projectId: n, kind: "settings", request: s.request, askId: l })],
          });
}
let hj = u.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                u = n.message,
                c =
                    ((t = "user" === n.kind ? u.id : null),
                    iS.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, sY.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = u.in_reply_to,
                        f = null != s.onReply && mc(u) ? () => s.onReply?.(md(u)) : void 0;
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, o.jsx)(he, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            replyTo: s.replyTo,
                            onJumpToReplied: null != d && null != s.onJumpTo ? () => s.onJumpTo?.(d) : void 0,
                            onReply: f,
                            accessories:
                                null != t || null != c || null != u.agentReaction
                                    ? (0, o.jsxs)(o.Fragment, {
                                          children: [
                                              null != t ? (0, o.jsx)(rY, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, o.jsx)(di, { send: c }) : null,
                                              null != u.agentReaction
                                                  ? (0, o.jsx)(hr, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: sJ(l, u, a),
                        }),
                    });
                }
                case "prose": {
                    let { replyTo: e, onJumpTo: t } = s;
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, o.jsx)(hn, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            replyTo: e,
                            onJumpToReplied: null != e && null != t ? () => t(e.id) : void 0,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, o.jsx)(rY, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                }
                case "activity":
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, o.jsx)(c4, {
                            projectId: l,
                            steps: u.steps,
                            segment: n.segment,
                            active: n.active,
                            closed: n.closed,
                            segmentDurationMs: n.segmentDurationMs,
                            reportsDuration: n.reportsDuration,
                            hostsChecklist: n.hostsChecklist,
                            turnActive: n.turnActive,
                            checklistSuperseded: n.checklistSuperseded,
                            durationMs: null != u.finished_at ? u.finished_at - u.created_at : void 0,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "publishNotice":
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, o.jsx)(hn, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, o.jsx)(mv, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, o.jsx)(hn, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, o.jsx)(hb, {
                                          projectId: l,
                                          askId: u.id,
                                          event: u.projectEvent,
                                          canSend: null != s.onCardReply,
                                      }),
                        }),
                    });
                case "interrupted":
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, o.jsx)(c4, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, o.jsx)(fN, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, o.jsx)(c4, {
                            projectId: l,
                            steps: hy,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, o.jsx)(ho, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, mf.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, mf.A)(e.row, t.row, ["message"]) &&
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
                (0, mf.A)(e.replyTo, t.replyTo) &&
                (0, mf.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    hy = [],
    hw = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    hk = new WeakMap();
function hA(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function hI(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let hC = ["wheel", "touchstart", "pointerdown", "keydown"];
function hS(e) {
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
let hN = u.memo(function (e) {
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
            handleRef: k,
            onShowsLatestChange: I,
        } = e,
        C = u.useRef(null),
        [S, N] = u.useState(null),
        E = u.useCallback((e) => {
            ((C.current = e), N(e));
        }, []),
        [_, M] = u.useState(null),
        P = u.useRef(0);
    u.useEffect(() => () => window.clearTimeout(P.current), []);
    let R = u.useCallback((e) => {
            (M(e), window.clearTimeout(P.current), (P.current = window.setTimeout(() => M(null), 1600)));
        }, []),
        T = (0, m.bG)([ti.A], () => ti.A.getPublishStatus(t)),
        L = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
        D = u.useMemo(() => {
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
                        a = hk.get(r);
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
                            a = s4({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            o = (0, rg.C6)(e.steps, { turnActive: i }),
                            { lastWork: u, open: c } = (0, rg.CT)(o, { turnActive: i }),
                            d = o.at(-1)?.index,
                            f = !1;
                        for (let n of o) {
                            if (null != n.prose && hw.test(n.prose.content)) f = !0;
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
                                        reportsDuration: n.index === u,
                                        hostsChecklist: n.hasTodos,
                                        turnActive: rx(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = hw.test(e.content ?? "");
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
                                : o.every((e) => !e.hasTodos) &&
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
                    (hk.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return cd(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = cm.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), cm.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        O = u.useMemo(() => D.map((e) => e.key), [D]),
        [F, q] = u.useState(null),
        G = (function (e, t, n) {
            if (null == t) return hA(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : hI(e, t.endKey, t.end - 1) + 1,
                i = hI(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), hA(e, i, r));
        })(O, F, b),
        U = u.useRef(G),
        $ = u.useRef(O),
        z = u.useRef(D),
        B = u.useRef(null),
        W = u.useRef(null),
        [K] = u.useState(() => (0, fw.eg)(t)),
        H = u.useRef(new Set(K ? O : [])),
        V = u.useRef(null),
        X = u.useRef(!1),
        Y = u.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = X.current ? hS(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [x]);
    u.useLayoutEffect(() => {
        let e = x.current?.getScrollerNode();
        if (null == e || null == S) return;
        let t = () => {
            X.current = !1;
        };
        for (let n of hC) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of hC) e.removeEventListener(n, t);
        };
    }, [x, S]);
    let Z = u.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = C.current;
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
            B.current = null != a && null != s ? { key: s, offset: a.getBoundingClientRect().top - n } : null;
        }, [x]),
        J = u.useCallback(() => {
            let e = x.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), hA(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), hA(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? hA(e, a, t.end) : null;
            })($.current, U.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, eb.P6)(t) : null != n && q(n);
        }, [x, v, t]),
        Q = u.useRef(null),
        ee = u.useCallback(
            (e) => {
                var n;
                let l;
                ((Q.current = null), (X.current = !1));
                let r =
                        "u" > typeof CSS && "function" == typeof CSS.escape
                            ? CSS.escape(e)
                            : e.replace(/["\\]/g, "\\$&"),
                    i = `[data-conjure-message="${r}"]`,
                    a = C.current?.querySelector(i);
                if (null != a) {
                    (j(), q(U.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let s = z.current.findIndex(
                    (t) => ("user" === t.kind || "closing" === t.kind) && (t.message.id === e || mu(t.message) === e),
                );
                if (-1 === s) {
                    (0, eb.P6)(t) && (Q.current = e);
                    return;
                }
                (j(),
                    (W.current = () => {
                        (C.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    q(((n = $.current), hA(n, (l = Math.max(0, s - 30)), l + 60))));
            },
            [R, j, t],
        );
    (u.useEffect(() => {
        let e = Q.current;
        null != e && ee(e);
    }, [D, ee]),
        u.useImperativeHandle(
            k,
            () => ({
                handleScroll() {
                    (Z(),
                        q((e) => {
                            let t = U.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        J());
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
                    let e = B.current;
                    return null == e ? null : { window: U.current, anchor: e };
                },
                restore(e) {
                    let { window: t, anchor: n } = e;
                    if (!$.current.includes(n.key)) return !1;
                    (j(), (B.current = n));
                    let l = U.current;
                    if (l.startKey === t.startKey && l.endKey === t.endKey) {
                        let e = x.current?.getScrollerNode(),
                            t = C.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                        null != e &&
                            null != t &&
                            (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                    } else q(t);
                    return !0;
                },
                jumpTo: ee,
            }),
            [Z, J, j, x, ee],
        ));
    let et = u.useCallback(() => {
        null != w ? w() : x.current?.scrollToBottom();
    }, [w, x]);
    u.useLayoutEffect(() => {
        if (null == S) return;
        let e = S.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), v.current)) return void et();
                    (Y(), Z());
                }
            });
        return (t.observe(S), () => t.disconnect());
    }, [S, Y, Z, et, v]);
    let en = null == G.endKey;
    (u.useLayoutEffect(() => I?.(en), [en, I]),
        u.useLayoutEffect(() => {
            ((U.current = G), ($.current = O), (z.current = D));
        }),
        u.useLayoutEffect(() => {
            let e = x.current?.getScrollerNode(),
                l = C.current,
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
                let t = B.current,
                    n = -1;
                for (let e = D.length - 1; e >= 0; e--)
                    if (H.current.has(D[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? D.slice(n + 1) : [],
                    a = null != L && i.some((e) => "user" === e.kind && e.message.user_id === L),
                    s = X.current && i.some((e) => "user" === e.kind);
                if (r && v.current && null != hS(l)) (j(), q(U.current), (X.current = !0), Y());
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
                let o = W.current;
                ((W.current = null), o?.(), Z(), J());
            }
            H.current = new Set(O);
        }, [t, n, D, O, G.start, G.end, L, x, et, v, j, y, Y, Z, J]));
    let el = u.useMemo(() => tN(n), [n]),
        er = u.useMemo(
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
        ea = u.useMemo(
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
        es = u.useMemo(
            () =>
                (function (e) {
                    let t,
                        n = (function (e) {
                            let t = new Map();
                            for (let n of e) {
                                if (mo(n)) continue;
                                let e = md(n);
                                ms(e.id) && (t.set(e.id, e), n.id !== e.id && ms(n.id) && t.set(n.id, e));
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
                        let o = !(0, tS.B5)(n) && !0 !== n.continued && (0, tS.BL)(n);
                        (("" !== n.content ||
                            (0, tS.B5)(n) ||
                            o ||
                            n.steps.some(rg.Gs) ||
                            null != (0, rg.lt)(n.steps)) &&
                            ((t = void 0), (i = 0)),
                            o && r.clear());
                    }
                    return l;
                })(n),
            [n],
        ),
        eo = n.at(-1),
        eu =
            (eo?.role !== "assistant" || null == eo.awaitingUser || null == eo.secretRequest
                ? null
                : !eo.setupRequestCanceled && (0, tS.BL)(eo)
                  ? eo.awaitingUser
                  : null) ?? void 0,
        ec = (0, m.bG)([sC.A], () => sC.A.getSettings(t)?.secrets, [t]),
        ed = (0, fk.WT)(t),
        ef = u.useMemo(() => sA(n, ec), [n, ec]);
    if (!(0, tS.i_)(n)) {
        if ("loading" === l)
            return (0, o.jsx)("ol", {
                className: d()(fC.x7, fC.jH),
                "aria-busy": !0,
                children: (0, o.jsx)("li", { className: fC.Ub, children: (0, o.jsx)(tl.y, {}) }),
            });
        let e = "unavailable" === l ? ep.default.Td4Sf4 : ep.default.V1QiNz;
        return (0, o.jsx)("ol", {
            className: fC.x7,
            children: (0, o.jsx)(fN, { role: "assistant", children: (0, o.jsx)(hn, { content: eg.intl.string(e) }) }),
        });
    }
    return (0, o.jsx)(fS.Provider, {
        value: H,
        children: (0, o.jsxs)("ol", {
            ref: E,
            className: fC.x7,
            children: [
                D.slice(G.start, G.end).map((e) => {
                    let n = e.message,
                        l = es.get(n.render_id),
                        i = "prose" === e.kind || "closing" === e.kind ? e.proseKey : void 0,
                        a = null != i ? l?.prose?.get(i) : l?.direct,
                        u = mu(n),
                        c = null != p && (p === u || p === n.id);
                    if ("closing" !== e.kind)
                        return (0, o.jsx)(
                            hj,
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
                    let d = n === eo;
                    return (0, o.jsx)(
                        hj,
                        {
                            row: e,
                            projectId: t,
                            highlighted: _ === u || _ === n.id,
                            replying: c,
                            replyTo: a,
                            onJumpTo: ee,
                            onReply: g,
                            planVersion: er.get(n.render_id),
                            pickedIdeaIds: ea.get(n.render_id),
                            secretRequestAwaiting: d ? eu : void 0,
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
                          (0, o.jsx)(
                              fN,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, o.jsx)(hn, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, o.jsx)(fI, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eu && en
                    ? (0, o.jsx)(fN, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, o.jsx)(hn, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, o.jsx)(A.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eg.intl.string(ep.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                en ? (0, o.jsx)(mi, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var hE = n(731084),
    h_ = n(336288),
    hM = n(966507),
    hP = n(187447);
function hR(e) {
    let { activity: t, id: n } = e,
        l = (0, tA.j)(),
        { text: r, revealing: i } = mU(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        a = u.useRef(null),
        s = u.useRef(!0),
        c = u.useRef(0),
        f = u.useCallback(() => {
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
        u.useLayoutEffect(() => {
            if (!s.current) return;
            let e = a.current;
            e?.scrollToBottom({
                callback: () => {
                    let t = e.getScrollerNode();
                    null != t && (c.current = t.scrollTop);
                },
            });
        }, [r]),
        (0, o.jsx)("div", {
            id: n,
            role: "tooltip",
            className: hP.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, o.jsx)(rf.Ch, {
                ref: a,
                onScroll: f,
                className: hP.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, o.jsx)("div", {
                    className: d()(c2.PT, hP.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, c1.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var hT = n(53659);
function hL(e) {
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
        x = u.useRef(null),
        v = u.useId(),
        [b, j] = u.useState(null),
        y = (0, hE.xu)({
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
        w = (0, hM.A)(l),
        k = (0, hE.e5)(y, l, w),
        I = y === hE.kx["0"],
        C = y === ep.default.rOmyii,
        [S, N] = u.useState(p ?? k),
        [E, _] = u.useState(C);
    E !== C && _(C);
    let M = (0, tA.j)();
    (r || C || E || (0, hE.E4)(k, S) || (!M && !I)) && S !== k && N(k);
    let P = u.useRef(k);
    (u.useEffect(() => {
        P.current = k;
    }, [k]),
        u.useEffect(() => {
            E || g?.(S);
        }, [S, E, g]));
    let R = u.useRef(null),
        T = u.useRef(S);
    u.useEffect(() => {
        T.current = S;
    }, [S]);
    let L = u.useRef(I),
        D = u.useRef(0);
    (u.useEffect(() => {
        ((L.current = I), !I && (0, hE.E8)(T.current) && N(P.current));
    }, [I]),
        u.useEffect(() => {
            if (!M) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, hE.E8)(T.current) ? D.current + 1 : 0), N((0, hE.Ov)(D.current)))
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
    let O = null != t && "" !== t.text,
        F = t?.session ?? null,
        q = O && null != F && b === F,
        G = u.useCallback(() => {
            O && null != F && j((e) => (e === F ? null : F));
        }, [O, F]),
        U = u.useCallback(() => j(null), []);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: U,
        renderPopout: () => (0, o.jsx)(hR, { id: v, activity: t }),
        children: () =>
            (0, o.jsxs)(nX.D, {
                innerRef: x,
                className: d()(hT.hF, O && hT.Xd),
                "aria-label": eg.intl.string(
                    i
                        ? ep.default.qqlUiW
                        : y === ep.default.j8tmjK
                          ? ep.default.j8tmjK
                          : I
                            ? hE.kx["0"]
                            : ep.default["Uuj/gh"],
                ),
                "aria-expanded": q,
                "aria-describedby": q ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": k,
                onClick: G,
                children: [
                    (0, o.jsx)("span", {
                        className: hT.bl,
                        children: (0, o.jsx)(h_.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, o.jsx)("span", {
                        className: hT.xu,
                        "aria-hidden": !!c || !!I || !!C || void 0,
                        children:
                            M && !C
                                ? (0, o.jsx)(c6.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: hT.yE,
                                  })
                                : (0, o.jsx)(A.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: hT.yE,
                                      children: S,
                                  }),
                    }),
                    C && null != l ? (0, o.jsx)(tw.A, { children: (0, hE.FC)(l) }) : null,
                ],
            }),
    });
}
let hD = { second: 1e3, minute: 6e4 };
function hO(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = u.useState(() => Date.now());
    return (
        u.useEffect(() => {
            let n;
            if (null == e) return;
            let r = hD[t];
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
var hF = n(719374);
function hq(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = hO(t);
    return (0, o.jsx)(A.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: hF.$,
        "data-conjure-turn-timer": !0,
        children: (0, rj.C7)(l),
    });
}
function hG(e) {
    let { startedAt: t } = e,
        n = hO(t, "minute");
    return (0, o.jsx)(tw.A, { role: "timer", children: (0, rj.Us)(n) });
}
var hU = n(885574),
    h$ = n(242779),
    hz = n(436804);
function hB(e) {
    return e.toLocaleString();
}
function hW(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, o.jsxs)("div", {
        className: hz.Q$,
        children: [
            (0, o.jsxs)("div", {
                className: hz.mf,
                children: [
                    (0, o.jsx)(A.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, o.jsxs)(A.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [hB((0, h$.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, o.jsxs)(A.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    hB(n.input_tokens),
                    " in \xb7 ",
                    hB(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${hB(n.cache_creation_input_tokens)} cache write \xb7 ${hB(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function hK(e) {
    let { project: t } = e,
        n = (0, h$.wU)(t.compaction),
        l = (0, h$.wU)(t.classifier),
        r = (0, h$.wU)(t.image),
        i = (0, h$.wV)(t.orchestrator, t.codegen),
        a = (0, h$.wV)(i, n);
    return (0, o.jsxs)("div", {
        className: hz.si,
        role: "dialog",
        "aria-label": eg.intl.string(ep.default.p5EGzq),
        children: [
            (0, o.jsx)("div", {
                className: hz.Q$,
                children: (0, o.jsxs)("div", {
                    className: hz.mf,
                    children: [
                        (0, o.jsx)(A.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eg.intl.formatToPlainString(ep.default.gMuw5d, {
                                mp: hB((0, h$.a7)(t.cost_usd)),
                            }),
                        }),
                        (0, o.jsxs)(A.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, o.jsx)(hW, { label: eg.intl.string(ep.default["9Sj3SX"]), usage: i }),
            (0, o.jsx)(hW, { label: eg.intl.string(ep.default.ANCEo3), usage: n }),
            (0, o.jsx)(hW, { label: eg.intl.string(ep.default.ugL6D4), usage: l, cached: !1 }),
            (0, o.jsx)(hW, { label: eg.intl.string(ep.default.DHr5On), usage: r, cached: !1 }),
            (0, o.jsxs)("div", {
                className: hz.mf,
                children: [
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eg.intl.string(ep.default["8OUg09"]),
                    }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, h$.sj)(a) ? "\u2014" : `${Math.round(100 * (0, h$.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function hH(e) {
    let { project: t } = e,
        n = u.useRef(null);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, o.jsx)(hK, { project: t }),
        children: (e) =>
            (0, o.jsx)(nX.D, {
                innerRef: n,
                className: hz.Y$,
                "aria-label": eg.intl.string(ep.default.Z96gxQ),
                ...e,
                children: (0, o.jsx)(hU.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var hV = n(997421);
function hX(e) {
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
        g = (0, eC.Zv)(t),
        x = (0, m.bG)([ti.A], () => ti.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, m.bG)([ti.A], () => (0, lu.fc)(ti.A.getPublishStatus(t), ti.A.getPublishAdds(t)), [t]),
        [b, j] = u.useState(null),
        y = u.useCallback(
            (e) =>
                j(
                    (0, hE.E8)(e) || e === eg.intl.string(ep.default.mKK6wB) || e === eg.intl.string(ep.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == h ? null : (0, hE.uc)(h),
        k = null != i,
        I = i ?? (n ? l : void 0),
        C = n || r || k || !0 === f,
        S = a6(p);
    return (0, o.jsxs)("div", {
        className: hV.jf,
        children: [
            (0, o.jsxs)("div", {
                className: hV.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    C || a || g || x
                        ? (0, o.jsx)(hL, {
                              activity: s,
                              compacting: c,
                              retry: d,
                              saving: f,
                              restoring: r,
                              remixing: k,
                              recalling: a,
                              controlling: g,
                              publishPending: x && C,
                              publishing: x,
                              publishAdds: v,
                              spoken: b,
                              onSpokenChange: y,
                          })
                        : null,
                    null != I ? (0, o.jsx)(hq, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, o.jsx)(hG, { startedAt: I }) : null,
            null == h || null == w
                ? null
                : (0, o.jsxs)("span", {
                      className: hV.BP,
                      children: [
                          (0, o.jsx)(A.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": w.aria,
                              children: w.text,
                          }),
                          (0, o.jsx)(hH, { project: h }),
                      ],
                  }),
            "open" !== p && ("connecting" !== p || S)
                ? (0, o.jsx)(A.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eg.intl.formatToPlainString(ep.default["tCo+ZM"], { status: (0, hE.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: hV.XF,
                      children: (0, hE.Db)(p),
                  })
                : null,
        ],
    });
}
var hY = n(698638),
    hZ = n(608711);
function hJ(e) {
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
        I = (0, m.bG)([sl.A], () => sl.A.getModelSettings(d), [d]),
        C = u.useRef(null),
        S = u.useRef(null),
        N = u.useRef(null),
        E = u.useRef(null),
        {
            stickToBottomRef: _,
            pinned: M,
            atBottom: P,
            unpin: R,
            pinToBottom: T,
            scrollToBottom: L,
            releasePinHold: D,
            showsLatest: O,
            showsLatestRef: F,
            handleShowsLatestChange: q,
            updatePin: G,
        } = (function (e) {
            let t = u.useRef(!0),
                [n, l] = u.useState(!0),
                [r, i] = u.useState(!0),
                a = u.useRef(!1),
                s = u.useRef(!1),
                o = u.useRef(0),
                c = u.useCallback(() => {
                    ((s.current = !1), (a.current = !0), (t.current = !1), l(!1));
                }, []),
                d = u.useCallback(() => {
                    ((a.current = !1), (t.current = !0), i(!0), l(!0));
                }, []),
                f = u.useCallback(() => {
                    ((a.current = !1), (s.current = !1));
                }, []),
                m = u.useCallback(() => {
                    let t = e.current;
                    if (null == t) return;
                    ((s.current = !0), t.scrollToBottom());
                    let n = t.getScrollerNode();
                    null != n && (o.current = n.scrollTop);
                }, [e]),
                [h, p] = u.useState(!0),
                g = u.useRef(!0),
                x = u.useCallback((e) => {
                    ((g.current = e), p(e));
                }, []);
            u.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of hC) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of hC) t.removeEventListener(e, f);
                    };
                }
            }, [e, f]);
            let v = u.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getScrollerNode(),
                    u = r?.scrollTop ?? 0,
                    c = u < o.current;
                o.current = u;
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
        U = u.useCallback(() => {
            (T(), N.current?.showLatest(L));
        }, [T, L]),
        $ = u.useCallback(() => {
            function e() {
                let e = C.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (D(), F.current ? e() : N.current?.showLatest(e));
        }, [D, F]),
        z = u.useCallback(() => {
            (G(), N.current?.handleScroll());
            let e = E.current;
            null != e && (e.position = _.current ? null : (N.current?.snapshot() ?? null));
        }, [G, _]),
        B = u.useContext(eL.A) === d;
    u.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eO.A.getProjectView(d).chatScroll };
        return ((E.current = e), () => (0, eD.g7)(d, { chatScroll: e.position }));
    }, [B, d]);
    let W = u.useRef(!B);
    (u.useLayoutEffect(() => {
        if (W.current || !(0, tS.i_)(v)) return;
        W.current = !0;
        let e = eO.A.getProjectView(d).chatScroll;
        null != e && N.current?.restore(e) !== !0 && null != E.current && (E.current.position = null);
    }, [v, d]),
        u.useLayoutEffect(() => {
            let e = C.current;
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
                    r && (_.current ? L() : N.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [L, _]),
        u.useEffect(() => {
            (0, eb.ensureConnection)(d);
        }, [d]),
        (0, sQ.E1)(d, (0, tA.j)()));
    let K = (function (e) {
            let t = (0, tc.ss)(e),
                n = (0, e0.Ay)(e),
                l = n?.guildId ?? null,
                r = (0, m.bG)([eY.A], () => (null == l ? null : (eY.A.getGuild(l)?.name ?? null))),
                [i, a] = u.useState(null),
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
            let t = (0, m.bG)([sH.A], () => sH.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : sV.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = sK.A.getSubmitRequestURL();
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
            ((t = (0, m.bG)([ta.A], () => ta.A.getFailure(d))),
            (n = u.useCallback(() => (0, sw.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eg.intl.format(ep.default.Up6Ssw, { reason: t }),
                      retry: { text: eg.intl.string(ep.default["ywA+ET"]), onClick: n },
                  }),
        X = (0, m.bG)([ta.A], () => ta.A.getSetupStartedAt(d), [d]),
        [Y, Z] = u.useState(null),
        J = Y?.projectId === d ? Y.target : null,
        [Q, ee] = u.useState(0),
        et = u.useCallback(
            (e) => {
                (Z({ projectId: d, target: e }), ee((e) => e + 1));
            },
            [d],
        ),
        en = u.useCallback(() => Z(null), []),
        el = u.useCallback(() => {
            null != J && N.current?.jumpTo(J.id);
        }, [J]),
        er = u.useCallback(
            (e, t, n) => {
                (U(), (0, eb.dv)(d, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [U, d],
        ),
        ei = u.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    (U(), n(e, t, l));
                    return;
                }
                er(e, t, l);
            },
            [U, er],
        ),
        ea = u.useCallback(
            (e) => {
                let t = a7.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !sn &&
                        ((sn = !0),
                        (0, ed.A)({
                            title: eg.intl.string(ep.default["5+rrdk"]),
                            subtitle: eg.intl.string(ep.default.vroUpo),
                            confirmText: eg.intl.string(ep.default.m6iDSK),
                            cancelText: eg.intl.string(eg.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                sn = !1;
                            },
                        }))
                    );
                e();
            },
            [d],
        ),
        es = u.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of iC)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eb.re)(e, l.nonce),
                        (function (e) {
                            let t = iC.get(e);
                            (iC.delete(e), iN(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                tC.A.isThinking(d)) &&
                (0, eb.fu)(d);
        }, [d]),
        eo = u.useCallback(
            (e) => {
                (U(), (0, i_.RQ)(d, e.implementation_prompt));
            },
            [U, d],
        ),
        eu = u.useCallback(
            (e) => {
                (U(), (0, i_.RQ)(d, e));
            },
            [U, d],
        ),
        [ec, ef] = (function (e) {
            let [t, n] = u.useState(() => s1(e)),
                [l, r] = u.useState(e),
                i = l !== e,
                a = i ? s1(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        em = (function (e) {
            let t = (0, m.bG)([a7.A], () => a7.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, a9.cg)(e),
                [a, s] = u.useState(() => Date.now()),
                o = n?.status === "updating";
            u.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = u.useCallback(() => {
                (0, a8.PO)(e);
            }, [e]);
            return u.useMemo(() => {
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
                    : o || l
                      ? {
                            tone: "neutral",
                            title: eg.intl.string(ep.default["5/M5Gm"]),
                            subtitle: eg.intl.string(o ? ep.default.FbHw7C : ep.default.pNteZ7),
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
            }, [t, n, o, l, i, r, a, c]);
        })(d),
        eh = u.useCallback(() => er(eg.intl.string(ep.default["t5CN3+"])), [er]),
        ex = u.useCallback(
            (e, t, n) => {
                (U(), (0, i_.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [U, d],
        ),
        ev = u.useCallback((e) => (0, sr.X)(d, e), [d]),
        ej = u.useCallback((e) => (0, lM.vX)(d, e), [d]),
        ey = u.useCallback((e) => (0, lT.gn)(d, "chat", Array.from(e), ej), [d, ej]),
        ew = a6(b),
        ek = f?.status === "restoring",
        eA = "open" === b && !ek,
        eI = v[v.length - 1],
        eC = eI?.render_id ?? null,
        eS = null != eI && "assistant" === eI.role && null != eI.proposal,
        eN = eI?.role === "assistant" ? (eI.proposal ?? null) : null,
        eE = null != eN ? eI.id : null,
        e_ = u.useMemo(() => tN(v), [v]),
        eM = u.useRef(!1),
        eP = u.useRef(null),
        eR = u.useRef(!0);
    (u.useEffect(
        () => (
            (eR.current = !0),
            () => {
                eR.current = !1;
            }
        ),
        [],
    ),
        u.useEffect(() => {
            eP.current = null;
        }, [d]),
        u.useEffect(() => {
            (eA && null != e_) || (eP.current = null);
        }, [eA, e_]));
    let eT = u.useRef({
        canSend: eA,
        pendingProposalMessageId: eE,
        pendingPlanId: e_,
        lastMessageKey: eC,
        projectId: d,
    });
    u.useLayoutEffect(() => {
        eT.current = { canSend: eA, pendingProposalMessageId: eE, pendingPlanId: e_, lastMessageKey: eC, projectId: d };
    }, [eA, eE, e_, eC, d]);
    let eF = u.useCallback(async () => {
            let e = e_ ?? eE,
                t = null != e && eP.current?.key === e && eP.current.lastMessageKey === eC;
            if (!eM.current && eA && !t) {
                eM.current = !0;
                try {
                    if ((U(), null != eN && !(await sh(d, eN)))) return;
                    let e = eT.current;
                    if (!eR.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eE) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eP.current?.key === t && eP.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eP.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, i_.RQ)(d, eg.intl.string(ep.default.Zc7gML)));
                } finally {
                    eM.current = !1;
                }
            }
        }, [eA, U, d, eN, eE, e_, eC]),
        [eq, eG] = u.useState(null),
        eU = u.useMemo(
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
        ez = u.useCallback(() => {
            null != e$ && eG(e$.id);
        }, [e$]),
        [eB, eW] = u.useState(null),
        eK = (function (e) {
            let [t, n] = u.useState(null),
                l = u.useRef(null),
                r = u.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                i = t?.projectId === e ? t : null,
                a = u.useCallback(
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
                s = u.useCallback(() => r(null), [r]),
                o = u.useCallback(
                    (e) => {
                        let t = l.current;
                        t?.request.id === e && (t.clearComposer(), r(null));
                    },
                    [r],
                );
            return { request: i?.request ?? null, open: a, close: s, sent: o };
        })(d),
        eH = eI?.appBuildRequest != null && (0, tS.BL)(eI) && eI.appBuildRequest.id !== eB ? eI.appBuildRequest : null,
        eV = eK.request ?? (null == e$ ? eH : null),
        eX = null == eK.request ? e$ : null,
        eZ = null != eV && eV === eK.request,
        { close: eJ, sent: eQ } = eK,
        e1 = eK.request?.id,
        e2 = u.useCallback(() => {
            eZ ? eJ() : null != eV && eW(eV.id);
        }, [eV, eZ, eJ]),
        e4 = u.useCallback(
            (e) => {
                (null != e1 && eQ(e1),
                    (0, h.P0)({
                        text: eg.intl.formatToPlainString(ep.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [e1, eQ],
        ),
        e3 =
            ((l = (0, m.bG)([sC.A], () => sC.A.getSettings(d), [d])),
            (r = sT()),
            (i = u.useMemo(
                () =>
                    (function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s$;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            if (null == r || "assistant" !== r.role) continue;
                            let i = (function (e, t, n, l) {
                                let r = (0, tS.BL)(e) ? e.secretRequest : void 0;
                                if (null != r && r.fields.length > 0)
                                    return {
                                        kind: "keys",
                                        request: r,
                                        status: sA(t, n?.secrets).get(e.render_id) ?? "open",
                                    };
                                let i = sL(e);
                                return null == i
                                    ? null
                                    : {
                                          kind: "settings",
                                          request: i,
                                          askId: e.id,
                                          canceled: e.setupRequestCanceled,
                                          saved: sO(e.id, t, l),
                                          superseded: sD(t).has(e.id),
                                      };
                            })(r, e, t, n);
                            if (null == i) continue;
                            if (null != r.turn_id && null == r.settled_at && !e[(0, tS.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = sU(i, t);
                            return a > 0 ? { id: (0, tS.MI)(r), needed: a, form: s } : null;
                        }
                        return null;
                    })(v, l, r),
                [v, l, r],
            )),
            (a = i?.id),
            {
                ask: i,
                dismiss: u.useCallback(async () => {
                    if (null != a)
                        try {
                            let e = await (0, sk.h)(d, "/agent/cancel-setup-request", {
                                method: "POST",
                                query: { id: a },
                            });
                            if (!e.ok) throw Error(`Cancel setup request failed (${e.status})`);
                            (ts.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                sG.A.showToast({ text: eg.intl.string(ep.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            sG.A.showToast({ text: eg.intl.string(ep.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e5, e6] = u.useState(null),
        e7 = eX?.id ?? eV?.id,
        e8 = null != e$ || null != eV;
    u.useLayoutEffect(() => {
        let e = S.current?.getScrollerNode(),
            t = e5?.firstElementChild;
        if (null == e5 || null == e || !(0, lS.vq)(t, HTMLElement) || null == e7) return;
        function n() {
            _.current && L();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - e5.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [e5, e7, S, L, _]);
    let e9 = tI({
            historyLoaded: (0, m.bG)([tC.A], () => tC.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, m.bG)([tC.A], () => tC.A.isHistoryUnavailable(d), [d]),
            connState: b,
        }),
        te = !(0, tS.i_)(v),
        tt = "loading" === e9 && te,
        tn = u.useMemo(() => {
            for (let e = v.length - 1; e >= 0; e--) {
                let t = v[e];
                if ("assistant" === t.role && !(0, tS.BL)(t)) return t;
            }
        }, [v]),
        tl = null != tn,
        tr = (0, sp.XY)(d, x, tl, ec),
        ti =
            ((s = (0, m.bG)([tC.A], () => tC.A.getMessages(d), [d])),
            (c = (0, m.bG)([tC.A], () => tC.A.getQueuedMessages(d), [d])),
            u.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        to = null != tn ? (0, sX.S)(tn) : void 0,
        tu = eS && eA ? eF : void 0,
        td = u.useCallback(() => {
            let e = eT.current;
            eR.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eP.current?.key !== e.pendingPlanId || eP.current.lastMessageKey !== e.lastMessageKey) &&
                ((eP.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                U(),
                (0, i_.RQ)(d, eg.intl.string(ep.default.EMgIuY)));
        }, [U, d]),
        [tf, tm] = u.useState(null),
        [th, tp] = u.useState(tl);
    (th !== tl && (tp(tl), tl || tm(null)),
        u.useEffect(() => {
            if (!tl) return;
            let e = S.current?.getScrollerNode(),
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
        }, [tl, tn?.steps, O]));
    let tg = O ? tf : "bottom",
        tx = u.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), (0, rg.w)(e) ?? eg.intl.string(ep.default.t8skVB)) : "";
        }, [tn]),
        tv = u.useMemo(() => (null != tn ? ((0, rg.lt)(tn.steps) ?? tn.todos) : void 0), [tn]),
        tb = tn?.provisionalTodo,
        tj = null != tn && rx(tn),
        ty = u.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), oh((0, rg.Jf)(e, !0).tasks)) : void 0;
        }, [tn]);
    return (0, o.jsxs)("section", {
        ref: C,
        "data-conjure-chat": !0,
        className: hZ.TE,
        children: [
            eA
                ? (0, o.jsx)(rp.A, {
                      title: eg.intl.string(ep.default.gy7byi),
                      description: eg.intl.string(ep.default["dkv/WO"]),
                      icons: hY.ir,
                      onDrop: ey,
                  })
                : null,
            (0, o.jsx)(iI, {
                onJumpToActivity: $,
                line: tx,
                placement: tl && "top" === tg ? "top" : null,
                todos: tv,
                todosLive: tj,
                provisionalTodo: tb,
                agents: ty,
            }),
            (0, o.jsxs)("div", {
                className: hZ.JX,
                children: [
                    (0, o.jsx)(rf.Ch, {
                        ref: S,
                        onScroll: z,
                        scrollbarGutter: tt ? "both-edges" : "stable",
                        className: P ? hZ.N$ : `${hZ.N$} ${hZ.hB}`,
                        children: (0, o.jsx)(sY.Fu.Provider, {
                            value: d,
                            children: (0, o.jsx)(hN, {
                                projectId: d,
                                messages: v,
                                emptyState: e9,
                                liveClarificationId: eX?.id,
                                onPickIdea: eA ? eo : void 0,
                                onAskForIdeas: eA ? eh : void 0,
                                draftHasText: ec,
                                onApprovePlan: eA ? td : void 0,
                                onRestoreVersion: ek || tl ? void 0 : p,
                                onCardReply: eA ? eu : void 0,
                                replyingToId: J?.id ?? null,
                                onReply: eA ? et : void 0,
                                scrollerRef: S,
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
                    (0, o.jsx)("div", {
                        className: hZ.NJ,
                        children: (0, o.jsx)(hX, {
                            projectId: d,
                            thinking: tl,
                            turnStartedAt: to,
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
                        : (0, o.jsx)("div", {
                              ref: e6,
                              className: hZ.B5,
                              children: (0, o.jsx)(
                                  a5,
                                  { projectId: d, clarification: eX, onSubmit: eA ? ex : void 0, onDismiss: ez },
                                  eX.id,
                              ),
                          }),
                    null == eV
                        ? null
                        : (0, o.jsx)("div", {
                              ref: e6,
                              className: hZ.B5,
                              children: (0, o.jsx)(
                                  iZ,
                                  { projectId: d, request: eV, canSend: eA, onDismiss: e2, onSent: eZ ? e4 : void 0 },
                                  eV.id,
                              ),
                          }),
                ],
            }),
            (0, o.jsxs)("div", {
                className: hZ.Jx,
                children: [
                    (0, o.jsx)(iI, {
                        onJumpToActivity: $,
                        line: tx,
                        placement: tl && "bottom" === tg ? "bottom" : null,
                        todos: tv,
                        todosLive: tj,
                        provisionalTodo: tb,
                        agents: ty,
                    }),
                    (0, o.jsx)(i$, { projectId: d }),
                    null == tr ? null : (0, o.jsx)(sy, { pending: tr }, tr.publishTurnId),
                    null == V
                        ? null
                        : (0, o.jsx)("div", {
                              className: hZ.qB,
                              children: (0, o.jsx)(rm.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: V.message,
                                  action: V.retry,
                              }),
                          }),
                    null == K
                        ? null
                        : (0, o.jsxs)("div", {
                              className: hZ.Db,
                              children: [
                                  (0, o.jsx)(rm.w, { type: "warning", role: "status", message: K.message }),
                                  (0, o.jsx)("div", {
                                      className: hZ.jU,
                                      children: (0, o.jsx)(nd.m, {
                                          text: eg.intl.string(eg.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, o.jsx)(nf.K, {
                                              "aria-label": eg.intl.string(eg.t.WAI6xu),
                                              icon: rh.XSmallIcon,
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
                        : (0, o.jsx)("div", {
                              className: hZ.qB,
                              children: (0, o.jsx)(rm.w, {
                                  type: H.blocked ? "critical" : "warning",
                                  role: H.blocked ? "alert" : "status",
                                  message: H.message,
                              }),
                          }),
                    null == e3.ask ? null : (0, o.jsx)(sW, { projectId: d, ask: e3.ask, onDismiss: e3.dismiss }),
                    null == em || e8 ? null : (0, o.jsx)(st, { bar: em, canSend: eA && !tl, onSendPrompt: er }),
                    (0, o.jsx)(fg, {
                        projectId: d,
                        canSend: eA,
                        initialConnecting: "connecting" === b && !ew && tl && !ek,
                        running: tl,
                        restoring: ek,
                        onSend: ei,
                        replyingTo: J,
                        onCancelReply: en,
                        onJumpToReplying: el,
                        replyFocusNonce: Q,
                        confirmBeforeSend: ea,
                        onInterrupt: eA ? es : void 0,
                        onUploadFile: ej,
                        onImport: g,
                        onSendToOtherProjects: e8 ? void 0 : eK.open,
                        onApprove: tu,
                        questionOpen: e8,
                        secretPending: e3.ask?.form.kind === "keys",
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
let hQ = new Set();
var h0 = n(142397);
function h1(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let t = (0, m.bG)(
                    [eJ.Ay, eY.A],
                    () => {
                        let t = eJ.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eY.A.getGuild(t);
                        return null != n && (0, cI.Kt)(n);
                    },
                    [e],
                ),
                [n, l] = u.useState(() => hQ.has(e));
            u.useEffect(() => {
                l(hQ.has(e));
            }, [e]);
            let r = u.useCallback(() => {
                (hQ.add(e), l(!0));
            }, [e]);
            return !t || n ? null : { message: eg.intl.string(ep.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eg.intl.string(eg.t.WAI6xu);
    return (0, o.jsxs)("div", {
        role: "status",
        className: h0.M0,
        children: [
            (0, o.jsx)(A.E, {
                tag: "span",
                variant: "body-sm/normal",
                color: "none",
                className: h0.Kk,
                children: (0, o.jsx)(hU.CircleInformationIcon, {
                    size: "xs",
                    color: tj.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-strong", className: h0.iU, children: n.message }),
            (0, o.jsx)("div", {
                className: h0.VN,
                children: (0, o.jsx)(nd.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, o.jsx)(nf.K, {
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
var h2 = n(649361),
    h4 = n(283973);
function h3(e) {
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
        r = u.useRef(null);
    if (null == l) return null;
    let i = eg.intl.string(ep.default["08CnFY"]);
    return (0, o.jsx)(nj.Q, {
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
            return () => (0, o.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, o.jsx)(lI.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: h4.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var h5 = n(761508),
    h6 = n(209695);
function h7(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function h8(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function h9(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function pe(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function pt(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function pn(e) {
    return eg.intl.string("preview" === e ? ep.default["2yLYlG"] : ep.default.eiAi57);
}
let pl = ["all", "preview", "stable", "web"];
function pr(e) {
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
function pi(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eg.intl.formatToPlainString(ep.default["XO/bN4"], {
              p50: h7(e.memory_p50_bytes ?? 0),
              p999: h7(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let pa = {
    logs: () => ep.default.KtPwZU,
    db: () => ep.default["7l+DFG"],
    db_preview: () => ep.default.FAuffi,
    runtime: () => ep.default["Gkl+ab"],
    runtime_preview: () => ep.default.ynpJzv,
    bot: () => ep.default["5/i0cj"],
    bot_preview: () => ep.default.m2jsnw,
};
var ps = n(911608),
    po = n(177427),
    pu = n(400154);
function pc(e) {
    let { children: t } = e;
    return (0, o.jsx)("div", { className: pu.Mf, children: t });
}
function pd(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, o.jsxs)("div", {
        className: po.KE,
        children: [
            (0, o.jsx)("div", {
                className: po.IQ,
                children:
                    "loading" === n
                        ? (0, o.jsx)(tl.y, { type: tl.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eg.intl.string(ep.default.ZVByPX),
                            })
                          : null != t
                            ? (0, o.jsx)(A.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eg.intl.formatToPlainString(ep.default.INVO50, { time: pe(t) }),
                              })
                            : null,
            }),
            (0, o.jsx)(j.$, { variant: "secondary", size: "sm", text: eg.intl.string(ep.default.oKEgiu), onClick: l }),
        ],
    });
}
function pf(e) {
    let { children: t } = e;
    return (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function pm(e) {
    let { title: t, children: n } = e;
    return (0, o.jsxs)("section", {
        className: po.uW,
        "aria-label": t,
        children: [
            (0, o.jsx)(A.E, { variant: "body-xs/semibold", color: "text-muted", className: po.Gf, children: t }),
            n,
        ],
    });
}
function ph(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, o.jsxs)("div", {
        className: po.N8,
        children: [
            (0, o.jsxs)("div", {
                className: po.x7,
                children: [
                    (0, o.jsxs)("span", {
                        className: po.kS,
                        children: [i, (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, o.jsxs)("span", {
                        className: po.kS,
                        children: [
                            a,
                            (0, o.jsx)(A.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, o.jsx)(A.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function pp(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, o.jsxs)("div", {
        className: po.N8,
        children: [
            (0, o.jsxs)("div", {
                className: po.x7,
                children: [
                    (0, o.jsx)(A.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, o.jsx)(ps.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? po.dh : void 0,
            }),
        ],
    });
}
function pg(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, o.jsx)(ph, {
            label: eg.intl.string(ep.default.SXP7pD),
            value: eg.intl.string(ep.default.E5hKVi),
            hint: pr(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, o.jsx)(ph, {
            label: eg.intl.string(ep.default.SXP7pD),
            value: "\u2014",
            hint: eg.intl.string(ep.default.AGvoMJ),
        });
    let l = pi(n);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(ph, { label: eg.intl.string(ep.default["H/X+FI"]), value: h8(n.cpu_ms) }),
            null != l ? (0, o.jsx)(ph, { label: eg.intl.string(ep.default.lmFmMO), value: l }) : null,
        ],
    });
}
function px(e) {
    let { analytics: t } = e,
        n = eg.intl.string(ep.default.LoZwWn);
    if ("ok" !== t.status) return (0, o.jsx)(pm, { title: n, children: (0, o.jsx)(pf, { children: pr(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? pa[t] : null) ? eg.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, o.jsx)(pm, {
        title: n,
        children:
            0 === l.length
                ? (0, o.jsx)(pf, { children: eg.intl.string(ep.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, o.jsx)(
                          ph,
                          {
                              label: n,
                              value: eg.intl.formatToPlainString(ep.default["w/2voO"], { cpu: h8(t.cpu_ms) }),
                              hint: pi(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function pv(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, o.jsx)(u.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, o.jsx)(u.Fragment, { children: r("stable", l) }, "stable")),
        (0, o.jsx)(pm, {
            title: t,
            children: i.length > 0 ? i : (0, o.jsx)(pf, { children: eg.intl.string(ep.default.umcjif) }),
        })
    );
}
function pb(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, o.jsxs)(o.Fragment, {
              children: [
                  (0, o.jsx)(ph, {
                      label: eg.intl.formatToPlainString(ep.default["01ZMS4"], { env: pn(n) }),
                      value: ((t = l.connected), eg.intl.string(t ? ep.default.Wv025I : ep.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, o.jsx)(ph, {
                      label: eg.intl.string(ep.default["z1dh+F"]),
                      value: h9(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${pe(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, o.jsx)(ph, { label: eg.intl.string(ep.default.Iz5GnJ), value: h9(l.guild_count) }),
                  (0, o.jsx)(ph, {
                      label: eg.intl.string(ep.default["7UqtNv"]),
                      value: h9(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eg.intl.formatToPlainString(ep.default.MasSly, {
                                    code: l.last_close_code,
                                    time: pe(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default["x3+JXJ"]),
                            value: h9(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, o.jsx)(ph, { label: pn(n), value: eg.intl.string(ep.default.lTHQss) });
}
function pj(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, o.jsx)(ph, {
        label: pn(t),
        value: eg.intl.formatToPlainString(ep.default["Xq+wHT"], {
            requests: h9(n.requests),
            failures: h9(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eg.intl.formatToPlainString(ep.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: pe(n.last_failure.at),
                  })
                : eg.intl.formatToPlainString(ep.default["7KlGT6"], { time: pe(n.since) }),
    });
}
function py(e) {
    let { env: t, runtime: n } = e;
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(ph, {
                label: eg.intl.formatToPlainString(ep.default["92gVTm"], { env: pn(t) }),
                value: h9(n.connections),
            }),
            n.schedules.map((e) =>
                (0, o.jsx)(
                    ph,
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
                                  ? eg.intl.formatToPlainString(ep.default.wxAWNv, { time: pe(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function pw(e) {
    let { env: t, metrics: n } = e;
    return (0, o.jsx)(ph, {
        label: pn(t),
        value: eg.intl.formatToPlainString(ep.default.suAOj9, { calls: h9(n.calls), errors: h9(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function pk(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, o.jsx)(pm, {
            title: t,
            children: (0, o.jsx)(pf, { children: eg.intl.string(ep.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, o.jsxs)(pm, {
        title: t,
        children: [
            (0, o.jsx)(ph, {
                label: eg.intl.string(ep.default.xtD4Zp),
                value: h9(n.requests),
                hint: eg.intl.formatToPlainString(ep.default["7KlGT6"], { time: pe(n.since) }),
            }),
            (0, o.jsx)(ph, { label: eg.intl.string(ep.default.gfRhR3), value: h9(n.errors), critical: n.errors > 0 }),
            r
                ? (0, o.jsxs)(o.Fragment, {
                      children: [
                          (0, o.jsx)(pp, {
                              label: eg.intl.string(ep.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: h8,
                          }),
                          (0, o.jsx)(ph, {
                              label: eg.intl.string(ep.default.mSKImM),
                              value: h8(n.cpu_ms_total / n.requests),
                              hint: eg.intl.formatToPlainString(ep.default.JqMU05, {
                                  total: h8(n.cpu_ms_total),
                                  wall: h8(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, o.jsx)(ph, {
                      label: eg.intl.string(ep.default.LEJ5r3),
                      value: eg.intl.string(ep.default["2Ekb2b"]),
                      hint: eg.intl.string(ep.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, o.jsx)(ph, { label: eg.intl.string(ep.default.xvmL1D), value: h8(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, o.jsx)(ph, {
                      label: eg.intl.string(ep.default["4sQYwH"]),
                      value: h9(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, o.jsx)(ph, {
                label: eg.intl.string(ep.default.bQenOy),
                value: h9(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eg.intl.formatToPlainString(ep.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, o.jsx)(ph, { label: eg.intl.string(ep.default.xgpn4Y), value: pt(n.build) }) : null,
        ],
    });
}
function pA(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eg.intl.string(ep.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: pn("preview"), metrics: l },
                  { key: "stable", label: pn("stable"), metrics: n },
              ];
    return (0, o.jsx)(pm, {
        title: eg.intl.string(ep.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, o.jsx)(ph, { label: n, value: "\u2014" }, t)
                : (0, o.jsxs)(
                      u.Fragment,
                      {
                          children: [
                              (0, o.jsx)(ph, {
                                  label: eg.intl.formatToPlainString(ep.default.u7kJJ4, { env: n }),
                                  value: h7(l.r2_bytes),
                                  hint: eg.intl.formatToPlainString(
                                      l.r2_truncated ? ep.default.lH0oQw : ep.default.m9h02S,
                                      { count: h9(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, o.jsx)(pp, {
                                        label: eg.intl.formatToPlainString(ep.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: h7,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function pI(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, o.jsxs)(pc, {
        children: [
            (0, o.jsx)(pd, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, o.jsxs)(o.Fragment, {
                      children: [
                          (0, o.jsx)(pk, {
                              title: eg.intl.string(ep.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, o.jsx)(pk, {
                              title: eg.intl.string(ep.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, o.jsx)(pA, { status: t }),
                          null != t.bot
                              ? (0, o.jsx)(pv, {
                                    title: eg.intl.string(ep.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, o.jsx)(pb, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, o.jsx)(pv, {
                                    title: eg.intl.string(ep.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, o.jsx)(pj, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, o.jsx)(pv, {
                                    title: eg.intl.string(ep.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, o.jsx)(py, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, o.jsx)(pv, {
                                    title: eg.intl.string(ep.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, o.jsx)(pw, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, o.jsx)(px, { analytics: t.analytics }) : null,
                          (0, o.jsxs)(pm, {
                              title: eg.intl.string(ep.default.fQMpFp),
                              children: [
                                  (0, o.jsx)(ph, {
                                      label: pn("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? pt(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, o.jsx)(ph, {
                                      label: pn("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? pt(t.deployments.stable_build)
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
var pC = n(207438),
    pS = n(683438),
    pN = n(564218),
    pE = n(488412),
    p_ = n(667931);
function pM(e, t) {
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
var pP = n(36986),
    pR = n(311540),
    pT = n(747653),
    pL = n(880449);
function pD(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var pO = n(575759),
    pF = n(296032),
    pq = n(872892);
let pG = { running: pq.Vf, ok: pq.mo, error: pq.Sr };
function pU(e) {
    let { status: t } = e;
    return (0, o.jsx)("span", { className: `${pq.Om} ${pG[t]}`, role: "img", "aria-label": pE.Pv[t] });
}
function p$(e, t) {
    (0, lN.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, o.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function pz(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, o.jsxs)(nX.D, {
        className: pq.nM,
        onClick: n,
        children: [
            (0, o.jsxs)("div", {
                className: pq.sU,
                children: [
                    (0, o.jsx)(pU, { status: (0, p_.lQ)(t) }),
                    (0, o.jsx)(A.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: pq._k,
                        children: t.name,
                    }),
                    (0, o.jsx)(A.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, pE.LK)(t),
                    }),
                ],
            }),
            (0, o.jsx)(A.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, pE.Tl)(t),
            }),
            null == l
                ? null
                : (0, o.jsx)(A.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function pB(e) {
    let { projectId: t, traces: n } = e,
        l = u.useRef(null),
        r = u.useCallback(() => {
            let e = JSON.stringify({
                kind: "conjure.timing_traces",
                version: 1,
                project_id: t,
                exported_at: new Date().toISOString(),
                traces: n,
            });
            (0, pN.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, o.jsx)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eg.intl.string(ep.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, o.jsx)(nw.rX, {
                    children: (0, o.jsx)(nw.Dr, {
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
            return (0, o.jsx)(nf.K, {
                ...e,
                buttonRef: l,
                icon: uM.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function pW(e) {
    let t,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        { projectId: f } = e,
        [h, p] = u.useState(""),
        g =
            ((t = (0, m.yK)([hi.A], () => hi.A.getTimingTraces(f), [f])),
            (l = (0, m.yK)(
                [eJ.Ay],
                () => {
                    let e = eJ.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, m.bG)([pT.A], () => pT.A.getRecords())),
            (i = u.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, pL.x)(e) })),
                [l, r],
            )),
            (a = u.useMemo(() => pM(t, h), [t, h])),
            (s = u.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        pM(
                            i.map((e) => e.trace),
                            h,
                        ),
                    )),
                    i.filter((t) => e.has(t.trace))
                );
            }, [i, h])),
            (c = u.useMemo(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(pD(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(pD(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = u.useMemo(() => (0, pR.J)(pP.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return g.isEmpty
        ? (0, o.jsxs)("div", {
              className: pq.Ie,
              children: [
                  (0, o.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eg.intl.string(ep.default["25ufLG"]),
                  }),
                  (0, o.jsx)(A.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eg.intl.string(ep.default.HEpbKX),
                  }),
                  (0, o.jsx)(pO.y, {}),
              ],
          })
        : (0, o.jsxs)("div", {
              className: pq.nd,
              children: [
                  (0, o.jsxs)("div", {
                      className: pq.Ko,
                      children: [
                          (0, o.jsx)("div", {
                              className: pq.fH,
                              children: (0, o.jsx)(pS.I, {
                                  query: h,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: eg.intl.string(ep.default.zNEBix),
                                  "aria-label": eg.intl.string(ep.default.zNEBix),
                              }),
                          }),
                          (0, o.jsx)(pO.y, {}),
                          (0, o.jsx)(pB, { projectId: f, traces: g.workerTraces }),
                      ],
                  }),
                  (0, o.jsxs)(rf.Ch, {
                      className: pq.XG,
                      children: [
                          (0, o.jsx)(pF.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, o.jsx)(A.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eg.intl.string(ep.default.qr85rh),
                                })
                              : (0, o.jsx)("ul", {
                                    className: pq.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, o.jsx)(
                                            "li",
                                            {
                                                children: (0, o.jsx)(pz, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, lN.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, o.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            p$(e, t.trace.id);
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
var pK = n(678708),
    pH = n(414499),
    pV = n(714800),
    pX = n(81466),
    pY = n(424383),
    pZ = n(816943),
    pJ = n(268791),
    pQ = n(872351),
    p0 = n(708988);
let p1 = "Restart Agent",
    p2 = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function p4(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function p3(e, t) {
    return { label: e, value: null != t && "" !== t ? pe(t) : "Unknown", icon: "calendar" };
}
function p5(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function p6(e, t, n, l) {
    let [r, i] = p2[n.status];
    return { label: e, value: `${p5(n.bytes)} of ${p5(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function p7(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = pe(e.at);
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
let p8 = { main: "Main vs Remote", wip: "WIP vs Remote" };
function p9(e) {
    let t = `container ${p4(e.local)} \xb7 remote ${p4(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: p8[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${h9(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${h9(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${h9(n)} Ahead, ${h9(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let ge = ["main", "wip"],
    gt = {
        checkout: pK.FolderIcon,
        edit: al.PencilIcon,
        remote: pH.CloudIcon,
        commits: pV.ListNumberedIcon,
        calendar: pX.CalendarIcon,
        save: pY.SaveIcon,
        objects: cF.ServerIcon,
        download: pZ.CloudDownloadIcon,
        size: pJ.SpeedometerIcon,
        file: d8.FileIcon,
    },
    gn = {
        ok: [cV.CircleCheckIcon, tj.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [rI.WarningIcon, tj.A.colors.ICON_FEEDBACK_WARNING],
        error: [dn.CircleXIcon, tj.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [pQ.ArrowSmallUpIcon, tj.A.colors.ICON_MUTED],
        behind: [p0.ArrowSmallDownIcon, tj.A.colors.ICON_MUTED],
    };
function gl(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, m.bG)([hi.A], () => hi.A.getGitInfoState(t), [t]),
            load: u.useCallback(() => (0, pC.DK)(t), [t]),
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
                    `Updated ${pe(r)}`,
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
    return (0, o.jsxs)(pm, {
        title: eg.intl.string(ep.default.yMn68a),
        children: [
            (0, o.jsx)("div", {
                className: pu.Lj,
                children:
                    "" !== l.line &&
                    (0, o.jsx)(A.E, {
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
                    if (!e.running || null != e.localError) return [p7(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            p7(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : h9(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = ge.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(p9))
                        : l.push(
                              { label: "Main", value: p4(e.heads.main), icon: "remote" },
                              { label: "WIP", value: p4(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? h9(e.commits) : "Unknown", icon: "commits" },
                            p3("Oldest Commit", e.oldest),
                            p3("Newest Commit", e.newest),
                            p7(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${h9(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${h9(t.loose)} loose (${h7(t.looseBytes)}) \xb7 ${h9(t.packed)} packed in ${n} (${h7(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${h9(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${h9(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                p6(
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
                                  p6("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = gt[r],
                        [s, u] = null != i ? gn[i] : [null, void 0];
                    return (0, o.jsx)(
                        ph,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, o.jsx)(a, { size: "xs", color: tj.A.colors.ICON_MUTED }),
                            state: null != s ? (0, o.jsx)(s, { size: "xs", color: u }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function gr(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, m.bG)([hi.A], () => hi.A.getRestartAgentState(e), [e]),
                [n, l] = u.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = u.useRef(i);
            (u.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, pC.DK)(e));
            }, [e, i]),
                u.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = hi.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, pC.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                ts.h.dispatch({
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
            let s = u.useCallback(() => (0, pC.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: p1,
                },
                restart: s,
            };
        })(t),
        c = u.useCallback(() => {
            (0, ed.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, o.jsxs)("div", {
        className: pu.Lj,
        children: [
            (0, o.jsxs)("div", {
                className: pu.nM,
                children: [
                    (0, o.jsx)(iK.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, o.jsx)(j.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: nA.RetryIcon,
                        text: p1,
                        loading: l,
                        disabled: l,
                        onClick: c,
                    }),
                ],
            }),
            (0, o.jsx)(A.E, {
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
                            return `Restarted \xb7 new instance since ${pe(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${pe(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function gi(e, t) {
    return (0, o.jsx)(ph, {
        label: e,
        value: eg.intl.formatToPlainString(ep.default.yHJxuP, { count: h9((0, h$.aM)(t)) }),
        hint: eg.intl.formatToPlainString(ep.default.yxj1Va, {
            input: h9(t.input_tokens),
            output: h9(t.output_tokens),
            cacheRead: h9(t.cache_read_input_tokens),
        }),
    });
}
function ga(e) {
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
            lastDecline: y,
            forceState: w,
            restartState: k,
            turnRunning: I,
            handleForceCompaction: C,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, m.bG)([hi.A], () => hi.A.getLastTurnUsage(h), [h])),
        (n = (0, m.bG)([hi.A], () => hi.A.getLastCompaction(h), [h])),
        (l = (0, m.bG)([hi.A], () => hi.A.getLastCompactionDecline(h), [h])),
        (r = (0, m.bG)([hi.A], () => hi.A.getForceCompactionState(h), [h])),
        (i = (0, m.bG)([hi.A], () => hi.A.getSandboxRestartState(h), [h])),
        (a = (0, m.bG)([tC.A], () => tC.A.isThinking(h), [h])),
        (s = u.useCallback(() => (0, pC.Lj)(h), [h])),
        (c = u.useCallback(() => (0, pC.Lj)(h, !0), [h])),
        (d = u.useCallback(() => (0, pC.bq)(h), [h])),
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
    return (0, o.jsxs)("div", {
        className: pu.Mf,
        children: [
            (0, o.jsx)(pd, { generatedAt: p?.generated_at ?? null, fetchState: g, onRefresh: x }),
            (0, o.jsx)(pm, {
                title: eg.intl.string(ep.default.JghNal),
                children:
                    null == E
                        ? (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eg.intl.string(ep.default.s0U5Fv),
                          })
                        : (0, o.jsxs)(o.Fragment, {
                              children: [
                                  (0, o.jsx)(ph, {
                                      label: eg.intl.string(ep.default["9nqym2"]),
                                      value: h9((0, h$.a7)(E.cost_usd)),
                                      hint: eg.intl.formatToPlainString(ep.default.NCdUIh, { count: h9(E.turns) }),
                                  }),
                                  gi(eg.intl.string(ep.default.xtxP0e), E.orchestrator),
                                  gi(eg.intl.string(ep.default["9Sj3SX"]), E.codegen),
                                  gi(eg.intl.string(ep.default.ANCEo3), (0, h$.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, o.jsx)(ph, {
                                          label: eg.intl.string(ep.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${h9(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, o.jsx)(pm, {
                title: eg.intl.string(ep.default.dZHPE5),
                children:
                    null == v
                        ? (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eg.intl.string(ep.default.DfVjal),
                          })
                        : (0, o.jsxs)(o.Fragment, {
                              children: [
                                  gi(eg.intl.string(ep.default["7X3i9d"]), v.total),
                                  (0, o.jsx)(ph, {
                                      label: eg.intl.string(ep.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, h$.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, o.jsxs)(pm, {
                title: eg.intl.string(ep.default.NbRk9a),
                children: [
                    null != b && null != P
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  (0, o.jsx)(pp, {
                                      label: eg.intl.string(ep.default.Kw5wiQ),
                                      used: b.tokensAfter,
                                      max: P,
                                      formatValue: h9,
                                  }),
                                  (0, o.jsx)(ph, {
                                      label: eg.intl.string(ep.default.mRbSns),
                                      value: `${h9(b.tokensBefore)} \u{2192} ${h9(b.tokensAfter)}`,
                                      hint: eg.intl.formatToPlainString(ep.default.Vq3skS, {
                                          count: h9(b.retainedMessages),
                                          time: pe(b.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eg.intl.formatToPlainString(ep.default.GMLCNv, { ceiling: h9(P) })
                                      : eg.intl.string(ep.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default["4BX5KK"]),
                            value: `${h9(y.projected)} / ${h9(y.threshold)}`,
                            critical: !0,
                            hint: eg.intl.formatToPlainString(ep.default["6ngCax"], { time: pe(y.observedAt) }),
                        }),
                    (0, o.jsxs)("div", {
                        className: pu.Lj,
                        children: [
                            (0, o.jsx)(j.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eg.intl.string(ep.default["1EiJeb"]),
                                disabled: "pending" === w,
                                onClick: C,
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof w && "compacted" !== w.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eg.intl.string(ep.default.wox6Ev);
                                    if ("pending" === e) return eg.intl.string(ep.default.OcPHQ1);
                                    let t = pe(e.observedAt);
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
                                })(w),
                            }),
                            "object" == typeof w &&
                                !0 === w.pendingTurn &&
                                (0, o.jsxs)(o.Fragment, {
                                    children: [
                                        (0, o.jsx)(j.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eg.intl.string(ep.default.ZxG2AI),
                                            onClick: S,
                                        }),
                                        (0, o.jsx)(A.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eg.intl.string(ep.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: pu.Lj,
                        children: [
                            (0, o.jsx)(j.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eg.intl.string(ep.default["5qCjBu"]),
                                loading: "pending" === k,
                                disabled: "pending" === k || I,
                                onClick: N,
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "restarted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eg.intl.string(ep.default.mlok8D);
                                    if ("pending" === e) return eg.intl.string(ep.default["1ugSyK"]);
                                    let t = pe(e.observedAt);
                                    return eg.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ep.default["76mfqO"] : ep.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(k),
                            }),
                        ],
                    }),
                    (0, o.jsx)(gr, { projectId: h }),
                ],
            }),
            (0, o.jsx)(gl, { projectId: h }),
            (null != M || p?.analytics != null) &&
                (0, o.jsxs)(pm, {
                    title: eg.intl.string(ep.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, o.jsxs)(o.Fragment, {
                                children: [
                                    (0, o.jsx)(ph, {
                                        label: eg.intl.string(ep.default.CLXHAs),
                                        value: pe(M.instance_since),
                                        hint: eg.intl.string(ep.default.UCwUEX),
                                    }),
                                    (0, o.jsx)(ph, {
                                        label: eg.intl.string(ep.default["8V8e1Z"]),
                                        value: h9(M.sockets),
                                    }),
                                    (0, o.jsx)(ph, {
                                        label: eg.intl.string(ep.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eg.intl.string(ep.default.Wv025I)
                                            : eg.intl.string(ep.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, o.jsx)(ph, {
                                            label: eg.intl.string(ep.default["3oUYnv"]),
                                            value: h9(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, o.jsx)(pg, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, o.jsxs)(pm, {
                    title: eg.intl.string(ep.default["LEIhp/"]),
                    children: [
                        (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default.IlDBN3),
                            value: h9(_.max_subagent_iterations),
                        }),
                        (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default["ZdzKR+"]),
                            value: eg.intl.formatToPlainString(ep.default.yHJxuP, {
                                count: h9(_.context_window_tokens),
                            }),
                        }),
                        (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default.cIhN2W),
                            value: eg.intl.formatToPlainString(ep.default.yHJxuP, {
                                count: h9(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, o.jsx)(ph, {
                            label: eg.intl.string(ep.default["+fOn/q"]),
                            value: h9(_.max_user_message_chars),
                        }),
                        (0, o.jsx)(ph, { label: eg.intl.string(ep.default.kIHga0), value: h9(_.max_build_attempts) }),
                        (0, o.jsx)(ph, { label: eg.intl.string(ep.default.Iw03yW), value: h9(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var gs = n(237528),
    go = n(629584),
    gu = n(697361),
    gc = n(531893);
function gd(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, o.jsx)("div", {
              className: gc.ut,
              children: (0, o.jsx)(A.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eg.intl.string(ep.default.h1SE6R),
              }),
          });
}
function gf(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, o.jsxs)("div", {
              className: gc.qf,
              children: [
                  (0, o.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eg.intl.string(ep.default.h1SE6R),
                  }),
                  (0, o.jsx)(A.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eg.intl.string(ep.default["8SErdg"]),
                  }),
              ],
          })
        : (0, o.jsxs)("div", {
              className: gc.qf,
              children: [
                  (0, o.jsx)(A.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, o.jsx)(A.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function gm(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, o.jsx)("div", {
              className: gc.ps,
              children: (0, o.jsx)(A.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eg.intl.string(ep.default.V7Ri8H),
              }),
          })
        : null;
}
var gh = n(109079);
let gp = u.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, i] = u.useState(!1),
        a = u.useId(),
        s = u.useMemo(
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
    return (0, o.jsxs)("div", {
        className: gh.vK,
        children: [
            (0, o.jsx)(A.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: gh.Mt,
                selectable: !0,
                children: (0, gu.R)(n.ts) ?? n.ts,
            }),
            (0, o.jsx)(A.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: gh.dm,
                children: n.level,
            }),
            (0, o.jsxs)("div", {
                className: gh.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, o.jsx)("span", { className: gh.Cq, children: (0, o.jsx)(gs.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, o.jsx)("span", {
                            className: gh.Cq,
                            title: n.build ?? void 0,
                            children: (0, o.jsx)(gs.v, {
                                text: eg.intl.string(ep.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != s
                        ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                  "" !== s.prefix &&
                                      (0, o.jsxs)(A.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [s.prefix, " "],
                                      }),
                                  (0, o.jsxs)(nX.D, {
                                      className: gh.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eg.intl.string(ep.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, o.jsx)(ry.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, o.jsx)(nh.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, o.jsxs)(A.E, {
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
                                      (0, o.jsx)(A.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: gh.dF,
                                          selectable: !0,
                                          id: a,
                                          children: s.pretty,
                                      }),
                              ],
                          })
                        : (0, o.jsx)(A.E, {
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
function gg(e) {
    let { projectId: t } = e,
        n = (0, m.bG)([h6.A], () => h6.A.getLogs(t), [t]),
        l = (0, m.bG)([h6.A], () => h6.A.getHistoryState(t, "logs")),
        [r, i] = u.useState("all"),
        [a, s] = u.useState(""),
        c = u.useMemo(() => {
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
        d = u.useRef(null),
        f = u.useRef(!0);
    u.useEffect(() => {
        f.current && d.current?.scrollToBottom();
    }, [c]);
    let h = u.useCallback(() => {
            let e = d.current;
            null != e && (f.current = 32 > e.getDistanceFromBottom());
        }, []),
        p = u.useMemo(
            () =>
                pl.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return pn(e);
                            case "web":
                                return eg.intl.string(ep.default.IVzfVV);
                            default:
                                return eg.intl.string(ep.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, o.jsxs)("div", {
        className: gh.$F,
        children: [
            (0, o.jsxs)("div", {
                className: gh.y4,
                children: [
                    (0, o.jsx)(go.I, {
                        look: "pill",
                        "aria-label": eg.intl.string(ep.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, o.jsx)("div", {
                        className: gh.KT,
                        children: (0, o.jsx)(pS.I, {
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
            n.length > 0 && (0, o.jsx)(gd, { state: l }),
            (0, o.jsxs)(rf.Ch, {
                ref: d,
                onScroll: h,
                overflow: "auto",
                className: gh.sx,
                children: [
                    (0, o.jsx)(gm, { state: l }),
                    0 === n.length
                        ? (0, o.jsx)(gf, {
                              state: l,
                              emptyTitle: eg.intl.string(ep.default.S7qlPG),
                              emptyBody: eg.intl.string(ep.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, o.jsx)(A.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, o.jsx)(gp, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var gx = n(592465);
function gv(e) {
    let { projectId: t, onClose: n } = e,
        l = eI(),
        [r, i] = u.useState(() => (l && ew?.projectId === t ? "trace" : "logs")),
        a = (0, m.bG)([hi.A], () => hi.A.getStatus(t), [t]),
        s = (0, m.bG)([hi.A], () => hi.A.getFetchState(t), [t]),
        c = u.useCallback(() => {
            ((0, pC.R7)(t), (0, pC.DK)(t));
        }, [t]);
    (u.useEffect(() => c(), [c]), u.useEffect(() => (0, eb.Rw)(t), [t]));
    let d = u.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ew || ew.projectId !== e) return null;
            let { traceId: t } = ew;
            return ((ew = null), t);
        })(t);
        return null != e && (p$(t, e), !0);
    }, [t, l]);
    (u.useEffect(() => {
        d();
    }, [d]),
        ek(t, () => {
            d() && i("trace");
        }));
    let f = u.useCallback(() => {
            (0, mB.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: hi.A.getStatus(t),
                        last_turn_usage: hi.A.getLastTurnUsage(t),
                        last_compaction: hi.A.getLastCompaction(t),
                        last_compaction_decline: hi.A.getLastCompactionDecline(t),
                        timing_traces: hi.A.getTimingTraces(t),
                        logs: h6.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, h.P0)({ text: eg.intl.string(ep.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = eg.intl.string(ep.default["Q4FN+H"]);
    return (0, o.jsxs)("section", {
        className: gx.nd,
        "aria-label": p,
        children: [
            (0, o.jsxs)(lI.Ay, {
                "aria-label": p,
                toolbar: (0, o.jsxs)(o.Fragment, {
                    children: [
                        (0, o.jsx)(lI.Ay.Icon, {
                            icon: rN.CopyIcon,
                            tooltip: eg.intl.string(ep.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, o.jsx)(lI.Ay.Icon, {
                            icon: rh.XSmallIcon,
                            tooltip: eg.intl.string(eg.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, o.jsx)(lI.Ay.ChannelIcon, { icon: mz.BugIcon, "aria-hidden": !0 }),
                    (0, o.jsx)(lI.Ay.Title, { children: p }),
                ],
            }),
            (0, o.jsxs)("div", {
                className: gx.rf,
                children: [
                    (0, o.jsxs)(h5.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eg.intl.string(ep.default.RvvWIh),
                        className: gx.vR,
                        children: [
                            (0, o.jsx)(h5.V.Item, { id: "logs", children: eg.intl.string(ep.default["+VRYCm"]) }),
                            (0, o.jsx)(h5.V.Item, { id: "worker", children: eg.intl.string(ep.default["50D0FZ"]) }),
                            (0, o.jsx)(h5.V.Item, { id: "agent", children: eg.intl.string(ep.default.UkbTK1) }),
                            l
                                ? (0, o.jsx)(h5.V.Item, { id: "trace", children: eg.intl.string(ep.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, o.jsx)(gg, { projectId: t })
                        : "worker" === r
                          ? (0, o.jsx)(pI, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, o.jsx)(pW, { projectId: t })
                            : (0, o.jsx)(ga, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var gb = n(365912),
    gj = n(873715);
n(884868);
let gy = Object.freeze({ x: -1, y: -1 });
function gw(e) {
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
var gk = n(192888);
function gA(e, t) {
    return (0, gk.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(gw, () => ({ status: "failed" }));
}
var gI = n(108308);
function gC(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function gS(e) {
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
function gN(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = F(a),
        c = (0, eC.Zv)(a),
        d = (0, lN.Rv)(),
        f = (0, lN.Ry)(rC.K),
        [h, p] = u.useState(null),
        [g, x] = u.useState(!1),
        [v, b] = u.useState(!1),
        [j, y] = u.useState(null),
        [w, k] = u.useState(!1),
        I = u.useRef(null),
        C = u.useRef(null),
        S = u.useRef(null),
        [N, E] = u.useState(null),
        [_, M] = u.useState(!1),
        [P, R] = u.useState(null),
        [T, L] = u.useState(null),
        O = u.useRef(!1),
        [q, G] = u.useState(!1),
        U = (0, m.bG)([l_.A], () => l_.A.hasLayers()),
        $ = s && !c && !d && !U,
        z = f && s && !c && !U;
    null == P || (($ || z) && P.projectId === a) || R(null);
    let B = P?.projectId ?? null;
    u.useEffect(() => {
        if (null != B) return () => (0, i_.xJ)(B, "design");
    }, [B]);
    let W = lq(r, $ || z);
    u.useEffect(() => {
        if (!$ || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void b(!0);
        (x(!0), b(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, gj.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    x(!1);
                    let n = "completed" === t.status ? gS(t.response) : null;
                    null == n ? b(!0) : p(n);
                },
                () => {
                    e && (x(!1), b(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [$, r, a]);
    let K = u.useRef(null);
    u.useEffect(() => {
        if (!$ || null == W || null == a) return;
        if (null == h) {
            K.current = W;
            return;
        }
        if (lF(K.current, W)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((K.current = W),
                (0, gj.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !Z.current) return;
                    let t = gS(e.response);
                    null != t && p(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [$, W, h, a, r]);
    let H = !$ && !z;
    u.useEffect(() => {
        if (H)
            return () => {
                (y(null), R(null), p(null));
            };
    }, [H]);
    let V = u.useRef(null),
        X = u.useRef(null),
        Y = u.useRef(!1),
        Z = u.useRef(!1);
    u.useEffect(() => {
        ((Z.current = $), $ || ((V.current = null), (X.current = null), (S.current = null), k(!1)));
    }, [$]);
    let J = u.useCallback(
            function e() {
                if (Y.current) return;
                let t = V.current;
                if (null == t) return;
                V.current = null;
                let n = r();
                null != n &&
                    ((Y.current = !0),
                    gA(n, t).then((t) => {
                        if (((Y.current = !1), Z.current)) {
                            if ("picked" !== t.status || gP(t.target, ei.current.rect, ei.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && M(!0);
                            else {
                                let e = fi(t.target);
                                (E((t) => (gM(t, e) ? t : e)),
                                    y((e) => {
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
        Q = u.useCallback(() => {
            if (null == P) return;
            let e = !O.current;
            (L({ at: P.at, label: P.label, draft: P.draft, instant: e }), G(e), R(null));
        }, [P]);
    (u.useEffect(() => {
        if (!q) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => G(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [q]),
        u.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => L(null), gE);
            return () => clearTimeout(e);
        }, [T]));
    let et = null == h || null == W || h.viewport.width < 1 ? 1 : W.width / h.viewport.width,
        en = null != h || v,
        el = u.useMemo(() => h?.elements ?? [], [h]),
        ei = u.useRef({ rect: null, scale: 1 });
    u.useLayoutEffect(() => {
        ei.current = { rect: W, scale: et };
    }, [W, et]);
    let ea = u.useCallback(
            (e, t, n) => {
                null != a &&
                    ((0, i_.xJ)(a, "design"),
                    (O.current = !1),
                    R({ projectId: a, target: e, anchor: t, draft: "", at: n, label: fi(e) }));
            },
            [a],
        ),
        es = u.useCallback((e, t) => ({ x: (e.clientX - t.left) / et, y: (e.clientY - t.top) / et }), [et]),
        eo = u.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = I.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = C.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    u.useLayoutEffect(eo);
    let eu = u.useCallback(
            (e) => {
                if (null == W) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), eo(), k(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > g_ || Math.abs(e.clientY - P.at.y) > g_) && (O.current = !0);
                    return;
                }
                if (!en) return void y(null);
                let t = es(e, W);
                if (_) {
                    let e = (function (e, t, n) {
                            let l = null,
                                r = 1 / 0;
                            for (let i of e) {
                                let { x: e, y: a, width: s, height: o } = i.rect;
                                if (s < 1 || o < 1 || t < e || n < a || t > e + s || n > a + o) continue;
                                let u = s * o;
                                u < r && ((l = i), (r = u));
                            }
                            return l;
                        })(el, t.x, t.y),
                        n = null != e && gP(e, W, et) ? null : e;
                    if (null != n) {
                        let e = fi(n);
                        E((t) => (gM(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = X.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((X.current = n), (V.current = n), J());
            },
            [W, et, en, es, _, el, P, eo, J],
        ),
        ec = $ && (w || P?.target.marker != null);
    u.useEffect(() => {
        if (ec)
            return () => {
                let e = r();
                null != e && gA(e, gy);
            };
    }, [ec, r]);
    let ed = u.useCallback(() => {
        (k(!1), y(null), (X.current = null), (V.current = null));
    }, []);
    u.useEffect(() => {
        if (!$ || !w || !en || _ || null != P) return;
        let e = S.current,
            { rect: t, scale: n } = ei.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((X.current = l), (V.current = l), J());
    }, [$, w, en, _, P, J]);
    let ef = u.useCallback(
            (e) => {
                if (null != P) return void Q();
                if (null == j || null == W) return;
                let t = es(e, W);
                ea(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? fl
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, W, es, P, ea, Q],
        ),
        em = u.useCallback(() => {
            null != a && (y(null), ee(a)?.active === !0 ? er(a) : D(a));
        }, [a]),
        eh = u.useCallback(() => {
            null != a && (null != P ? Q() : em());
        }, [a, P, Q, em]),
        ex = u.useRef(eh),
        ev = u.useRef(a),
        ej = u.useRef(em);
    u.useLayoutEffect(() => {
        ((ex.current = eh), (ev.current = a), (ej.current = em));
    });
    let ey = u.useRef(null);
    u.useEffect(() => {
        if ($)
            return (
                lE.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        lE.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ex.current());
        }
        function t(e) {
            let t = e.target;
            !(0, lS.vq)(t) ||
                ey.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, gb.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ev.current || ee(ev.current)?.active !== !0) && ej.current());
        }
    }, [$, i]);
    let ew = u.useCallback(
            (e) => {
                if (null == a) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), eh());
                    return;
                }
                if (null != P || 0 === el.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == j ? -1 : el.findIndex((e) => e.ref === j.ref);
                    y(el[(n + (t ? 1 : -1) + el.length) % el.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != j &&
                    (e.preventDefault(),
                    ea(j, fl, { x: (W?.left ?? 0) + j.rect.x * et, y: (W?.top ?? 0) + j.rect.y * et }));
            },
            [a, P, el, j, ea, eh, W, et],
        ),
        ek = u.useCallback(
            (e) => {
                null == a ||
                    null == P ||
                    ((fr(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eb.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = fi(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${fa}${a}${fs}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        Q(),
                        y(null)));
            },
            [a, P, Q],
        ),
        eA = u.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, lM.vX)(a, e)), [a]),
        eI = s
            ? g
                ? eg.intl.string(ep.default["Eb/YV9"])
                : v
                  ? eg.intl.string(ep.default.FD30bh)
                  : eg.intl.string(ep.default.dTSqLF)
            : "",
        eS = $ && null != W,
        eN = P?.target ?? null,
        eE = P ?? T,
        e_ = P ?? (T?.instant === !0 ? null : T);
    return (0, nM.createPortal)(
        (0, o.jsxs)("div", {
            ref: ey,
            className: gI.Li,
            children: [
                (0, o.jsx)(tw.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eI,
                }),
                eS
                    ? (0, o.jsxs)(o.Fragment, {
                          children: [
                              (0, o.jsx)("div", {
                                  className: gI.MT,
                                  style: { left: W.left, top: W.top, width: W.width, height: W.height },
                                  "data-plain-cursor": w ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eg.intl.string(ep.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: eu,
                                  onMouseLeave: ed,
                                  onClick: ef,
                                  onKeyDown: ew,
                              }),
                              null != j && null == j.marker && null == P ? (0, o.jsx)(gR, { box: gC(j, W, et) }) : null,
                              (0, o.jsx)("div", {
                                  ref: I,
                                  className: gI.aZ,
                                  children: (0, o.jsx)("div", {
                                      className: gI.xz,
                                      "data-shown": null != j && null == P ? "" : void 0,
                                      "data-instant": q ? "" : void 0,
                                      children: (0, o.jsxs)(A.E, {
                                          variant: "body-xs/medium",
                                          className: gI.Ux,
                                          children: [
                                              null == N
                                                  ? null
                                                  : (0, o.jsx)("span", { className: gI.Tl, children: N.kind }),
                                              null == N || "" === N.name
                                                  ? null
                                                  : (0, o.jsxs)("span", { className: gI.kh, children: [" ", N.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, o.jsx)("div", {
                                  ref: C,
                                  className: gI.Y,
                                  children: w ? (0, o.jsx)("div", { className: gI.u }) : null,
                              }),
                              null == e_
                                  ? null
                                  : (0, o.jsx)("div", {
                                        className: gI.aZ,
                                        style: { transform: `translate3d(${e_.at.x + 20}px, ${e_.at.y + 20}px, 0)` },
                                        children: (0, o.jsx)("div", {
                                            className: gI.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, o.jsxs)(A.E, {
                                                variant: "body-xs/medium",
                                                className: gI.Ux,
                                                children: [
                                                    (0, o.jsx)("span", { className: gI.Tl, children: e_.label.kind }),
                                                    "" === e_.label.name
                                                        ? null
                                                        : (0, o.jsxs)("span", {
                                                              className: gI.kh,
                                                              children: [" ", e_.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != eN && null == eN.marker
                                  ? (0, o.jsx)("div", { className: gI.D0, style: gC(eN, W, et), "aria-hidden": !0 })
                                  : null,
                          ],
                      })
                    : null,
                (eS || (z && null != W)) && null != eE && null != a
                    ? (0, o.jsx)("div", {
                          hidden: !eS,
                          inert: !eS || void 0,
                          children: (0, o.jsx)(lD, {
                              projectId: a,
                              at: { x: eE.at.x + 20, y: eE.at.y + 20 },
                              bounds: W,
                              kind: eE.label.kind,
                              value: eE.draft,
                              canSubmit: null != P && fr(eE.draft),
                              onChange: (e) => {
                                  null != P && R({ ...P, draft: e });
                              },
                              onSubmit: ek,
                              onDismiss: Q,
                              onUploadFile: eA,
                              closing: null == P,
                          }),
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let gE = 300,
    g_ = 2;
function gM(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function gP(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function gR(e) {
    let { box: t } = e;
    return (0, o.jsx)("div", { className: gI.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var gT = n(318774),
    gL = n(251363),
    gD = n(697744),
    gO = n(944142),
    gF = n(532247),
    gq = n(501628);
function gG(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, gD.c)(),
                { events: t, getDuration: n } = e;
            u.useEffect(() => {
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
            let l = (0, tA.j)();
            return (
                u.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = eA.Q_.useSetting();
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, o.jsx)(A.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, o.jsx)("div", {
                className: gq.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, o.jsx)(
                        "span",
                        {
                            className: gq.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, o.jsx)(A.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function gU(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, m.bG)([gO.A], () => (i ? gO.A.getLiveReload(t) : null), [i, t]),
        s = (0, ls.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, gF.dv)(e),
                [r, i] = u.useState(null),
                [a, s] = u.useState(l),
                [o, c] = u.useState(t);
            a !== l && (s(l), c(t), i(null != l || o ? null : (0, gF.QP)(e, a)));
            let d = (0, m.bG)(
                    [tp.A],
                    () => {
                        let e = tp.A.getFrame(n);
                        return (0, tV.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                f = u.useRef(d),
                h = u.useRef(!1);
            return (
                u.useEffect(() => {
                    ((f.current = d), d && (h.current = !0));
                }, [d]),
                u.useEffect(() => {
                    if (null == r) return;
                    function e() {
                        return i(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, gL.ow)(null, n) && e();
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
        h = d ? null : (0, gF.h_)(c, a?.step ?? null, f);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(tw.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, o.jsx)("div", {
                      className: gq.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, o.jsx)(gG, { progress: h }),
                  })
                : null,
        ],
    });
}
let g$ = 0;
var gz = n(175841),
    gB = n(156548),
    gW = n(750506),
    gK = n(867193),
    gH = n(539197),
    gV = n(977020);
function gX(e) {
    let { projectId: t } = e,
        n = (0, gH.X2)(t),
        l = (function (e) {
            let [t, n] = u.useState(null);
            return (
                u.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gH.Ie)(e);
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
    return (0, o.jsxs)("div", {
        className: gV.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [gH.t$]: "",
        children: [
            n.presses > 0
                ? (0, o.jsxs)(
                      u.Fragment,
                      {
                          children: [
                              (0, o.jsx)("div", { className: d()(gV.hN, gV.vW), style: f(n.pressX, n.pressY) }),
                              (0, o.jsx)("div", { className: d()(gV.hN, gV.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, o.jsx)("svg", {
                className: d()(gV.UE, { [gV.SP]: n.shown, [gV.Vq]: n.pressed, [gV.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, o.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gY = n(417760);
function gZ(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, m.bG)([tC.A], () => null != e && tC.A.isThinking(e)),
                [n, l] = u.useState(!1),
                [r, i] = u.useState(t);
            (t !== r && (i(t), t || l(!1)),
                u.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = u.useCallback(() => {
                null != e && (l(!0), (0, eb.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, eC.CU)(n),
        s = "controlling" === t,
        c = eg.intl.string(s ? (a ? ep.default["VJW/5P"] : ep.default["+hD2Iz"]) : ep.default["h+i1r9"]),
        f =
            null != r
                ? (0, o.jsx)(j.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eg.intl.string(ep.default.oU59sU),
                      loading: i,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, o.jsxs)("div", {
              className: d()(gY.M0, gY.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, o.jsx)(h_.i, { size: 12, color: "currentColor" })
                      : (0, o.jsx)(gz.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, o.jsx)(A.E, { variant: "body-sm/semibold", color: "none", className: gY.ID, children: c }),
                  s ? (0, o.jsx)(tw.A, { children: eg.intl.string(ep.default.fg1sor) }) : null,
                  s ? (0, o.jsx)("div", { className: gY.lC, children: f }) : null,
              ],
          })
        : (0, o.jsxs)("div", {
              className: gY.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, o.jsxs)("div", {
                      className: gY.sp,
                      children: [
                          (0, o.jsx)(gz.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, o.jsx)(h_.i, { size: 12, color: "currentColor" }) : null,
                          (0, o.jsxs)("div", {
                              className: gY.f4,
                              children: [
                                  (0, o.jsx)(A.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gY.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, o.jsx)(A.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gY.Rb,
                                            children: eg.intl.string(ep.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, o.jsx)("div", { className: gY.lC, children: f }) : null,
              ],
          });
}
function gJ(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, eC.Zv)(null != n && n === l ? t : null),
        s = (function (e) {
            let [t, n] = u.useState(e),
                [l, r] = u.useState(!1);
            return (e !== t && (n(e), r(!e)),
            u.useEffect(() => {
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
        c = (0, lN.Rv)(),
        d = (0, gB.cR)(i);
    u.useEffect(() => {
        a && d && null != i && (0, gB.BL)(i);
    }, [a, d, i]);
    let [f, m] = u.useState(null),
        [h, p] = u.useState(null),
        [g, x] = u.useState(null),
        v = "idle" !== s;
    u.useEffect(() => {
        if (!v) return;
        function e() {
            let e = lO(r());
            m((t) => (lF(t, e) ? t : e));
            let t = null == h ? null : lO(h);
            (x((e) => (lF(e, t) ? e : t)), null != h && (0, gK.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, gK.C)(0));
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
            let [e] = u.useContext(gW.uY),
                [t] = u.useState(() => document.createElement("div"));
            return (
                u.useLayoutEffect(() => {
                    if (null != e) return (e.prepend(t), () => t.remove());
                }, [e, t]),
                null == e ? document.body : t
            );
        })();
    return (0, o.jsxs)(o.Fragment, {
        children: [
            b
                ? (0, o.jsx)("div", {
                      ref: p,
                      className: gY.D,
                      "data-phase": s,
                      children: (0, o.jsx)("div", {
                          className: gY.QF,
                          children: (0, o.jsx)(gZ, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, nM.createPortal)(
                (0, o.jsx)(o.Fragment, {
                    children: (0, o.jsx)(tw.A, {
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
                ? (0, nM.createPortal)(
                      (0, o.jsxs)(o.Fragment, {
                          children: [
                              (0, o.jsx)("div", {
                                  className: gY.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, o.jsx)(dD.A, {}),
                              }),
                              (0, o.jsx)("div", {
                                  className: gY.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, o.jsx)(gX, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gQ = n(621884),
    g0 = n(853555),
    g1 = n(11678);
let g2 = new Map(),
    g4 = !1;
function g3() {
    let e = new Map();
    for (let t of new Set([...tC.A.getActivityOrderedProjectIds(), ...(0, eC.T7)()])) {
        if (!(0, g1.h)(t) || eq.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eJ.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, te.Rc)(t), (0, te.Th)(t)].find(tV.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...g2]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            g2.delete(t),
            n.unregisterLookup(),
            tF.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove());
    }
    for (let [t, n] of e)
        g2.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = nR.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    g5(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (g2.set(e, l),
                    (l.unregisterLookup = (0, g0.Ng)(e, () => (0, gL.n5)(n, t))),
                    tF.A.registerFrameTarget(t, n, tm.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of g2) g5(t.element, e, t.frameId);
}
function g5(e, t, n) {
    if (tp.A.getFrame(n)?.surface.type === e4.U.OVERLAY) {
        let n = eW(eJ.Ay.getProject(t));
        (e.classList.remove(nR.L), (e.style.width = `${n.width}px`), (e.style.height = `${n.height}px`));
        return;
    }
    let l = tL.A.isBuilderPreviewMobile();
    e.classList.toggle(nR.L, !l);
    let r = l ? tD(tL.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""), (e.style.height = null != r ? `${r.height}px` : ""));
}
var g6 = n(860658),
    g7 = n(47671),
    g8 = n(418842),
    g9 = n(413599);
let xe = 0;
var xt = n(487887);
let xn = null;
var xl = n(780338),
    xr = n(782603),
    xi = n(189714);
function xa(e) {
    let { projectId: t } = e,
        n = (0, xi.iI)(t),
        l = u.useRef(null),
        r = eg.intl.string(eg.t.h850Ss);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: l,
        animation: nj.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, o.jsx)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, o.jsx)(nw.rX, {
                    children: (0, o.jsx)(nw.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eg.intl.string(n ? ep.default.s9rCuH : ep.default["a+i/As"]),
                        action: () => (0, xi.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, o.jsx)(lI.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? xl.BellSlashIcon : xr.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var xs = n(541940);
function xo(e) {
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
            animateLaunchEntrance: w,
        } = e,
        [k, A] = u.useState(null),
        I = (0, ls.A)(l, i),
        C = I?.id ?? null;
    (!(function (e, t) {
        let n = (0, m.bG)([g9.A], () => (0, g6.x4)(g9.A.theme)),
            l = (0, m.bG)([g7.A], () => g7.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: o,
            } = (0, m.cf)([tk.Ay], () => ({
                reducedMotion: tk.Ay.useReducedMotion,
                fontScale: (0, g6.U0)(),
                highContrast: tk.Ay.isHighContrastModeEnabled,
                forcedColors: tk.Ay.useForcedColors,
                underlineLinks: tk.Ay.alwaysShowLinkDecorations,
            })),
            c = eA.hH.useSetting(),
            d = (0, m.bG)([d4.A], () => d4.A.hidePersonalInformation),
            f = (0, g8.C)(),
            h = (0, m.bG)(
                [tp.A, tL.A],
                () => {
                    let e = tp.A.getFrame(t);
                    return tL.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== e4.U.OVERLAY &&
                        e.applicationId === tL.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop";
                },
                [t],
            ),
            p = u.useRef(!1),
            g = u.useRef(!1),
            x = u.useRef(null),
            v = u.useCallback(() => {
                let l = (0, gL.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let u = {
                    revision: ++xe,
                    baseTheme: n,
                    customTheme: (0, g6.Lq)(),
                    uiDensity: f,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: s,
                    underlineLinks: o,
                    formFactor: h,
                    hidePersonalInformation: d,
                };
                (0, gk.W)(l, "set-env", u, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, s, i, h, t, d, a, c, e, r, f, o]),
            b = u.useRef(v);
        u.useLayoutEffect(() => {
            b.current = v;
        });
        let j = u.useCallback(() => {
            p.current ||
                ((p.current = !0),
                queueMicrotask(() => {
                    ((p.current = !1), g.current || b.current());
                }));
        }, []);
        (u.useEffect(
            () => (
                (g.current = !1),
                () => {
                    g.current = !0;
                }
            ),
            [],
        ),
            u.useEffect(() => {
                j();
            }, [l, j]),
            u.useLayoutEffect(() => {
                (v(), j());
            }, [j, v]),
            u.useLayoutEffect(() => {
                let n = (0, gL.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            u.useEffect(() => {
                function n(n) {
                    n.target === (0, gL.n5)(e, t) && ((x.current = null), j());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, j]),
            u.useEffect(() => {
                let e = new MutationObserver(j);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [j]));
    })(k, C),
        u.useEffect(() => {
            if (null != t && p) return (0, g0.Ng)(t, () => (0, gL.n5)(k, C));
        }, [t, p, k, C]));
    let S = u.useCallback(() => (0, gL.ow)(k, C), [k, C]),
        N = u.useCallback(() => (j ? (0, gL.ow)(k, C) : k), [j, k, C]),
        E = f || h,
        _ = null == c ? null : (0, o.jsx)("div", { className: xs.Fr, children: c });
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsxs)("div", {
                className: d()(xs.Mh, a),
                children: [
                    s,
                    (0, o.jsxs)("div", {
                        className: xs.dw,
                        children: [
                            f ? _ : null,
                            (0, o.jsxs)("div", {
                                className: d()(xs.Ji, { [xs.g3]: E }),
                                "data-conjure-full-bleed-canvas": E ? "" : void 0,
                                children: [
                                    (0, o.jsx)("div", { className: xs.qj }),
                                    h
                                        ? null
                                        : (0, o.jsxs)(o.Fragment, {
                                              children: [
                                                  (0, o.jsx)("div", { className: xs.p0 }),
                                                  (0, o.jsx)("div", {
                                                      className: xs.q3,
                                                      children: (0, o.jsx)("div", { className: xs.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : _,
                                    (0, o.jsxs)("div", {
                                        className: xs.jN,
                                        children: [
                                            y || !p
                                                ? null
                                                : (0, o.jsx)(gJ, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: N,
                                                      frameId: C,
                                                  }),
                                            (0, o.jsx)("div", {
                                                ref: A,
                                                id: g,
                                                role: null == g ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                "data-conjure-entrance": w ? "" : void 0,
                                                className: d()(xs.fm, { [xs.u]: w }),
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
                : (0, o.jsxs)(o.Fragment, {
                      children: [
                          (0, o.jsx)(gN, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: S,
                              toggleRef: n,
                          }),
                          (0, o.jsx)(ru, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: S }),
                      ],
                  }),
        ],
    });
}
function xu(e) {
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
            standalonePanel: w = !1,
            connectBuilder: k = !0,
            pinnedSidebar: A,
            pinnedSidebarOpen: I = !1,
            pinnedSidebarShowsFrame: C = !1,
            previewPanelId: S,
            previewPanelLabelledBy: N,
            chatOpen: E,
            onCloseChat: _,
            onRestoreVersion: M,
            onImportProject: P,
            debugOpen: R = !1,
            onCloseDebug: T,
            restoreState: L,
            previewReady: D,
            previewGate: O,
            availability: F,
            activeMode: q,
            widgetApplicationId: G,
            overlayWidgetSize: U,
            previewPaused: $ = !1,
            onResumePreview: z,
        } = e;
    (0, gQ.k)(k ? a : null, k ? G : null);
    let B = p.type === e4.U.MAIN || (0, te.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, m.cf)([tL.A], () => ({
            mobile: tL.A.isBuilderPreviewMobile(),
            landscape: tL.A.isBuilderPreviewLandscape(),
        }));
        u.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? xt.aX.LANDSCAPE : xt.aX.PORTRAIT), (xn = e));
                else {
                    if (xn !== e) return;
                    ((l = xt.aX.UNHANDLED), (xn = null));
                }
                ts.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(B ? f : null);
    let W = u.useRef(null),
        [K, H] = u.useState(0),
        [V] = u.useState(() => null != a && (0, fw.eg)(a));
    ((t = k ? a : null),
        u.useEffect(() => {
            if (null == t) return;
            (0, rd.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, rd.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let X = !k && I && null != A,
        Y = (0, eV.yf)(F, q) || (X && C),
        Z = "overlay" === q && F.modes.includes("overlay") ? te.p$ : p,
        J = null != f && (0, te.Q5)(p);
    ((n = J ? f : null),
        (l = J && Y ? (0, tV.VA)(f, p) : null),
        (r = u.useRef(l)),
        u.useEffect(() => {
            r.current = l;
        }),
        u.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, te.Mm)(n)) e.id !== r.current && (0, e6.r)(e.id);
                };
        }, [n]),
        (i = u.useRef(0)),
        u.useLayoutEffect(() => {
            B && ((i.current = ++g$), (0, eF.HV)(f));
        }, [f, B]),
        u.useEffect(() => {
            if (!B) return;
            let e = i.current;
            return () => {
                e === g$ && (0, eF.HV)(null);
            };
        }, [f, B]),
        u.useEffect(() => {
            if (null != a && k)
                return (
                    g4 ||
                        ((g4 = !0),
                        tC.A.addChangeListener(g3),
                        eJ.Ay.addChangeListener(g3),
                        tp.A.addChangeListener(g3),
                        tL.A.addChangeListener(g3),
                        eq.A.addChangeListener(g3),
                        (0, eC.W3)(g3),
                        g3()),
                    (0, eb.y5)(a)
                );
        }, [a, k]),
        u.useLayoutEffect(() => {
            let e = W.current;
            if (null == e) return;
            function t() {
                null != e && H(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let Q = Math.max(450, K - 320),
        ee = (0, lC.P)({ maxWidth: Q, minWidth: 450 }),
        et = (0, lA.f4)("ConjureBuilderView"),
        en = k && (E || B),
        el = X && et && !ee,
        er = (k && E) || (X && !el),
        ei = C ? Math.min(560, Math.max(460, Math.floor((K > 0 ? K : 1120) * 0.48))) : 400;
    return (0, o.jsx)("div", {
        className: xs.cL,
        children: (0, o.jsx)("div", {
            ref: W,
            className: xs.LB,
            children: (0, o.jsx)(xo, {
                projectId: a,
                designFeedbackToggleRef: c,
                applicationId: f,
                previewApplicationId: h,
                surface: Z,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: k,
                previewPanelId: S,
                previewPanelLabelledBy: N,
                showsFrame: Y,
                paused: $,
                animateLaunchEntrance: V,
                mainClassName: null == v ? void 0 : d()(xs.ez, { [xs.FK]: w, [xs.zt]: er }),
                content: (0, o.jsx)(nB, {
                    applicationId: f,
                    previewApplicationId: h,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: D,
                    previewGate: O,
                    availability: F,
                    activeMode: q,
                    widgetApplicationId: G,
                    overlayWidgetSize: U,
                    projectId: a,
                    paused: $,
                    onResume: z,
                    plainLoading: y,
                    renderFrameOverlay: k
                        ? (e) => (0, o.jsx)(gU, { projectId: a, applicationId: f, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar: X
                    ? (0, o.jsx)("div", {
                          className: d()(xs.v7, { [xs.z4]: ee }),
                          children: (0, o.jsx)(lk.A, {
                              sidebarType: lk.X.ThreadSidebar,
                              maxWidth: Q,
                              defaultWidth: ei,
                              persistOnResizeOnly: !0,
                              capturePointer: !0,
                              children: A,
                          }),
                      })
                    : null != a && en
                      ? (0, o.jsx)("div", {
                            "data-conjure-entrance": V ? "" : void 0,
                            className: E ? d()(xs.v7, { [xs.z4]: ee, [xs.iu]: ee && null != b, [xs.QW]: V }) : xs.LL,
                            children: (0, o.jsx)(lk.A, {
                                sidebarType: lk.X.CallChatSidebar,
                                maxWidth: Q,
                                capturePointer: !0,
                                children: (0, o.jsx)("div", {
                                    className: xs.cO,
                                    children: R
                                        ? (0, o.jsx)(gv, { projectId: a, onClose: T ?? (() => {}) }, a)
                                        : (0, o.jsxs)(o.Fragment, {
                                              children: [
                                                  (0, o.jsx)(gT.Ay, { projectId: a }),
                                                  (0, o.jsx)(xc, { projectId: a, guildId: s, onClose: _ }),
                                                  (0, o.jsx)(h1, { projectId: a }),
                                                  (0, o.jsx)("div", {
                                                      className: xs.cb,
                                                      children: (0, o.jsx)(
                                                          hJ,
                                                          {
                                                              projectId: a,
                                                              restoreState: L,
                                                              onRestoreVersion: M,
                                                              onImportProject: P,
                                                              visible: E,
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
function xc(e) {
    let { projectId: t, guildId: n, onClose: l } = e,
        r = eg.intl.string(ep.default.vLoFRs),
        i = eg.intl.string(ep.default.JD6Oit);
    return (0, o.jsx)(lI.Ay, {
        "aria-label": r,
        toolbar: (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(h2.A, { projectId: t, guildId: n }),
                (0, o.jsx)(h3, { projectId: t }),
                (0, o.jsx)(xa, { projectId: t }),
                (0, o.jsx)(lI.Ay.Icon, { icon: lw.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, o.jsx)(lI.Ay.Title, { children: r }),
    });
}
var xd = n(609731),
    xf = n(788120),
    xm = n(473935);
let xh = new Set([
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
var xp = n(421682);
let xg = new Set();
var xx = n(530165),
    xv = n(127139),
    xb = n(167483),
    xj = n(256616),
    xy = n(719588),
    xw = n(273569);
function xk(e) {
    (0, h.P0)({ text: e, variant: "critical" });
}
function xA(e) {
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
        v = (0, xy.A)(t, n),
        b = (0, c_.CU)(t),
        j = (0, c_.nO)(t),
        y = (0, xx.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = u.useState(xg),
                r = u.useRef(xg),
                i = u.useCallback((e) => {
                    ((r.current = (function (e, t) {
                        if (!e.has(t)) return e;
                        let n = new Set(e);
                        return (n.delete(t), n);
                    })(r.current, e)),
                        l(r.current));
                }, []);
            return {
                pending: n,
                connect: u.useCallback(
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
                                        n = await (0, sk.h)(e, "/agent/external-auth/authorize-url", {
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
                                                (e = "string" == typeof r && xh.has(r) ? r : null));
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
                                    ? (0, xp.h)({ href: l.url, trusted: !1 })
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
        })(t, xk),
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
            offers: u.useMemo(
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
        C = u.useMemo(() => new Map(A.map((e) => [e.type, e])), [A]);
    return (0, o.jsxs)(ny.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        onClose: x,
        onSelect: x,
        children: [
            f && (null != p || null != g)
                ? (0, o.jsx)(nw.rX, {
                      children:
                          h && null != g
                              ? (0, o.jsx)(nw.Dr, {
                                    id: "unpin-from-rail",
                                    label: eg.intl.string(ep.default.fQk4Zq),
                                    icon: xd.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: xd.PinUprightSlashIcon },
                                    action: g,
                                })
                              : h || null == p
                                ? null
                                : (0, o.jsx)(nw.Dr, {
                                      id: "pin-to-rail",
                                      label: eg.intl.string(ep.default.ACVCM1),
                                      icon: xf.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: xf.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != d
                ? (0, o.jsx)(nw.rX, {
                      children: (0, o.jsx)(nw.Dr, { id: "remix", label: eg.intl.string(ep.default.SKQZHi), action: d }),
                  })
                : null,
            (0, o.jsxs)(nw.rX, {
                children: [
                    r
                        ? (0, o.jsx)(nw.Dr, {
                              id: "move",
                              label: eg.intl.string(ep.default.J9OF2X),
                              action: () => (0, xw.A)(t, l),
                          })
                        : null,
                    (0, o.jsx)(nw.Dr, { id: "export", label: eg.intl.string(ep.default.WsEEP7), action: i }),
                    (0, o.jsx)(nw.Dr, { id: "history", label: eg.intl.string(ep.default["3hIVou"]), action: a }),
                ],
            }),
            mB.p5 || null != s
                ? (0, o.jsxs)(nw.rX, {
                      children: [
                          mB.p5
                              ? (0, o.jsx)(nw.Dr, {
                                    id: "copy-project-id",
                                    label: eg.intl.string(ep.default["nm/zuU"]),
                                    icon: xm.IdIcon,
                                    leadingAccessory: { type: "icon", icon: xm.IdIcon },
                                    action: () => (0, xv.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, o.jsx)(nw.sL, {
                                    id: "debug",
                                    label: eg.intl.string(ep.default.Mt5k9d),
                                    leftIcon: mz.BugIcon,
                                    leadingAccessory: { type: "icon", icon: mz.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
            I.length > 0
                ? (0, o.jsx)(nw.rX, {
                      children: I.map((e) =>
                          (0, o.jsx)(
                              nw.Dr,
                              {
                                  id: e.id,
                                  label: e.label,
                                  disabled: e.disabled,
                                  dontCloseOnAction: !0,
                                  action: () => {
                                      let t = null == e.connectionType ? null : C.get(e.connectionType);
                                      null != t && k(t);
                                  },
                              },
                              e.id,
                          ),
                      ),
                  })
                : null,
            r
                ? (0, o.jsxs)(nw.rX, {
                      children: [
                          b
                              ? (0, o.jsx)(nw.Dr, {
                                    id: "unpublish",
                                    label: eg.intl.string(ep.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = eJ.Ay.getProject(t);
                                        null != e && (0, xj.A)({ project: e });
                                    },
                                })
                              : null,
                          j
                              ? (0, o.jsx)(nw.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eg.intl.string(ep.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = eJ.Ay.getProject(t);
                                        null != e && (0, xj.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, o.jsx)(nw.Dr, {
                              id: "delete",
                              label: eg.intl.string(eg.t.oyYWHE),
                              color: "danger",
                              action: v,
                          }),
                      ],
                  })
                : null,
            null != y
                ? (0, o.jsx)(nw.rX, {
                      children: (0, o.jsx)(nw.Dr, {
                          id: "unpublish-from-server",
                          label: eg.intl.string(ep.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = eJ.Ay.getProject(t);
                              null != e && (0, xb.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function xI(e) {
    let t = u.useRef(null),
        n = eg.intl.string(eg.t["UKOtz+"]);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, o.jsx)(xA, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, o.jsx)(S.A.Icon, {
                ref: t,
                icon: uM.MoreHorizontalIcon,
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
var xC = n(31300),
    xS = n(646270),
    xN = n(831453),
    xE = n(358618),
    x_ = n(80291),
    xM = n(152916),
    xP = n(770689),
    xR = n(342296),
    xT = n(29630),
    xL = n(372423),
    xD = n(560094),
    xO = n(437093),
    xF = n(870857);
let xq = r1._3.SIZE_20;
function xG(e) {
    var t;
    let n,
        l,
        r,
        { project: i, previewApplicationId: a, previewFrameId: s, solid: c = !1 } = e;
    ((t = i.id),
        (n = (0, m.bG)([eb.Ay], () => (null != t ? eb.Ay.getConnState(t) : "closed"), [t])),
        (l = (0, m.bG)([xL.A], () => xL.A.getLocalActivity(a), [a])),
        (r = u.useRef(null)),
        u.useEffect(() => {
            if (null == t || "open" !== n) {
                r.current = null;
                return;
            }
            if (null != l) {
                (0, xD.I)(t, l) && (r.current = { projectId: t, activity: l });
                return;
            }
            r.current?.projectId === t && ((0, xD.I)(t, null), (r.current = null));
        }, [n, l, t]),
        u.useEffect(
            () => () => {
                let e = r.current;
                null != e && ((0, xD.I)(e.projectId, null), (r.current = null));
            },
            [t],
        ));
    let { currentUser: f, localActivity: h, localUpdatedAt: p, collaborators: g } = (0, xT.OP)(i.id, a),
        x = u.useRef(null),
        v = null != h && null != f,
        b = v ? f : g[0]?.user,
        j = v ? h : (g[0]?.activity ?? null);
    if (null == b || null == j) return null;
    let y = (0, xP.A)(j).text,
        w = (0, xT.oF)(j),
        k = v ? `${null != y && "" !== y ? `${y} ` : ""}${w}` : `${(0, r3.mG)(b)}: ${w}`,
        I = eg.intl.formatToPlainString(ep.default.kVsMwh, { summary: k });
    return (0, o.jsx)(xR.A, {
        targetElementRef: x,
        user: b,
        guildId: i.guild_id,
        position: "bottom",
        align: "right",
        clickTrap: !0,
        renderPreviewActivity: (e) =>
            (0, o.jsx)(xO.A, {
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
            return (0, o.jsx)(nd.m, {
                text: n ? null : k,
                position: "bottom",
                ariaHidden: !0,
                children: (0, o.jsxs)(nX.D, {
                    ...e,
                    innerRef: x,
                    className: d()(xF.x6, { [xF.Co]: n, [xF.k5]: c }),
                    "aria-label": I,
                    "aria-haspopup": "dialog",
                    "aria-expanded": n,
                    children: [
                        (0, o.jsxs)("span", {
                            className: xF.Yf,
                            "aria-hidden": !0,
                            children: [
                                (0, o.jsx)(ud.eu, {
                                    src: b.getAvatarURL(i.guild_id, (0, r1.FT)(xq)),
                                    size: xq,
                                    "aria-hidden": !0,
                                }),
                                (0, o.jsx)("span", { className: d()(xF.Om, { [xF.lC]: v && p > 0 }) }, p),
                            ],
                        }),
                        (0, o.jsx)("span", {
                            className: xF.Pf,
                            children: v
                                ? (0, o.jsxs)(o.Fragment, {
                                      children: [
                                          null != y && "" !== y
                                              ? (0, o.jsx)(A.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-muted",
                                                    className: xF.w3,
                                                    children: y,
                                                })
                                              : null,
                                          (0, o.jsx)(A.E, {
                                              tag: "span",
                                              variant: "body-xs/semibold",
                                              color: "text-default",
                                              lineClamp: 1,
                                              className: xF.z,
                                              children: w,
                                          }),
                                      ],
                                  })
                                : (0, o.jsx)(A.E, {
                                      tag: "span",
                                      variant: "body-xs/semibold",
                                      color: "text-default",
                                      lineClamp: 1,
                                      className: xF.z,
                                      children: eg.intl.formatToPlainString(ep.default["N+hGq1"], {
                                          name: (0, r3.mG)(b),
                                      }),
                                  }),
                        }),
                    ],
                }),
            });
        },
    });
}
var xU = n(533835),
    x$ = n(65051),
    xz = n(51906),
    xB = n(851767),
    xW = n(555755),
    xK = n(150981),
    xH = n(113494),
    xV = n(86147),
    xX = n(729475),
    xY = n(12470),
    xZ = n(811893),
    xJ = n(387758),
    xQ = n(715482),
    x0 = n(475815);
function x1(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: i,
            fullscreenFrame: a,
            onTogglePopout: s,
            poppedOut: u,
            onCloseMenu: c,
        } = e,
        d = (function (e, t) {
            let n = (0, gB.cR)(e?.id ?? null),
                l = (0, eC.Zv)(t),
                r = (0, m.bG)(
                    [nP.A, tp.A],
                    () => null != e && nP.A.getWindowOpen(e2.MLl.ACTIVITY_POPOUT) && tp.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tV.x1)(e) || r || l) return null;
            let i = (0, gB.fl)(e.id);
            return null != i && (0, x0.Ub)(i) ? { active: n, toggle: () => (0, gB.U8)(e.id) } : null;
        })(a, t),
        f = n ? tr.PlayIcon : xH.PauseIcon,
        h = d?.active === !0 ? xV.FullscreenExitIcon : xX.FullscreenEnterIcon,
        p = u ? xY.WindowReturnIcon : xZ.WindowLaunchIcon,
        g = eg.intl.string(ep.default.WjdaFw),
        x = (0, g0.UJ)(t),
        v = null != x ? (0, tf.FO)(x) : null;
    return (0, o.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, o.jsxs)(nw.rX, {
            children: [
                (0, o.jsx)(nw.Dr, {
                    id: "toggle-pause",
                    icon: f,
                    leadingAccessory: { type: "icon", icon: f },
                    label: eg.intl.string(n ? ep.default.ZKd2Cw : ep.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != d
                    ? (0, o.jsx)(nw.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: eg.intl.string(d.active ? eg.t.Z7MyNB : eg.t.OIDkcp),
                          action: d.toggle,
                      })
                    : null,
                null != s
                    ? (0, o.jsx)(nw.Dr, {
                          id: "toggle-popout",
                          icon: p,
                          leadingAccessory: { type: "icon", icon: p },
                          label: eg.intl.string(u ? eg.t["NKV/MO"] : eg.t["3Zypbv"]),
                          subtext: i && !u ? g : void 0,
                          disabled: i && !u,
                          action: s,
                      })
                    : null,
                null != v
                    ? (0, o.jsx)(nw.Dr, {
                          id: "open-devtools",
                          icon: xJ.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: xJ.AngleBracketsIcon },
                          label: eg.intl.string(ep.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function x2(e) {
    let t = u.useRef(null),
        n = eg.intl.string(eg.t["UKOtz+"]);
    return (0, o.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, o.jsx)(x1, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, o.jsx)(lI.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? ry.ChevronSmallDownIcon : xQ.ChevronLargeDownIcon,
                tooltip: a ? null : n,
                "aria-label": n,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
                onClick: i,
            });
        },
    });
}
var x4 = n(705609);
function x3(e) {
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
function x5(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, o.jsx)(lI.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function x6(e) {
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
        b,
        y,
        w,
        k,
        A,
        C,
        {
            project: S,
            toolbar: N,
            activeMode: E,
            activeTarget: _,
            onCloseApp: M,
            onAdd: P,
            widgetRefreshApplicationId: R,
            previewPaused: T,
            onTogglePreviewPaused: L,
            onTogglePopout: D,
            poppedOut: O,
            agentDrivingPreview: F,
            previewControlsBlocked: q,
            blockedPreviewControlLabel: G,
            previewPanelId: U,
            editToggle: $,
            solid: z = !1,
            hidePinnedAppOpen: B = !1,
            animateEntrance: W = !1,
        } = e,
        {
            previewTargetOptions: K,
            handleSelectPreviewTarget: H,
            handleReorderPreviewTargets: V,
            previewFrame: X,
            refreshFrame: Y,
            isRefreshing: Z,
            handleRefresh: J,
            mobilePreview: Q,
            mobilePreviewLabel: ee,
            handleToggleMobilePreview: et,
            landscapePreview: en,
            rotatePreviewLabel: el,
            handleRotatePreview: er,
        } = N,
        ei = "frame" === E,
        ea = (0, I.A)(X?.id),
        { pending: es, refresh: eo } = (0, x_.A)(R),
        ec = eu(S.id) && !T,
        ed =
            ((n = (0, xU.A)(S)),
            (l = (0, cA.fL)(S)),
            (r = S?.application_id ?? null),
            (i = S?.id ?? null),
            (s = null != (a = _?.mode === "frame" && _.surface === e4.U.APP_CHANNEL ? _ : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (h = (0, m.bG)(
                [t6.A, eZ.A, r4.default, iQ.A, ti.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = ti.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(t6.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === e2.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    eZ.A.can(e2.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, iJ.m1)(e, r4.default, iQ.A) === (0, x$.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, x$.A)(f);
                        return t.find((t) => (0, iJ.m1)(t, r4.default, iQ.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, s, l, r, i, c, f],
            )),
            (g = _?.mode === "widget"),
            u.useMemo(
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
        ef =
            ((t = _?.mode === "widget"),
            (x = (0, xU.A)(S)),
            (b = (0, m.bG)([e8.default], () => e8.default.getId())),
            (y = t && ("guild" === S.install_scope || S.owner_user_id === b)),
            (w = x && S.supported_surfaces?.includes(eU.q7.PROFILE_WIDGET) === !0),
            (k = (0, m.bG)(
                [eJ.Ay, la.A],
                () =>
                    "user" === S.install_scope &&
                    (eJ.Ay.getIntegrationStatus(S.id) ?? la.A.getIntegrationStatus(S.id))
                        ?.owner_authorization_revoked === !0,
                [S.id, S.install_scope],
            )),
            (A = y && w && !k),
            u.useEffect(() => {
                A && (0, xz.yO)((0, o9.eO)(b));
            }, [A, b]),
            (C = (0, m.bG)(
                [xB.A],
                () => {
                    if (!A) return !1;
                    let e = xB.A.getUserProfile(b);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, u7.E)(e, S.application_id));
                },
                [A, b, S.application_id],
            )),
            t ? (y && !A ? "publish_first" : x && null != C ? (C ? "add" : "open") : null) : null),
        em = u.useCallback(
            () =>
                (0, eS.D5)({
                    type: "profile_widget",
                    guildId: "guild" === S.install_scope ? (S.guild_id ?? void 0) : void 0,
                    applicationId: S.application_id,
                }),
            [S.application_id, S.guild_id, S.install_scope],
        ),
        eh = (0, xW.A)(S, em, xK.A),
        ex = ei ? (0, xM.A)(X) : null,
        ev = (0, m.bG)([ld.A], () => ld.A.isPinned(S.id), [S.id]),
        eb = (ei || "bot" === E) && (0, lm._I)(S, !0),
        ej = eg.intl.string(ep.default.B6hJQC),
        ey = null;
    if ("publish_first" === ef) {
        let e = eg.intl.string(ep.default.kDnsfQ);
        ey = (0, o.jsx)(nd.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, o.jsx)(j.$, {
                variant: "primary",
                size: "sm",
                text: ej,
                "aria-label": `${ej}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ef
            ? (ey = (0, o.jsx)(j.$, {
                  variant: "primary",
                  size: "sm",
                  text: ej,
                  loading: eh.adding,
                  disabled: eh.disabled,
                  onClick: eh.add,
              }))
            : "open" === ef
              ? (ey = (0, o.jsx)(j.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eg.intl.string(ep.default["+W6q0F"]),
                    onClick: em,
                }))
              : ed?.type === "app_channel"
                ? (ey = (0, o.jsx)(j.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eg.intl.string(ep.default.BNaTA3),
                      onClick: () => (0, eS.D5)(ed),
                  }))
                : eb &&
                  (ev
                      ? B ||
                        (ey = (0, o.jsx)(j.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eg.intl.string(ep.default.g9lhyb),
                            onClick: () => (0, lx.gD)(S.id),
                        }))
                      : (ey = (0, o.jsx)(j.$, {
                            variant: "primary",
                            size: "sm",
                            icon: xf.PinUprightIcon,
                            text: eg.intl.string(ep.default.srLfk0),
                            onClick: () => (0, lx.x9)(S.id, S.name),
                        })));
    let ew = null;
    "widget" === E
        ? null != R &&
          (ew = (0, o.jsx)(x5, {
              icon: p.RefreshIcon,
              label: eg.intl.string(ep.default["/nOi5n"]),
              disabled: es,
              onClick: eo,
          }))
        : (0, tV.x1)(Y) &&
          (ew = (0, o.jsx)(x5, {
              icon: p.RefreshIcon,
              label: eg.intl.string(ep.default.FZIHQN),
              disabled: Z,
              onClick: J,
          }));
    let ek = G(ee),
        eA = G(el),
        eI =
            null != $ || null != ew || ei || ea
                ? (0, o.jsxs)("div", {
                      className: z ? x4.RL : x4.Io,
                      children: [
                          $,
                          ei
                              ? (0, o.jsxs)(o.Fragment, {
                                    children: [
                                        (0, o.jsx)(x5, {
                                            icon: Q ? xC.ScreenIcon : xS.MobilePhoneIcon,
                                            label: ek,
                                            disabled: q,
                                            onClick: et,
                                        }),
                                        Q
                                            ? (0, o.jsx)(lI.Ay.Icon, {
                                                  icon: xN.RotateIcon,
                                                  tooltip: eA,
                                                  "aria-label": eA,
                                                  role: "switch",
                                                  "aria-checked": en,
                                                  selected: en,
                                                  disabled: q,
                                                  onClick: er,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          ew,
                          null != ex
                              ? (0, o.jsx)(x5, {
                                    icon: ex.muted ? xE.VoiceXIcon : nJ.VoiceNormalIcon,
                                    label: ex.label,
                                    onClick: ex.toggle,
                                })
                              : null,
                          ea
                              ? (0, o.jsx)(x5, {
                                    icon: v.DoorExitIcon,
                                    label: eg.intl.string(ep.default["/TlGcK"]),
                                    onClick: M,
                                })
                              : null,
                          ei
                              ? (0, o.jsx)(x2, {
                                    projectId: S.id,
                                    previewPaused: T,
                                    pauseDisabled: !T && F,
                                    onTogglePreviewPaused: L,
                                    drawing: ec,
                                    fullscreenFrame: T ? null : X,
                                    onTogglePopout: D,
                                    poppedOut: O,
                                    smallChevron: z,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, o.jsxs)("div", {
        "data-conjure-entrance": W ? "" : void 0,
        className: d()(x4.M0, { [x4.fR]: z, [lj.CI]: W }),
        onFocus: z ? x3 : void 0,
        children: [
            (0, o.jsx)(lr, {
                targets: K,
                activeTarget: _,
                projectName: S.name,
                onSelect: H,
                onReorder: V,
                onAdd: P,
                panelId: U,
                solid: z,
            }),
            (0, o.jsxs)("div", {
                className: x4.o1,
                children: [
                    (0, o.jsx)(xG, {
                        project: S,
                        previewApplicationId: S.preview_application_id ?? S.application_id,
                        previewFrameId: (0, tV.x1)(X) ? X.id : null,
                        previewPaused: T,
                        solid: z,
                    }),
                    z ? null : ey,
                    eI,
                    z ? ey : null,
                ],
            }),
        ],
    });
}
var x7 = n(112173);
function x8(e) {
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
        p = u.useRef(null),
        g = eg.intl.string(eg.t["UKOtz+"]),
        x = m ? xY.WindowReturnIcon : xZ.WindowLaunchIcon,
        j = null != c || null != d;
    return (0, o.jsx)(nj.Y, {
        targetElementRef: p,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: u } = e;
            return (0, o.jsxs)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eg.intl.string(eg.t.ogxXGq),
                onClose: u,
                onSelect: u,
                children: [
                    j
                        ? (0, o.jsxs)(nw.rX, {
                              children: [
                                  null != c
                                      ? (0, o.jsx)(nw.Dr, {
                                            id: "open-profile-widget",
                                            label: eg.intl.string(ep.default["G1zp9+"]),
                                            icon: cD.UserIcon,
                                            leadingAccessory: { type: "icon", icon: cD.UserIcon },
                                            action: c,
                                        })
                                      : null,
                                  null != d
                                      ? (0, o.jsx)(nw.Dr, {
                                            id: "open-overlay-settings",
                                            label: eg.intl.string(ep.default.IkuBYe),
                                            icon: n1.GameControllerIcon,
                                            leadingAccessory: { type: "icon", icon: n1.GameControllerIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != f || null != h
                        ? (0, o.jsxs)(nw.rX, {
                              children: [
                                  null != f
                                      ? (0, o.jsx)(nw.Dr, {
                                            id: "toggle-popout",
                                            label: eg.intl.string(m ? eg.t["NKV/MO"] : eg.t["3Zypbv"]),
                                            icon: x,
                                            leadingAccessory: { type: "icon", icon: x },
                                            action: f,
                                        })
                                      : null,
                                  null != h
                                      ? (0, o.jsx)(nw.Dr, {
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
                        ? (0, o.jsxs)(nw.rX, {
                              children: [
                                  null != a
                                      ? (0, o.jsx)(nw.Dr, {
                                            id: "reorder-views",
                                            label: eg.intl.string(ep.default["i/26hH"]),
                                            icon: x7.ArrowsUpDownIcon,
                                            leadingAccessory: { type: "icon", icon: x7.ArrowsUpDownIcon },
                                            action: a,
                                        })
                                      : null,
                                  null != i
                                      ? (0, o.jsx)(nw.Dr, {
                                            id: "edit-app",
                                            label: eg.intl.string(ep.default.jMMrDM),
                                            icon: cO.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: cO.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != s
                                      ? (0, o.jsx)(nw.Dr, {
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
                    (0, o.jsx)(nw.rX, {
                        children: n
                            ? (0, o.jsx)(nw.Dr, {
                                  id: "unpin",
                                  label: eg.intl.string(ep.default.fQk4Zq),
                                  icon: xd.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: xd.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, o.jsx)(nw.Dr, {
                                  id: "pin",
                                  label: eg.intl.string(ep.default.ACVCM1),
                                  icon: xf.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: xf.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, o.jsx)(S.A.Icon, {
                ref: p,
                icon: uM.MoreHorizontalIcon,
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
var x9 = n(77142),
    ve = n(134431),
    vt = n(962998),
    vn = n(984782),
    vl = n(204857),
    vr = n(550048),
    vi = n(278416),
    va = n(456106),
    vs = n(995273),
    vo = n(47031),
    vu = n(78921),
    vc = n(98329);
let vd = {
        ...vu.P,
        name: vi.TagIcon,
        description: hU.CircleInformationIcon,
        icon: dt.ImageIcon,
        cover: va.ImageTextIcon,
        permission: uH.ShieldIcon,
    },
    vf = [
        { group: "added", label: () => eg.intl.string(ep.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eg.intl.string(ep.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eg.intl.string(ep.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eg.intl.string(ep.default.TK2mQq), color: "text-feedback-warning" },
    ];
function vm(e) {
    let { change: t } = e,
        n = vd[t.icon];
    if ("cant_add" === t.group)
        return (0, o.jsxs)("li", {
            className: vc.ml,
            children: [
                (0, o.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vc.aL, "aria-hidden": !0 }),
                (0, o.jsx)("div", {
                    className: vc.xZ,
                    children: (0, o.jsx)(A.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, o.jsx)("div", {
                          className: vc.qn,
                          children: (0, o.jsx)(A.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: t.detail,
                          }),
                      })
                    : null,
            ],
        });
    let l = "removed" === t.group && "app_channel" === t.icon;
    return (0, o.jsxs)("li", {
        className: vc.nM,
        children: [
            (0, o.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vc.aL, "aria-hidden": !0 }),
            (0, o.jsx)("div", {
                className: l ? vc.Ep : vc.xZ,
                children: (0, o.jsx)(A.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, o.jsx)("div", {
                      className: vc.qn,
                      children: (0, o.jsx)(A.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function vh(e) {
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
        m = (0, e0.Ay)(d, f),
        {
            changes: h,
            summaryItems: p,
            summaryLoading: g,
            pendingBotPermissions: x,
            viewPlacement: v,
            appChannelsLimitCaption: b,
            removedAppChannelIds: j,
        } = (0, ve._k)(d),
        y = (0, vr.Ay)(d, m?.status ?? null, v, j),
        w = p.length > 0 || g,
        I = y.changed || p.length > 0 || h.some((e) => "cant_add" !== e.group),
        C = u.useId(),
        S = `${C}-summary`,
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
            (0, vl.rJ)(t, {
                pendingBotPermissions: x,
                viewPlacement: y.viewPlacement,
                removedAppChannelIds: j,
                renames: y.renames,
            }));
    }
    return (0, o.jsxs)("div", {
        ref: c,
        className: vc.SW,
        role: "region",
        "aria-labelledby": C,
        onMouseEnter: l,
        onMouseLeave: r,
        onFocusCapture: i,
        onBlurCapture: a,
        onKeyDown: s,
        children: [
            (0, o.jsxs)("div", {
                className: vc.Qs,
                children: [
                    (0, o.jsxs)("div", {
                        className: vc.wx,
                        children: [
                            (0, o.jsx)(k.D, {
                                id: C,
                                variant: "heading-md/semibold",
                                children: eg.intl.string(ep.default.XhR1Pu),
                            }),
                            (0, o.jsx)(A.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eg.intl.string(I ? ep.default.VkrhaO : ep.default.zujdWF),
                            }),
                        ],
                    }),
                    w || h.length > 0
                        ? (0, o.jsxs)("div", {
                              className: vc.TN,
                              children: [
                                  w
                                      ? (0, o.jsxs)("section", {
                                            className: vc.Os,
                                            "aria-labelledby": S,
                                            children: [
                                                (0, o.jsx)(A.E, {
                                                    id: S,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eg.intl.string(ep.default.wwaNfN),
                                                }),
                                                p.length > 0
                                                    ? (0, o.jsx)("ul", {
                                                          className: vc.QW,
                                                          children: p.map((e, t) =>
                                                              (0, o.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: vc.lW,
                                                                      children: [
                                                                          (0, o.jsx)("span", {
                                                                              className: vc.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, o.jsx)("div", {
                                                                              className: vc.g5,
                                                                              children: (0, o.jsx)(A.E, {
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
                                                    : (0, o.jsx)("div", {
                                                          className: vc.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, o.jsx)(A.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eg.intl.string(ep.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  vf.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = h.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${C}-${t}`;
                                      return (0, o.jsxs)(
                                          "section",
                                          {
                                              className: vc.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, o.jsx)(A.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, o.jsx)("ul", {
                                                      className: vc.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? y.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, o.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: vc.nM,
                                                                        onKeyDown: _,
                                                                        children: (0, o.jsx)(vo.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, o.jsx)(vm, { change: e }, e.key);
                                                      }),
                                                  }),
                                                  "cant_add" === t && null != b
                                                      ? (0, o.jsx)(A.E, {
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
                        ? (0, o.jsxs)("section", {
                              className: vc.Os,
                              "aria-labelledby": `${C}-channels`,
                              children: [
                                  (0, o.jsx)(A.E, {
                                      id: `${C}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eg.intl.string(ep.default.PG89Fd),
                                  }),
                                  (0, o.jsx)("ul", {
                                      className: vc.Ge,
                                      children: y.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, o.jsxs)(
                                              "li",
                                              {
                                                  className: vc.nM,
                                                  onKeyDown: _,
                                                  children: [
                                                      (0, o.jsx)(vo.A, { ...n }),
                                                      y.renames?.some((e) => "id" in e && e.id === t)
                                                          ? (0, o.jsx)(A.E, {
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
                : (0, o.jsx)("div", {
                      className: vc.qr,
                      children: (0, o.jsx)("div", {
                          className: vc.Ub,
                          children: (0, o.jsx)(A.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: eg.intl.formatToPlainString(ep.default.NuKw7I, { time: (0, vs.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let vp = (0, n(196765).v)(() => ({ request: null })),
    vg = new Map();
function vx(e) {
    vp.setState({ request: e });
}
function vv(e) {
    vp.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function vb(e) {
    return vp.getState().request?.projectId === e;
}
function vj(e) {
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
            (u.useEffect(
                () => (
                    vg.set(t, (vg.get(t) ?? 0) + 1),
                    () => {
                        let e = (vg.get(t) ?? 1) - 1;
                        e > 0 ? vg.set(t, e) : (vg.delete(t), vb(t) && vv(t));
                    }
                ),
                [t],
            ),
            vp((e) => (e.request?.projectId === t ? e.request : null))),
        h = u.useCallback(() => {
            vv(t);
        }, [t]);
    return (0, o.jsx)(nj.Y, {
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
                : (0, o.jsx)(vh, {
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
var vy = n(323140);
let vw = "input:not([disabled]), textarea:not([disabled])";
function vk() {
    return (0, o.jsx)(tl.y, { type: tl.t.SPINNING_CIRCLE_SIMPLE, className: vy.Hv, itemClassName: vy.C5 });
}
function vA(e) {
    var t;
    let { project: n, button: l } = e,
        { publishOptions: r, publish: i, state: a, variant: s, text: c, hint: f } = l,
        h = (0, ch.A)(n.id, i, r),
        p = i?.status?.safetyHold === !0,
        g = i?.isUpdate === !0 && !p,
        x = (function (e, t, n) {
            let { changes: l, listed: r, summaryItems: i } = (0, ve._k)(e),
                { changed: a } = (0, vr.Bl)(e);
            return r && (a || i.length > 0 || l.some((e) => "cant_add" !== e.group))
                ? "primary"
                : n && !(0, e0.t8)(e)
                  ? "secondary"
                  : t;
        })(n.id, s, g),
        v = (0, vr.Bl)(n.id),
        b = (0, vl.r0)(n.id),
        y = ((t = n.id), vp((e) => e.request?.projectId === t)),
        w = (0, xx.UC)(n.id),
        k = i?.guildId ?? null,
        A = (0, m.bG)([ue.A, xB.A], () => (0, aM.AS)(n, k), [n, k]),
        I = u.useRef(null),
        C = u.useRef(null),
        S = u.useRef(!1),
        N = u.useRef(!1),
        E = u.useRef(!1),
        _ = u.useRef(null),
        M = u.useRef(null),
        P = b || "publishing" === a,
        R = null != i && !i.disabled && !P && !p && (0, ve.SB)(i.status) && !(0, vn.Qg)(n.install_scope, i.status, A),
        T = f ?? ("up_to_date" !== a || R ? null : eg.intl.string(ep.default.fkonYz)),
        L = null != i && ("guild" === n.install_scope || "primary" === s || "primary" === x || P || y || p),
        [D] = u.useState(L),
        O = u.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                null != M.current && (clearTimeout(M.current), (M.current = null)));
        }, []),
        F = u.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                !vb(n.id) ||
                    S.current ||
                    N.current ||
                    C.current?.contains(document.activeElement) === !0 ||
                    (null != M.current && clearTimeout(M.current),
                    (M.current = setTimeout(() => {
                        ((M.current = null),
                            S.current || N.current || C.current?.contains(document.activeElement) === !0 || vv(n.id));
                    }, 150))));
        }, [n.id]),
        q = u.useCallback(() => {
            null != M.current && (clearTimeout(M.current), (M.current = null));
        }, []),
        G = u.useCallback(() => {
            ((N.current = !0), q());
        }, [q]),
        U = u.useCallback(() => {
            ((N.current = !1), F());
        }, [F]),
        $ = u.useCallback(
            (e) => {
                let t = e.relatedTarget;
                ((0, lS.vq)(t, Node) && (C.current?.contains(t) === !0 || I.current?.contains(t))) ||
                    S.current ||
                    N.current ||
                    F();
            },
            [F],
        ),
        z = u.useCallback(() => {
            let e = C.current?.contains(document.activeElement) === !0;
            (O(), (N.current = !1), vv(n.id), e && ((E.current = !0), I.current?.focus(), (E.current = !1)));
        }, [O, n.id]),
        B = u.useCallback(
            (e) => {
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), z());
                    return;
                }
                if ("Tab" !== e.key) return;
                let t = C.current?.querySelectorAll(
                    'input:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                );
                if (null == t || 0 === t.length) return;
                let n = e.shiftKey ? t[0] : t[t.length - 1];
                document.activeElement === n &&
                    (e.preventDefault(), (E.current = !0), I.current?.focus(), (E.current = !1));
            },
            [z],
        );
    if (
        (u.useEffect(() => {
            R || (O(), (N.current = !1), vv(n.id));
        }, [R, O, n.id]),
        u.useEffect(() => {
            !y && ((N.current = !1), v.blocked && (0, vr.KP)(n.id));
        }, [y, v.blocked, n.id]),
        u.useEffect(() => O, [O]),
        !L)
    )
        return null;
    function W() {
        null == i || i.disabled || P || p || ((0, vt.dx)(n.id), R && (0, ve.ms)(n.id));
    }
    function K(e) {
        if (E.current) {
            E.current = !1;
            return;
        }
        R &&
            (function (e) {
                try {
                    return e.matches(":focus-visible");
                } catch {
                    return !1;
                }
            })(e.currentTarget) &&
            (W(), q(), vb(n.id) || vx({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
    }
    function H(e) {
        if (!vb(n.id)) return;
        let t = e.relatedTarget;
        ((0, lS.vq)(t, Node) && C.current?.contains(t) === !0) || S.current || N.current || vv(n.id);
    }
    function V(e) {
        if (vb(n.id)) {
            if ("Escape" === e.key) {
                (e.preventDefault(), O(), vv(n.id));
                return;
            }
            if ("ArrowDown" === e.key) {
                let t = C.current?.querySelector(vw);
                null != t && (e.preventDefault(), q(), t.focus());
            }
        }
    }
    function X() {
        if (v.blocked) {
            if (R && y) {
                let e =
                    C.current?.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]') ??
                    C.current?.querySelector(vw);
                e?.focus();
                return;
            }
            (0, vr.KP)(n.id);
        }
        (O(), (N.current = !1), vv(n.id), h("header"));
    }
    return (0, o.jsx)("div", {
        "data-conjure-entrance": !0,
        className: d()(vy.As, { [lj.CI]: !D }),
        onMouseEnter: function () {
            ((S.current = !0),
                W(),
                !R ||
                    (q(),
                    vb(n.id) ||
                        (null != _.current && clearTimeout(_.current),
                        (_.current = setTimeout(() => {
                            ((_.current = null),
                                vb(n.id) || vx({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
                        }, 250)))));
        },
        onMouseLeave: function () {
            ((S.current = !1), F());
        },
        onContextMenu:
            null == w
                ? void 0
                : (e) => {
                      (0, nY.jA)(e, () =>
                          (0, o.jsx)(ny.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eg.intl.string(eg.t.ogxXGq),
                              onClose: nY.Z_,
                              onSelect: nY.Z_,
                              children: (0, o.jsx)(nw.Dr, {
                                  id: "unpublish-from-server",
                                  label: eg.intl.string(ep.default.mS61Dm),
                                  color: "danger",
                                  action: () => (0, xb.A)({ project: n, target: w, action: "remove" }),
                              }),
                          }),
                      );
                  },
        children: (0, o.jsx)(vj, {
            projectId: n.id,
            buttonRef: I,
            popoutRef: C,
            onPopoutMouseEnter: G,
            onPopoutMouseLeave: U,
            onPopoutFocusCapture: q,
            onPopoutBlurCapture: $,
            onPopoutKeyDown: B,
            onPopoutEscape: z,
            children: (e) =>
                (0, o.jsx)(nd.m, {
                    text: e ? null : T,
                    targetElementRef: I,
                    children: (0, o.jsx)(j.$, {
                        buttonRef: I,
                        size: "sm",
                        variant: P ? "primary" : x,
                        icon: P ? vk : void 0,
                        text:
                            b && "publishing" !== a
                                ? eg.intl.string(ep.default.Rhx0rn)
                                : "secondary" !== s || p
                                  ? c
                                  : eg.intl.string(ep.default["120EFN"]),
                        "aria-expanded": !!e || void 0,
                        "aria-busy": !!P || void 0,
                        "aria-disabled": !!P || void 0,
                        onFocus: K,
                        onBlur: H,
                        onKeyDown: V,
                        onClick: P ? void 0 : X,
                    }),
                }),
        }),
    });
}
var vI = n(631417);
function vC(e) {
    let { onOpenProjectSettings: t } = e,
        n = eg.intl.string(ep.default.KxFFKT),
        l = eg.intl.string(ep.default["2OzS71"]),
        r = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(cD.UserIcon, { size: "xxs", color: "currentColor", className: vI.sc, "aria-hidden": !0 }),
                (0, o.jsx)(A.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "none",
                    className: vI.$o,
                    children: n,
                }),
            ],
        });
    return null == t
        ? (0, o.jsx)("span", { className: vI.DL, children: r })
        : (0, o.jsx)(nd.m, {
              asContainer: !0,
              text: l,
              position: "bottom",
              children: (0, o.jsx)(nX.D, { className: d()(vI.DL, vI.ZB), onClick: t, "aria-label": l, children: r }),
          });
}
function vS(e) {
    let {
            title: t,
            actions: n,
            viewSwitcher: l,
            breadcrumb: r,
            project: i,
            onOpenProjectSettings: a,
            draft: s = !1,
        } = e,
        u = eg.intl.string(ep.default.FzfmQ8),
        c = null != i && null == (0, cA.fL)(i);
    return (0, o.jsx)(S.A, {
        hideSearch: !0,
        toolbar: n,
        className: vI.wx,
        "aria-label": t,
        children: (0, o.jsxs)("div", {
            className: vI.QF,
            children: [
                null == i
                    ? (0, o.jsx)(cO.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: tj.A.colors.ICON_STRONG,
                          className: vI.Kk,
                      })
                    : null,
                null != r
                    ? (0, o.jsxs)(o.Fragment, {
                          children: [
                              (0, o.jsx)(S.A.Title, { onClick: r.onClick, children: r.title }),
                              (0, o.jsx)(S.A.Caret, {}),
                          ],
                      })
                    : null,
                null != i
                    ? null != a
                        ? (0, o.jsx)(nd.m, {
                              asContainer: !0,
                              text: u,
                              position: "bottom",
                              children: (0, o.jsx)(nX.D, {
                                  className: vI.FF,
                                  onClick: a,
                                  "aria-label": u,
                                  children: (0, o.jsx)(iV.A, { project: i, size: "title" }),
                              }),
                          })
                        : (0, o.jsx)(iV.A, { project: i, size: "title", className: vI.VJ })
                    : null,
                (0, o.jsx)(S.A.Title, { className: vI.Qw, wrapperClassName: vI.DD, children: t }),
                c ? (0, o.jsx)(vC, { onOpenProjectSettings: a }) : null,
                s
                    ? (0, o.jsxs)(A.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: vI.qY,
                          children: [
                              (0, o.jsx)(al.PencilIcon, {
                                  size: "xxs",
                                  color: tj.A.colors.ICON_SUBTLE,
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
function vN(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        E = "pinned" === c,
        [_, M] = u.useState(!1),
        [P, R] = u.useState(() => "u" < typeof window || window.innerWidth >= 960),
        T = E && !_,
        O = u.useContext(eL.A),
        [q] = u.useState(() => (null != O ? eO.A.getProjectView(O) : null)),
        [G, U] = u.useState(!E && (q?.chatOpen ?? !0)),
        [$, z] = u.useState(!E && (q?.debugOpen ?? !1));
    u.useEffect(() => {
        null != O && (0, eD.g7)(O, { chatOpen: G, debugOpen: $ });
    }, [O, G, $]);
    let B = u.useCallback(
            (e) => {
                null != O && (0, eD.g7)(O, { previewSelection: e });
            },
            [O],
        ),
        W = eI(),
        K = eE("ConjureSelectedProjectScreen"),
        H = u.useCallback(() => U(!0), []),
        V = u.useCallback(() => {
            (z(!1), U(!0));
        }, []),
        { restoreState: X, handleRestoreVersion: Y } = (function (e, t) {
            let [n, l] = u.useState(null),
                r = e?.id ?? null,
                i = u.useRef(r),
                a = u.useRef(!0),
                s = u.useRef(!1);
            return (
                (i.current = r),
                u.useEffect(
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
                    handleRestoreVersion: u.useCallback(
                        function (n) {
                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                o = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (null == e || s.current) return;
                            let u = e.id;
                            function c() {
                                return a.current && i.current === u;
                            }
                            ((s.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eR.oB)(u, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (o &&
                                                    c() &&
                                                    (0, h.P0)({
                                                        text: eg.intl.formatToPlainString(ep.default.Z4n6LX, {
                                                            title: (0, eP.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eT.c)(u, r);
                                                null != e && (0, h.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", u, e),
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
        })(r, V),
        Z = r?.id ?? null,
        {
            integrationStatus: en,
            isPreviewApplicationLoading: el,
            checkingIntegration: es,
            previewReady: eo,
            hasFrame: ey,
        } = (function (e) {
            let [t, n] = u.useState(null),
                l = e?.id ?? null,
                r = u.useRef(l),
                i = u.useRef(null);
            r.current = l;
            let a = (0, m.bG)(
                    [eJ.Ay, la.A],
                    () => (null == l ? null : (eJ.Ay.getIntegrationStatus(l) ?? la.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: o } = (0, e5.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                h = a?.bot_permissions_changed === !0,
                p = (0, eV.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: d,
                    integrationInstalled: a?.integration_installed ?? null,
                    botPermissionsChanged: h,
                });
            u.useEffect(() => {
                p &&
                    !c &&
                    null != s &&
                    (async function (e) {
                        try {
                            await (0, e5.TA)(e);
                        } catch {}
                    })(s);
            }, [h, c, p, s]);
            let g = u.useCallback(async () => {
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
                u.useEffect(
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
                    isPreviewApplicationLoading: o,
                    checkingIntegration: c,
                    previewReady: d,
                    hasFrame: f,
                }
            );
        })(r),
        ew = (0, m.bG)([ti.A], () => (null == Z ? null : ti.A.getPublishStatus(Z)), [Z]),
        eA = (0, m.bG)([lo.A], () => (null == Z ? null : lo.A.getPublishStatus(Z)), [Z]),
        eN = (0, lu.YF)(ew, eA, r, en),
        { showControls: e$, onPreviewShown: ez } = (0, tK.Sr)(r, en, eN),
        eB = ew?.previewAppChannels ?? en?.preview_app_channels ?? eA?.previewAppChannels,
        tl = eN?.views?.views,
        tr = eN?.publishState ?? null,
        ta = (0, f.zy)().state?.conjureEntryPoint,
        ts = (0, m.bG)(
            [eb.Ay],
            () => {
                if (null == Z) return !1;
                let e = eb.Ay.getConnState(Z);
                return "failed" === e || "closed" === e;
            },
            [Z],
        ),
        to = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, m.cf)(
                [ti.A],
                () => {
                    let t = null == e ? null : ti.A.getPublishStatus(e);
                    return {
                        externalApp: t?.externalApp ?? null,
                        externalAppDisabled: t?.externalAppDisabled === !0,
                        externalAppTitle: t?.externalAppTitle ?? null,
                        externalAppBody: t?.externalAppBody ?? null,
                    };
                },
                [e],
            );
            return u.useMemo(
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
        })(Z),
        tc = (0, ej.A)(Z),
        td = (0, m.bG)([eG.A], () => (null == Z ? null : eG.A.getOrder(Z)), [Z]),
        tf = (0, m.bG)([eG.A], () => null != Z && eG.A.hasSynced(Z), [Z]),
        tm = u.useCallback(
            (e) => {
                if (null == Z) return !1;
                let t = (0, eK.gR)(Z, e);
                return (t || (0, h.P0)({ text: eg.intl.string(ep.default.sxPbJj), variant: "critical" }), t);
            },
            [Z],
        ),
        {
            availability: tp,
            activeMode: tg,
            setMode: tx,
            frameSurface: tv,
            frameSurfaceOptions: tb,
            setFrameSurface: tj,
            appChannel: ty,
            setAppChannel: tw,
            view: tk,
            setView: tA,
            frameLaunchParams: tI,
            widgetApplicationId: tC,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: i,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                    mainCardOnly: o = !1,
                    supportsOverlay: c = !1,
                    previewAppChannels: d = tt,
                    previewViews: f = tn,
                    previewSurfaceOrder: h,
                    previewSurfaceOrderReady: p,
                    initialSelection: g,
                    onSelectionChange: x,
                } = e,
                v = p ?? null != h,
                [b, j] = u.useState(g?.mode ?? null),
                [y, w] = u.useState(g?.frameSurface ?? null),
                [k, A] = u.useState(g?.appChannel ?? null),
                [I, C] = u.useState(g?.view ?? null),
                [S, N] = u.useState(t),
                [E, _] = u.useState(() => ({ appId: t, order: h, settled: v }));
            S !== t
                ? (N(t),
                  _({ appId: t, order: h, settled: v }),
                  null != S &&
                      (j(g?.mode ?? null), w(g?.frameSurface ?? null), A(g?.appChannel ?? null), C(g?.view ?? null)))
                : !E.settled && (v || h !== E.order) && _({ appId: t, order: h, settled: v });
            let M = u.useRef(x);
            (u.useLayoutEffect(() => {
                M.current = x;
            }),
                u.useEffect(() => {
                    M.current?.({ mode: b, frameSurface: y, appChannel: k, view: I });
                }, [b, y, k, I]));
            let P = null != n && n === t ? n : null,
                R = (0, m.bG)([e8.default], () => e8.default.getId()),
                { applicationWidgetConfig: T } = (0, e3.A)(R, P ?? void 0),
                L = T?.surfaces,
                D = (0, eV.yZ)(L),
                O = null != P && (o ? D.hasMainCard : D.hasAny),
                { data: F } = (0, e5.YY)(n ?? void 0),
                q = null != n && F?.bot?.id != null,
                { data: G, isLoading: U } = (0, e5.YY)(t ?? void 0),
                $ = l || (0, e7.X)(G),
                z = null != t && U && null == G,
                B = (0, eV.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: O, hasBotDm: q },
                    widgetResolvable: null != P,
                    botDmResolvable: q,
                }),
                W = f.length > 0,
                K = (0, eV.Xm)({
                    installScope: i,
                    ...B,
                    hasFrame: B.hasFrame || W,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                H = u.useMemo(() => (0, e9.ku)(r, f), [r, f]),
                V = E.appId === t ? E.order : h,
                X = u.useMemo(() => (0, eX.FO)((0, eX.Fd)(K.modes, H, d, f), V), [K.modes, H, d, f, V]),
                Y = u.useMemo(() => ({ ...K, defaultMode: X[0]?.mode ?? K.defaultMode }), [K, X]),
                Z = u.useMemo(() => (0, eX.n4)(X), [X]),
                {
                    frameSurface: J,
                    view: Q,
                    appChannel: ee,
                } = (0, e9.hv)({ frameSurface: y, appChannel: k, view: I }, H, d, f, Z),
                et = Q?.id ?? ee,
                en = u.useMemo(() => (null == et ? void 0 : { customId: et }), [et]);
            return (
                u.useEffect(() => {
                    null != t && (0, te.sY)(t, J, et);
                }, [t, J, et]),
                u.useEffect(() => {
                    if (null == t) return;
                    let e = W
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = H.map(e9.BR),
                        l = !W && (0 === e.length || H.includes(e4.U.MAIN));
                    for (let r of (0, te.Mm)(t)) {
                        let t = (0, te._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e4.U.APP_CHANNEL ? l : !W) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e6.r)(r.id);
                    }
                }, [t, W, f, d, H]),
                {
                    availability: Y,
                    isResolving: z,
                    activeMode: z ? null : (0, eV.Qs)(b, Y),
                    setMode: j,
                    frameSurface: J,
                    frameSurfaceOptions: H,
                    setFrameSurface: w,
                    appChannel: ee,
                    setAppChannel: A,
                    view: Q,
                    setView: C,
                    frameLaunchParams: en,
                    widgetApplicationId: P,
                }
            );
        })({
            applicationId: r?.preview_application_id ?? null,
            previewApplicationId: r?.preview_application_id ?? null,
            declaredActivity: ey,
            previewSupportedSurfaces: r?.preview_supported_surfaces,
            installScope: r?.install_scope ?? null,
            ownerAuthorizationRevoked: en?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: en?.test_app_authorization_missing === !0,
            supportsOverlay: r?.preview_supported_surfaces?.includes(eU.q7.OVERLAY) === !0,
            previewAppChannels: eB,
            previewViews: tl,
            previewSurfaceOrder: td,
            previewSurfaceOrderReady: tf,
            initialSelection: q?.previewSelection,
            onSelectionChange: B,
        }),
        tS = eW(r);
    ((0, eH.x)(Z, (e) => {
        tp.modes.includes(e) && tx(e);
    }),
        ek(Z, () => {
            (U(!0), z(!0));
        }));
    let tN = tp.modes.includes("frame"),
        tE = tp.modes.includes("bot"),
        t_ = (0, lh.nC)(E ? r : null),
        tM = (0, m.bG)([eq.A], () => eq.A.isPaused(Z), [Z]),
        tP = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: a,
                    previewViews: s,
                    previewSurfaceOrder: o,
                    onReorderPreviewTargets: c,
                    frameLaunchParams: d,
                    setMode: f,
                    setFrameSurface: h,
                    setAppChannel: p,
                    setView: g,
                } = e,
                x = u.useMemo(() => (0, eX.FO)((0, eX.Fd)(n, i, a, s), o), [n, i, a, s, o]),
                v = u.useCallback((e) => (0, eX.IU)(e, f, h, p, g), [p, h, f, g]),
                b = u.useMemo(() => (null == c ? void 0 : (e) => c((0, eX.aw)(o, e.map(eX.F_)))), [c, o]),
                j = (0, m.bG)([tL.A], () => tL.A.isBuilderPreviewMobile()),
                y = eg.intl.string(j ? ep.default.tKGF0Q : ep.default.peqEOY),
                w = u.useCallback(() => (0, eF.GG)(!j), [j]),
                k = (0, m.bG)([tL.A], () => tL.A.isBuilderPreviewLandscape()),
                A = eg.intl.string(k ? ep.default.tunI2l : ep.default.DoNdjA),
                I = u.useCallback(() => (0, eF.Lw)(!k), [k]),
                C = (0, te.jS)(t),
                S = d?.customId,
                N = u.useMemo(() => (0, te.Op)(C, r, S), [C, r, S]),
                E = u.useMemo(
                    () =>
                        x.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === S ? [] : [(0, te.Op)(C, e.surface, t)];
                        }),
                    [x, C, S],
                ),
                _ = (0, ls.A)(t?.preview_application_id ?? null, N),
                M = (0, ls.A)(t?.preview_application_id ?? null, te.p$),
                P = "overlay" === l ? M : _,
                R = (0, tV.x1)(P) && P.data.proxyTicketRefreshing,
                T = u.useCallback(() => {
                    if (null != P && !R)
                        for (let e of "overlay" === l ? [P] : (0, te.Mm)(P.applicationId))
                            (0, tV.x1)(e) && !e.data.proxyTicketRefreshing && th.A.refreshProxyTicket(e.id);
                }, [l, P, R]);
            return {
                previewTargetOptions: x,
                handleSelectPreviewTarget: v,
                handleReorderPreviewTargets: b,
                mobilePreview: j,
                mobilePreviewLabel: y,
                handleToggleMobilePreview: w,
                landscapePreview: k,
                rotatePreviewLabel: A,
                handleRotatePreview: I,
                previewSurface: N,
                backgroundPreviewSurfaces: E,
                previewFrame: _,
                refreshFrame: P,
                isRefreshing: R,
                handleRefresh: T,
            };
        })({
            project: r,
            modes: tp.modes,
            activeMode: tg,
            frameSurface: tv,
            frameSurfaceOptions: tb,
            previewAppChannels: eB,
            previewViews: tl,
            previewSurfaceOrder: td,
            onReorderPreviewTargets: null == to ? tm : void 0,
            frameLaunchParams: tI,
            setMode: tx,
            setFrameSurface: tj,
            setAppChannel: tw,
            setView: tA,
        }),
        { previewSurface: tR, backgroundPreviewSurfaces: tT, previewFrame: tD } = tP,
        tO = u.useMemo(() => (0, lm.C6)(tP.previewTargetOptions, td), [tP.previewTargetOptions, td]),
        tF = u.useMemo(() => tP.previewTargetOptions.filter((e) => "frame" === e.mode), [tP.previewTargetOptions]),
        tq = u.useMemo(
            () => tP.previewTargetOptions.filter((e) => "frame" === e.mode || "bot" === e.mode).length,
            [tP.previewTargetOptions],
        ),
        tG = T && tN && tE,
        tU = tG && "bot" === tO,
        t$ = tG && "frame" === tO;
    u.useEffect(() => {
        T &&
            (tN && tE
                ? tg !== tO && tp.modes.includes(tO) && tx(tO)
                : ("widget" === tg || "overlay" === tg) && tp.modes.includes(tO) && tx(tO));
    }, [T, tN, tE, tg, tp.modes, tO, tx]);
    let tz = r?.preview_application_id ?? null;
    u.useEffect(() => {
        null != tz &&
            (T && null != Z && null != tD ? (0, ex.EQ)(tz, { frameId: tD.id, projectId: Z }) : (0, ex.lw)(tz));
    }, [T, tz, tD, Z]);
    let tB = (0, I.A)(tD?.id),
        tW = (0, C.A)(tD),
        tH = tN && !tM,
        tX = eu(Z),
        tY = tW.isPoppedOut ? ep.default.pmkK8i : tM ? ep.default.Yet11p : null,
        tZ = null != tY;
    function tJ(e) {
        return null == tY ? e : eg.intl.formatToPlainString(tY, { label: e });
    }
    let tQ = u.useCallback(() => U(!1), []),
        t0 = u.useCallback(() => {
            (M(!0), U(!0));
        }, []),
        t1 = u.useCallback(() => {
            (M(!1), U(!1), z(!1), "bot" !== tO ? R(!0) : tE && tx("bot"));
        }, [tE, tO, tx]);
    (u.useEffect(() => {
        if (E) return (0, lf._9)(Z, t0);
    }, [E, Z, t0]),
        u.useEffect(() => {
            if (E) return (0, lf.rz)(Z, t1);
        }, [E, Z, t1]));
    let t2 = u.useCallback(() => {
            (null != Z && ei(Z),
                tP.mobilePreview && tP.handleToggleMobilePreview(),
                "frame" !== tg &&
                    "bot" !== tg &&
                    (tp.modes.includes(tO)
                        ? tx(tO)
                        : tp.modes.includes("frame")
                          ? tx("frame")
                          : tp.modes.includes("bot") && tx("bot")),
                M(!1),
                U(!1),
                z(!1));
        }, [Z, tP, tg, tp.modes, tO, tx]),
        t4 = (0, m.bG)([ld.A], () => ld.A.isPinned(Z), [Z]),
        t3 = (0, lm._I)(r, tN || tE),
        t5 = u.useCallback(() => {
            null != r && (0, lx.x9)(r.id, r.name);
        }, [r]),
        t6 = u.useCallback(() => {
            null != r && (0, lx.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t7,
            designFeedbackToggleRef: t8,
            agentDrivingPreview: t9,
            designFeedbackLabel: ne,
            handleToggleDesignFeedback: nt,
        } = (function (e, t, n) {
            let { active: l } = F(e);
            u.useEffect(() => {
                null != e && l && !t && D(e);
            }, [e, l, t]);
            let r = u.useRef(null),
                i = (0, eC.Zv)(e),
                a = eg.intl.string(i ? ep.default.Sme0T0 : l ? ep.default.vn5Rzu : ep.default["cl/Jyl"]),
                s = u.useCallback(() => {
                    if (null != e) {
                        if (l) return void D(e);
                        (n(), L(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: a,
                handleToggleDesignFeedback: s,
            };
        })(Z, tH && (!tW.isPoppedOut || tX), V),
        [nn] = u.useState(() => N.isPlatformEmbedded && (0, li.qM)());
    u.useEffect(() => {
        null != Z && tX && !tH && ei(Z);
    }, [Z, tX, tH]);
    let nl = u.useCallback(() => {
            null != Z &&
                (V(),
                (function (e) {
                    let t = ee(e);
                    if (null != t) {
                        t.active || et(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = J.getState();
                    J.setState({ byProject: { ...n, [e]: Q } });
                })(Z),
                ea(Z, "marker"));
        }, [Z, V]),
        ni = u.useCallback(
            (e) => {
                null != Z && (V(), (0, ev.MP)(Z, e));
            },
            [Z, V],
        ),
        na = u.useCallback(() => {
            null != Z && er(Z);
        }, [Z]),
        ns =
            tZ && !tX
                ? tJ(eg.intl.string(ep.default["XWU+XF"]))
                : eg.intl.string(tX ? ep.default.tuQ5f3 : t9 ? ep.default.agwlrD : ep.default["XWU+XF"]),
        no = tZ ? tJ(eg.intl.string(ep.default["cl/Jyl"])) : ne,
        nu = u.useCallback(() => {
            z((e) => !e && (U(!0), !0));
        }, []),
        nc = u.useCallback(() => z(!1), []),
        nd = u.useCallback(() => {
            null != Z && (0, eF._j)(Z);
        }, [Z]),
        nf = u.useCallback(() => {
            null != Z && (tM ? (0, eF._j)(Z) : (0, eF.di)(Z, tD?.id));
        }, [Z, tM, tD?.id]),
        nm = u.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tD?.id), (0, eb.Bn)(e), (0, e6.r)(t), (0, eF.rO)(e)), a());
        }, [r, tD?.id, a]),
        nh =
            ((t = (0, eh.z)(r)),
            (n = u.useCallback(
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
                                  H();
                                  try {
                                      await (0, ef.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, h.P0)({ text: (0, ef.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, H],
            )),
            { onExport: t, onImport: (l = (0, em.yN)(n)).open, importInput: l.input }),
        np = u.useCallback(async () => {
            if (
                !(
                    null == Z ||
                    (await (async function (e, t) {
                        return (0, eQ.Qq)(eJ.Ay.getIntegrationStatus(e))
                            ? (await (0, e1.b)(e), eJ.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, e0.vL)(e, t)) !== "failed";
                    })(Z, s))
                )
            ) {
                let e, t;
                (0, h.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != Z ? eJ.Ay.getProject(Z)?.guild_id : null) ?? s)
                                    ? eY.A.getGuild(e)
                                    : null) && eZ.A.can(e2.xBc.MANAGE_GUILD, t)
                            ? eg.intl.string(ep.default.omAJZf)
                            : eg.intl.string(ep.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [Z, s]),
        ng = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eU._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, eQ.Qq)(t),
                s = (0, m.bG)([eb.Ay], () => null != l && eb.Ay.isPreviewBotReady(l), [l]),
                [o, c] = u.useState(null);
            s && null != l && o !== l && c(l);
            let d = a && o !== l;
            return (
                u.useEffect(() => {
                    if (!d || null == l) return;
                    let e = setTimeout(() => c(l), 5e3);
                    return () => clearTimeout(e);
                }, [d, l]),
                d
            );
        })(r, en, tg)
            ? (0, eV.aN)(tg, {
                  installScope: r?.install_scope ?? null,
                  previewReady: eo,
                  integrationInstalled: en?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: np, loading: el }
                : es && null == en && !(null != tr ? "nothing_built" === tr : "create" === ta || "remix" === ta)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nx = (0, m.bG)([eJ.Ay], () => null != Z && eJ.Ay.isProjectDeleting(Z), [Z]);
    u.useEffect(() => {
        ((null == r && i) || nx) && a();
    }, [r, i, nx, a]);
    let nv = (0, lc.A)(Z, s, es || el),
        { publishOptions: nb, pendingChanges: nj } = nv,
        ny = u.useCallback(() => {
            null != r && (0, lv.A)(r, s);
        }, [r, s]),
        nw = "frame" === tg || (tU && P),
        nk = nw && !tM && (0, tV.x1)(tD) && (tW.isPoppedOut || tW.canPopout),
        nA = u.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eM.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: X?.status === "restoring",
                        onRestoreVersion: (e, t) => Y(e, t, !0),
                    });
            },
            [r, X?.status, Y],
        );
    (0, e_.z)(Z, nA);
    let nI =
            null == r || tc
                ? void 0
                : () =>
                      (0, lb.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: H,
                          onOpenDatabaseHistory: () => nA("database"),
                      }),
        nC = tp.modes.includes("widget") && "available" === tp.profileState ? tC : null,
        nS = null != to,
        nN = eg.intl.string(ep.default.FzfmQ8),
        nE = eg.intl.string(ep.default.xjJAQm),
        n_ = eg.intl.string(ep.default.FZIHQN),
        nM = eg.intl.string(ep.default["/TlGcK"]),
        nP = (0, eX.M1)(tg, tv, ty, tk),
        nR = (0, eX.M1)("frame", tv, ty, tk),
        nT = null != nR ? (0, eX.F_)(nR) : null,
        nL = u.useCallback(
            (e) => {
                tU ? (0, eX.IU)(e, () => {}, tj, tw, tA) : tP.handleSelectPreviewTarget(e);
            },
            [tU, tP, tw, tj, tA],
        ),
        nD = null != r && tq >= 2 ? () => (0, lg.A)(r) : void 0,
        nO =
            T && null != r && nw
                ? (0, o.jsx)(lp.A, {
                      projectName: r.name,
                      targets: tF,
                      activeKey: nT,
                      onSelect: nL,
                      onReorderViews: nD,
                  })
                : null,
        nF =
            t_.mentionCount > 0
                ? { type: "important", position: "bottom", text: String(t_.mentionCount) }
                : t_.hasUnread
                  ? { type: "unread", position: "bottom" }
                  : void 0,
        nq = eg.intl.string(P ? ep.default.x4yeZg : ep.default.A7wAq0),
        nG = eg.intl.string(P ? ep.default.dfMGct : ep.default["ph2/mo"]),
        nU = u.useCallback(() => R(!1), []),
        n$ =
            null != r && (0, lm.i7)(r)
                ? () => (0, eS.D5)({ type: "profile_widget", applicationId: r.application_id })
                : void 0,
        nz = null != r && (0, lm.Xn)(r) && (0, eS.de)() ? () => (0, eS.D5)({ type: "overlay" }) : void 0,
        nW = (0, o.jsx)(vS, {
            title: r?.name ?? eg.intl.string(ep.default.G1WwgK),
            project: r,
            viewSwitcher: tU ? null : nO,
            onOpenProjectSettings: T ? void 0 : nI,
            draft: !T && nj && !nS,
            actions:
                null == r
                    ? null
                    : T
                      ? (0, o.jsxs)("div", {
                            className: vy.FO,
                            children: [
                                "frame" === tg && (0, tV.x1)(tP.refreshFrame)
                                    ? (0, o.jsx)(S.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: n_,
                                          "aria-label": n_,
                                          disabled: tP.isRefreshing,
                                          onClick: tP.handleRefresh,
                                      })
                                    : null,
                                t$
                                    ? (0, o.jsx)(S.A.Icon, {
                                          icon: g.ChatIcon,
                                          tooltip: nq,
                                          "aria-label": nq,
                                          selected: P,
                                          badge: P ? void 0 : nF,
                                          onClick: () => R((e) => !e),
                                      })
                                    : null,
                                tU
                                    ? (0, o.jsx)(S.A.Icon, {
                                          icon: x.AppsIcon,
                                          tooltip: nG,
                                          "aria-label": nG,
                                          selected: P,
                                          onClick: () => R((e) => !e),
                                      })
                                    : null,
                                nw && tB
                                    ? (0, o.jsx)(S.A.Icon, {
                                          icon: v.DoorExitIcon,
                                          tooltip: nM,
                                          "aria-label": nM,
                                          onClick: nm,
                                      })
                                    : null,
                                (0, o.jsx)(x8, {
                                    projectId: r.id,
                                    pinned: t4,
                                    onPin: t5,
                                    onUnpin: t6,
                                    onReorderViews: nD,
                                    onEdit: tc ? void 0 : t0,
                                    onOpenSettings: nI,
                                    onOpenProfileWidget: n$,
                                    onOpenOverlaySettings: nz,
                                    onTogglePopout: nk ? (tW.isPoppedOut ? tW.popIn : tW.popOut) : void 0,
                                    poppedOut: tW.isPoppedOut,
                                    onCloseApp: nw && (0, tV.x1)(tD) ? nm : void 0,
                                }),
                            ],
                        })
                      : (0, o.jsxs)("div", {
                            className: vy.FO,
                            children: [
                                null != nI
                                    ? (0, o.jsx)(S.A.Icon, {
                                          icon: b.SettingsIcon,
                                          tooltip: nN,
                                          "aria-label": nN,
                                          onClick: nI,
                                      })
                                    : null,
                                (0, o.jsx)(xI, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eJ.PV)(r),
                                    onExport: nh.onExport,
                                    onHistory: () => nA(),
                                    onToggleDebug: W ? nu : void 0,
                                    debugOpen: $,
                                    onRemix: (0, eJ.H_)(r) ? ny : void 0,
                                    canPinToRail: t3,
                                    pinnedToRail: t4,
                                    onPinToRail: t5,
                                    onUnpinFromRail: t6,
                                }),
                                (0, o.jsxs)("div", {
                                    className: vy.Cl,
                                    children: [
                                        e$
                                            ? (0, o.jsxs)(
                                                  u.Fragment,
                                                  {
                                                      children: [
                                                          (0, o.jsx)(ly, { projectId: r.id }),
                                                          nS ? null : (0, o.jsx)(vA, { project: r, button: nv }),
                                                      ],
                                                  },
                                                  r.id,
                                              )
                                            : null,
                                        E
                                            ? (0, o.jsx)(j.$, {
                                                  variant: "primary",
                                                  size: "sm",
                                                  text: eg.intl.string(ep.default["OqbD+H"]),
                                                  onClick: t2,
                                              })
                                            : null,
                                    ],
                                }),
                                G || tc
                                    ? null
                                    : (0, o.jsxs)(o.Fragment, {
                                          children: [
                                              (0, o.jsx)("div", { className: vy.YJ, "aria-hidden": !0 }),
                                              (0, o.jsx)(S.A.Icon, {
                                                  icon: y.PanelOpenIcon,
                                                  tooltip: nE,
                                                  "aria-label": nE,
                                                  onClick: H,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nK = u.useId(),
        nH = tN
            ? nn
                ? (0, o.jsx)(S.A.Icon, {
                      icon: w.ExperimentalDirectSelectIcon,
                      tooltip: ns,
                      "aria-label": ns,
                      role: "switch",
                      "aria-checked": tX,
                      selected: tX,
                      disabled: (tZ || t9) && !tX,
                      onClick: tX ? na : nl,
                  })
                : (0, o.jsx)(S.A.Icon, {
                      ref: t8,
                      icon: w.ExperimentalDirectSelectIcon,
                      tooltip: no,
                      "aria-label": no,
                      role: "switch",
                      "aria-checked": t7,
                      selected: t7,
                      disabled: tZ || t9,
                      onClick: nt,
                  })
            : null,
        nV = e$ && !T && null != r && ((null == ew && !!ts) || (null != tr && "nothing_built" !== tr)),
        [nX, nY] = u.useState(() => ({ projectId: Z, shown: nV }));
    nX.projectId !== Z && nY({ projectId: Z, shown: nV });
    let nZ = nX.projectId === Z ? nX.shown : nV,
        nJ = nV
            ? (0, o.jsx)(x6, {
                  solid: K,
                  editToggle: nH,
                  project: r,
                  toolbar: tP,
                  activeMode: tg,
                  activeTarget: nP,
                  onCloseApp: nm,
                  onAdd: ni,
                  widgetRefreshApplicationId: nC,
                  previewPaused: tM,
                  onTogglePreviewPaused: nf,
                  onTogglePopout: nk ? (tW.isPoppedOut ? tW.popIn : tW.popOut) : void 0,
                  poppedOut: tW.isPoppedOut,
                  agentDrivingPreview: t9,
                  previewControlsBlocked: tZ,
                  blockedPreviewControlLabel: tJ,
                  previewPanelId: nK,
                  hidePinnedAppOpen: E,
                  animateEntrance: !nZ,
              })
            : null,
        nQ = (0, o.jsxs)("div", {
            className: d()(vy.nj, lj.TU),
            children: [
                nh.importInput,
                (0, o.jsx)("main", {
                    className: vy.JX,
                    children:
                        null == r
                            ? (0, o.jsxs)("div", {
                                  className: vy.j5,
                                  children: [
                                      nW,
                                      (0, o.jsxs)("div", {
                                          className: vy.sD,
                                          children: [
                                              (0, o.jsx)(k.D, {
                                                  variant: "heading-lg/semibold",
                                                  children: eg.intl.string(ep.default.G1WwgK),
                                              }),
                                              (0, o.jsx)(A.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-muted",
                                                  children: eg.intl.string(ep.default.fINulo),
                                              }),
                                              (0, o.jsx)(j.$, {
                                                  variant: "secondary",
                                                  size: "sm",
                                                  text: eg.intl.string(ep.default["WFJ/vb"]),
                                                  onClick: () => (0, tu.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : tc
                              ? (0, o.jsxs)("div", {
                                    className: vy.j5,
                                    children: [
                                        nW,
                                        (0, o.jsx)("div", {
                                            className: vy.sD,
                                            children: (0, o.jsx)(k.D, {
                                                variant: "heading-lg/semibold",
                                                children: eg.intl.string(ep.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != to
                                ? (0, o.jsx)(e0.bI.Provider, {
                                      value: nb,
                                      children: (0, o.jsxs)("div", {
                                          className: vy.j5,
                                          children: [
                                              nW,
                                              (0, o.jsxs)("div", {
                                                  className: vy.$b,
                                                  children: [
                                                      (0, o.jsx)(k.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: to.title,
                                                      }),
                                                      (0, o.jsx)(A.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: to.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, o.jsxs)(e0.bI.Provider, {
                                      value: nb,
                                      children: [
                                          (0, o.jsx)(
                                              xu,
                                              {
                                                  projectId: r.id,
                                                  guildId: s,
                                                  designFeedbackToggleRef: t8,
                                                  applicationId: r.preview_application_id,
                                                  previewApplicationId: r.preview_application_id,
                                                  surface: tR,
                                                  frameLaunchParams: tI,
                                                  backgroundPreviewSurfaces: tT,
                                                  header: nW,
                                                  controlBar: nJ,
                                                  solidToolbar: K,
                                                  fullBleedApp: T,
                                                  standalonePanel: E,
                                                  connectBuilder: !T,
                                                  pinnedSidebar:
                                                      t$ && null != r.preview_application_id
                                                          ? (0, o.jsx)(x9.A, {
                                                                title: eg.intl.string(ep.default.aNGe6r),
                                                                icon: g.ChatIcon,
                                                                onClose: nU,
                                                                children: (0, o.jsx)(nr, {
                                                                    projectId: r.id,
                                                                    previewApplicationId: r.preview_application_id,
                                                                }),
                                                            })
                                                          : tU
                                                            ? (0, o.jsx)(x9.A, {
                                                                  title: eg.intl.string(ep.default.p2KoQE),
                                                                  icon: x.AppsIcon,
                                                                  viewSwitcher: nO,
                                                                  toolbarActions: (0, tV.x1)(tP.refreshFrame)
                                                                      ? (0, o.jsx)(S.A.Icon, {
                                                                            icon: p.RefreshIcon,
                                                                            tooltip: n_,
                                                                            "aria-label": n_,
                                                                            disabled: tP.isRefreshing,
                                                                            onClick: tP.handleRefresh,
                                                                        })
                                                                      : null,
                                                                  onClose: nU,
                                                                  children: (0, o.jsx)(nB, {
                                                                      applicationId: r.preview_application_id,
                                                                      previewApplicationId: r.preview_application_id,
                                                                      surface: tR,
                                                                      frameLaunchParams: tI,
                                                                      backgroundPreviewSurfaces: tT,
                                                                      previewReady: eo,
                                                                      previewGate: ng,
                                                                      availability: tp,
                                                                      activeMode: "frame",
                                                                      widgetApplicationId: tC,
                                                                      overlayWidgetSize: tS,
                                                                      projectId: r.id,
                                                                      paused: tM,
                                                                      onResume: nd,
                                                                      plainLoading: !0,
                                                                  }),
                                                              })
                                                            : null,
                                                  pinnedSidebarOpen: tG && P,
                                                  pinnedSidebarShowsFrame: tU,
                                                  previewPanelId: null == nJ ? void 0 : nK,
                                                  previewPanelLabelledBy:
                                                      null == nJ || null == nP ? void 0 : ln(nK, nP),
                                                  chatOpen: !T && G,
                                                  onCloseChat: tQ,
                                                  debugOpen: W && $,
                                                  onCloseDebug: nc,
                                                  onRestoreVersion: Y,
                                                  onImportProject: (0, eJ.PV)(r) ? nh.onImport : void 0,
                                                  restoreState: X,
                                                  previewReady: eo,
                                                  previewGate: ng,
                                                  availability: tp,
                                                  activeMode: tg,
                                                  widgetApplicationId: tC,
                                                  overlayWidgetSize: tS,
                                                  previewPaused: tM,
                                                  onResumePreview: nd,
                                              },
                                              r.id,
                                          ),
                                          t$ && !P && null != t_.dmChannelId
                                              ? (0, o.jsx)(ec.A, {
                                                    channelId: t_.dmChannelId,
                                                    applicationId: r.preview_application_id,
                                                    surface: tR,
                                                    onOpenChat: () => R(!0),
                                                })
                                              : null,
                                      ],
                                  }),
                }),
            ],
        });
    return (0, o.jsx)(tK.gH.Provider, { value: ez, children: nQ });
}
