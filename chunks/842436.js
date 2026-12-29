let l, r, i;
n.d(t, { A: () => vb });
var a,
    s,
    u = n(477900),
    o = n(582128),
    c = n(503698),
    d = n.n(c),
    f = n(806163),
    m = n(991690),
    h = n(855986),
    g = n(858899),
    p = n(663417),
    x = n(70688),
    v = n(625903),
    b = n(43990),
    j = n(259730),
    y = n(604525),
    w = n(534514),
    k = n(834730),
    A = n(64656),
    I = n(646973),
    C = n(742589),
    S = n(723702),
    N = n(839214);
let E = Object.freeze({ active: !1 }),
    _ = Object.freeze({ active: !0 }),
    M = new Map(),
    P = new Set();
function R() {
    for (let e of [...P])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function T(e) {
    M.has(e) || (M.set(e, _), R());
}
function L(e) {
    M.delete(e) && R();
}
function D(e) {
    return (
        P.add(e),
        () => {
            P.delete(e);
        }
    );
}
function F(e) {
    let t = o.useCallback(() => (null == e ? E : (M.get(e) ?? E)), [e]);
    return o.useSyncExternalStore(D, t, t);
}
(n(134528), n(947204));
let O = { past: [], present: [], future: [] };
function q(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function G(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function $(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => G(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: G(e.from, t, n), to: G(e.to, t, n) };
        case "text":
            return { ...e, at: G(e.at, t, n) };
    }
}
function U(e) {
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
function B(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function W(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function K(e, t) {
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
function H(e) {
    return U(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let V = [3, 6, 12],
    X = [10, 20, 40],
    Y = new Map(),
    Z = (0, N.D)(() => ({ byProject: {} })),
    J = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: O,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function Q(e) {
    return Z.getState().byProject[e] ?? null;
}
function ee(e, t) {
    let n = Q(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = Z.getState();
    Z.setState({ byProject: { ...r, [e]: l } });
}
function et(e, t) {
    null == t ? Y.delete(e) : Y.set(e, t);
}
function en(e) {
    return Y.get(e)?.() ?? Promise.resolve(null);
}
function el(e) {
    let t = Q(e);
    if (null != t) {
        if (!H(t)) return void er(e);
        (t.active && ee(e, (t) => ({ ...t, active: !1, keptStill: en(e) })), L(e));
    }
}
function er(e) {
    if (null == Q(e)) return;
    let { [e]: t, ...n } = Z.getState().byProject;
    (Z.setState({ byProject: n }), L(e));
}
function ei(e, t) {
    null != Q(e) &&
        (ee(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? T(e) : L(e));
}
function ea(e, t) {
    ee(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return q(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return q(
                        e,
                        e.present.map((e) => (e.id === t.id ? $(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : q(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : q(e, []);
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
function es(e) {
    ee(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function eu(e) {
    return Z.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var eo = n(314116),
    ec = n(716594),
    ed = n(949757),
    ef = n(800202),
    em = n(215380),
    eh = n(146587),
    eg = n(263150),
    ep = n(536608),
    ex = n(596556),
    ev = n(2177);
let eb = new Set(),
    ej = null;
function ey(e, t) {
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
                eb.add(t),
                () => {
                    eb.delete(t);
                }
            );
        }, [e]));
}
var ew = n(253932);
function ek() {
    return ew.Q_.useSetting() || !1;
}
var eA = n(573083);
let eI = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function eC(e) {
    return eI.useConfig({ location: e }).enabled;
}
var eS = n(686507),
    eN = n(380682),
    eE = n(128761),
    e_ = n(503922),
    eM = n(967008),
    eP = n(227007),
    eR = n(398773),
    eT = n(735769),
    eL = n(513845),
    eD = n(802905),
    eF = n(111256),
    eO = n(951178);
let eq = { width: 320, height: 240 };
function eG(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eq;
}
function e$(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eU(e) {
    return eG(e?.preview_overlay_widget ?? null);
}
var ez = n(463660),
    eB = n(855859),
    eW = n(238490),
    eK = n(355028),
    eH = n(71393),
    eV = n(576705),
    eX = n(260498),
    eY = n(814662),
    eZ = n(738604),
    eJ = n(378749),
    eQ = n(652215),
    e0 = n(294323),
    e1 = n(627363),
    e2 = n(457827),
    e3 = n(25451),
    e4 = n(46653),
    e5 = n(373677),
    e6 = n(754027);
let e8 = [],
    e7 = [];
var e9 = n(289873),
    te = n(140735),
    tt = n(178630);
function tn(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: tt.u1, role: "status", children: (0, u.jsx)(e9.y, {}) })
        : (0, u.jsx)(te.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eh.intl.string(eh.t.ZTNur7),
          });
}
n(321073);
var tl = n(52724),
    tr = n(765178),
    ti = n(165862),
    ta = n(477782),
    ts = n(939249),
    tu = n(442433),
    to = n(954040),
    tc = n(866665),
    td = n(408278),
    tf = n(499373),
    tm = n(323384),
    th = n(983851),
    tg = n(794083),
    tp = n(861004),
    tx = n(687966),
    tv = n(430392);
let tb = { [m.U.APP_CHANNEL]: tm.AppsIcon, [m.U.VOICE_CHANNEL]: th.VoiceNormalIcon, [m.U.MAIN]: tg.ActivitiesIcon };
function tj(e) {
    switch (e.mode) {
        case "frame":
            return tb[e.surface];
        case "widget":
            return tp.UserSquareIcon;
        case "overlay":
            return tx.GameControllerIcon;
        case "bot":
            return tv.RobotIcon;
    }
}
var ty = n(989171);
let tw = [
    {
        id: "app-channel",
        icon: tj({ mode: "frame", surface: m.U.APP_CHANNEL }),
        label: em.default.giV2I7,
        prompt: em.default.cmSEup,
    },
    { id: "bot", icon: tj({ mode: "bot" }), label: em.default.hPEQqZ, prompt: em.default.we48he },
    { id: "profile-widget", icon: tj({ mode: "widget" }), label: em.default.UZRBAV, prompt: em.default.fQjSfg },
    { id: "overlay-widget", icon: tj({ mode: "overlay" }), label: em.default.SvQFfA, prompt: em.default["2mTz98"] },
];
function tk(e) {
    return eh.intl.string(!0 === e ? em.default.SWSZlt : em.default.h2z6Lc);
}
function tA(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tk(l),
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(ta.rX, {
            children: tw.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, u.jsx)(
                    ta.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eh.intl.string(r),
                        action: () => t(`${eh.intl.string(i)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tI(e) {
    let t = o.useRef(null),
        n = tk(e.solid);
    return (0, u.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(tA, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: ty.W,
                children: (0, u.jsx)(tc.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(td.K, {
                        icon: tf.PlusMediumIcon,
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
var tC = n(388155);
let tS = "--custom-conjure-tab-x";
function tN(e, t) {
    return `${e}-tab-${(0, eK.F_)(t).replace(/\s+/g, "-")}`;
}
function tE(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function t_(e) {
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
        m = null == n ? null : (0, eK.F_)(n),
        h = t.some((e) => (0, eK.F_)(e) === m) ? m : t.length > 0 ? (0, eK.F_)(t[0]) : null,
        g = o.useRef(null),
        p = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(new Map()),
        b = o.useRef(null),
        j = o.useRef(null),
        y = o.useRef(!1),
        w = o.useRef(null),
        A = o.useRef(null),
        [I, C] = o.useState(null);
    o.useEffect(() => {
        let e = g.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [g]);
    let S = (function (e, t) {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tC.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(g, t);
    function N(e, n) {
        if (null == i || e === n) return !1;
        let r = t[e];
        if (null == r) return !1;
        let a = (0, eK.R)(t, e, n);
        return (
            !1 !== i(a) &&
            (tr.O.announce(
                eh.intl.formatToPlainString(em.default.ycJyGw, {
                    label: (0, eK.MA)(r, l),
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
        for (let e of ((b.current = null), v.current.values())) e.style.removeProperty(tS);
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
        let t = g.current,
            n = e.currentTarget.closest(`.${tC.Mf}`);
        null != t && null != n && tE(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = g.current,
                t = x.current;
            null != e && null != t && tE(e, t);
        }, [m]),
        o.useLayoutEffect(() => {
            let e = A.current;
            if (null == e) return;
            A.current = null;
            let t = p.current;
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
            className: d()(tC.Os, { [tC.F$]: c }),
            children: [
                (0, u.jsx)("div", {
                    ref: g,
                    className: d()(tC.vR, { [tC.e$]: S.left, [tC.Rh]: S.right, [tC.uM]: null != I }),
                    children: (0, u.jsx)("div", {
                        ref: p,
                        className: tC.gj,
                        role: "tablist",
                        "aria-label": eh.intl.string(em.default.I2ucou),
                        children: t.map((e, n) => {
                            let i = (0, eK.F_)(e),
                                a = i === m,
                                o = (0, eK.MA)(e, l),
                                g = tj(e);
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
                                                let t = (0, eK.F_)(e),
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
                                                    C(t.key);
                                                }
                                                let l = Math.max(t.minDeltaX, Math.min(t.maxDeltaX, n));
                                                t.element.style.setProperty(tS, `${l}px`);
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
                                                                    ? i.style.removeProperty(tS)
                                                                    : i.style.setProperty(tS, `${a}px`));
                                                        }
                                                    })(t, a));
                                            }
                                            function h(e) {
                                                let t = b.current;
                                                null != t && e.pointerId === t.pointerId && E(!0);
                                            }
                                            function g(e) {
                                                let t = b.current;
                                                null != t && e.pointerId === t.pointerId && E(!1);
                                            }
                                            function p(e) {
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
                                                i.addEventListener("pointercancel", g),
                                                i.addEventListener("keydown", p),
                                                (j.current = () => {
                                                    (i.removeEventListener("pointermove", m),
                                                        i.removeEventListener("pointerup", h),
                                                        i.removeEventListener("pointercancel", g),
                                                        i.removeEventListener("keydown", p));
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
                                                d = tN(s, n);
                                            (0, tu.jA)(e, () =>
                                                (0, u.jsxs)(ti.W, {
                                                    "data-menu-migrated": !0,
                                                    navId: `conjure-preview-tab-order-${d}`,
                                                    "aria-label": eh.intl.string(eh.t.ogxXGq),
                                                    onClose: tu.Z_,
                                                    onSelect: tu.Z_,
                                                    children: [
                                                        l > 0
                                                            ? (0, u.jsx)(ta.Dr, {
                                                                  id: "set-first",
                                                                  label: eh.intl.string(em.default["G/TRv6"]),
                                                                  action: () => N(l, 0),
                                                              })
                                                            : null,
                                                        o
                                                            ? (0, u.jsx)(ta.Dr, {
                                                                  id: "move-left",
                                                                  label: eh.intl.string(em.default["2FUwwJ"]),
                                                                  action: () => N(l, i),
                                                              })
                                                            : null,
                                                        c
                                                            ? (0, u.jsx)(ta.Dr, {
                                                                  id: "move-right",
                                                                  label: eh.intl.string(em.default["974G+P"]),
                                                                  action: () => N(l, a),
                                                              })
                                                            : null,
                                                    ],
                                                }),
                                            );
                                        })(l, e, n),
                                    className: d()(tC.Mf, { [tC.yR]: a, [tC.Vh]: c, [tC.VS]: I === i }),
                                    children: (0, u.jsxs)(ts.D, {
                                        id: tN(s, e),
                                        className: tC.eg,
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
                                                    i = p.current;
                                                if (null == i) return;
                                                let a = "rtl" === getComputedStyle(i).direction;
                                                if (
                                                    f &&
                                                    e.altKey &&
                                                    ("ArrowLeft" === e.key || "ArrowRight" === e.key)
                                                ) {
                                                    (e.preventDefault(), e.stopPropagation());
                                                    let r = l + (("ArrowRight" === e.key) !== a ? 1 : -1);
                                                    r >= 0 && r < t.length && N(l, r) && (A.current = tN(s, n));
                                                    return;
                                                }
                                                let u = (0, tl.C)({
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
                                            (0, u.jsx)(g, { size: "xs", color: "currentColor", className: tC.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tC.Gn,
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
                (0, u.jsx)(tI, { onAdd: a, panelId: s, solid: c }),
            ],
        })
    );
}
var tM = n(27184),
    tP = n(9039),
    tR = n(233470),
    tT = n(153207),
    tL = n(625180),
    tD = n(672929),
    tF = n(111534),
    tO = n(165610),
    tq = n(401549),
    tG = n(722701),
    t$ = n(811587),
    tU = n(719593),
    tz = n(827813),
    tB = n(331779),
    tW = n(697712),
    tK = n(137801),
    tH = n(95264),
    tV = n(616334),
    tX = n(606128);
function tY(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, h.cf)(
            [eX.Ay, tT.A, tG.A, tq.A],
            () => {
                let e = eX.Ay.getProject(t),
                    n = eX.Ay.getIntegrationStatus(t) ?? tT.A.getIntegrationStatus(t),
                    l = (0, t$.YF)(tG.A.getPublishStatus(t), tq.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eX.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, t$.lE)(l)) };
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
                n.e(909915),
                n.e(268622),
            ]).then(n.bind(n, 140445));
            return () => (0, u.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : tX.CI,
              children: (0, u.jsx)(to.Q, {
                  targetElementRef: i,
                  position: "bottom",
                  animationPosition: "top",
                  align: "right",
                  ignoreModalClicks: !0,
                  renderPopout: a,
                  children: (e) =>
                      (0, u.jsx)(b.$, {
                          ...e,
                          buttonRef: i,
                          variant: "secondary",
                          size: "sm",
                          text: eh.intl.string(eh.t.RDE0Sc),
                      }),
              }),
          })
        : null;
}
var tZ = n(450030),
    tJ = n(812771),
    tQ = n(58736),
    t0 = n(743898),
    t1 = n(333007),
    t2 = n(621466),
    t3 = n(192308),
    t4 = n(775121),
    t5 = n(186111),
    t6 = n(989145),
    t8 = n(81369),
    t7 = n(826745),
    t9 = n(34595),
    ne = n(470779);
function nt(e) {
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
            anchor: g = "chip",
            allowAttachments: p = !0,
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
        } = (0, t9.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        I = o.useRef(null),
        C = (f || b.length > 0) && k && !m,
        S = o.useCallback(() => {
            if (!C) return;
            let e = A();
            s(e.length > 0 ? e : void 0);
        }, [C, A, s]),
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
        F = Math.min(Math.max("point" === g ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, u.jsxs)("div", {
        ref: _,
        className: d()(ne.M0, { [ne.ho]: N && !m, [ne.ET]: m }),
        style: { left: D, top: F },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: ne.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(tc.m, {
                              position: "bottom",
                              text: eh.intl.string(em.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: ne.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eh.intl.string(em.default.lgvqSB),
                                  children: (0, u.jsx)(t8.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: ne.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(t7.y, {
                autoFocus: !0,
                rows: 1,
                className: ne.hF,
                value: i,
                placeholder: x ?? ("" === r ? eh.intl.string(em.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eh.intl.string(em.default.KCYqWL),
                onChange: (e) => a(e.target.value),
                onPaste: m || !p ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), c());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), S());
                },
            }),
            b.length > 0
                ? (0, u.jsx)("div", {
                      className: ne.ZO,
                      children: b.map((e) => (0, u.jsx)(t9.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function nn(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nl(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function nr(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? nn(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nn(e());
                l((e) => (nl(e, t) ? e : t));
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
var ni = n(876798),
    na = n(48507),
    ns = n(193885),
    nu = n(744898),
    no = n(803656),
    nc = n(241326),
    nd = n(972213),
    nf = n(646514);
function nm(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nh(e, t, n) {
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
let ng = nh("red", nm(nf.A.unsafe_rawColors.RED_400), () => eh.intl.string(em.default.tvXfjt)),
    np = [
        ng,
        nh("yellow", nm(nf.A.unsafe_rawColors.YELLOW_300), () => eh.intl.string(em.default.FYuaJ1)),
        nh("green", nm(nf.A.unsafe_rawColors.GREEN_360), () => eh.intl.string(em.default["Vv+paS"])),
        nh("blue", nm(nf.A.unsafe_rawColors.BLUE_345), () => eh.intl.string(em.default.k9b1QJ)),
        nh("white", nm(nf.A.unsafe_rawColors.WHITE), () => eh.intl.string(em.default["1sOXwH"])),
    ];
function nx(e) {
    return np.find((t) => t.id === e) ?? ng;
}
var nv = n(39416);
function nb(e) {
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
function nj(e) {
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
function ny(e) {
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
function nw(e) {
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
let nk = V.map((e) => nw(Math.min(16, e + 3))),
    nA = X.map((e) => nw(Math.min(16, e / 2.5))),
    nI = [em.default.jZtZUr, em.default.cTQdD0, em.default.J3ucEg],
    nC = {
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
            label: () => eh.intl.string(em.default.oIZQbm),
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
            label: () => eh.intl.string(em.default.ARNVr7),
        },
    };
function nS(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(tc.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: nv.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(ni.k, {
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
function nN(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(tc.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(td.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nE(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: nv.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: nv.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function n_(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nx(n.colorId),
        h = nC[o],
        g = eh.intl.string(em.default.hUm825),
        p = eh.intl.string(em.default.n5IA3a),
        x = eh.intl.string(em.default.r5dX6t),
        v = eh.intl.string(em.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: nv.t$,
        children: [
            (0, u.jsx)("div", {
                className: nv.NT,
                children: (0, u.jsx)(nS, {
                    icon: nj,
                    label: eh.intl.string(em.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ei(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: nv.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eh.intl.string(em.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(nS, {
                        icon: nb,
                        label: eh.intl.string(em.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ei(t, "move"),
                    }),
                    (0, u.jsx)(nS, {
                        icon: na.LettersIcon,
                        label: eh.intl.string(em.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ei(t, "text"),
                    }),
                    (0, u.jsx)(nE, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nS, {
                                icon: ns.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ei(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nk.map((n, l) =>
                                (0, u.jsx)(
                                    nS,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nI[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nE, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(nS, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ei(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nC).map((n) =>
                                (0, u.jsx)(
                                    nS,
                                    {
                                        icon: nC[n].icon,
                                        label: nC[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ei(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nE, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nS, {
                                icon: ny,
                                label: p,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ei(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nA.map((n, l) =>
                                (0, u.jsx)(
                                    nS,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nI[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nE, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(nN, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            np.map((n) =>
                                (0, u.jsx)(
                                    nS,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                ee(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, u.jsx)("div", { className: nv.Gz, role: "separator" }),
                    (0, u.jsx)(nN, {
                        icon: nu.UndoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default["j/XmBQ"] : em.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(nN, {
                        icon: no.RedoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default.C7jhpn : em.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(nN, {
                        icon: nc.TrashIcon,
                        label: eh.intl.string(em.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: nv.Gz, role: "separator" }),
                    (0, u.jsx)(nN, { icon: nd.XLargeIcon, label: eh.intl.string(em.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nM = nf.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nP = nf.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nR = nf.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nT(e, t, n) {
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
                    (e.strokeStyle = nR),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nL(e) {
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
let nD = { dx: 0, dy: 0 },
    nF = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nO = 1;
function nq(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Z.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = F(i),
        c = (0, t3.Rv)(),
        d = (0, h.bG)([t5.A], () => t5.A.hasLayers()),
        [f, m] = o.useState(!1);
    o.useEffect(() => {
        if (null != i)
            return () => {
                Q(i)?.active === !0 && er(i);
            };
    }, [i]);
    let g = a?.active === !0 && "pick" === a.tool;
    o.useEffect(() => {
        null == i || !g || s || c || d || T(i);
    }, [i, g, s, c, d]);
    let p = o.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tM.wn)(e);
        if (null != t) return t;
        function n() {
            m(!1);
        }
        (0, t1.flushSync)(() => m(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tM.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (et(i, p), () => et(i, null));
    }, [i, p]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(nG, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function nG(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = nr(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, g] = o.useState(nD),
        p = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = nx(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? V[n.markerSize] : "eraser" === n.tool ? X[n.eraserSize] : null,
        C = "eraser" === y ? null : k.value,
        S = o.useMemo(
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
                                  i(n, `fill="none" stroke="${nP}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nM}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nM}" stroke="${nP}" stroke-width="1"`),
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
    (o.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        o.useLayoutEffect(() => {
            j.current = a;
        }, [a]));
    let _ = o.useCallback(() => {
        let e = p.current;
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
        nT(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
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
                id: `mark-${nO++}`,
                kind: "text",
                color: k.value,
                size: 20 / i.width,
                at: e.at,
                text: e.value.trim(),
            };
            (z(n, i) && ea(t, { type: "commit", shape: n }), s(null), es(t));
        }, [t, k, i]),
        R = o.useCallback(() => {
            ((j.current = null), s(null), es(t));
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
                            l = null == N ? null : K(N, i),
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
                                                                  if (B(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = W(e.from, n),
                                                                  r = W(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => B(l, e, a[(t + 1) % 4]) <= i);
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
                                                              let t = K(e, n);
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
                        if (!U(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nO++}`,
                                kind: "erase",
                                width: X[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nO++}`,
                                kind: "marker",
                                color: k.value,
                                width: V[n.markerSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nO++}`,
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
                if (null != n) return void g({ dx: t.x - n.origin.x, dy: t.y - n.origin.y });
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
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nD), ea(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (ea(t, { type: "commit", shape: n }), es(t)) : _());
        }, [t, i, h, _]),
        F = o.useCallback(() => el(t), [t]),
        O = o.useCallback(() => ea(t, { type: "undo" }), [t]),
        q = o.useCallback(() => ea(t, { type: "redo" }), [t]),
        G = o.useCallback(() => ea(t, { type: "clear" }), [t]),
        H = o.useRef({ tool: y, selected: N, exit: F, undo: O, redo: q });
    if (
        (o.useLayoutEffect(() => {
            H.current = { tool: y, selected: N, exit: F, undo: O, redo: q };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t2.Cw)((0, t2.vq)(e.target, HTMLElement) ? e.target : null) ||
                    null != j.current
                )
                    return;
                let { tool: n, selected: l, exit: r, undo: i, redo: a } = H.current,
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
                    (e.preventDefault(), ea(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nF[s];
                null != u && (e.preventDefault(), ei(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (t4.A.disable(), () => t4.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : K(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, t1.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: nv.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: nv.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: p,
                            className: nv.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eh.intl.string(em.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : S },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: D,
                            onPointerCancel: D,
                        }),
                        null == Z
                            ? null
                            : (0, u.jsxs)("div", {
                                  className: nv.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: nv.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: nv.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: nv.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: nv.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(nt, {
                          projectId: t,
                          anchor: "point",
                          at: { x: i.left + a.at.x * i.width, y: i.top + a.at.y * i.height },
                          bounds: i,
                          kind: "",
                          placeholder: eh.intl.string(em.default["8gX1lw"]),
                          label: eh.intl.string(em.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: a.value,
                          onChange: (e) => s((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, t6.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: nv.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(n_, { projectId: t, state: n, onExit: F, onUndo: O, onRedo: q, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var n$ = n(308081),
    nU = n(516521),
    nz = n(683071),
    nB = n(789645),
    nW = n(65593),
    nK = n(218394),
    nH = n(115982),
    nV = n(886540);
function nX(e) {
    return !(0, nV.BL)(e) && !0 !== e.stopRequested;
}
var nY = n(683063),
    nZ = n(56681),
    nJ = n(615839),
    nQ = n(847374),
    n0 = n(320448);
function n1(e) {
    let [t, n] = o.useState(e),
        [l, r] = o.useState("idle"),
        [i, a] = o.useState(e),
        s = (0, nK.j)();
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
var n2 = n(59678);
function n3(e) {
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
        g = o.useRef(null);
    o.useLayoutEffect(() => {
        l && g.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let p = o.useId(),
        x = o.useCallback(() => h((e) => !e), []),
        { text: v, phase: b } = n1(n),
        j = m ? nQ.ChevronSmallDownIcon : n0.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: n2.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(n2.qo, { [n2._q]: "exit" === b, [n2.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: n2.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: n2.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: n2.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(n2.$m, n2.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: g,
        className: n2.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(ts.D, {
                      tag: "div",
                      className: d()(n2.ep, n2.EK),
                      "aria-expanded": m,
                      "aria-controls": p,
                      "aria-label": eh.intl.formatToPlainString(em.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: n2.ep, children: A }),
            (0, u.jsx)("div", { id: p, hidden: !m, "data-conjure-entrance": !0, className: n2.BA, children: a }),
        ],
    });
}
var n4 = n(738188),
    n5 = n(256905),
    n6 = n(922329),
    n8 = n(624479),
    n7 = n(32880),
    n9 = n(478016),
    le = n(194085),
    lt = n(666476),
    ln = n(782134),
    ll = n(185585),
    lr = n(203982),
    li = n(587481);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var la = n(827762);
function ls(e) {
    let t = new Uint8Array(e.length);
    for (let n = 0; n < e.length; n++) {
        let l = Math.max(0, Math.min(1, e[n]));
        t[n] = Math.round(255 * l);
    }
    return la.fromByteArray(t);
}
n(518950);
var lu = n(602674);
let lo = Promise.resolve();
function lc(e) {
    return e?.aborted === !0;
}
var ld = n(800284);
function lf(e) {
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
                        let a = await (0, t6.jX)(t, n, { signal: e.signal });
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
let lm = 'button:not([tabindex="-1"]), [role="button"]:not([tabindex="-1"])';
function lh(e) {
    let { ready: t, loading: n, containerRef: l, hostRef: r } = e,
        i = o.useRef(!1);
    o.useEffect(() => {
        if (!t || !i.current) return;
        i.current = !1;
        let e = r.current;
        if (null == e) return;
        let n = document.activeElement;
        if (null != n && n !== document.body && l.current?.contains(n) !== !0) return;
        let a = e.querySelector(lm);
        if (null != a) return void a.focus({ preventScroll: !0 });
        if ((e.focus({ preventScroll: !0 }), "function" != typeof MutationObserver)) return;
        let s = new MutationObserver(() => {
            let t = e.querySelector(lm);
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
var lg = n(182330);
function lp(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = `conjure-audio:${t}:${a}`,
        m = c <= lt.ap,
        h = o.useRef(null),
        g = o.useRef(null),
        p = o.useMemo(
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
                    return ls(n);
                })(a),
            [a],
        ),
        [x, v] = o.useState(p),
        [b, j] = o.useState(void 0),
        [y, w] = o.useState(!1),
        {
            blobUrl: A,
            loading: I,
            requestLoad: C,
        } = lf({
            projectId: t,
            attachmentId: a,
            eager: m,
            containerRef: h,
            markUnavailable: l,
            markFallback: r,
            onLoaded: async (e, t) => {
                let n = await (async function (e, t) {
                    if (e.size > lt.ap || lc(t)) return { waveform: void 0, durationSecs: void 0 };
                    let n = (0, lu.v)();
                    return null == n || "function" != typeof n.decodeAudioData
                        ? { waveform: void 0, durationSecs: void 0 }
                        : await (async function (e) {
                              let t = lo,
                                  n = () => void 0;
                              ((lo = new Promise((e) => {
                                  n = e;
                              })),
                                  await t);
                              try {
                                  return await e();
                              } finally {
                                  n();
                              }
                          })(async () => {
                              if (lc(t)) return { waveform: void 0, durationSecs: void 0 };
                              try {
                                  let l = await e.arrayBuffer();
                                  if (lc(t)) return { waveform: void 0, durationSecs: void 0 };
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
                                      waveform: a.length > 0 ? ls(a) : void 0,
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
                lr._.subscribe(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                () => {
                    lr._.unsubscribe(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                }
            );
        function e(e) {
            let { src: t } = e;
            t !== f && w(!1);
        }
    }, [y, A, f]);
    let {
            armFocusRestore: S,
            handleTriggerFocus: N,
            handleTriggerBlur: E,
        } = lh({ ready: null != A, loading: I, containerRef: h, hostRef: g }),
        _ = o.useCallback(() => {
            I || (w(!0), S(), lr._.dispatch(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: f }), C());
        }, [I, S, f, C]),
        M = (0, ld.BI)(t, a, l),
        P = o.useCallback(() => {
            r(a);
        }, [a, r]),
        R = eh.intl.formatToPlainString(em.default["tar/j3"], { name: s }),
        T = eh.intl.formatToPlainString(em.default.pTdlPp, { name: s }),
        L = I ? eh.intl.formatToPlainString(em.default.g53mTE, { name: s }) : R;
    return (0, u.jsxs)("div", {
        ref: h,
        className: d()(lg.cZ, { [lg.l0]: i }),
        role: "group",
        "aria-label": s,
        "data-testid": "conjure-inline-audio",
        children: [
            (0, u.jsxs)("div", {
                className: lg.G_,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        className: lg.gG,
                        children: s,
                    }),
                    (0, u.jsxs)("div", {
                        className: lg.nn,
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, lt.id)(c),
                            }),
                            (0, u.jsx)(ts.D, {
                                className: lg.hf,
                                onClick: M,
                                "aria-label": eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: s }),
                                children: (0, u.jsx)(n7.DownloadIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, u.jsx)("div", {
                ref: g,
                tabIndex: -1,
                className: lg.Y,
                children:
                    null != A
                        ? (0, u.jsx)(ll.A, {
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
                              volume: li.v1,
                              onVolumeChange: li.ls,
                              onMute: li.y5,
                              onError: P,
                              playbackCacheKey: f,
                          })
                        : m
                          ? (0, u.jsx)("div", {
                                className: lg.xs,
                                role: "status",
                                "aria-label": eh.intl.formatToPlainString(em.default.g53mTE, { name: s }),
                                children: (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE }),
                            })
                          : (0, u.jsxs)(ts.D, {
                                className: lg.Xh,
                                onClick: _,
                                onFocus: N,
                                onBlur: E,
                                "aria-label": L,
                                "aria-busy": I,
                                children: [
                                    (0, u.jsx)("span", {
                                        className: lg.Td,
                                        "aria-hidden": "true",
                                        children: I
                                            ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE })
                                            : (0, u.jsx)(ln.PlayIcon, { size: "sm", color: "currentColor" }),
                                    }),
                                    (0, u.jsx)(k.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: lg.gG,
                                        children: L,
                                    }),
                                ],
                            }),
            }),
        ],
    });
}
var lx = n(447991);
function lv(e) {
    let { onDownload: t, onClose: n = tu.Z_, onSelect: l } = e;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: "conjure-video-context",
        onClose: n,
        onSelect: l,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        children: (0, u.jsx)(ta.rX, {
            children: (0, u.jsx)(ta.Dr, {
                id: "download-video",
                label: eh.intl.string(em.default.jg2MqY),
                icon: n7.DownloadIcon,
                action: t,
            }),
        }),
    });
}
function lb(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = c <= lt.xQ,
        m = o.useRef(null),
        h = o.useRef(null),
        [g, p] = o.useState(!1),
        {
            blobUrl: x,
            loading: v,
            requestLoad: b,
        } = lf({ projectId: t, attachmentId: a, eager: f, containerRef: m, markUnavailable: l, markFallback: r }),
        {
            armFocusRestore: j,
            handleTriggerFocus: y,
            handleTriggerBlur: w,
        } = lh({ ready: null != x, loading: v, containerRef: m, hostRef: h }),
        A = o.useCallback(() => {
            v || (p(!0), j(), b());
        }, [v, j, b]),
        I = (0, ld.BI)(t, a, l),
        C = o.useCallback(
            (e) => {
                (e.stopPropagation(), (0, tu.jA)(e, (e) => (0, u.jsx)(lv, { ...e, onDownload: I })));
            },
            [I],
        ),
        S = o.useCallback(() => {
            r(a);
        }, [a, r]),
        N = v
            ? eh.intl.formatToPlainString(em.default.tbvgaB, { name: s })
            : eh.intl.formatToPlainString(em.default["b+Wa7A"], { name: s });
    return (0, u.jsxs)("div", {
        ref: m,
        className: d()(lg.GX, { [lg.vq]: i }),
        onContextMenu: C,
        "data-testid": "conjure-inline-video",
        children: [
            null != x
                ? (0, u.jsx)("div", {
                      ref: h,
                      tabIndex: -1,
                      className: d()(lg.Lz, { [lg.Cd]: i }),
                      children: (0, u.jsx)(lx.A, {
                          attachmentLayout: "single",
                          crossOrigin: null,
                          alt: s,
                          src: x,
                          fileSizeBytes: c,
                          mimeType: n.content_type,
                          initialActive: !0,
                          preload: "metadata",
                          autoplay: g,
                          initialVolume: (0, li.v1)(),
                          initialMuted: (0, li.uj)(),
                          getInitialVolume: li.v1,
                          getInitialMuted: li.uj,
                          orientation: "landscape",
                          parentTransitionState: null,
                          onVolumeChange: li.ls,
                          onMutedChange: li.y5,
                          onError: S,
                      }),
                  })
                : f
                  ? (0, u.jsx)("div", {
                        className: d()(lg.ZS, { [lg.cc]: i }),
                        role: "status",
                        "aria-label": eh.intl.formatToPlainString(em.default.tbvgaB, { name: s }),
                        children: (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE }),
                    })
                  : (0, u.jsxs)(ts.D, {
                        className: d()(lg.ps, { [lg.cc]: i }),
                        onClick: A,
                        onFocus: y,
                        onBlur: w,
                        "aria-label": N,
                        "aria-busy": v,
                        children: [
                            (0, u.jsx)("span", {
                                className: lg.qe,
                                "aria-hidden": "true",
                                children: v
                                    ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE })
                                    : (0, u.jsx)(ln.PlayIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                className: lg.e0,
                                children: s,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, lt.id)(c),
                            }),
                        ],
                    }),
            (0, u.jsx)("div", {
                className: lg.Lv,
                children: (0, u.jsx)(le.Ay, {
                    children: (0, u.jsx)(le.qv, {
                        label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: s }),
                        tooltipText: eh.intl.string(em.default.jg2MqY),
                        icon: n7.DownloadIcon,
                        onClick: I,
                    }),
                }),
            }),
        ],
    });
}
var lj = n(253400);
function ly(e) {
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
            inlineAudios: g,
            otherAttachments: p,
        } = (0, lt.TG)(n, (e) => !r.has(e) && !a.has(e)),
        x = 1 === m.length,
        v = m.length >= 3 && 4 !== m.length;
    return (0, u.jsxs)("div", {
        className: lg.kL,
        children: [
            m.length > 0
                ? (0, u.jsx)("div", {
                      className: x ? d()(lg.aX, { [lg.FH]: l }) : d()(lg.Qc, { [lg.cE]: v, [lg.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: m.map((e, n) =>
                          (0, u.jsx)(
                              lI,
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
                      className: lg.R_,
                      "data-testid": "conjure-inline-videos",
                      children: h.map((e) =>
                          (0, u.jsx)(
                              lb,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            g.length > 0
                ? (0, u.jsx)("div", {
                      className: lg.R_,
                      "data-testid": "conjure-inline-audios",
                      children: g.map((e) =>
                          (0, u.jsx)(
                              lp,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, u.jsx)("div", {
                      className: lg.Bv,
                      children: p.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(lw, { name: e.name }, n)
                              : r.has(e.id)
                                ? (0, u.jsx)(lw, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(lk, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function lw(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eh.intl.formatToPlainString(em.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(n6.p, { name: l, compact: !0 });
}
function lk(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(() => i(!0), []),
        s = (0, ld.BI)(t, n, a);
    return r
        ? (0, u.jsx)(lw, { name: l, unavailable: !0 })
        : (0, u.jsx)(n6.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: l }),
              onClick: s,
          });
}
function lA(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = tu.Z_, onSelect: i } = e;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        children: (0, u.jsxs)(ta.rX, {
            children: [
                t
                    ? (0, u.jsx)(ta.Dr, {
                          id: "copy-image",
                          label: eh.intl.string(em.default.oHX1gh),
                          icon: n8.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(ta.Dr, {
                    id: "download-image",
                    label: eh.intl.string(em.default.jg2MqY),
                    icon: n7.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function lI(e) {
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
        { id: f, name: m, content_type: h } = n,
        [p, x] = o.useState(null),
        [v, b] = o.useState(0),
        [j, y] = o.useState(!1),
        w = o.useRef(0),
        k = S.isPlatformEmbedded
            ? lj.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, t6.PK)(t, f);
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
                        url: await (0, t6.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, ld.B0)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, n5.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (S.isPlatformEmbedded) {
                        let l = await (0, t6.PK)(e, t);
                        if (lj.Ay.canCopyImage(l)) return void (await lj.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, t6.PK)(e, t),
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
                })(t, f, h),
                    y(!0),
                    window.clearTimeout(w.current),
                    (w.current = window.setTimeout(() => y(!1), 1500)),
                    (0, g.P0)({ text: eh.intl.string(eh.t.bhUpvC), variant: "success" }));
            } catch {
                (0, g.P0)({ text: eh.intl.string(eh.t.PTPbjx), variant: "critical" });
            }
        }, [t, f, h]),
        C = (0, ld.BI)(t, f, i),
        N = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, tu.jA)(e, (e) => (0, u.jsx)(lA, { ...e, canCopy: k, onCopy: I, onDownload: C })));
            },
            [k, I, C],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, t6.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(lg.Qb, { [lg.qI]: !s }),
        onContextMenu: N,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(ts.D, {
                className: lg.QY,
                onClick: A,
                "aria-label": eh.intl.formatToPlainString(em.default.GtNukg, { name: m }),
                children:
                    null != p
                        ? (0, u.jsx)("img", {
                              src: p,
                              alt: m,
                              className: s ? d()(lg.H3, { [lg.u3]: c }) : lg.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(lg.h2, { [lg.Ik]: c }) : lg.XD }),
            }),
            null != p
                ? (0, u.jsx)("div", {
                      className: lg.Lv,
                      children: (0, u.jsxs)(le.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(le.qv, {
                                        label: eh.intl.string(j ? em.default["4x3Dkr"] : em.default.oHX1gh),
                                        icon: j ? n9.CheckmarkSmallIcon : n8.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, u.jsx)(le.qv, {
                                  label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: m }),
                                  tooltipText: eh.intl.string(em.default.jg2MqY),
                                  icon: n7.DownloadIcon,
                                  onClick: C,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var lC = n(778712),
    lS = n(730134),
    lN = n(287809),
    lE = n(427262);
function l_(e) {
    let { userId: t } = e,
        n = (0, h.bG)([lN.default], () => lN.default.getUser(t), [t]),
        l = (0, lE.tx)(n);
    if (null == n || null == l) return null;
    let r = eh.intl.formatToPlainString(em.default["664n2O"], { name: l });
    return (0, u.jsx)(tc.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: n2.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(lS.A, { user: n, size: lC._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let lM = /^(.*?)\s*\(([^()]+)\)$/,
    lP = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lR = /[[\]{}<>`\xab\xbb;$\\=]/,
    lT = /'[^']*'|"[^"]*"/,
    lL = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lD(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: n2.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: lL[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lF(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lP : lM).exec(t);
    return null == r || lR.test(r[2]) || lT.test(r[2])
        ? lD(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  lD(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? n2.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? n2.eh
                                  : n2.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lO = n(162052);
function lq(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, nH.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        p = d()(n2.iq, { [lO.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: n2.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: g,
                selectable: !0,
                className: p,
                children: (0, u.jsx)(lF, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? nQ.ChevronSmallDownIcon : n0.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: n2.Dx,
        children: [
            (0, u.jsxs)(ts.D, {
                tag: "div",
                className: n2.kG,
                "aria-expanded": r,
                "aria-controls": a,
                "aria-label": eh.intl.formatToPlainString(em.default["KE1KI+"], { step: c }),
                onClick: s,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: x,
                        color: g,
                        className: p,
                        children: (0, u.jsx)(lF, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: n2.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: n2.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: n2.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [lO.Hz]: l && h }),
                                        children: (0, u.jsx)(lF, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(l_, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(tc.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: n2.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(n4.WarningIcon, {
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
                              className: n2.y8,
                              children: b.map((e) => (0, u.jsx)(l$, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(ly, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function lG() {}
function l$(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, ez.aF)(t, n).then(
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
    let s = eh.intl.string(em.default["5kjnI/"]),
        c = o.useCallback(() => {
            (0, ez.aF)(t, n).then((e) => {
                (0, n5.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lG);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(n6.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var lU = n(895253);
function lz(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: lU.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: lU.tE, className: d()(n2.Z$, n2.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: lU.tW, className: d()(n2.Z$, n2.Q_) }),
        ],
    });
}
function lB(e) {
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
        c = (0, nH.SY)(n),
        d = (0, nZ.Q7)(eh.intl.string(em.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, nJ.nY)(f) : null != c ? (0, nH.WQ)(c) : (l ?? eh.intl.string(em.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(n3, {
        glyph: (0, u.jsx)(nY.u, {
            asset: (0, u.jsx)(lz, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: n2.nC, children: (0, u.jsx)(lz, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: n2.dO,
                  children: n.map((e) => (0, u.jsx)(lq, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lW = n(643278),
    lK = n(138212);
function lH(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(lK.wx, null != n && lK.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(lK.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(ts.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var lV = n(148590);
function lX(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lY(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, g] = o.useState(l);
    h !== l && (g(l), m(!l));
    let p = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(lH, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: lV.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(n0.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(lV.vg, f && lV.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && lV.y6, !f && lV.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && lV.PH, !f && lV.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: lV.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
var lZ = n(883646);
let lJ = [];
function lQ(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(lZ.xL, {
            [lZ.Vb]: "in_progress" === t,
            [lZ.cT]: "completed" === t,
            [lZ.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return eh.intl.string(em.default.KvBdun);
                case "in_progress":
                    return eh.intl.string(em.default["m5G9+S"]);
                case "unfinished":
                    return eh.intl.string(em.default.lRpwhD);
                default:
                    return eh.intl.string(em.default.sPGeWi);
            }
        })(t),
        children: [
            (0, u.jsx)(e9.y, {
                type: e9.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lZ.Qd,
                itemClassName: lZ.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: lZ.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: lZ.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function l0(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : lJ), [n, t]),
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
    let g = a.slice(0, 3),
        p = a.length - g.length;
    return (0, u.jsxs)("span", {
        className: lZ.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    nY.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: lZ.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, u.jsx)(a, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            p > 0
                ? (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: lZ.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function l1(e) {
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
            ((t = (r ?? lJ).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lJ),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: lZ.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(lZ.AS, { [lZ.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(lQ, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lZ.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: lZ.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(l0, { agents: s.get(e.id) ?? lJ, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: lZ.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(lQ, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lZ.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: lZ.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function l2(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eh.intl.formatToPlainString(em.default["P/I+JW"], { completed: s, total: o }),
        d = eh.intl.formatToPlainString(em.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(lY, {
        title: eh.intl.string(em.default.RtzECX),
        meta: (0, u.jsx)(lX, { children: c }),
        superseded: a,
        className: lZ.Nr,
        bodyClassName: lZ.rf,
        beforeBody: r && !a ? (0, u.jsx)(te.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(l1, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var l3 = n(903847);
function l4(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: i, agents: a, onJumpToActivity: s } = e,
        c = null != n,
        [f, m] = o.useState(n ?? "top"),
        [h, g] = o.useState(c),
        [p, x] = o.useState(!1),
        [v, b] = o.useState(!1),
        [j, y] = o.useState(c);
    (j !== c && (y(c), null != n ? (m(n), g(!0)) : (x(!1), b(!1))),
        o.useEffect(() => {
            if (c || !h) return;
            let e = setTimeout(() => g(!1), 150);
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
        [C, S] = o.useState(v);
    (C !== v && (S(v), v ? k(!0) : I(!1)),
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
              className: l3.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(l3.vK, { [l3.ho]: p && c, [l3.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(l3.Rk, n2.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(n3, {
                                        glyph: (0, u.jsx)(lz, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(ts.D, {
                                    className: l3.pZ,
                                    onClick: s,
                                    "aria-label": eh.intl.string(em.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(l3.Rk, n2.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(n3, {
                                            glyph: (0, u.jsx)(lz, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(tc.m, {
                                    text: eh.intl.string(em.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(ts.D, {
                                        className: l3.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eh.intl.string(em.default.RtzECX),
                                        children: (0, u.jsx)(lW.ClipboardListIcon, {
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
                            className: d()(l3.vB, { [l3.pg]: v && A, [l3.ui]: !v }),
                            children: (0, u.jsx)(l2, {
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
let l5 = new Map(),
    l6 = (0, N.D)(() => ({ byMessageKey: {} }));
function l8(e, t) {
    let { [e]: n, ...l } = l6.getState().byMessageKey;
    l6.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var l7 = n(195880),
    l9 = n(287111),
    re = n(16619);
function rt(e) {
    let t = (0, re.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var rn = n(337232),
    rl = n(73153);
let rr = new Map(),
    ri = new Set(),
    ra = !1;
function rs() {
    for (let e of ri) e();
}
function ru(e) {
    let t = rr.get(e);
    null != t && (clearTimeout(t.timer), rr.delete(e), rs());
}
function ro(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...rr.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? ru(e.callerProjectId)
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
                                              ? ru(t.callerProjectId)
                                              : ((t.phase = "connecting"), rs()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => ru(t.callerProjectId), 36e4)),
                                          rs());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, rn.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (rr.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), rs());
                                          return;
                                      }
                                      if (rr.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void rs());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), rs());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? ru(t.callerProjectId)
                                          : ((t.phase = "connecting"), rs());
                                  })(e)
                                : ((e.phase = "connecting"), rs())));
                })(e, t));
    }
}
function rc(e) {
    let t = rr.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var rd = n(515883);
function rf(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => rc(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(rc(e));
                    }
                    return (
                        t(),
                        ri.add(t),
                        () => {
                            ri.delete(t);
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
                return eh.intl.formatToPlainString(em.default.OMUkXO, { names: t });
            case "publishing":
                return eh.intl.formatToPlainString(em.default.sKTdqC, { names: t });
            case "connecting":
                return eh.intl.string(em.default.DP2PAp);
            case "publish_failed":
                return eh.intl.formatToPlainString(em.default.lIpyky, { names: t });
        }
    })(n);
    return "publish_failed" === n.phase
        ? (0, u.jsx)("div", {
              className: rd.lm,
              children: (0, u.jsx)(nz.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: rd.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: rd.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: rd.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(td.K, {
                      icon: nB.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eh.intl.string(em.default.KQUuAZ),
                      onClick: () => {
                          ru(t);
                      },
                  }),
              ],
          });
}
var rm = n(890497),
    rh = n(103557),
    rg = n(331322),
    rp = n(150934),
    rx = n(123292),
    rv = n(845079),
    rb = n(29073),
    rj = n(590077);
function ry(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: m, onSent: g } = e,
        p = (function (e, t, n, l, r) {
            let i = rt(e),
                [a, s] = o.useState(null),
                [u, c] = o.useState([]),
                [d, f] = o.useState(t.prompt),
                [m, g] = o.useState(!0),
                [p, x] = o.useState(!1),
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
                C = o.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                S = (0, h.cf)(
                    [eX.Ay],
                    () => Object.fromEntries(C.map((e) => [e.projectId, eX.Ay.getProject(e.projectId) ?? null])),
                    [C],
                ),
                N = (0, h.cf)(
                    [tG.A],
                    () => Object.fromEntries(C.map((e) => [e.projectId, tG.A.getPublishStatus(e.projectId)])),
                    [C],
                ),
                E = o.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = o.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                M = o.useMemo(
                    () =>
                        null != r
                            ? []
                            : C.filter((e) => {
                                  let t = S[e.projectId];
                                  if (null == t || !(0, eX.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, S, N, C],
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
                D = n && !p && (C.length > 0 ? "" !== L : u.length > 0),
                F = o.useCallback(
                    (t) => {
                        if (!w.current)
                            if (((w.current = !0), x(!0), null != r)) r(t.map((e) => e.target));
                            else {
                                let n = new Set(P.map((e) => e.projectId)),
                                    l = new Set(M.filter((e) => m || !n.has(e.projectId)).map((e) => e.projectId)),
                                    r = l.size > 0;
                                (!(function (e, t, n) {
                                    let { publishAfterUpdate: l, publishProjectIds: r } = n;
                                    if (0 === t.length) return;
                                    (ra ||
                                        ((ra = !0),
                                        rl.h.subscribe("CONJURE_TURN_SETTLED", ro),
                                        rl.h.subscribe("CONJURE_TURN_NOTIFICATION", ro),
                                        rl.h.subscribe("CONJURE_CHAT_TURN_FINISHED", ro)),
                                        ru(e));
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
                                        timer: setTimeout(() => ru(e), 6e5),
                                    };
                                    (rr.set(e, i), rs());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, l9.RQ)(
                                        e,
                                        (function (e) {
                                            let t = new Map();
                                            for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                            return Array.from(t, (e) => {
                                                let [t, n] = e,
                                                    l = n
                                                        .map((e) =>
                                                            eh.intl.formatToPlainString(em.default.tcDZw9, {
                                                                name: e.name,
                                                                projectId: e.projectId,
                                                            }),
                                                        )
                                                        .join(", "),
                                                    r = eh.intl.formatToPlainString(em.default.jZlNst, { targets: l });
                                                return `${r}

${t}`;
                                            }).join("\n\n");
                                        })(t),
                                    ));
                            }
                    },
                    [P, r, e, m, M],
                ),
                O = o.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === C.length) return void F(u);
                    (x(!0), b(!1));
                    let l =
                        ((t = eX.Ay.getProject(e)?.name ?? e),
                        (n = eh.intl.formatToPlainString(em.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        C.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, l7.m)() }), j.current.set(e.projectId, t)),
                                (0, rn.so)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = C.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...u, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === C.length || y.current) {
                            n.length > 0 && F(n);
                            return;
                        }
                        (c(n), s(C.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, F, u, e, C, L]),
                q = o.useCallback(() => {
                    ((y.current = !0), u.length > 0 && !p && F(u), l());
                }, [F, u, l, p]);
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
                publishAfterUpdate: m,
                setPublishAfterUpdate: g,
                sending: p,
                failed: v,
                canSubmit: D,
                submit: O,
                dismiss: q,
            };
        })(s, c, f, m, g),
        x = p.targets.length > 0 && "" !== p.prompt.trim() && null == g,
        [v, j] = o.useState(!x),
        y = v || !x || p.failed,
        w = p.driftTargets.length > 0,
        A = p.canPublishTargets && p.publishAfterUpdate,
        I = o.useMemo(
            () =>
                p.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [p.projects],
        ),
        C = `${c.id}-heading`,
        S =
            y && 0 === p.targets.length
                ? c.summary
                : ((t = p.targets),
                  (n = c.summary),
                  1 === t.length
                      ? eh.intl.formatToPlainString(em.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? eh.intl.formatToPlainString(em.default["xFr/Q+"], { count: t.length })
                        : n),
        N =
            null == g
                ? 1 === (l = p.targets).length
                    ? eh.intl.formatToPlainString(em.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? eh.intl.string(em.default["8uZLia"])
                      : null
                : null;
    return (0, u.jsxs)("section", {
        className: d()(rb.nd, rb.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: rb.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rb.TK,
                        children: S,
                    }),
                    (0, u.jsx)(td.K, {
                        icon: nB.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: p.dismiss,
                        "aria-label": eh.intl.string(em.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rj.rf,
                children: [
                    y
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  0 === I.length
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: eh.intl.string(em.default.TbbzW5),
                                        })
                                      : (0, u.jsx)(rm.Z, {
                                            label: eh.intl.string(em.default["29gr8j"]),
                                            placeholder: eh.intl.string(em.default.twlOb6),
                                            options: I,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...p.targetIds],
                                            onSelectionChange: p.setTargetIds,
                                            disabled: p.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, u.jsx)(rh.f, {
                                      label: eh.intl.string(em.default.XZNsDA),
                                      value: p.prompt,
                                      onChange: p.setPrompt,
                                      maxLength: 4e3,
                                      disabled: p.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: p.failed ? eh.intl.string(em.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, u.jsxs)(rg.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: rj.zV,
                                      children: p.targets.map((e) => {
                                          let t = p.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: rj.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(rv.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: rj.Pz,
                                                                children: (0, u.jsx)(tm.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: nf.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                        ? (0, u.jsxs)(rg.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(rp.S, {
                                      label:
                                          1 === (r = p.driftTargets).length
                                              ? eh.intl.formatToPlainString(em.default.lOHlck, { name: r[0].name })
                                              : eh.intl.string(em.default["6rbn4J"]),
                                      checked: p.publishAfterUpdate,
                                      disabled: p.sending,
                                      onChange: p.setPublishAfterUpdate,
                                  }),
                                  A
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-feedback-warning",
                                            children:
                                                1 === (i = p.driftTargets).length
                                                    ? eh.intl.formatToPlainString(em.default.am3RPD, {
                                                          name: i[0].name,
                                                      })
                                                    : eh.intl.string(em.default.PpgWc1),
                                        })
                                      : null != N
                                        ? (0, u.jsx)(k.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: N,
                                          })
                                        : null,
                              ],
                          })
                        : p.canPublishTargets || y || null == N
                          ? null
                          : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: N }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rb.qr,
                children: [
                    x
                        ? (0, u.jsx)(rx.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: y
                                  ? eh.intl.string(em.default["h/6q4B"])
                                  : ((a = p.targets),
                                    eh.intl.string(1 === a.length ? em.default.Yj0oT9 : em.default.hGUZMk)),
                              disabled: p.sending,
                              onClick: () => j((e) => !e),
                          })
                        : null,
                    (0, u.jsx)("div", {
                        className: rb.zt,
                        children: (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                p.targets.length > 0
                                    ? eh.intl.string(em.default.huArw2)
                                    : eh.intl.string(em.default.gG4j6o),
                            disabled: !p.canSubmit,
                            loading: p.sending,
                            onClick: p.submit,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var rw = n(47167),
    rk = n(734057),
    rA = n(994500),
    rI = n(360047);
function rC(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function rS(e) {
    return 0 === e.options.length && null == e.input;
}
function rN(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rE(e, t, n) {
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
function r_(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function rM(e, t, n, l) {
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
let rP = {
    [eQ.rbe.GUILD_TEXT]: "text",
    [eQ.rbe.GUILD_VOICE]: "voice",
    [eQ.rbe.GUILD_CATEGORY]: "category",
    [eQ.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [eQ.rbe.GUILD_STAGE_VOICE]: "stage",
    [eQ.rbe.GUILD_FORUM]: "forum",
    [eQ.rbe.GUILD_MEDIA]: "media",
};
function rR(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = rk.A.getChannel(t)?.type) ? void 0 : rP[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = lN.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rT = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rL = {
        channel: [em.default["9+dfPT"], em.default.pGSJqE],
        role: [em.default["2VkCoD"], em.default.c8YlX8],
        user: [em.default.GZIAxl, em.default["4bptbQ"]],
        project: [em.default.twlOb6, em.default.twlOb6],
        server: [em.default.ZWXDeI, em.default.ZWXDeI],
    };
function rD(e, t, n) {
    return "channel" === e && "category" === n
        ? eh.intl.string(t ? em.default.PGwenO : em.default["8sgO6Y"])
        : eh.intl.string(rL[e][+!!t]);
}
var rF = n(658675),
    rO = n(22231),
    rq = n(900797),
    rG = n(762026),
    r$ = n(921853),
    rU = n(377626);
function rz(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: rU.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: rU.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rU.xk,
                      children: (0, u.jsx)(r$.ChevronSmallLeftIcon, { size: "xxs", color: nf.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rU.WO,
                      children: (0, u.jsx)(n0.ChevronSmallRightIcon, { size: "xxs", color: nf.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: rU.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rB = n(900276);
function rW(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: rB.yA,
        children: [
            null != n
                ? (0, u.jsx)(rv.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: rB.Pz,
                      children: (0, u.jsx)(tm.AppsIcon, { size: "xxs", color: nf.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rK(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: rB.wx,
        role: "img",
        "aria-label": (0, rG.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(rW, { name: t, project: l }),
            (0, u.jsx)(rz, { flow: i, play: a }),
            (0, u.jsx)(rW, { name: n, project: r }),
        ],
    });
}
var rH = n(985965),
    rV = n(831819);
function rX(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: rV.N,
        children: (0, u.jsxs)(rg.B, {
            gap: 4,
            children: [
                (0, u.jsx)(rK, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(rH.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rY = n(155078);
function rZ(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rJ = [];
function rQ(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eh.intl.string(em.default.ZZ641e)
          : eh.intl.string(1 === e.options.length ? em.default["2g3gk9"] : em.default.dkzChE);
}
let r0 = {};
function r1(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function r2(e, t) {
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
var r3 = n(682163),
    r4 = n(300344),
    r5 = n(614733),
    r6 = n(904363),
    r8 = n(950902),
    r7 = n(136722),
    r9 = n(778858),
    ie = n(808728),
    it = n(696451),
    il = n(488926),
    ir = n(426035),
    ii = n(246338);
let ia = r7.kg(eQ.xBc.VIEW_CHANNEL, eQ.xBc.SEND_MESSAGES);
var is = n(384017);
function iu(e) {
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
    function g(e) {
        return rR(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
    }
    let p = {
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
        className: is.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(rm.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(g(e), t),
              })
            : (0, u.jsx)(rm.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : g([e]), t),
              }),
    });
}
function io(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, r4.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: u } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, h.bG)(
                    [eX.Ay],
                    () => {
                        let e = t ? eX.Ay.getProject(l) : null;
                        return null == e ? null : (0, ir.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || it.Ay.isMember(r, n) || r9.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, h.bG)(
                    [ie.A, it.Ay, eH.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eH.A.getGuild(r)?.safetyAlertsChannelId,
                            l = ie.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, ii.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && it.Ay.isMember(r, n))
                            return il.$3({ permission: ia, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? r7.BY;
                        return r7.X8(s, ia) ? null : a;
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
                            u(((e = []), rR("channel", [c.id], () => (0, rw.m1)(c, lN.default, rA.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(iu, {
              ...r,
              guildId: n,
              options: i,
              placeholder: rD("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function ic(e) {
    let { guildId: t, ...n } = e,
        l = (0, r6.A)(t);
    return (0, u.jsx)(iu, { ...n, guildId: t, options: l, placeholder: rD("role", !0 === n.question.multi_select) });
}
function id(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, r5.A)(t);
    return (0, u.jsx)(iu, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rD("user", !0 === n.question.multi_select),
    });
}
function im(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = rt(t),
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
    return 0 === i.length ? n : (0, u.jsx)(iu, { ...l, options: i, placeholder: rD("project", !1) });
}
function ih(e) {
    let t = e.target;
    (0, t2.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function ig(e) {
    let { fallback: t, ...n } = e,
        l = (0, re.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(r3.Ay, { guild: e, size: r3.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: ih,
              onMouseUp: ih,
              children: (0, u.jsx)(iu, { ...n, options: r, placeholder: rD("server", !1) }),
          });
}
function ip(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, r8.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(im, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(ig, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(io, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(ic, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(id, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var ix = n(87221),
    iv = n(771871),
    ib = n(26430),
    ij = n(750943),
    iy = n(173936),
    iw = n(95477),
    ik = n(490707),
    iA = n(907702);
function iI(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, ik._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(iA.Gt, iA.b6),
              children: [
                  (0, u.jsx)(ix.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eh.intl.string(em.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(iA.Gt, { [iA.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: iA.Sl,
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
function iC(e) {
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
            onMeasured: g,
            onRemove: p,
        } = e,
        x = eh.intl.formatToPlainString(em.default.JGjZMs, { answer: r.label });
    return (0, u.jsxs)("div", {
        className: d()(iA.Vs, { [iA.Q9]: a, [iA.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(ts.D, {
                className: d()(iA.Up, { [iA.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: s ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": a,
                "aria-label": eh.intl.formatToPlainString(em.default.AQbxhf, { answer: r.label }),
                "aria-disabled": s,
                tabIndex: o && c ? 0 : -1,
                children: [
                    (0, u.jsxs)("span", {
                        className: iA.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(iI, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, u.jsx)("span", { className: iA.Gt }),
                            (0, u.jsx)("span", {
                                className: iA.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(rF.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(iv.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: iA.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rY.E)(t) : "")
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
            null != p
                ? (0, u.jsx)("span", {
                      className: iA.B4,
                      children: (0, u.jsx)(tc.m, {
                          text: eh.intl.string(em.default.HQEXJM),
                          children: (0, u.jsx)(td.K, {
                              icon: nc.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: p,
                              disabled: s,
                              "aria-label": eh.intl.string(em.default.HQEXJM),
                              tabIndex: o ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, u.jsx)("span", {
                        className: iA.B4,
                        children: (0, u.jsx)(tc.m, {
                            text: eh.intl.string(em.default["4/eeDD"]),
                            children: (0, u.jsx)(td.K, {
                                icon: ib.MaximizeIcon,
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
function iS(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        c = !0 === n.multi_select,
        { options: f } = n,
        m = f.length > 4 ? "gallery" : "row",
        h = o.useRef(null),
        g = o.useRef(new Map()),
        [p, x] = o.useState(null),
        v = null != p && f.some((e) => e.id === p) ? p : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = o.useMemo(() => {
            var e;
            return null == s.image
                ? null
                : ((e = s.image),
                  {
                      id: `own:${e.attachment.id}`,
                      label: eh.intl.string(em.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [s.image]),
        j = o.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t6.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, n5.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, ld.B0)(t, n[l].image.attachment_id),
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
        className: iA.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(iA.fF, "gallery" === m ? iA.nV : iA.nM, { [iA.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  iC,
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
                                      onMeasured: (t) => g.current.set(e.id, t),
                                  },
                                  e.id,
                              ),
                          ),
                          null != b
                              ? (0, u.jsx)(
                                    iC,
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
                                        onMeasured: (e) => g.current.set(b.id, e),
                                        onRemove: s.onRemove,
                                    },
                                    b.id,
                                )
                              : null,
                      ],
                  }),
            (0, u.jsx)(iN, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eh.intl.string(/\bicons?\b/i.test(n.question) ? em.default.qU4WN6 : em.default.cbMDDB),
            }),
        ],
    });
}
function iN(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: i } = e,
        a = o.useRef(null),
        [s, c] = o.useState(!1),
        [d, f] = o.useState(""),
        m = r ? 0 : -1,
        h = n.busy;
    function g() {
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
        className: iA.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: iA.QJ,
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: ij.ImagePlusIcon,
                        text: i,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => a.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    s
                        ? null
                        : (0, u.jsx)(b.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: iy.LinkIcon,
                              text: eh.intl.string(em.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, u.jsx)("input", {
                        ref: a,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: iA.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, l9.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: iA.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: iA.Hs,
                              children: (0, u.jsx)(iw.k, {
                                  label: eh.intl.string(em.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eh.intl.string(em.default.AVhvn8),
                                  value: d,
                                  onChange: (e) => f(e),
                                  onKeyDown: (e) => {
                                      "Enter" === e.key
                                          ? (e.preventDefault(), g())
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
                              className: iA.gd,
                              children: [
                                  (0, u.jsx)(b.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eh.intl.string(em.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, u.jsx)(rx.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eh.intl.string(em.default.eXZL4X),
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
function iE(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(ts.D, {
        className: d()(is.uK, { [is.ue]: l, [is.h4]: !0 === a }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eh.intl.formatToPlainString(c ? em.default["2p6UFz"] : em.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? s : void 0,
        "aria-disabled": l,
        role: null != a ? "checkbox" : void 0,
        "aria-checked": a,
        tabIndex: i ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": c ? "true" : void 0,
        children: [
            null != a
                ? (0, u.jsx)("span", { className: is.dy, children: (0, u.jsx)(rF.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: is.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: is.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: is.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: is.ed,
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
                      className: is.rM,
                      children: eh.intl.string(em.default.zku6r1),
                  })
                : null,
        ],
    });
}
function i_(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return rZ(n)
        ? (0, u.jsx)(iS, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      iE,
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
let iM = [],
    iP = [];
function iR(e) {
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
        f = !0 === n.multi_select ? eh.intl.string(em.default.tE8qbz) : rQ(n);
    return (0, u.jsxs)("div", {
        className: d()(is.Ge, is.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: is.aK,
                      children: f,
                  }),
            (0, u.jsx)(i_, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: r2(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rZ(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: is.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: is.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rO.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(is.Pu, is.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: is.$0,
                      children: (0, u.jsx)(rx.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eh.intl.string(em.default.zxSq2q),
                          disabled: a,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function iT(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: i } = e,
        [a, s] = o.useState({}),
        [c, f] = o.useState({}),
        [m, g] = o.useState({}),
        [p, x] = o.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [v, j] = o.useState({}),
        { builds: y, linkFor: w } = (function (e, t, n) {
            let l = o.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = rC(e, t, n[t.id] ?? []);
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
                                let l = await (0, rI.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let s = (0, h.cf)(
                [eX.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, eX.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: r0,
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
                                callerHasPreview: null == f || (0, eO._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, rG.xP)(h?.link_purpose ?? u.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, p),
        [A, I] = o.useState(!1),
        [C, S] = o.useState(0),
        [N, E] = o.useState(null),
        [_, M] = o.useState(null),
        [P, R] = o.useState(null),
        [T, L] = o.useState(!1),
        D = o.useRef(null),
        [F, O] = o.useState(null),
        q = o.useRef(null),
        G = o.useRef(0),
        $ = null == r,
        U = l.questions.length,
        z = Math.min(C, U - 1),
        B = l.questions[z],
        [W, K] = o.useState({ id: B.id, expanded: !1 }),
        H = W.id === B.id && W.expanded,
        [V, X] = o.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        J = rZ(B),
        Q = Z ? eh.intl.string(em.default.tE8qbz) : rQ(B),
        ee = Z
            ? (m[B.id] ?? iM)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rJ),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eh.intl.string(em.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : r1(t[e.id])),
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
                        if (o) return r2(h, f(s));
                        function g(e) {
                            return a((t) => ({ ...t, [d]: e }));
                        }
                        function p(e) {
                            return { kind: "image", attachment: e.attachment, text: c };
                        }
                        let x = t[d];
                        function v(t) {
                            (r((n) => {
                                let l = n[d];
                                return (
                                    null != l && (0, t6.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
                                );
                            }),
                                g({ busy: null, error: null }),
                                m ? u((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: p(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(s),
                            busy: i[d]?.busy ?? null,
                            error: i[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? u((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: p(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, t6.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !r1(e[d])) return e;
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }));
                            },
                            onUpload: (e) => {
                                (g({ busy: "upload", error: null }),
                                    e.then(
                                        (e) => {
                                            "errorText" in e
                                                ? g({ busy: null, error: { source: "upload", text: e.errorText } })
                                                : v({ attachment: e });
                                        },
                                        () =>
                                            g({
                                                busy: null,
                                                error: { source: "upload", text: eh.intl.string(em.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, t6.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eh.intl.string(em.default.l79PMc),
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
        { text: er, phase: ei } = n1(B.question),
        ea = er === B.question,
        es = ea && V?.id === B.id && V.truncated;
    o.useLayoutEffect(() => {
        if (null == F || H || !ea) return;
        function e() {
            if (null == F) return;
            let e = F.scrollHeight > F.clientHeight + 1;
            X((t) => (t?.id === B.id && t.truncated === e ? t : { id: B.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(F), () => t.disconnect());
    }, [ea, F, B.id, H]);
    let eu = eh.intl.string(H ? eh.t.iTcuma : eh.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = r_(t, n);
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
                                              let r = rC(e, t, [n]);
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
                                              return (0, rI.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, y, r);
            },
            [l, y, r, n],
        ),
        ec = o.useCallback(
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
    let eg = o.useCallback(
            (e) => {
                let t = rE(l, e, z);
                null == t ? eo(e) : ec(t, t < z ? "back" : "forward");
            },
            [l, z, eo, ec],
        ),
        ep = o.useCallback(
            (e) => {
                if ($) return;
                let t = { ...a, [B.id]: e };
                (s(t), eg(t));
            },
            [eg, a, $, B.id],
        ),
        ex = o.useCallback(() => {
            $ || 0 === z || ec(z - 1, "back");
        }, [$, z, ec]),
        ev = z > 0 && !$,
        eb = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [B.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                J ? $ || s((e) => ({ ...e, [B.id]: t })) : ep(t);
            },
            [$, J, B.id, ep],
        ),
        ej = o.useCallback(() => {
            (f((e) => ({ ...e, [B.id]: "" })), ep({ kind: "custom", text: eh.intl.string(em.default.zxSq2q) }));
        }, [B.id, ep]),
        { multiPartFor: ey } = et,
        ew = o.useMemo(() => (Z ? rM(B, ee, Y, ey(B)) : null), [Y, Z, ey, B, ee]),
        ek = p[B.id] ?? iP,
        eA = w(B.id),
        eI = o.useMemo(() => {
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
                              let n = "channel" === e && "category" === t.channel_type ? "" : rT[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, ek, B.id, B.input]),
        eC = o.useCallback(
            (e, t) => {
                (x((t) => ({ ...t, [B.id]: e })), j((e) => ({ ...e, [B.id]: t })));
            },
            [B.id],
        ),
        eS = o.useCallback(() => I(!0), []),
        eN = o.useCallback(() => I(!1), []),
        eE = et.controlsFor(B, $),
        e_ = o.useMemo(() => {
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
                        return { kind: "image", attachment: t.attachment, text: eh.intl.string(em.default.wTsP5l) };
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
                        ? rM(B, [t.optionId], Y)
                        : rM(B, [], Y, t)
            );
        }, [a, Y, B]),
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
            null != eM && ep(eM);
        }, [eM, ep]),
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
        eq = eM ?? (null == eI && null == ew ? (a[B.id] ?? null) : null),
        eG = o.useMemo(
            () =>
                null == eq
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == rE(e, r, n) && "" === r_(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eq],
        ),
        e$ = null != eG,
        eU = (null != eq || e$) && !$,
        ez = z === U - 1,
        eB = o.useCallback(() => {
            $ || (null != eq ? ep(eq) : null != eG && (s(eG), eg(eG)));
        }, [eg, $, eq, ep, eG]),
        eW = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t2.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t2.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t2.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ev
                            ? (e.preventDefault(), ex())
                            : "ArrowRight" === e.key && eU && (e.preventDefault(), eB())));
            },
            [ev, eU, ex, eB],
        ),
        eK =
            J && !0 !== B.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: is.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: is.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rO.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(t7.y, {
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
                              placeholder: eh.intl.string(rS(B) ? em.default.yLN1x6 : em.default["tOC+tn"]),
                              "aria-label": eh.intl.formatToPlainString(em.default["4JeYPB"], { question: B.question }),
                              disabled: $,
                              rows: 1,
                              className: is.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(is.$O, { [is.fI]: eR && !eL, [is.Oh]: eL }),
        role: "dialog",
        "aria-label": B.question,
        "data-conjure-clarification": l.id,
        "data-state": $ ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": z,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, u.jsxs)("div", {
                className: is.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: is.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: O,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(rb.TK, is.R_, { [is.TB]: "exit" === ei, [is.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: rb.Q7,
                                      children: (0, u.jsx)(tc.m, {
                                          text: eu,
                                          children: (0, u.jsx)(td.K, {
                                              icon: H ? rq.ChevronSmallUpIcon : nQ.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => K({ id: B.id, expanded: !H }),
                                              "aria-label": eu,
                                              "aria-controls": `${B.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, u.jsx)(ts.D, {
                                      className: d()(rb.gb, rb.Q7),
                                      onClick: eF,
                                      "aria-label": eh.intl.string(em.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(nB.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: is.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, u.jsxs)("div", {
                            className: is.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: q,
                                    className: is.Ge,
                                    role: "group",
                                    "aria-labelledby": `${B.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == Q
                                            ? null
                                            : (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: is.aK,
                                                  children: Q,
                                              }),
                                        (0, u.jsx)(i_, {
                                            projectId: n,
                                            question: B,
                                            selected: ee,
                                            disabled: $,
                                            onPick: (e) =>
                                                Z
                                                    ? g((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [B.id]:
                                                                  ((n = t[B.id] ?? iM),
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
                                            ? (0, u.jsx)(ip, {
                                                  projectId: n,
                                                  question: B,
                                                  value: ek,
                                                  disabled: $,
                                                  onChange: eC,
                                                  onFocus: eS,
                                                  onBlur: eN,
                                                  fallback: rN(B) ? null : eK,
                                              })
                                            : null,
                                        null != eA ? (0, u.jsx)(rX, { link: eA, disabled: $ }) : null,
                                        null != B.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: is.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        rN(B) ? eK : null,
                                        !0 === B.upload
                                            ? (0, u.jsx)("div", {
                                                  className: is.$0,
                                                  children: (0, u.jsx)(rx.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eh.intl.string(em.default.zxSq2q),
                                                      disabled: $,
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
                                          iR,
                                          {
                                              projectId: n,
                                              question: _.question,
                                              draft: _.draft,
                                              selected: _.selected,
                                              ownImage: _.ownImage,
                                              ownSelected: _.ownSelected,
                                              direction: _.direction,
                                              disabled: $,
                                          },
                                          _.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            U > 1 || Z || J || null != B.input || !0 === B.optional || rS(B)
                ? (0, u.jsxs)("div", {
                      className: rb.qr,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  U > 1
                                      ? eh.intl.formatToPlainString(em.default.yzYUjq, { index: z + 1, total: U })
                                      : null,
                          }),
                          (0, u.jsxs)("div", {
                              className: rb.zt,
                              children: [
                                  ev
                                      ? (0, u.jsx)(rx.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eh.intl.string(em.default.Pk5lfA),
                                            onClick: ex,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, u.jsx)(b.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? eh.intl.string(eh.t.geKm7t)
                                          : eh.intl.string(e$ ? em.default.ZcrbKz : em.default.w1nRmT),
                                      disabled: !eU,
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
function iL(e) {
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
var iD = n(782068),
    iF = n(821759),
    iO = n(60498),
    iq = n(346396);
function iG(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = t.action;
    return "warning" === t.tone || "critical" === t.tone
        ? (0, u.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: iq.lm,
              children: (0, u.jsx)(nz.w, {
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
              className: iq.M0,
              children: [
                  (0, u.jsx)("span", {
                      className: iq.Kk,
                      children: (0, u.jsx)(p.RefreshIcon, {
                          size: "md",
                          color: nf.A.colors.ICON_SUBTLE,
                          "aria-hidden": !0,
                      }),
                  }),
                  (0, u.jsxs)("div", {
                      className: iq.Pf,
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
                      ? (0, u.jsx)(b.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eh.intl.string(em.default.LcB5xx),
                            loading: t.checking,
                            disabled: !n || t.checking,
                            onClick: t.onCheckNow,
                        })
                      : null,
              ],
          });
}
let i$ = !1;
var iU = n(557744),
    iz = n(223347),
    iB = n(611599);
n(205816);
var iW = n(155718),
    iK = n(886094);
function iH(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iV = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function iX(e) {
    let t = Object.hasOwn(iV, e) ? iV[e] : e;
    return Object.hasOwn(eQ.xBc, t) ? eQ.xBc[t] : null;
}
function iY(e) {
    return e.type === iW.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iW.kc.USER || e.type === iW.kc.MESSAGE
          ? ""
          : "/";
}
let iZ = new iB.Vy("allowConjurePlanPermissions"),
    iJ = new Map();
async function iQ(e, t) {
    if (iJ.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = eX.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, eY.Qq)(eX.Ay.getIntegrationStatus(e)))
            try {
                await (0, tR.U1)(e);
            } catch (e) {
                iZ.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eX.Ay.getProject(e),
                r = l?.guild_id == null ? null : eH.A.getGuild(l.guild_id),
                i = eX.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, eY.Qq)(i)) return null;
            let a = r7.WQ(r7.iu(i?.approved_bot_permissions ?? "0"), r7.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = iX(t);
                    return null == n || r7.aI(n, eQ.xBc.ADMINISTRATOR) || r7.X8(a, n) ? e : r7.WQ(e, n);
                }, r7.BY);
            return r7.aI(s, r7.BY) ? null : (0, ir.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tR.rj)(e, l);
            } catch (e) {
                iZ.warn("Could not allow the plan permissions", e);
            }
    })();
    iJ.set(e, n);
    try {
        return (await n, !0);
    } finally {
        iJ.get(e) === n && iJ.delete(e);
    }
}
function i0(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nV.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var i1 = n(624048),
    i2 = n(890698),
    i3 = n(27232),
    i4 = n(505930);
let i5 = [1, 2, 3, 4, 5];
n(786986);
var i6 = n(693654);
function i8(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: i6.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, i2.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: i6.uf,
                children: i5.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? i3.StarIcon : i4.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: i6.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: i6.hF,
                                    "aria-label": (0, i2.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(i6.d4, { [i6.cO]: i }),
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
function i7(e) {
    let { pending: t } = e,
        n = (0, i2.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: i6.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: i6.X8,
                children: (0, u.jsx)(tc.m, {
                    text: eh.intl.string(eh.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(td.K, {
                        "aria-label": eh.intl.string(eh.t.WAI6xu),
                        icon: nB.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(rg.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(rg.B, {
                        gap: 4,
                        className: i6.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eh.intl.string(em.default.GVLtfq),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eh.intl.string(em.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, u.jsxs)(rg.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    i8,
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
                                children: eh.intl.string(em.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, u.jsx)(rh.f, {
                        label: eh.intl.string(em.default.d28g0o),
                        placeholder: eh.intl.string(em.default.EBB7lL),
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
                    (0, u.jsx)(rg.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            text: eh.intl.string(em.default.CYQood),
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
var i9 = n(894443),
    ae = n(525530),
    at = n(688954);
function an(e, t) {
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
                    return t === eh.intl.string(em.default.UGqnoV) || t === eh.intl.string(em.default.sMQt5O);
                })(s);
            continue;
        }
        let u = s.secretRequest?.fields ?? [];
        if (0 === u.length || !(0, nV.BL)(s)) continue;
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
function al(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var ar = n(442331),
    ai = n(245179);
function aa(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eh.intl.string(em.default.F2yVHg) };
}
var as = n(512976),
    au = n(661095);
let ao = new Set(),
    ac = new Set();
function ad(e) {
    return (
        ac.add(e),
        () => {
            ac.delete(e);
        }
    );
}
function af(e) {
    if (!ao.has(e)) for (let t of ((ao = new Set([...ao, e])), ac)) t();
}
function am() {
    return o.useSyncExternalStore(ad, () => ao);
}
function ah(e) {
    if ("assistant" !== e.role) return null;
    let t = aa(e.projectEvent);
    return null != t ? t : (0, nV.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ag(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? ah(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ap(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eh.intl.string(em.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != ah(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let ax = [];
function av(e, t, n) {
    let l = am(),
        r = (0, h.bG)([ai.A], () => null != n && ap(n, ai.A.getMessages(e), l), [e, n, l]),
        i = (0, h.bG)(
            [ai.A],
            () => null != n && ai.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, h.bG)([ai.A], () => null != n && ag(ai.A.getMessages(e)).has(n), [e, n]),
        summary: (0, h.yK)(
            [ar.A, rk.A],
            () => {
                var n;
                let l = ar.A.getSettings(e);
                return null == t || null == l
                    ? ax
                    : ((n = (e) => rk.A.getChannel(e)?.name ?? null),
                      (0, as.f8)(t, l).flatMap((e) => {
                          let t = (0, as.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eh.intl.formatToPlainString(em.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eh.intl.string(em.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eh.intl.string(
                                                                      !0 === t
                                                                          ? em.default.nXtpn3
                                                                          : em.default["0vfaMW"],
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
                                                                              ? eh.intl.string(em.default.Fw9G9A)
                                                                              : "category" === e.channel_filter
                                                                                ? l
                                                                                : `#${l}`;
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eh.intl.string(em.default.nEv677)
                                                                      : eh.intl.string(em.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eh.intl.string(em.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, au.MQ)(l, t.def), n),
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
var ab = n(290798);
function aj(e, t) {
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
            let l = (0, as.f8)(e, t);
            return l.length > 0 && 0 === (0, as.C3)({ keys: l }, t, !0);
        })(n, t, r),
        s = e.canceled ? "canceled" : a ? "saved" : i ? "superseded" : "open";
    return {
        status: s,
        presentation: (0, as.xn)(n, t),
        needed: "open" === s ? (0, as.C3)(n, t, r) : 0,
        form: { kind: "settings", request: n, askId: l },
    };
}
let ay = new Set();
function aw(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, t3.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tV.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => af(i) : void 0,
    });
}
var ak = n(694264);
function aA(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => aw(t, n.form), [n, t]),
        i = eh.intl.string(em.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: ak.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: ak.P,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: i }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eh.intl.formatToPlainString(em.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, u.jsx)(b.$, { variant: "primary", size: "sm", text: eh.intl.string(em.default.OCzOAI), onClick: r }),
            (0, u.jsx)(tc.m, {
                text: eh.intl.string(em.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(td.K, {
                    "aria-label": eh.intl.string(em.default["920tul"]),
                    icon: nB.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var aI = n(975571),
    aC = n(427123);
let aS = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
function aN(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var aE = n(874421),
    a_ = n(932111),
    aM = n(940874);
function aP(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aM.tp)(e, t.id, n);
}
var aR = n(404373),
    aT = n(89222);
function aL(e) {
    return "" !== aT.A.getDraft(e).trim();
}
var aD = n(29080);
function aF(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nH.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nH.Lf)(r) }),
    };
}
var aO = n(62617);
function aq(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aG(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function a$(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aU(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function az(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aB(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aW(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aK(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aH(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aV(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aO.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, aO.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((aq.asset = { kind: "illocon", width: 64, height: 64 }),
    (aG.asset = { kind: "illocon", width: 64, height: 64 }),
    (a$.asset = { kind: "illocon", width: 64, height: 64 }),
    (aU.asset = { kind: "illocon", width: 64, height: 64 }),
    (az.asset = { kind: "illocon", width: 64, height: 64 }),
    (aB.asset = { kind: "illocon", width: 64, height: 64 }),
    (aW.asset = { kind: "illocon", width: 64, height: 64 }),
    (aK.asset = { kind: "illocon", width: 64, height: 64 }),
    (aH.asset = { kind: "illocon", width: 64, height: 64 }),
    (aV.asset = { kind: "illocon", width: 64, height: 64 }));
var aX = n(182368);
let aY = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aZ = {
        snail: () => em.default.ABeVsS,
        goat: () => em.default.dhXay8,
        frog: () => em.default.SHeweG,
        bunny: () => em.default.FytFE1,
        cat: () => em.default["5c+sHs"],
        caterpillar: () => em.default["/FYcne"],
        butterfly: () => em.default["Ib/AxK"],
        dog: () => em.default.zDjBR1,
        spider: () => em.default["6sxyrN"],
        bee: () => em.default.cVtefg,
        bot: () => em.default.MjCw0v,
    },
    aJ = {
        snail: { Illocon: aq, tint: "var(--illo-yellow-40)" },
        goat: { Illocon: aG, tint: "var(--illo-orange-40)" },
        frog: { Illocon: a$, tint: "var(--illo-green-40)" },
        bunny: { Illocon: aU, tint: "var(--illo-pink-40)" },
        cat: { Illocon: az, tint: "var(--illo-pink-40)" },
        caterpillar: { Illocon: aB, tint: "var(--illo-green-40)" },
        butterfly: { Illocon: aW, tint: "var(--illo-purple-40)" },
        dog: { Illocon: aK, tint: "var(--illo-yellow-40)" },
        spider: { Illocon: aH, tint: "var(--illo-orange-40)" },
        bee: { Illocon: aV, tint: "var(--illo-yellow-40)" },
        bot: { Illocon: aX.u, tint: "var(--illo-purple-40)" },
    };
function aQ(e) {
    return { ...aJ[e], name: eh.intl.string(aZ[e]()) };
}
function a0(e) {
    return aY.includes(e) ? aQ(e) : void 0;
}
function a1(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aY.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aY[(t + n) % aY.length]);
            }),
            l
        );
    })(e))
        t.set(n, aQ(l));
    return t;
}
function a2(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eh.intl.string(em.default.KcFvbo);
}
function a3(e) {
    let t = (0, nH.SY)(e.steps);
    return null != t ? (0, nH.WQ)(t) : a2(e.task);
}
function a4(e) {
    let t = a1(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? a0(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: a2(e.task),
                      todoId: e.task.todoId,
                      line: a3(e),
                  },
              ];
    });
}
function a5(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        o = "running" === s.status,
        c = (0, nH.SY)(n.steps),
        d = o
            ? a3(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(a2(e));
                  switch (e.status) {
                      case "failed":
                          return eh.intl.formatToPlainString(em.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eh.intl.formatToPlainString(em.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eh.intl.formatToPlainString(em.default["++9woZ"], {
                                  task: t,
                                  duration: (0, nJ.MB)(e.durationMs),
                              });
                          return eh.intl.formatToPlainString(em.default.nmI9Uh, { task: t });
                      default:
                          return eh.intl.formatToPlainString(em.default.nmI9Uh, { task: t });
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
                                    className: n2.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(lq, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: n2.iq,
                                      children: (0, u.jsx)(lF, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(n3, {
        glyph: (0, u.jsx)(nY.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: a2(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: n2.nC,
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
var a6 = n(998445),
    a8 = n(643210),
    a7 = n(648127),
    a9 = n(372795),
    se = n(163897);
let st = "conjure-browser-viewer";
function sn(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, h.yK)(
            [a8.A],
            () =>
                n.flatMap((e) => {
                    let n = a8.A.getTab(t, e);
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
        className: se.kR,
        "aria-label": eh.intl.string(em.default.Uvkr1G),
        children: l.map((e) =>
            (0, u.jsx)("li", { children: (0, u.jsx)(sl, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function sl(e) {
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
        s = (0, t3.Ry)(st),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, a7.i)(l.session);
    return (0, u.jsxs)(ts.D, {
        innerRef: i,
        className: d()(se.Nr, h && se.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, t3.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, u.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: st },
                )
            );
        },
        "aria-label": eh.intl.formatToPlainString(em.default.G3a822, { title: g }),
        children: [
            (0, u.jsxs)("div", {
                className: se.Gt,
                children: [
                    (0, u.jsx)(a9.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: se.Ji,
                        "aria-label": eh.intl.formatToPlainString(em.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, u.jsx)("div", {
                              className: se.qf,
                              children: (0, u.jsx)(a6.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, u.jsx)("div", {
                              className: se.HS,
                              children: (0, u.jsx)(k.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eh.intl.string(em.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, u.jsxs)("span", {
                className: se.pG,
                children: [
                    (0, u.jsx)("span", { className: d()(se.W9, h && se.oM) }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: g,
                    }),
                ],
            }),
        ],
    });
}
var sr = n(268409);
let si = new WeakMap(),
    sa = new WeakMap();
function ss(e) {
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
        a = (0, h.yK)(
            [ai.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = si.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = sa.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), sa.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (si.set(e, n), n);
                })(ai.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, u.jsx)("li", { className: sr.h, children: (0, u.jsx)(sn, { projectId: t, sessionIds: a }) });
}
var su = n(413334);
function so(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: i,
            actions: a,
            ownerOnly: s,
            error: c,
        } = (function (e, t, n, l) {
            let r = (0, h.bG)(
                    [eX.Ay],
                    () => {
                        let t = eX.Ay.getProject(e);
                        return null != t && (0, eX.PV)(t);
                    },
                    [e],
                ),
                i = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, h.bG)(
                    [ai.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eh.intl.string(em.default.Mt9ElY),
                                i = eh.intl.string(em.default.peWVwI),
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
                        })(ai.A.getMessages(e), t, i),
                    [e, t, i],
                ),
                [s, u] = o.useState(null),
                c = a ?? s,
                d = o.useRef(!1),
                [f, m] = o.useState(!1),
                [g, p] = o.useState(null),
                x = n && null == c,
                v = o.useCallback(async () => {
                    if (null != l && !d.current) {
                        ((d.current = !0), m(!0), p(null));
                        try {
                            await (0, tR.r)(e);
                        } catch {
                            ((d.current = !1), m(!1));
                            let e = eh.intl.string(em.default["xSbZZ/"]);
                            (p(e), tr.O.announce(e, "assertive"));
                            return;
                        }
                        (m(!1),
                            u("allowed"),
                            tr.O.announce(eh.intl.string(em.default["3uwqln"]), "polite"),
                            l(eh.intl.string(em.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        tr.O.announce(eh.intl.string(em.default["7xEld5"]), "polite"),
                        l(eh.intl.string(em.default.peWVwI)));
                }, [l]);
            return {
                answer: c,
                actions: x && r && null != l ? { allow: v, decline: b, pending: f } : null,
                ownerOnly: x && !r,
                error: x ? g : null,
            };
        })(t, n, l, r),
        d = o.useRef(null),
        f = o.useRef(!1);
    o.useEffect(() => {
        null != i && f.current && d.current?.focus();
    }, [i]);
    let m = null;
    return (
        "allowed" === i
            ? (m = eh.intl.string(em.default["3uwqln"]))
            : "declined" === i
              ? (m = eh.intl.string(em.default["7xEld5"]))
              : s && (m = eh.intl.string(em.default.h9mXYY)),
        (0, u.jsx)(lH, {
            title: eh.intl.string(em.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: su.r,
                children: (0, u.jsxs)(rg.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, u.jsx)(k.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, u.jsx)(k.E, { variant: "body-sm/normal", children: eh.intl.string(em.default.VKVKOD) }),
                        (0, u.jsx)(k.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eh.intl.string(em.default["/dd3Tc"]),
                        }),
                        null != a
                            ? (0, u.jsxs)(rg.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, u.jsx)(b.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eh.intl.string(em.default.O3neW5),
                                          loading: a.pending,
                                          disabled: a.pending,
                                          onClick: async () => {
                                              ((f.current = !0), await a.allow());
                                          },
                                      }),
                                      (0, u.jsx)(b.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: eh.intl.string(em.default["2z/MBc"]),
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
                        null != m
                            ? (0, u.jsx)("div", {
                                  ref: d,
                                  tabIndex: -1,
                                  children: (0, u.jsx)(k.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: m,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        })
    );
}
var sc = n(469393);
function sd(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eE.lG)(t.authored_at);
    return (0, u.jsx)(lH, {
        title: eh.intl.string(em.default["t+b0rz"]),
        children: (0, u.jsxs)("div", {
            className: sc.r,
            children: [
                (0, u.jsxs)("div", {
                    className: sc.z,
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
                    ? (0, u.jsx)(b.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eh.intl.string(em.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var sf = n(288610),
    sm = n(493490),
    sh = n(17742);
let sg = [];
function sp(e) {
    let t = (0, h.bG)([sm.A], () => (null != e ? sm.A.getCaptures(e) : sg)),
        n = (0, h.bG)([sm.A], () => (null != e ? sm.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, sh._F)(e, n);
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
var sx = n(714917),
    sv = n(970211);
function sb(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, h.bG)([sx.A], () => (null != e ? sx.A.getBackground(e) : null)),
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
                                r = await (0, ez.Mg)(e, l);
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
                m = o.useCallback(() => {
                    f === d && s(d);
                }, [f, d]);
            return { src: null == e || null != n || u ? f : null, blurred: n?.blur !== !1, handleError: m };
        })(t, "/assets/7cec34541705c795.webp"),
        a = sp(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: sv.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(sv.LO, { [sv.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
function sj(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let sy = ["command", "user_command", "message_command", "message"],
    sw = new Set([iW.kc.CHAT, iW.kc.USER, iW.kc.MESSAGE]);
function sk(e) {
    return e.type ?? iW.kc.CHAT;
}
function sA(e) {
    return sw.has(sk(e));
}
function sI(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function sC(e, t) {
    let n = sy.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !sI(e)), ...n.filter(sI)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || sI(r) || l.push(r);
    }
    return sy.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function sS(e, t, n) {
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
    let s = e.commands.filter(sA).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (sk(e)) {
                    case iW.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iW.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(sI),
        o = i.length > 0 ? sC([...i, ...u], !0) : sC("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var sN = n(595198),
    sE = n.n(sN);
let s_ = {
        [eO.q7.APP_CHANNEL]: em.default["3/aHX6"],
        [eO.q7.VOICE_CHANNEL]: em.default["3/aHX6"],
        [eO.q7.ACTIVITY]: em.default["3/aHX6"],
        [eO.q7.OVERLAY]: em.default["rPpf5/"],
        [eO.q7.PROFILE_WIDGET]: null,
        [eO.q7.AUTOMOD]: null,
        [eO.q7.BOT]: null,
        [eO.q7.APPLICATION_COMMANDS]: null,
    },
    sM = [eO.q7.ACTIVITY, eO.q7.APP_CHANNEL, eO.q7.VOICE_CHANNEL, eO.q7.OVERLAY];
function sP(e) {
    return sM.find((t) => sj(e, t)) ?? null;
}
var sR = n(358652);
let sT = 1920 / 1018;
function sL(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let sD = sL(24, 1018),
    sF = sL(24, 1920);
function sO(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var sq = n(90947),
    sG = (((a = {}).IMAGE = "image"), a),
    s$ = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    sU = n(142288),
    sz = n(773669);
let sB = [],
    sW = {},
    sK = {};
function sH(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sV(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sG.IMAGE,
        visibility: s$.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var sX = n(127258),
    sY = n(803306),
    sZ = n(587895),
    sJ = n(432005),
    sQ = n(963852),
    s0 = n(95701),
    s1 = n(619019);
let s2 = new s0.nA({ id: "1337", guild_id: "1337", type: eQ.rbe.GUILD_TEXT, name: "preview" });
function s3(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, h.bG)([lN.default], () => lN.default.getUser(e), [e]);
    return (
        o.useEffect(() => {
            r && i?.username !== t && (0, sY.nj)(new s1.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let s4 = /^@\S+/,
    s5 = /\s*\(Preview\)$/i,
    s6 = /^[\p{L}\p{N}\p{M}_-]/u;
var s8 = n(775602);
let s7 = [em.default["3eTjcV"], em.default.l3j5nS];
var s9 = n(97808),
    ue = n(486020),
    ut = n(46054),
    un = n(200700);
let ul = {
        alert: { label: () => eh.intl.string(em.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eh.intl.string(em.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eh.intl.string(em.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eh.intl.string(em.default.RGzFNK), blockedStyle: !1 },
    },
    ur = {
        blocked: { label: () => eh.intl.string(em.default.YdnZ8q), tone: "red" },
        alert: { label: () => eh.intl.string(em.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eh.intl.string(em.default.RGzFNK), tone: "green" },
    },
    ui = ["blocked", "alert", "allowed"],
    ua = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function us(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eh.intl.formatToPlainString(eh.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, un.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? eh.intl.formatToPlainString(eh.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? eh.intl.formatToPlainString(eh.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? eh.intl.formatToPlainString(eh.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? eh.intl.formatToPlainString(eh.t.opVZ9q, { mins: n / 60 })
                                      : eh.intl.formatToPlainString(eh.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var uu = n(984097),
    uo = n(13673);
let uc = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function ud(e) {
    let { example: t } = e,
        n = us(t);
    return null == n
        ? null
        : (0, u.jsx)(k.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let uf = ["glazedgamer", "sprinkles", "donutking"];
function um(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = ul[n.outcome];
    return (0, u.jsxs)("li", {
        className: d()(uu.nM, { [d()(uu.HV, uo.DX)]: a }),
        children: [
            (0, u.jsx)(te.A, { children: `${i()}: ` }),
            (0, u.jsx)("span", {
                className: uu.my,
                children: (0, u.jsx)(s9.eu, {
                    src: (0, ue.AE)(void 0, void 0),
                    size: lC._3.SIZE_24,
                    "aria-label": eh.intl.string(em.default["1yI0xV"]),
                }),
            }),
            (0, u.jsxs)("div", {
                className: uu.fw,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), ut.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, u.jsx)(ud, { example: n }) : null,
                ],
            }),
        ],
    });
}
function uh(e) {
    let { group: t, firstIndex: n } = e,
        l = o.useId(),
        r = ur[t.section],
        i = new Set(t.examples.map(us)),
        a = 1 === i.size ? t.examples.map(us)[0] : null;
    return (0, u.jsxs)("div", {
        className: uu.UO,
        children: [
            (0, u.jsxs)("div", {
                className: uu.RZ,
                children: [
                    (0, u.jsx)(k.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: uc[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != a
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: uu.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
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
            (0, u.jsx)("ul", {
                className: uu.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, u.jsx)(um, { example: e, username: uf[(n + t) % uf.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function ug(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            ui
                .map((e) => ({ section: e, examples: t.filter((t) => ua[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, u.jsxs)("div", {
        className: uu.Nr,
        children: [
            "" !== r
                ? (0, u.jsx)("div", {
                      className: uu.hk,
                      children: (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, u.jsx)(
                    uh,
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
var up = n(276293),
    ux = n(460905),
    uv = n(110384),
    ub = n(365199),
    uj = n(633018),
    uy = n(763754),
    uw = n(267508),
    uk = n(20851),
    uA = n(692508),
    uI = n(798819);
function uC(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, u.jsxs)("div", {
        className: d()(uI.item, uI.labelContainer, uI.colorDefault, {
            [uI.focused]: !0 === t.highlighted,
            [uI.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, u.jsx)("div", {
                      className: uI.iconContainerLeft,
                      children: (0, u.jsx)(n, { color: "currentColor", className: uI.icon }),
                  })
                : null,
            (0, u.jsx)("div", { className: d()(uI.label, uA.Gy), children: t.label }),
            null != l
                ? (0, u.jsx)("div", {
                      className: uI.iconContainer,
                      children: (0, u.jsx)(l, { color: "currentColor", className: uI.icon }),
                  })
                : null,
        ],
    });
}
function uS(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = o.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, u.jsx)("img", { src: l, alt: "", className: d()(t, uA.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eh.intl.string(eh.t["5IEsGx"]), icon: uv.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eh.intl.string(eh.t.LYju5J), muted: !0 };
    return (0, u.jsx)("div", {
        className: d()(uI.menu, uA.MK),
        "aria-hidden": !0,
        children: (0, u.jsxs)("div", {
            className: uI.scroller,
            children: [
                (0, u.jsx)(uC, { item: i }),
                (0, u.jsx)("div", { className: uI.separator }),
                (0, u.jsx)(uC, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function uN() {}
function uE(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        m,
        g,
        { projectId: p, exchanges: x } = e,
        {
            items: v,
            botIcon: b,
            appIconSrc: j,
        } = ((t = (0, h.bG)([lN.default], () => lN.default.getCurrentUser())),
        (n = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, h.bG)([sZ.A], () => sZ.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eh.intl.string(em.default.JEYq8M)),
        (a = (0, h.bG)([lN.default], () => (null != l ? lN.default.getUser(l) : void 0), [l])),
        (c = s3("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (m = s3("31338", eh.intl.string(em.default["9iAOsw"]), { discriminator: "0003" })),
        (g = s3("31339", (0, lE.mG)(t) ?? "", { enabled: null != t })),
        {
            items: o.useMemo(
                () =>
                    null == t || null == g || null == f || null == m
                        ? []
                        : (function (e, t, n, l) {
                              var r, i;
                              let { bot: a, currentUser: s, viewer: u, member: o } = t,
                                  c = [];
                              function d(e, t) {
                                  let {
                                          interactionName: n,
                                          messageType: l,
                                          menu: r,
                                      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                      i = String(c.length + 1),
                                      a = (0, sJ.rh)({
                                          ...(0, sQ.Ay)({
                                              channelId: s2.id,
                                              content: e,
                                              author: t,
                                              type: l ?? eQ.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: eQ.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: sX.G.APPLICATION_COMMAND,
                                                        user: (0, sQ.Vi)(s),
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
                                              messageType: eQ.lAJ.CHAT_INPUT_COMMAND,
                                          });
                                          break;
                                      case "user_command":
                                      case "message_command": {
                                          let e = "user_command" === t.kind;
                                          (d(e ? n.memberMessage : n.targetMessage, e ? o : s, {
                                              menu: { target: e ? "user" : "message", commandName: t.user },
                                          }),
                                              d(t.bot, a, {
                                                  interactionName: t.user,
                                                  messageType: eQ.lAJ.CONTEXT_MENU_COMMAND,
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
                                                  for (let e of [t.username, t.username.replace(s5, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!s6.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(s4, `<@${t.id}>`);
                                              })(t.user, a, l),
                                              s,
                                          ),
                                              d(((r = t.bot), r.includes("<@") ? r : `<@${u.id}> ${r}`), a));
                                          break;
                                      case "event":
                                          d(((i = t.bot), i.split(`@${o.username}`).join(`<@${o.id}>`)), a);
                                  }
                              return c;
                          })(
                              x,
                              { bot: f, currentUser: t, viewer: g, member: m },
                              {
                                  targetMessage: eh.intl.string(em.default["y+QYes"]),
                                  memberMessage: eh.intl.string(em.default.BUTRDc),
                              },
                              i,
                          ),
                [x, f, i, t, g, m],
            ),
            botIcon: r,
            appIconSrc: r ?? f?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let y = s2.name;
    return (0, u.jsxs)("div", {
        className: uA.Ix,
        children: [
            (0, u.jsxs)("div", {
                className: uA.ZO,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(up.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, u.jsx)("ol", {
                className: d()(uA.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, u.jsxs)(
                        "li",
                        {
                            className: null != r ? uA.Rz : void 0,
                            children: [
                                (0, u.jsx)(uk.A, {
                                    message: n,
                                    channel: s2,
                                    author: (0, uy.FT)(n.author, s2),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, u.jsx)(uw.A, { message: n, channel: s2 }) : void 0,
                                    usernameClassName: r?.target === "user" ? uA.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, u.jsx)("div", {
                                          className: uA.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, u.jsxs)(le.Ay, {
                                              children: [
                                                  (0, u.jsx)(le.qv, {
                                                      label: eh.intl.string(eh.t.lfIHs4),
                                                      icon: ux.ReactionIcon,
                                                      onClick: uN,
                                                  }),
                                                  (0, u.jsx)(le.qv, {
                                                      label: eh.intl.string(eh.t["5IEsGx"]),
                                                      icon: uv.ArrowAngleLeftUpIcon,
                                                      onClick: uN,
                                                  }),
                                                  (0, u.jsx)(le.qv, {
                                                      label: eh.intl.string(eh.t["UKOtz+"]),
                                                      icon: ub.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: uN,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, u.jsx)("div", {
                                          className: "user" === r.target ? uA.ET : uA.je,
                                          inert: !0,
                                          children: (0, u.jsx)(uS, {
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
            (0, u.jsxs)("div", {
                className: uA.DA,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(uj.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: eh.intl.formatToPlainString(eh.t["8lzR/R"], { channel: `#${y}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var u_ = n(332173);
function uM(e) {
    let { name: t } = e;
    return (0, u.jsxs)(u_.A, { children: ["/", t] });
}
function uP(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(sE());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(uM, { name: e.name }, e.start) : e.text));
}
n(827669);
var uR = n(757789),
    uT = n(26137),
    uL = n(231483),
    uD = n(558393);
let uF = { frame: em.default.Z2bt4u, bot: em.default.EbvC13, commands: em.default.EbvC13, automod: em.default.tiMvei },
    uO = {
        user_widget: { server: em.default.VlI3et, personal: em.default.njJ4YL },
        overlay_widget: { server: em.default.nUcjJ1, personal: em.default.RDpKqP },
    };
function uq(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var uG = n(573634);
let u$ = {
    frame: tx.GameControllerIcon,
    overlay_widget: uR.WindowTopIcon,
    user_widget: uT.UserCircleIcon,
    bot: tv.RobotIcon,
    commands: tv.RobotIcon,
    automod: uL.ShieldIcon,
};
function uU(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(uG.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uz(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: uG.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: uG.jw,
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
function uB(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: uG.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(uG.Vo, uG.G),
                children: (0, u.jsx)(tm.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: uG.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function uW(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: uG.wZ,
        children: t.map((e, t) => {
            let n = iY(e),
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
                                ? (0, u.jsx)(uM, { name: e.name })
                                : (0, u.jsx)(u_.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function uK(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: uG.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: uG.Aw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, u.jsx)(uP, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function uH(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uq(t) ? tm.AppsIcon : u$[t.kind],
        o = (function (e, t) {
            if (uq(e)) return eh.intl.string(em.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = uO[e.kind];
                return eh.intl.string(t ? n.server : n.personal);
            }
            return eh.intl.string(uF[e.kind]);
        })(t, n),
        c = n && t.kind in uO ? eh.intl.string(em.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: uG.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: uG.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: uG.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: uG.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(uP, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(uK, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: uG.PG, children: i }) : null,
        ],
    });
}
function uV(e) {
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
                                let n = t.map(sE()).join("|");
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
        g =
            ((r =
                h.find((e) => {
                    let { experience: t } = e;
                    return "bot" === t.kind || "commands" === t.kind;
                }) ?? h[0]),
            r?.experience.id);
    return (0, u.jsxs)("div", {
        className: uG.aN,
        children: [
            (0, u.jsxs)("div", {
                className: uG.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: uG.yF, role: "separator" }),
                            (0, u.jsx)(uH, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? uD.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: em.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = iX(e)) ? (0, iK.A)(t, r) : iH(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: em.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iH,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eh.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, u.jsx)(
                                                      uU,
                                                      { caption: n, children: (0, u.jsx)(uz, { labels: l }) },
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
                                                        let n = eh.intl.string(em.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eO.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: (0, sR.A)(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eO.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eO.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, u.jsx)(
                                                                uU,
                                                                {
                                                                    className: uG.Iw,
                                                                    caption: eh.intl.formatToPlainString(
                                                                        em.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: uG.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                uB,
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
                                                            ? [eh.intl.string(em.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eh.intl.string(em.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, u.jsx)(
                                                                    uU,
                                                                    {
                                                                        caption: eh.intl.string(em.default.MY6UGJ),
                                                                        children: (0, u.jsx)(uz, { labels: r }),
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
                                                              uU,
                                                              {
                                                                  caption: eh.intl.string(eh.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(uW, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...i,
                                            ];
                                        default:
                                            return i;
                                    }
                                })(d, t, t.id === g, s),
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
var uX = n(633075),
    uY = n(268925),
    uZ = n(27399);
function uJ(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()),
        r = o.useMemo(() => new uX.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: uZ.H,
              children: (0, u.jsx)(uY.A, {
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
var uQ = n(443863);
function u0(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: sL(i.width * t, 1920), height: sL(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(sb, { projectId: n }),
            (0, u.jsx)("div", {
                className: uQ.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": sD,
                    "--custom-conjure-plan-overlay-widget-end": sF,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: uQ.M7, onError: a }),
            }),
        ],
    });
}
function u1(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t6.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, n5.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, ld.B0)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function u2(e) {
    return new Promise((t) => setTimeout(t, e));
}
function u3(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await u2(50);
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
            className: d()(uQ.nj, uQ.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(sT) },
            children: (0, u.jsx)(u0, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function u4(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ik._)(t, r);
    return a
        ? null
        : (0, u.jsx)(ts.D, {
              className: uQ.xX,
              onClick: () => u1(t, [{ id: r, alt: l }], 0),
              "aria-label": eh.intl.string(em.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: uQ.sN, onError: s }),
          });
}
function u5(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ik._)(t, r),
        [c, f] = o.useState(!1),
        [m, g] = o.useState(!1),
        {
            slide: p,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, h.bG)([s8.Ay], () => s8.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % s7.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: s7.map((e) => eh.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || m }),
        b = eh.intl.string(em.default.mjryK4),
        j = eh.intl.string(em.default["rPpf5/"]),
        { generateImage: y } = (0, sf.R)({
            renderComponent: (e) =>
                null == i ? null : (0, u.jsx)(u3, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: uQ.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, u.jsx)(ts.D, {
                      className: d()(uQ.xX, uQ.nj, { [uQ.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(sT) },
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
                                  t = await (0, t6.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), u2(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, n5.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, ld.B0)(n, l) },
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
                              startingIndex: p,
                              captureScene: null == i ? null : y,
                          }),
                      "aria-label": eh.intl.string(em.default.TvAPIm),
                      children:
                          null == i
                              ? null
                              : 0 === p
                                ? (0, u.jsx)("img", { src: i, alt: b, className: uQ.Ac, onError: s })
                                : (0, u.jsx)(u0, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: uQ._4,
                      role: "group",
                      "aria-label": eh.intl.string(em.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              ts.D,
                              {
                                  className: d()(uQ.c, { [uQ.Cw]: p === t }),
                                  "aria-pressed": p === t,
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
function u6(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, ik._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(ts.D, {
                  className: uQ.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: uQ.rA, onError: s }),
              }),
          });
}
function u8(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eh.intl.formatToPlainString(em.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: uQ.Op,
              children: (0, u.jsxs)("div", {
                  className: uQ.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eh.intl.string(em.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: uQ.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(u6, { projectId: t, id: r, alt: i, onOpen: () => u1(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function u7(e) {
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
        m,
        { projectId: g, proposal: p, version: x, onApprove: v } = e,
        [j, y] = o.useState(!1),
        w = o.useRef(!1),
        A = o.useRef(!1),
        I = o.useRef(!0);
    o.useEffect(
        () => (
            (I.current = !0),
            () => {
                I.current = !1;
            }
        ),
        [],
    );
    let C = null != v;
    (o.useEffect(() => {
        C || ((A.current = !1), (w.current = !1), y(!1));
    }, [C]),
        o.useEffect(() => {
            ((A.current = !1), (w.current = !1), y(!1));
        }, [g, p]));
    let { botExchanges: S } =
            ((n = sj(p, eO.q7.APPLICATION_COMMANDS)),
            (l =
                sj(p, eO.q7.BOT) || n
                    ? null != p.bot
                        ? p.bot.interaction
                        : n && p.commands.some(sA)
                          ? "commands"
                          : null
                    : null),
            (r = o.useMemo(
                () =>
                    null == l
                        ? []
                        : sS(p, l, {
                              message: eh.intl.string(em.default.J7qggf),
                              reply: eh.intl.string(em.default.nqYtiy),
                              event: eh.intl.string(em.default["05lU9W"]),
                          }),
                [p, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sK } = t,
                r = (0, h.bG)([sz.default], () => sz.default.locale),
                i = (0, h.bG)([eX.Ay], () => {
                    let t = eX.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(sW);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t6.PK)(e, l.id).then(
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
                                                          ...sH(n),
                                                          ...(null != n.fallback ? { fallback: sH(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = sq.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  if (!(0, sU.n7)(a)) return null;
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
                                                              type: sq.oG.MEDIA,
                                                              media: { url: t, width: 256, height: 256 },
                                                          });
                                                  } else
                                                      "number" == typeof i
                                                          ? (r[e] = { type: sq.oG.NUMBER, value: i })
                                                          : (r[e] = { type: sq.oG.STRING, value: i });
                                              return r;
                                          })(e, t, n),
                                          applicationAssets: Object.keys(n).map(sV),
                                          getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                          localizedStrings: sB,
                                      },
                                  };
                              })(n, l, a, r),
                    [n, l, a, r],
                );
            return o.useMemo(() => (null == i || null == s ? null : { applicationId: i, rendererProps: s }), [i, s]);
        })(g, p),
        E = x?.superseded === !0,
        _ = o.useRef({ projectId: g, proposal: p, superseded: E, onApprove: v });
    _.current = { projectId: g, proposal: p, superseded: E, onApprove: v };
    let M = p.what_changed?.trim() ?? "",
        P =
            ((t = p.commands),
            o.useMemo(
                () =>
                    t
                        .filter((e) => "/" === iY(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = sP(p))
                    ? null
                    : (p.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (s = p.design_image) && s.id !== sO(p)?.id ? s : null),
            (d = sO(p)),
            (f =
                p.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? a),
            (m =
                p.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? a),
            {
                ui: null != c && null != f ? { experienceId: f, design: c } : null,
                overlay:
                    null != d && null != m ? { experienceId: m, design: d, size: eG(p.overlay_widget ?? null) } : null,
            }),
        T = o.useMemo(
            () =>
                p.commands.some(sA)
                    ? sS({ ...p, bot: void 0 }, "commands", {
                          message: eh.intl.string(em.default.J7qggf),
                          reply: eh.intl.string(em.default.nqYtiy),
                          event: eh.intl.string(em.default["05lU9W"]),
                      })
                    : [],
            [p],
        ),
        L = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(g)?.name, [g]),
        D = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(g)?.install_scope === "guild", [g]),
        F = (0, h.bG)(
            [eX.Ay, eH.A],
            () => {
                let e = eX.Ay.getProject(g)?.guild_id;
                return null != e ? (eH.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        O =
            E && null != x
                ? eh.intl.formatToPlainString(em.default.YZ3qJs, { version: x.version })
                : eh.intl.string(em.default["3b6e7o"]),
        q = E ? (0, u.jsx)(lX, { children: eh.intl.string(em.default.hF2c41) }) : null;
    return (0, u.jsxs)(lY, {
        title: O,
        meta: q,
        superseded: E,
        bodyClassName: uQ.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: uQ.Qs,
                children: (0, u.jsx)(uV, {
                    appName: L ?? p.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: F,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(uP, { text: p.summary, commandNames: P }),
                            }),
                            (0, u.jsx)(u8, { projectId: g, proposal: p }),
                            "" !== M
                                ? (0, u.jsxs)("section", {
                                      className: uQ.uW,
                                      children: [
                                          (0, u.jsx)(k.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eh.intl.string(em.default.iNS4dl),
                                          }),
                                          (0, u.jsx)(k.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, u.jsx)(uP, { text: M, commandNames: P }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    proposal: p,
                    renderPreview: function (e) {
                        switch (e.kind) {
                            case "frame":
                            case "overlay_widget": {
                                let t,
                                    n =
                                        e.id === R.ui?.experienceId
                                            ? (0, u.jsx)(u4, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eh.intl.string(
                                                      null == (t = sP(p)) ? em.default["3/aHX6"] : s_[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, u.jsx)(u5, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, u.jsx)(uJ, { ...N }) : null;
                            case "automod":
                                return null != p.automod && p.automod.examples.length > 0
                                    ? (0, u.jsx)(ug, { automod: p.automod })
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
                                        (r = l.some((e) => "command" === e.kind || sI(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, u.jsx)(uE, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == v || E
                ? null
                : (0, u.jsxs)("div", {
                      className: uQ.qr,
                      children: [
                          (0, u.jsx)(b.$, {
                              variant: "primary",
                              size: "sm",
                              text: eh.intl.string(em.default["6S+wRM"]),
                              disabled: j,
                              onClick: async () => {
                                  if (!w.current && !A.current) {
                                      ((w.current = !0), y(!0));
                                      try {
                                          let e = await iQ(g, p),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !I.current ||
                                              t.projectId !== g ||
                                              t.proposal !== p ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === g &&
                                              e.proposal === p &&
                                              ((w.current = !1), I.current && !A.current && y(!1));
                                      }
                                  }
                              },
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: eh.intl.string(em.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function u9(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function oe(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && u9(t, e.status);
}
let ot = new WeakMap();
var on = n(585412);
function ol(e) {
    let { projectId: t, publish: n } = e,
        l = (0, on.A)(t, n);
    return (0, u.jsx)(b.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function or(e) {
    let { projectId: t, cta: n } = e,
        l = (0, eZ.Ay)(t);
    return null != l && oe(l, n)
        ? (0, u.jsxs)(rg.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(ol, { projectId: t, publish: l }),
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
var oi = n(303345),
    oa = n(416473),
    os = n(289830);
function ou(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, h.bG)(
                    [eX.Ay],
                    () => {
                        let t = eX.Ay.getProject(e);
                        return null != t && (0, eX.jf)(t);
                    },
                    [e],
                ),
                [r, i] = o.useState("idle"),
                [a, s] = o.useState(null),
                u = o.useCallback(async () => {
                    (i("sending"), s(null));
                    try {
                        (await (0, oa.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof oi.A ? e.message : eh.intl.string(em.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [c] = o.useState(() => Date.now()),
                d =
                    t.next_run_at > c
                        ? eh.intl.formatToPlainString(em.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eh.intl.formatToPlainString(em.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eh.intl.formatToPlainString(em.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eh.intl.formatToPlainString(em.default["q4AgE/"], { count: t / 60 })
                          : eh.intl.formatToPlainString(em.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: d,
                status: r,
                error: a,
                onTurnOn: l && n && "on" !== r ? u : void 0,
            };
        })(t, n, l);
    return (0, u.jsx)(lH, {
        title: eh.intl.string(em.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: os.r,
            children: [
                (0, u.jsxs)("div", {
                    className: os.z,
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
                            children: eh.intl.string(em.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eh.intl.string(em.default.k4IRsm),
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
                    ? (0, u.jsx)(b.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eh.intl.string(em.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var oo = n(989271);
function oc(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(ts.D, {
        className: d()(oo.nM, { [oo.f1]: i, [oo.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eh.intl.formatToPlainString(em.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: oo.jo,
                children: [
                    n
                        ? (0, u.jsx)(n9.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: oo.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: oo.G9,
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
function od(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(lH, {
        title: eh.intl.string(em.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                oc,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var of = n(313537),
    om = n(125372);
let oh = {
        add_to_server: em.default["7SD3ul"],
        remove_from_server: em.default.ErhKil,
        change_server: em.default["1E5/ay"],
    },
    og = {
        add_to_server: em.default["Wy+mGW"],
        remove_from_server: em.default.vUWHZe,
        change_server: em.default.MfnSEe,
    };
var op = n(404938),
    ox = n(905399),
    ov = n(733791),
    ob = n(680032),
    oj = n(141227),
    oy = n(127062),
    ow = n(280645),
    ok = n(177953),
    oA = n(950305),
    oI = n(152367),
    oC = n(664121),
    oS = n(32924);
let oN = {
    bots: tv.RobotIcon,
    channels: tm.AppsIcon,
    test_app: oy.BeakerIcon,
    profile_widget: ow.IdCardIcon,
    overlay: tx.GameControllerIcon,
    automod: uL.ShieldIcon,
    collaboration: ok.GroupIcon,
    only_you: oA.UserIcon,
    location: oI.MagicWandIcon,
    server: oC.ServerIcon,
    settings: v.SettingsIcon,
};
function oE(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(rg.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eh.intl.string(em.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: oS.aP,
                children: t.map((e) => {
                    let t = oN[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: oS.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: oS.Kk,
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
function o_(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, tR.GO)(e.id), [e.id]);
            let i = (0, ov.Bs)(e.id),
                a = (0, h.bG)(
                    [eX.Ay, tG.A],
                    () => {
                        let t = tG.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                eX.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                m = c?.appName ?? e.name,
                g = o.useMemo(() => (0, ob.wJ)(e, c, d), [e, c, d]),
                p = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, i1.u6)(e.id));
                    try {
                        await (0, tR.kY)(e.id);
                    } catch {
                        return ((0, i1.MX)(e.id), r(eh.intl.string(em.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, oj.Ay)(e, "removed"));
                    let t = eX.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eh.intl.formatToPlainString(t ? em.default.tOu7uv : em.default.TWYUzf, { app: m });
                }, [m, a, i, e]);
            return {
                appName: m,
                rows: g,
                destructive: f,
                keptChannels: null == c ? null : (0, ov.Mi)(c),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(op.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eh.intl.formatToPlainString(em.default.cAxBIL, { app: i }),
        notice: null == f ? void 0 : { type: "critical", message: f, role: "alert" },
        actions: [
            { text: eh.intl.string(eh.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: d },
            {
                text: eh.intl.string(em.default.ErhKil),
                variant: s ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e && ((0, g.P0)({ text: e, variant: "success" }), (0, t3.s7)(), (0, ox.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(rg.B, {
            gap: 12,
            children: [
                (0, u.jsx)(oE, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var oM = n(691885);
function oP(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, om.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        h = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(r3.Ay, { guild: e, size: r3.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(op.a, {
        transitionState: n,
        onClose: l,
        title: eh.intl.formatToPlainString(a ? em.default.M4jq44 : em.default.PE4egI, { app: i }),
        notice: null != m ? { type: "critical", message: m, role: "alert" } : void 0,
        actions: [
            { text: eh.intl.string(eh.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: f },
            {
                text: eh.intl.string(a ? em.default.MHSKBb : em.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    if (null == e || null == c) return;
                    let n = eX.Ay.getProject(t);
                    ((0, g.P0)({ text: e, variant: "success" }), (0, t3.s7)(), null != n && (0, ox.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(rg.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(oM.l, {
                          label: eh.intl.string(em.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(oE, { rows: d }) : null,
            ],
        }),
    });
}
function oR(e) {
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
        m,
        g,
        p,
        { projectId: x, change: v, current: j, onReply: y } = e,
        {
            project: w,
            action: A,
            latest: I,
            done: C,
            note: S,
        } = ((n = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(x), [x])),
        (l = (0, of.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, h.bG)([eH.A], () => eH.A.getGuild(t)?.name, [t]) ?? eh.intl.string(em.default["6bhivN"])),
        (a = (0, om.Y3)(x).length > 0),
        (s = (0, h.bG)(
            [ai.A],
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
                })(ai.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, h.bG)(
                [ai.A],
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
                    })(ai.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, eX.PV)(n)),
        (m = "remove_from_server" !== v.action),
        (g = d && f ? { kind: v.action, label: eh.intl.string(oh[v.action]), disabled: m && !a } : null),
        (p = null),
        d && !f
            ? (p = eh.intl.string(em.default.Kt9exT))
            : g?.disabled === !0 && (p = eh.intl.string(em.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: s,
            done: o ? eh.intl.formatToPlainString(og[v.action], { server: i }) : null,
            note: p,
        }),
        N = v.keep_label,
        E = j || I,
        _ = E && null != A,
        M = j && _ && null != N && null != y,
        P = C ?? (E ? S : null);
    return null != P || _
        ? (0, u.jsxs)(rg.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(rg.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, u.jsx)(b.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != w &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: w }),
                                                  (0, t3.qf)((t) => (0, u.jsx)(o_, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, t3.qf)((e) => (0, u.jsx)(oP, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, u.jsx)(b.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => y(N),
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
var oT = n(431527),
    oL = n(530557),
    oD = n(628284),
    oF = n(811359),
    oO = n(383668),
    oq = n(782973),
    oG = n(971824),
    o$ = n(114339);
function oU(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, h.bG)([ar.A], () => ar.A.getSettings(e), [e]),
                i = av(e, l?.request ?? null, l?.askId),
                a =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: eh.intl.string(em.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eh.intl.formatToPlainString(em.default["Z+FC3j"], {
                                              label: e,
                                              value: eh.intl.string(em.default["w0Pnu+"]),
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
                                  body: eh.intl.string(em.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: s.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                s = aj(a.ask, r),
                u = (function (e, t) {
                    let [n, l] = o.useState(() => al(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(al(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && af(c);
                }, [c]),
                { keys: f } = a,
                m = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && f?.length === 1 && f[0] === oq.B;
            return {
                state: s,
                copy: {
                    title: eh.intl.string(em.default["jZjP+I"]),
                    open: eh.intl.string(em.default.d49riY),
                    saved: eh.intl.string(em.default.AxBLLy),
                    canceled: eh.intl.string(em.default["XXvWV+"]),
                    superseded: eh.intl.string(em.default["+uXDk+"]),
                },
                awaiting: a.awaiting,
                note: m ?? (g ? null : a.body),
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
        c = d()(o$.Nr, lO.XR, { [oG.O]: l.awaiting }),
        f = d()(c, { [o$.rO]: l.entering }),
        m =
            l.tags.length > 0
                ? (0, u.jsx)(oT.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: oL.KeyIcon })),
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
                    m,
                ],
            },
            r,
        );
    if ("pending" === r) return (0, u.jsx)("article", { className: c, children: m }, r);
    if ("saved" === r)
        return (0, u.jsxs)(
            "article",
            {
                className: f,
                children: [
                    (0, u.jsxs)("div", {
                        className: o$.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: o$.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(oD.CircleCheckIcon, {
                                    size: "xs",
                                    color: nf.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: o$.o1,
                        children: (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(eh.t.bt75uw),
                            onClick: () => aw(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let g = (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: s.title,
            }),
            null != l.note
                ? (0, u.jsx)(oO.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            m,
        ],
    });
    return "button" === i
        ? (0, u.jsxs)("article", {
              className: c,
              children: [
                  g,
                  (0, u.jsx)("div", {
                      className: o$.o1,
                      children: (0, u.jsx)(b.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => aw(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(oF.A, {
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
                          g,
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
                              className: o$.o1,
                              children: (0, u.jsx)(b.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: eh.intl.string(em.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var oz = n(505932),
    oB = n(165648);
function oW(e) {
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
            closed: g = !1,
            segmentDurationMs: p,
        } = e,
        x = o.useMemo(() => (0, nH.Jf)(n, l), [n, l]),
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
            className: n2.pj,
            "data-live": !1,
            children: (0, u.jsx)(n3, {
                glyph: (0, u.jsx)(aD.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eh.intl.string(em.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, nH.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = a1(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        I = a4(w);
    return (0, u.jsxs)("ol", {
        className: n2.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(lB, {
                projectId: t,
                steps: v.steps,
                fallbackLabel: w.find((e) => null != e.task.groupLabel)?.task.groupLabel,
                live: l,
                closed: g,
                durationMs: b,
                connectsDown: w.length > 0,
                tier: x.turn?.tier,
            }),
            w.map((e, n) => {
                let l = null != e.task.helperMark ? a0(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, u.jsx)(
                          a5,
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
            (0, u.jsx)(ss, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, u.jsx)("li", {
                      className: n2.YO,
                      children: (0, u.jsx)(l2, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function oK(e) {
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
            secretRequestAwaiting: m,
            secretRequestStatus: g = "open",
            settingsRequest: p,
            settingsAskId: x,
            publishCta: v,
            onPickIdea: b,
            pickedIdeaIds: j,
            onApprovePlan: y,
            sideReply: w = !1,
            sideReplyAcknowledges: A,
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
        D = o.useMemo(
            () => aF({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: F, lastStreamedMessage: O, showsClosingMessage: q, closingContent: G } = D,
        $ = (0, h.bG)([ar.A], () => null != ar.A.getSettings(t), [t]),
        U = (I ? C : void 0) ?? D.attachmentsHost,
        z = q && !I,
        B = null == s ? null : (0, u.jsx)(ly, { projectId: t, attachments: s }),
        W = null == B ? null : (0, u.jsx)("div", { className: n2.MT, children: B }),
        K = w
            ? (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eh.intl.string(em.default.Mv5OmK);
                          case "queued":
                              return eh.intl.string(em.default["Po/2mi"]);
                          case "restarting":
                              return eh.intl.string(em.default.Vj0woh);
                          default:
                              return eh.intl.string(em.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, u.jsxs)("div", {
        className: n2.ue,
        children: [
            F.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: n2.dO,
                      children: F.filter((e) => "todos" !== e.type).map((e) =>
                          (0, u.jsxs)(
                              "li",
                              {
                                  className: n2.DV,
                                  children: [
                                      (0, u.jsx)("div", {
                                          className: oB.PT,
                                          children: (0, oz.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === U && e === O ? W : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, u.jsx)(u7, { projectId: t, proposal: r, version: i, onApprove: y })
                : z
                  ? (0, u.jsxs)("div", {
                        className: d()(n2.ky, lO.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(oB.PT, n2.cW),
                                children: (0, oz.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? W : null,
                            K,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(oU, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: g,
                      awaiting: "open" === g ? m : void 0,
                  })
                : null,
            null != p && $ ? (0, u.jsx)(oU, { projectId: t, kind: "settings", request: p, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || z) ? null : B,
            null != v ? (0, u.jsx)(or, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(od, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != S ? (0, u.jsx)(sd, { proposal: S, onRestore: N }) : null,
            null != M ? (0, u.jsx)(oR, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, u.jsx)(so, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(ou, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : K,
        ],
    });
}
var oH = n(235599),
    oV = n(408634),
    oX = n(783977),
    oY = n(140177),
    oZ = n(339200),
    oJ = n(234320),
    oQ = n(191023),
    o0 = n(285796),
    o1 = n(153171);
function o2(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(n6.p, {
        name: eh.intl.string(em.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: nv.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(oQ.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: nv.OY,
                    children: (0, u.jsx)(rO.PencilIcon, {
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
            children: eh.intl.string(em.default["9y+Dae"]),
        }),
        children: (0, u.jsx)("button", {
            type: "button",
            className: o1.o1,
            onClick: () => {
                Q(t)?.active === !1 ? er(t) : ee(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eh.intl.string(em.default.N852dj),
            children: (0, u.jsx)(o0.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function o3(e) {
    let { send: t } = e,
        n = eh.intl.string(em.default.xhFsEP),
        l = o.useCallback(() => {
            null != t.thumbUrl &&
                (0, n5.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, u.jsxs)(n6.p, {
        compact: !0,
        name: n,
        thumbSrc: t.thumbUrl,
        onOpen: null != t.thumbUrl ? l : void 0,
        openAriaLabel: null != t.thumbUrl ? eh.intl.formatToPlainString(em.default.GtNukg, { name: n }) : void 0,
        subText:
            "failed" === t.status
                ? (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eh.intl.string(em.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: o1.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(rx.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eh.intl.string(em.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var o4 = n(831544),
    o5 = n(933832),
    o6 = n(490454),
    o8 = n(434899),
    o7 = n(681531);
function o9(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eh.intl.string(em.default.tnTX4N);
    return (0, u.jsx)(tc.m, {
        text: r,
        keyboardShortcut: o6.tc.binds["0"],
        ariaHidden: !0,
        children: (0, u.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            "aria-keyshortcuts": o6.wC,
            children: (0, u.jsx)(o4.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function ce(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, h.bG)([s8.Ay], () => s8.Ay.useReducedMotion),
        a = o.useRef(null);
    o.useEffect(() => a.current?.focus(), []);
    let s = "finishing" === t,
        c = eh.intl.string(em.default.b8I0p0),
        d = eh.intl.string(em.default.N3K0Bb);
    return (0, u.jsxs)("div", {
        className: o7.M,
        role: "group",
        "aria-label": eh.intl.string(em.default.C7gsU1),
        onKeyDown: function (e) {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
        },
        children: [
            (0, u.jsx)(tc.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(td.K, {
                    icon: nd.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, u.jsx)(o8.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, u.jsx)(tc.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(td.K, {
                    buttonRef: a,
                    icon: o5.CheckmarkLargeIcon,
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
var ct = n(674966),
    cn = n(719442),
    cl = n(355622),
    cr = n(408018),
    ci = n(186306),
    ca = n(323350),
    cs = n(35277),
    cu = n(306749),
    co = n(267102),
    cc = n(259691);
let cd = (0, s0.createChannelRecord)({ id: "1", type: eQ.rbe.DM });
function cf(e) {
    let t = oZ.VW.end(e, []);
    return { anchor: t, focus: t };
}
function cm(e) {
    return (0, ca.WO)(oZ.VW.richValue(e), { mode: "raw" });
}
function ch(e, t) {
    ((e.children = (0, cr.x7)(t)), (e.selection = cf(e)), e.onChange());
}
function cg(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(a_.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(cc.A, { attachmentId: r }), n] });
}
var cp = n(382541);
class cx {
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
        let { ticket: e, baseUrl: t } = await (0, cp.dv)(this.options.projectId);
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
var cv = n(24898);
let cb = n.p + "worklet.bc3f3052e4ffcd05.js";
async function cj() {
    let e = cv.Ay.getInputDeviceId(),
        t = cv.Ay.getInputDevices()[e]?.name,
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
function cy(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function cw(e) {
    for (let t of e.getTracks()) t.stop();
}
var ck = n(765682),
    cA = n(839998),
    cI = n(950189),
    cC = n(347111),
    cS = n(417461),
    cN = n(120234),
    cE = n(901173),
    c_ = n(161431),
    cM = n(695184),
    cP = n(661191),
    cR = n(503275);
function cT(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s,
        u,
        c = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        d = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(e), [e]),
        { creator: f, collaborators: m } =
            ((n = d?.id),
            (l = d?.owner_user_id),
            (r = (0, eO._C)(d)),
            (i = (0, h.yK)(
                [ai.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  ai.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                (null != l && (0, cR.Y_)(l), null != r && (0, cR.Y_)(r), i.forEach(cR.Y_));
            }, [l, r, i]),
            (a = (0, h.bG)([lN.default], () => (null == l ? null : lN.default.getUser(l)), [l])),
            (s = (0, h.bG)([lN.default], () => (null == r ? null : lN.default.getUser(r)), [r])),
            (u = (0, h.yK)([lN.default], () => i.map((e) => lN.default.getUser(e)).filter((e) => null != e), [i])),
            o.useMemo(() => ({ creator: a ?? null, originalCreator: s ?? null, collaborators: u }), [a, s, u])),
        g = (0, h.bG)([e4.default], () => e4.default.getId()),
        p = null != d && (0, eO.pL)(d) ? d.guild_id : void 0,
        x = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            c && null != p && null != x && cM.A.requestMembers(p, x, 100);
        }, [c, p, x]),
        (0, h.yK)(
            [it.Ay, eH.A, lN.default],
            () => {
                if (null == x) return [];
                let e = null != p ? eH.A.getGuild(p) : null,
                    t = (t) => (0, cE.mO)(t, x, null != e ? it.Ay.getNick(e.id, t.id) : null),
                    n = new Set(d?.collaborator_role_ids ?? []),
                    l = null != e && n.has(cP.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : it.Ay.getMemberIds(e.id)
                                  .map((e) => lN.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (it.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              il.$3({ permission: eQ.xBc.MANAGE_GUILD, user: r, context: e })),
                                  ),
                    i = new Set();
                return [...[...(null != f ? [f] : []), ...m].filter(t), ...r].filter(
                    (e) => !(e.id === g || e.bot || i.has(e.id)) && (i.add(e.id), !0),
                );
            },
            [d, p, x, f, m, g],
        )
    );
}
var cL = n(143129),
    cD = n(573435),
    cF = n(570597),
    cO = n(723678),
    cq = n(537538);
let cG = lC._3.SIZE_16,
    c$ = (0, lC.FT)(cG);
function cU(e) {
    let { projectId: t, disabled: n = !1, attachedBelow: l = !1 } = e,
        r = (0, cO.Ay)(t),
        i = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(t)?.guild_id ?? void 0, [t]),
        a = (0, cS.Us)(t),
        s = (0, cS.zT)(),
        c = r.length > 0 && !s,
        [f, m] = o.useState(c),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(c);
    x !== c && (v(c), c ? m(!0) : p(!1));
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
            let e = setTimeout(() => m(!1), 150);
            return () => clearTimeout(e);
        }, [c, f]),
        o.useEffect(() => {
            if (!f || !c) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => p(!0));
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
        I = (0, cF.X)(
            y.map((e) => (0, lE.mG)(e)),
            y.length,
        ),
        C = eh.intl.string(eh.t.WAI6xu);
    return (0, u.jsx)("div", {
        className: d()(cq.ap, { [cq.NN]: l, [cq.wE]: c && g, [cq.hG]: !c }),
        "data-testid": "conjure-collaborator-chat-bar",
        children: (0, u.jsx)("div", {
            className: cq.vW,
            children: (0, u.jsxs)("div", {
                className: cq.M0,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: cq.C,
                        children: eh.intl.format(em.default.VG39Xm, {
                            users: I,
                            avatarsHook: (e, t) =>
                                (0, u.jsxs)(
                                    "span",
                                    {
                                        className: cq.HD,
                                        children: [
                                            (0, u.jsx)(te.A, { children: I }),
                                            w.map((e, t) => {
                                                let n = t < w.length - 1;
                                                return (0, u.jsx)(
                                                    cD.Ay,
                                                    {
                                                        className: d()(cq.h$, { [cq.Ah]: n }),
                                                        width: c$,
                                                        height: c$,
                                                        mask: n ? cD.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                                                        children: (0, u.jsx)(s9.eu, {
                                                            src: e.getAvatarURL(i, c$),
                                                            size: cG,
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
                                                      className: cq.OS,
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
                        className: cq.ne,
                        children: [
                            (0, u.jsx)(cL.d, {
                                label: eh.intl.string(em.default["GXR2+3"]),
                                hideLabel: !0,
                                checked: a,
                                disabled: n,
                                onChange: (e) => (0, cS.h0)(t, e),
                            }),
                            (0, u.jsx)(tc.m, {
                                text: C,
                                ariaHidden: !0,
                                children: (0, u.jsx)(ts.D, {
                                    className: cq.b,
                                    onClick: cS.l7,
                                    "aria-label": C,
                                    "data-testid": "conjure-collaborator-chat-bar-dismiss",
                                    children: (0, u.jsx)(nB.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var cz = n(957071),
    cB = n(927659),
    cW = n(351906),
    cK = n(407653),
    cH = n(322915);
function cV(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, h.bG)([cW.A], () => cW.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      cB.Ay.User,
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
                      cB.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(cK.A, { projectId: n, file: e.file, className: cH.Vk }),
                          selected: t === r,
                          onHover: i,
                          onClick: a,
                      },
                      e.file.id,
                  ),
        ),
        f = l.findIndex((e) => "file" === e.kind),
        m = -1 === f ? d : d.slice(0, f),
        g = -1 === f ? [] : d.slice(f);
    return (0, u.jsx)(cB.Ay, {
        id: t,
        className: cH.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eh.intl.string(em.default.Vb3sUg),
            children: [
                m.length > 0
                    ? (0, u.jsx)(cX, { titleId: o, title: eh.intl.string(em.default.Vb3sUg), children: m })
                    : null,
                g.length > 0
                    ? (0, u.jsx)(cX, { titleId: c, title: eh.intl.string(em.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function cX(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: cH.Gf, children: n }),
            l,
        ],
    });
}
var cY = n(514042),
    cZ = n(50311);
function cJ(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()?.id),
        i = (0, h.bG)([ai.A], () => !ai.A.isSaving(n), [n]);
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
                ) && tr.O.announce(eh.intl.formatToPlainString(em.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, u.jsx)("div", {
            className: cZ.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: cZ.p_,
                children: (0, u.jsx)(c0, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: aP(n, e, r),
                }),
            }),
        });
    }
    return (0, u.jsx)(cQ, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function cQ(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eh.intl.formatToPlainString(em.default.FcsvKd, { count: n.length }),
        d = eh.intl.string(em.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: cZ.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(ts.D, {
                className: cZ.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: cZ.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: cZ.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: cZ.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: cZ.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(uv.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: cZ.Qs,
                                children: "" !== s.content ? s.content : eh.intl.string(em.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: cZ.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(cY.FileIcon, { size: "xxs", color: "currentColor" }),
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
                    (0, u.jsx)(rq.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: cZ.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: cZ.NY,
        role: "region",
        "aria-label": eh.intl.string(em.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(ts.D, {
                className: cZ.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: cZ.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: cZ.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: cZ.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: cZ.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(nQ.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: cZ.ai }),
                ],
            }),
            (0, u.jsx)(nU.Ch, {
                className: cZ.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: cZ.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(c0, { message: e, steerable: r, onAction: aP(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function c0(e) {
    let { message: t, steerable: n, showQueuedPrefix: l = !1, isSingle: r = !1, onAction: i } = e,
        { content: a, attachments: s, in_reply_to: c } = t,
        f = o.useId(),
        [m, h] = o.useState(null),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(!1),
        [b, j] = o.useState(!1),
        y = s?.length ?? 0,
        w = b && (g || x);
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
    let A = eh.intl.string(em.default.urZwpN),
        I = eh.intl.string(em.default.CXtLD2),
        C = eh.intl.string(em.default.DOb1HM),
        S = y > 0 ? eh.intl.formatToPlainString(em.default.JYmH0X, { count: y }) : null;
    return (0, u.jsxs)("li", {
        className: d()(cZ.nM, { [cZ.n6]: r, [cZ.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => p(!0) : void 0,
        onMouseLeave: b ? () => p(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(cZ.cQ, { [cZ.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(tc.m, {
                                      text: eh.intl.string(em.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: cZ.Pl,
                                          children: (0, u.jsx)(k.E, {
                                              tag: "span",
                                              variant: "body-sm/semibold",
                                              color: "text-muted",
                                              children: eh.intl.string(em.default["8gvVyp"]),
                                          }),
                                      }),
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: cZ.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(tc.m, {
                              text: eh.intl.string(em.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(cZ.t8, { [cZ.c$]: w }),
                                  children: (0, u.jsx)(uv.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: cZ.Qs,
                              children: eh.intl.string(em.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: cZ.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(cZ.Qs, { [cZ.Rh]: w }),
                                  children: (0, u.jsx)(k.E, {
                                      id: f,
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: a,
                                  }),
                              }),
                          }),
                    null != S
                        ? (0, u.jsx)(tc.m, {
                              text: S,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: cZ.be,
                                  "aria-label": S,
                                  children: [
                                      (0, u.jsx)(cY.FileIcon, { size: "xxs", color: "currentColor" }),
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
                      className: cZ.o1,
                      children: [
                          n
                              ? (0, u.jsx)(tc.m, {
                                    text: C,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(ts.D, {
                                        className: cZ.xy,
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
                          (0, u.jsx)(tc.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(ts.D, {
                                  className: cZ.DT,
                                  "aria-label": A,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, u.jsx)(nB.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let c1 = Object.freeze({ x: 0.5, y: 0.5 });
function c2(e) {
    return "" !== e.trim();
}
function c3(e) {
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
let c4 = "[conjure:selected] ",
    c5 = " \u2014 ";
function c6(e) {
    if (!e.startsWith(c4)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(c4.length),
        i = r.indexOf(c5),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var c8 = n(300024);
function c7(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, cR.vm)("user" === t.role ? t.userId : void 0),
        a = (0, lE.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eh.intl.string(eh.t.KD6OJJ)),
        c = o.useMemo(() => c6(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, cE.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(c8.eU, { [c8.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(ts.D, {
                className: c8.aC,
                onClick: l,
                "aria-label": eh.intl.formatToPlainString(eh.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: c8.Pf,
                        children: eh.intl.format(eh.t["8E4GxS"], {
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
                                      className: c8.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: c8.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(tc.m, {
                text: eh.intl.string(eh.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(ts.D, {
                    className: c8.b,
                    onClick: n,
                    "aria-label": eh.intl.string(eh.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(o0.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var c9 = n(50583),
    de = n(719818),
    dt = n(465410);
let dn = null;
function dl(e) {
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
        (0, u.jsx)(oV.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(de.xM, { [de.s2]: n }),
        })
    );
}
let dr = o.memo(function (e) {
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
                onJumpToReplying: m,
                replyFocusNonce: p = 0,
                confirmBeforeSend: x,
                onInterrupt: v,
                onUploadFile: b,
                onApprove: j,
                onImport: y,
                onSendToOtherProjects: w,
                questionOpen: A = !1,
                secretPending: I = !1,
                onDraftHasTextChange: C,
                modelSettings: S,
                onModelSettingsChange: N,
                queued: E = [],
                visible: _ = !0,
            } = e,
            M = n && !r,
            P = (0, cS.Us)(t),
            [R, T] = o.useState(!1),
            L = o.useRef(null),
            D = o.useRef(null),
            F = (function (e) {
                let t = o.useContext(co.Ay),
                    [n] = o.useState(() => {
                        let n = (0, cn.ie)();
                        return (
                            (n.children = (0, cr.x7)(e)),
                            (n.selection = cf(n)),
                            (0, cu.a)({
                                editor: n,
                                chatInputType: cl.oU.GENERIC_RICH_TEXTAREA,
                                channel: cd,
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
                                    for (let [t, l] of oZ.VW.nodes(e, { at: [], match: oZ.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(a_.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        ci.o.withMergedEntry(e, () =>
                                            oZ.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    cs.b.textToVoid(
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
            })(aT.A.getDraft(t)),
            [q, G] = o.useState(() => cm(F));
        (0, cN.N$)(q);
        let $ = o.useRef(q),
            [U, z] = o.useState(null),
            B = o.useCallback(() => {
                let e = cm(F);
                (e !== $.current && (($.current = e), (0, cC.I)(t, e), G(e)),
                    z(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !oZ.ZF.isCollapsed(t)) return null;
                            let [n] = oZ.VW.node(e, t.anchor.path);
                            return oZ.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(F),
                    ));
            }, [F, t]),
            W = o.useCallback((e) => ch(F, e), [F]),
            K = "" !== q.trim(),
            V = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()?.isStaff() === !0),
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
                                    n = oZ.VW.end(e, []),
                                    l = e.selection?.focus ?? n,
                                    { path: r, offset: i } = null == oZ.VW.void(e, { at: l }) ? l : n,
                                    [a] = oZ.VW.node(e, r),
                                    s = oZ.l5.isText(a) ? a.text : "",
                                    u = (0 === i && r[r.length - 1] > 0) || /\S/.test(s.charAt(i - 1)) ? " " : "",
                                    o = /[^\s.,!?;:)]/.test(s.charAt(i)) ? " " : "",
                                    c = null;
                                function d(n) {
                                    oZ.VW.withoutNormalizing(e, () => {
                                        if (null != c) {
                                            for (let t of [...e.children])
                                                e.apply({ type: "remove_node", path: [0], node: t });
                                            t.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                        }
                                        "" !== n && e.apply({ type: "insert_text", path: r, offset: i, text: n });
                                        let l = { path: r, offset: i + Math.max(0, n.length - o.length) };
                                        cs.b.select(e, { anchor: l, focus: l });
                                    });
                                }
                                return (t) => {
                                    let n = "" === t ? "" : `${u}${t}${o}`;
                                    n !== (c ?? "") &&
                                        (null == c
                                            ? ci.o.withSingleEntry(e, () => d(n))
                                            : ci.o.withMergedEntry(e, () => d(n)),
                                        (c = n));
                                };
                            })(t),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new cx({
                                    projectId: n,
                                    onText: e,
                                    onEnd: function (e) {
                                        s(
                                            (function (e) {
                                                switch (e) {
                                                    case "finished":
                                                        return null;
                                                    case "silence":
                                                        return eh.intl.string(em.default["2GdJa/"]);
                                                    case "max_length":
                                                        return eh.intl.string(em.default["+EEe/G"]);
                                                    case "ai_limit":
                                                        return eh.intl.string(em.default.Z0hyNL);
                                                    default:
                                                        return eh.intl.string(em.default.RD6OfA);
                                                }
                                            })(e),
                                        );
                                    },
                                }),
                            };
                        function s(e) {
                            i.current === l && (u(), r("idle"), null != e && (0, g.P0)({ text: e }));
                        }
                        ((i.current = l),
                            r("listening"),
                            (async function () {
                                try {
                                    await (async function () {
                                        if (!(await ct.A.requestPermission(ck.iL.AUDIO))) return void s(null);
                                        if (i.current !== l) return;
                                        let e = await (async function (e) {
                                            let t = (0, lu.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await cj(),
                                                        t = await cy(e);
                                                    if (null != e) return t;
                                                    let n = await cj();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (cw(t), cy(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function u() {
                                                return (cw(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(cb),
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
                                    s(eh.intl.string(em.default.pACKDR));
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
            J = X.confirm;
        o.useEffect(() => {
            _ || J();
        }, [_, J]);
        let et = o.useRef(!1);
        o.useEffect(() => {
            (et.current && !Y && dc(tr.current) && oZ.VW.focus(F), (et.current = Y));
        }, [Y, F]);
        let ei = Y
                ? X.confirm
                : M
                  ? function () {
                        (oH.rL.blur(F), X.start());
                    }
                  : null,
            ea = o.useRef(null);
        o.useEffect(() => C?.(K), [K, C]);
        let es = o.useRef(t);
        o.useLayoutEffect(() => {
            es.current !== t && ((es.current = t), T(!1), ch(F, aT.A.getDraft(t)));
        }, [F, t]);
        let eu = (0, h.bG)([s8.Ay], () => s8.Ay.isSubmitButtonEnabled),
            [eo, ec] = o.useState(!1),
            [ed, ef] = o.useState(!1);
        (o.useEffect(() => {
            i ? ef(!1) : (eo && ef(!0), ec(!1));
        }, [i, eo]),
            o.useEffect(() => {
                if (!ed) return;
                let e = setTimeout(() => ef(!1), da);
                return () => clearTimeout(e);
            }, [ed]));
        let {
                drafts: eg,
                addFiles: ev,
                pasteFiles: eb,
                removeDraft: ej,
                settled: ey,
                takeRefs: ew,
            } = (0, t9.FM)({ projectId: t, surface: "chat", onUploadFile: b }),
            ek = Z.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && H(n);
            }),
            eA = Z.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eI = o.useRef(eA);
        (o.useEffect(() => {
            let e = eI.current;
            ((eI.current = eA), M && null != e && null != eA && eA !== e && oZ.VW.focus(F));
        }, [eA, M, F]),
            o.useEffect(() => {
                M && p > 0 && oZ.VW.focus(F);
            }, [p, M, F]));
        let eC = o.useRef(0),
            [eS, eN] = o.useState(0),
            eE = o.useRef(0),
            e_ = o.useCallback(() => {
                ((eE.current += 1), eN(eE.current));
            }, []),
            eM = o.useCallback(() => eN(0), []),
            eP = (0, t3.Rv)();
        ((0, ep.mL)(t, _ && !eP && !Y, (e) => {
            (W((0, ep.hC)($.current, e)), M)
                ? (cancelAnimationFrame(eC.current),
                  (eC.current = requestAnimationFrame(() => {
                      (oZ.VW.focus(F), (F.selection = cf(F)), F.onChange(), e_());
                  })))
                : e_();
        }),
            o.useEffect(() => () => cancelAnimationFrame(eC.current), []));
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
                ((eR.current = !0), dc(tr.current) && oZ.VW.focus(F));
            });
            return () => cancelAnimationFrame(e);
        }, [_, M, eP, F]);
        let eT = "" !== q.trim() || eg.length > 0 || ek,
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
        let eq = (0, c_.rU)(t),
            [eG, e$] = o.useState(null),
            [eU, ez] = o.useState(0),
            eB = o.useMemo(() => (null != U && M ? (0, cE.OG)(U, U.length) : null), [U, M]),
            eW = eB?.start ?? null;
        o.useEffect(() => {
            null == eW ? e$(null) : (0, c_.IP)(t);
        }, [eW, t]);
        let eK = eW === eG ? null : eB,
            eH = cT(t, eK?.text ?? null),
            eV = cT(t, q.includes("@") ? "" : null, !1),
            eX = o.useMemo(() => (null == eK ? [] : (0, cE.l$)(eH, eq, eK.text)), [eK, eH, eq]),
            eY = eK?.text;
        o.useEffect(() => ez(0), [eY]);
        let eZ = eX.length > 0,
            eJ = Math.min(eU, Math.max(0, eX.length - 1)),
            e0 = o.useId(),
            e1 = o.useCallback(
                (e) => {
                    let t = eX[e];
                    null != eK &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (cs.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                cs.b.insertText(e, `${n} `));
                        })(F, eK.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eX, eK, F],
            ),
            e2 = o.useCallback(() => {
                if (!eL) return;
                let e = (0, cE.wl)(q, eV),
                    n = P ? (0, cS.kn)(e) : e;
                function l() {
                    let e = ew(),
                        l = ek
                            ? (function (e) {
                                  let t = Q(e);
                                  if (null == t || !H(t)) return null;
                                  let n = t.history.present,
                                      l = t.keptStill ?? en(e);
                                  return (
                                      Q(e)?.active === !1
                                          ? er(e)
                                          : ee(e, (e) => ({ ...e, history: O, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              i = arguments.length > 2 ? arguments[2] : void 0,
                                              { nonce: a, messageKey: s } = (0, ex.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (l5.set(s, u),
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
                                                  capture: (t) => (0 === t ? l : en(e)),
                                                  composite: (e) =>
                                                      (async function (e, t) {
                                                          let n = await createImageBitmap(e);
                                                          try {
                                                              let e = { width: n.width, height: n.height },
                                                                  l = nL(e),
                                                                  r = nL(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  nT(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, t6.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, t6.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, ex.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          l8(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (l5.delete(s),
                                                              window.setTimeout(() => {
                                                                  (l8(s, null),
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
                        null == dn && (dn = document.createElement("canvas").getContext("2d"));
                        let u = dn;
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
                    })(du(tr.current), tg.current, (0, cE.Lj)(q));
                    ("" !== a && eF(a), W(""), e$(null));
                }
                null == x || (0, cS.bc)(n) ? l() : x(l);
            }, [eL, ek, t, q, eV, P, s, c, f, x, ew, W]),
            e3 = o.useCallback(
                (e) => {
                    (e.preventDefault(), e2());
                },
                [e2],
            ),
            e4 = o.useCallback(() => {
                null != v && !eo && (ec(!0), v(), M && oZ.VW.focus(F));
            }, [v, eo, M, F]),
            e5 = (i && null != v) || ed,
            e6 = Y || e5,
            e8 = null != S && null != N;
        !(e8 && (!e6 || P)) && R && T(!1);
        let e7 = o.useCallback(
                (e) => {
                    ((0, cS.h0)(t, e), e6 && !e && (T(!1), M && !Y && oZ.VW.focus(F)));
                },
                [t, e6, M, Y, F],
            ),
            e9 = o.useCallback(() => {
                D.current = R;
            }, [R]),
            tt = o.useCallback(
                (e) => {
                    let n = D.current;
                    ((D.current = null), e8) ? T(!(0 !== e.detail && null != n ? n : R)) : (0, cS.h0)(t, !1);
                },
                [e8, t, R],
            ),
            tn = o.useCallback(
                (e) => {
                    if (eZ && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eX.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), ez((eJ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), e1(eJ));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), e$(eK?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && Q(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), el(t));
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
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), e2());
                },
                [e2, j, eZ, eX.length, eJ, e1, eK, t, c, f],
            ),
            tl = o.useCallback(
                (e) => {
                    M && eb(e);
                },
                [M, eb],
            );
        (0, oJ.Vo)({
            event: eQ.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return tl(t);
            },
        });
        let tr = o.useRef(null),
            ti = o.useCallback(() => {
                let e = $.current;
                w?.((0, cE.Lj)(e), () => {
                    $.current !== e || et.current || W("");
                });
            }, [w, W]),
            [ta, tu] = o.useState(0),
            [to, td] = o.useState(!1);
        o.useEffect(() => {
            if (0 === q.length) return void td(!1);
            let e = du(tr.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && tu(t);
            }
            td(!0);
            let t = setTimeout(() => td(!1), di);
            return () => clearTimeout(t);
        }, [q]);
        let tf = o.useMemo(() => ({ "--custom-glow-x": `${ta}px` }), [ta]),
            tm = to ? ` ${de.EB}` : "",
            th = a
                ? eh.intl.string(em.default.qqlUiW)
                : r
                  ? eh.intl.string(em.default.Z0hyNL)
                  : M || l
                    ? ek
                        ? eh.intl.string(em.default["6rXxwa"])
                        : I
                          ? eh.intl.string(em.default.VxH5vv)
                          : P
                            ? eh.intl.string(em.default["0/ll2Z"])
                            : A
                              ? eh.intl.string(em.default.IevBEw)
                              : eh.intl.string(i ? em.default["0BJa/0"] : em.default.TEeU7z)
                    : eh.intl.string(em.default.zZ9NgM),
            tg = o.useRef(0),
            tp = o.useRef(null),
            tx = o.useCallback((e) => {
                if ((tp.current?.disconnect(), null == e)) return;
                tg.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    tg.current = e.clientWidth;
                });
                (t.observe(e), (tp.current = t));
            }, []),
            tv = o.useId(),
            tb = o.useId(),
            tj = eD ?? th,
            ty = "" === q && "" !== tj;
        return (0, u.jsxs)("form", {
            onSubmit: e3,
            onFocus: () => ea.current?.bumpDispatchPriority(),
            className: de.DA,
            children: [
                (0, u.jsx)(oJ.Ah, {
                    ref: ea,
                    children: (0, u.jsx)(oJ.EG, { event: eQ.jej.RECORD_VOICE_MESSAGE, handler: V && _ ? ei : null }),
                }),
                eZ
                    ? (0, u.jsx)(cV, {
                          id: e0,
                          projectId: t,
                          suggestions: eX,
                          selectedIndex: eJ,
                          onHover: ez,
                          onSelect: e1,
                      })
                    : null,
                E.length > 0 ? (0, u.jsx)(cJ, { projectId: t, queued: E }) : null,
                null != c && null != f
                    ? (0, u.jsx)(c7, { replyingTo: c, onCancel: f, onJumpTo: m, attachedBelow: E.length > 0 })
                    : null,
                (0, u.jsx)(cU, { projectId: t, disabled: !M, attachedBelow: E.length > 0 || (null != c && null != f) }),
                eg.length > 0 || ek
                    ? (0, u.jsxs)("div", {
                          className: de.lN,
                          children: [
                              eg.map((e) => (0, u.jsx)(t9.Nl, { draft: e, drafts: eg, onRemove: ej }, e.localId)),
                              ek ? (0, u.jsx)(o2, { projectId: t }) : null,
                          ],
                      })
                    : null,
                eS > 0
                    ? (0, u.jsx)("span", {
                          className: de.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(cA.A, { onDone: eM }, eS),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${de.wg} ${de.LP}${tm}`, style: tf, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${de.wg} ${de.L3}${tm}`, style: tf, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: de.VA,
                    ref: tr,
                    children: [
                        (0, u.jsx)(cz.A, {
                            navId: "conjure-composer-attach",
                            disabled: !M || Y,
                            buttonClassName: `${de.Y0} ${de.nu}`,
                            iconClassName: de.Qu,
                            onAddFiles: ev,
                            onImport: y,
                            onSendToOtherProjects: null != w ? ti : void 0,
                        }),
                        P
                            ? (0, u.jsx)(tc.m, {
                                  text: eh.intl.string(em.default["5GI2Z0"]),
                                  shouldShow: !R,
                                  ariaHidden: !0,
                                  children: (0, u.jsx)(ts.D, {
                                      innerRef: L,
                                      className: de.SC,
                                      onMouseDown: e9,
                                      onClick: tt,
                                      "aria-label": eh.intl.string(em.default["Qcs+fU"]),
                                      "aria-haspopup": e8 ? "dialog" : void 0,
                                      "aria-expanded": e8 ? R : void 0,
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
                            className: de.$b,
                            children: [
                                ty
                                    ? (0, u.jsx)("div", {
                                          ref: tx,
                                          className: de.ar,
                                          "aria-hidden": "true",
                                          children: (0, u.jsx)(
                                              dl,
                                              { text: tj, typed: null != eD, onBlur: eO },
                                              _ ? "visible" : "hidden",
                                          ),
                                      })
                                    : null,
                                (0, u.jsx)(te.A, { id: tb, children: eh.intl.string(em.default.ldNl9x) }),
                                (0, u.jsx)(a_.Fu.Provider, {
                                    value: t,
                                    children: (0, u.jsx)(oY.A, {
                                        editor: F,
                                        containerClassName: d()(de.sq, dt.dv),
                                        className: de.jp,
                                        readOnly: !M || Y,
                                        canFocus: M && !Y,
                                        onChange: B,
                                        onBlur: () => z(null),
                                        onKeyDown: tn,
                                        onPaste: tl,
                                        renderExtraElement: cg,
                                        "aria-labelledby": tb,
                                        "aria-describedby": ty ? tv : void 0,
                                        "aria-autocomplete": "list",
                                        "aria-haspopup": "listbox",
                                        "aria-expanded": eZ,
                                        "aria-controls": eZ ? e0 : void 0,
                                        "aria-activedescendant": eZ ? ((0, cB.aI)(eJ) ?? void 0) : void 0,
                                    }),
                                }),
                                ty ? (0, u.jsx)(te.A, { id: tv, children: th }) : null,
                            ],
                        }),
                        (0, u.jsxs)("div", {
                            className: de.Sz,
                            onMouseDown: e5 ? ds : void 0,
                            children: [
                                V && !Y ? (0, u.jsx)(o9, { className: de.Y0, disabled: !M, onClick: X.start }) : null,
                                Y
                                    ? (0, u.jsx)(ce, { dictation: X })
                                    : e5
                                      ? (0, u.jsx)(tc.m, {
                                            text: eh.intl.string(em.default.wiguT0),
                                            ariaHidden: !0,
                                            children: (0, u.jsx)("button", {
                                                type: "button",
                                                className: `${de.Y0} ${de.$E} ${de.PG}`,
                                                disabled: eo || !i,
                                                onClick: e4,
                                                "aria-label": eh.intl.string(em.default.wiguT0),
                                                children: (0, u.jsx)(aD.StopIcon, {
                                                    size: "custom",
                                                    width: 20,
                                                    height: 20,
                                                    color: "currentColor",
                                                }),
                                            }),
                                        })
                                      : e8
                                        ? (0, u.jsx)(cI.A, {
                                              settings: S.tierSettings,
                                              tiers: S.tiers,
                                              choices: S.choices,
                                              disabled: !M,
                                              onChange: N,
                                              collaboratorChatEnabled: P,
                                              onCollaboratorChatChange: e7,
                                              open: R,
                                              onOpenChange: T,
                                              className: `${de.Y0} ${de.$E}`,
                                              icon: (0, u.jsx)(oX.FiltersHorizontalIcon, {
                                                  size: "custom",
                                                  width: 20,
                                                  height: 20,
                                                  color: "currentColor",
                                              }),
                                          })
                                        : null,
                                e6 && e8 && P
                                    ? (0, u.jsx)(cI.A, {
                                          settings: S.tierSettings,
                                          tiers: S.tiers,
                                          choices: S.choices,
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
                                  className: de.fF,
                                  children: (0, u.jsx)(c9.A, { type: "submit", shape: "square", disabled: !eL }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    di = 1500,
    da = 1e3;
function ds(e) {
    e.preventDefault();
}
function du(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
function dc(e) {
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
var dd = n(560652),
    df = n(772461),
    dm = n(825484);
function dh(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(rg.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eh.intl.string(em.default.W4DsVo),
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eh.intl.string(em.default.W4DsVo),
            }),
            (0, u.jsx)(k.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eh.intl.format(em.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eh.intl.format(em.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, u.jsxs)(dm.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "primary",
                        onClick: () => (0, df.kA)(t, l, "once"),
                        text: eh.intl.string(em.default.B05C3K),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, df.kA)(t, l, "always"),
                        text: eh.intl.string(em.default["rGv+om"]),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, df.kA)(t, l, "deny"),
                        text: eh.intl.string(em.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var dg = n(986109);
let dp = o.createContext(null);
function dx(e) {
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
        f = o.useContext(dp),
        [m, h] = o.useState(() => s8.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
        g = o.useCallback((e) => {
            e.target === e.currentTarget && h(!0);
        }, []);
    return (0, u.jsx)("li", {
        onContextMenu: c,
        onAnimationEnd: m ? void 0 : g,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: d()(dg.xk, { [dg.g5]: m, [dg.Qo]: i, [dg.jL]: a, [dg.q3]: s }),
        children: n,
    });
}
function dv(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function db(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != dv(e) || r);
}
var dj = n(506774);
let dy = "conjureTipDismissals",
    dw = new Set(),
    dk = new Set(),
    dA = 0;
function dI() {
    let e = dj.w.get(dy);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function dC(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return dw.has(((n = e.id), `${t}:${n}`));
        case "app":
            return dI().app[t]?.includes(e.id) === !0;
        case "forever":
            return dI().forever.includes(e.id);
    }
}
function dS(e, t) {
    if (null == e.dismissal || dC(e, t)) return;
    let n = dI();
    switch (e.dismissal) {
        case "session":
            var l;
            dw.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            dj.w.set(dy, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            dj.w.set(dy, { ...n, forever: [...n.forever, e.id] });
    }
    (dA++, dk.forEach((e) => e()));
}
function dN(e) {
    return (dk.add(e), () => dk.delete(e));
}
let dE = {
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
            if (!t || n || r || i || a || db(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    d_ = new Map(),
    dM = "live_behind";
var dP = n(880084),
    dR = n(722268);
function dT(e, t, n) {
    let l = o.useMemo(() => aa(t), [t]),
        { saved: r, canceled: i, superseded: a } = av(e, l, n),
        s = (0, h.bG)(
            [ar.A],
            () => {
                let t = ar.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : aj({ kind: "settings", request: l, askId: n, saved: r, canceled: i, superseded: a }, t).status;
            },
            [l, n, e, r, i, a],
        );
    return o.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var dL = n(985751);
function dD(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function dF(e) {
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
function dO(e) {
    return dF(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let dq = [6e4, 9e4, 12e4];
var dG = n(292771);
function d$(e) {
    let { presentation: t, render: n } = e,
        l = (0, h.bG)([s8.Ay], () => s8.Ay.useReducedMotion),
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
        m = o.useRef(a);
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
            h =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((c.current = h), (f.current = d));
        let g = m.current !== a;
        if (((m.current = a), !g || l || null == o || null == u || null == i || null == h)) return;
        let p = u.width / Math.max(1, h.width);
        (i.animate(
            [
                {
                    transform: `translate(${u.left - h.left}px, ${u.top - h.top}px) scale(${p})`,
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
    let g = r.some((e) => e.leaving);
    return (
        o.useEffect(() => {
            if (!g) return;
            let e = setTimeout(() => i((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [g, r]),
        (0, u.jsx)("div", {
            ref: s,
            className: dG.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(dG.qd, e.leaving ? dG.dv : dG.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var dU = n(247171);
function dz(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(dU.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(dU.gutter, dU[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: dU.content, children: i }),
        ],
    });
}
var dB = n(830205);
function dW(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dz, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: dB.aK,
        children: (0, u.jsxs)("div", {
            className: dB.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: dB.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)("div", {
                          className: dB.X8,
                          children: (0, u.jsx)(tc.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(td.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: nB.XSmallIcon,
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
function dK(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = o.useRef(!1),
        a = o.useRef(!1);
    if (null == n || null == r) return null;
    let s = "allow" === r ? (l ?? n) : n,
        c = (0, eY.PR)(s),
        d = c.join(", "),
        f = c.length,
        m = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, eY.Zu)(await (0, tR.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, eY.PR)(n)),
                            r = (0, eY.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, ex.dv)(
                                e,
                                eh.intl.formatToPlainString(em.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, g.P0)({ text: eh.intl.string(em.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    i.current = !1;
                }
            }
        },
        h = () => {
            !a.current &&
                ((a.current = !0),
                (0, ex.dv)(
                    t,
                    eh.intl.formatToPlainString(em.default.tPn7DK, { permissions: (0, eY.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(dW, {
        icon: uL.ShieldIcon,
        children:
            "turned_off" === r
                ? eh.intl.format(em.default["R/h9HT"], { permissions: d, count: f, onRemove: h })
                : "remove" === r
                  ? eh.intl.format(em.default.SKdPYf, { permissions: d, count: f, onRemove: h })
                  : "allow_or_remove" === r
                    ? eh.intl.format(em.default.cfst54, { permissions: d, onAllow: m, onRemove: h })
                    : eh.intl.format(em.default.wROpSg, { permissions: d, onAllow: m }),
    });
}
var dH = n(443865),
    dV = n(716502);
function dX(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dz, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: dV.Nr,
        children: (0, u.jsxs)("section", {
            className: dV.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: dV.X8,
                          children: (0, u.jsx)(tc.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(td.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: nB.XSmallIcon,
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
function dY(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: dV.DD,
        children: t,
    });
}
function dZ(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: dV.rf,
        children: t,
    });
}
function dJ(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: dV.o1, children: t });
}
let dQ = {
    ...dE,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(dX, {
            icon: dH.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(dY, { children: eh.intl.string(em.default.OJlbhX) }),
                (0, u.jsx)(dZ, { children: eh.intl.string(em.default["3vJBni"]) }),
                (0, u.jsx)(dJ, {
                    children: (0, u.jsx)(b.$, {
                        variant: "primary",
                        size: "sm",
                        text: eh.intl.string(em.default["U/bLzU"]),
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
var d0 = n(95635);
function d1(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, on.A)(t, n);
    return (0, u.jsx)(dW, {
        icon: d0.UploadIcon,
        onDismiss: l,
        children: eh.intl.format(em.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let d2 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && db(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(dK, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: dv(n),
                copy: (function (e) {
                    if (!db(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = dv(e);
                    return null != t && null != n && r7.aI(r7.iu(t), r7.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || r7.aI(r7.iu(l), r7.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: dM,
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
                (null != n.publishCta && oe(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(dM)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(d1, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    dQ,
];
var d3 = n(817921);
function d4(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, eZ.Ay)(e),
                        s = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()?.id),
                        u = t.at(-1),
                        c = null != u ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null,
                        d = (0, dR.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        m = Math.max((0, dL.r)(c, r), (0, dL.r)(f, r)),
                        g = null != (0, i2.pL)(e),
                        p = (0, dR.$p)(e),
                        x = (0, h.bG)(
                            [tG.A],
                            () => tG.A.isProjectPublishing(e) || tG.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, h.bG)(
                            [tG.A],
                            () => {
                                let t = tG.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, t$.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, h.yK)(
                            [eX.Ay, dP.Ay],
                            () => {
                                if (eX.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, eY.Zu)(eX.Ay.getIntegrationStatus(e)),
                                    n = dP.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, eY.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = o.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || dD(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nV.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!dD(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nV.BL)(n)) return n;
                                    if (!(0, nV.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != i0(t),
                        A = null == w || dO(w) ? null : w,
                        I = null == w || dF(w) || k ? null : w,
                        C = u?.projectEvent?.type === "remixed" ? u.projectEvent : null,
                        S = dT(e, C, u?.id),
                        N = C?.settings_keys?.length ?? 0,
                        E = (0, h.bG)([ar.A], () => N > 0 && null == ar.A.getSettings(e), [N, e]),
                        _ = (0, df.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nV.Ji)(t)) || !!(0, nV.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !dO(w)) &&
                            !k &&
                            S?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != c ? Math.max(0, m - c) : 0,
                        quietMs: null != f ? Math.max(0, m - f) : 0,
                        justRemixed: null != C,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = d_.get(`${e}:${n}`);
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
                        isDismissed: (t) => dC(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, dq);
            (o.useSyncExternalStore(dN, () => dA),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && dS(dE, t);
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
                                d_.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => dS(e.tip, t) : void 0 },
                }))
            );
        })(d2, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(dx, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: d3.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(d$, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let d5 = /^m\d+$/;
function d6(e) {
    return !d5.test(e) && !e.startsWith("optimistic:");
}
function d8(e) {
    return (
        !0 === e.interrupted ||
        !0 === e.continued ||
        ("side_reply" === e.kind && !e.id.startsWith("at:")) ||
        "publish_notice" === e.kind ||
        ("project_event" === e.kind &&
            (e.projectEvent?.type !== "upstream_update_notice" || !0 === e.projectEvent.auto_applied))
    );
}
function d7(e) {
    return "assistant" !== e.role || !0 === e.continued || null == e.turn_id || e.id.startsWith("turn:")
        ? e.id
        : `turn:${e.turn_id}`;
}
function d9(e, t) {
    if (d8(e) || !d6(d7(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, nV.BL)(e) &&
              ("" !== n ||
                  null != e.proposal ||
                  (null != e.attachments && e.attachments.length > 0) ||
                  (e.projectEvent?.type === "upstream_update_notice" && !0 !== e.projectEvent.auto_applied));
}
function fe(e, t) {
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
                              ? eh.intl.formatToPlainString(em.default["uYy/XJ"], { source: t })
                              : eh.intl.string(em.default.wut0GX);
                      }
                  })(e)
                : void 0;
    return {
        id: d7(e),
        role: e.role,
        content: n,
        ...("user" === e.role && null != e.user_id ? { userId: e.user_id } : {}),
        createdAt: e.created_at,
        ...(null != l ? { previewFallback: l } : {}),
    };
}
var ft = n(52133),
    fn = n(899434);
function fl(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eh.intl.format(n ? em.default.esEGL5 : em.default["XrN+Bg"], {
                onOpen: () => (0, fn.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var fr = n(521277);
function fi(e) {
    return (0, h.bG)([eX.Ay, sZ.A], () => {
        let t = eX.Ay.getProject(e);
        return null == t ? "" : (sZ.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var fa = n(951465),
    fs = n(369455);
function fu(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = fi(a),
        c =
            null ==
            (i = (0, h.bG)([eX.Ay, eH.A], () => {
                let e = eX.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (eH.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, h.cf)([eX.Ay, tG.A, eH.A, eV.A], () => {
            let e = eX.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eO.q7.AUTOMOD) === !0 ||
                    tG.A.getPublishStatus(a)?.surface === "automod",
                n = eH.A.getGuild(e.guild_id),
                l = null != n && eV.A.can(eQ.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, u.jsxs)(k.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eh.intl.format(
                ((t = s),
                (n = c?.name ?? null),
                (l = d.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? em.default.ESu5eZ
                        : em.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? em.default.ZnQW4S
                          : em.default.ev23Cw
                      : t.update
                        ? r
                            ? em.default["LuS8a/"]
                            : em.default.gQzuLC
                        : l
                          ? em.default.KORRGl
                          : r
                            ? em.default["/npn7F"]
                            : em.default.MOrR29),
                {
                    name: o,
                    server: c?.name ?? "",
                    onOpenServer: () => {
                        null != c && (0, fn.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(fl, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(fo, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function fo(e) {
    let { projectId: t, notice: n } = e,
        l = (0, fr.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eh.intl.format(em.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    ts.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: fs.Z,
                                        onClick: () => (0, fr.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eh.intl.format(em.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, fr.tA)(t, l);
                                null != e && (0, fa.A)(e);
                            },
                        }),
              ],
          });
}
var fc = n(505527),
    fd = n(367790),
    ff = n(354777),
    fm = n(491182),
    fh = n(74096),
    fg = n(549587),
    fp = n(448368),
    fx = n(21299),
    fv = n(538355),
    fb = n(715628),
    fj = n(752636),
    fy = n(9842),
    fw = n(589022),
    fk = n(967198),
    fA = n(531685),
    fI = n(863071),
    fC = n(943444);
let fS = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    fN =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function fE(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function f_(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function fM(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = f_(e, t),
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
    if (fE(r) && fE(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && fE(f_(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function fP(e, t) {
    let { streaming: n } = t,
        l = (0, h.bG)([s8.Ay], () => s8.Ay.useReducedMotion),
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
                      for (; i > 0 && fM(t, i);) i--;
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
                                        for (; l > t + 1 && n - l < 12 && fS.has(e.charAt(l - 1));) l--;
                                        return fS.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var u = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    fN.lastIndex = 0;
                                    let a = fN.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = fN.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let o = u;
                                for (; o < t.length && o - u < 32 && fM(t, o);) o++;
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
    let m = Math.min(s.length, e.length);
    return { text: m >= e.length ? e : e.slice(0, m), revealing: r && m < e.length };
}
var fR = n(890377),
    fT = n(92446),
    fL = n(957565),
    fD = n(180227);
function fF(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(fD.QE, { [fD.Rn]: t }),
              children: (0, u.jsx)(le.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          le.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function fO(e) {
    return null == e
        ? []
        : [{ id: "reply", label: eh.intl.string(eh.t["5IEsGx"]), icon: uv.ArrowAngleLeftUpIcon, onClick: e }];
}
function fq(e) {
    return fL.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eh.intl.string(eh.t.JrGD7E),
                  icon: n8.CopyIcon,
                  onClick: () => (0, fL.C)((0, fI.ON)(e)),
              },
          ]
        : [];
}
function fG(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eh.intl.string(em.default.CXtLD2),
                          tooltip: eh.intl.string(em.default.DOb1HM),
                          icon: fR.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eh.intl.string(em.default.urZwpN),
                          icon: nB.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(fF, { groupStart: n, actions: [...i, ...fO(r), ...fq(t)] });
}
function f$(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eh.intl.string(em.default.H8Jfhu), icon: nu.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: fT.BugIcon, onClick: i }];
    return (0, u.jsx)(fF, { groupStart: n, actions: [...fO(l), ...a, ...fq(t), ...s] });
}
var fU = n(767059);
let fz = (0, s0.createChannelRecord)({ id: "conjure-builder", type: eQ.rbe.DM }),
    fB = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    fW = { ...fB, id: "0" };
function fK(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(fD.Yq, { [fD.x1]: t }), children: e });
}
function fH(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let fV = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function fX(e, t, n) {
    let l = o.useMemo(() => (0, a_.aW)(e.content) || (0, fI.mU)(e.content) || (0, fC.qG)(e.content), [e.content]),
        { content: r } = (0, fv.A)(l ? null : e, fV),
        i = o.useMemo(() => (l ? (0, ff.z2)(oz.U, e, fV).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: fz, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(fh.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, fb.A)(a, i);
}
function fY(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, fx.m)(e, null, t.usernameProfile, l),
        a = (0, fx.Jo)(t.avatarProfile, l),
        s = (0, h.bG)([fk.A], () => fk.A.getGuildId()),
        c = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = lN.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(fw.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let fZ = { formatInline: !0, allowGameMentions: !0 };
function fJ(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = o.useMemo(() => "" !== n.content && ((0, a_.aW)(n.content) || (0, fI.mU)(n.content)), [n.content]),
        { content: s } = (0, fv.A)(a ? null : n, fZ),
        c = o.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, ff.z2)(oz.U, n, fZ).content : s;
            return null == r
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: fD.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fD.Rj,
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
        { isReplyAuthorBlocked: d, isReplyAuthorIgnored: f } = (0, h.cf)(
            [rA.A],
            () => ({
                isReplyAuthorBlocked: !l && rA.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && rA.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        m = o.useMemo(() => (0, uy.FT)(null, null), []),
        g = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        p = (0, uy.X4)(l ? null : n),
        x = (0, uy.X4)(t),
        v = fY(n),
        b = (0, u.jsx)(fp.A, {
            repliedAuthor: l ? g : p,
            baseAuthor: x,
            baseMessage: t,
            channel: fz,
            referencedMessage: { state: fy.a.LOADED, message: n },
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
              className: fD.UP,
              children: [b, (0, u.jsx)("img", { className: fD._E, src: fU, alt: "" })],
          })
        : b;
}
function fQ(e) {
    let t = e?.role === "assistant",
        n = (0, cR.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : c6(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, sQ.Ay)({ channelId: fz.id, content: i, author: t ? fW : n });
            return (0, sJ.rh)({ ...a, id: e.id, timestamp: fH(e.createdAt, a.timestamp), state: eQ.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function f0(e) {
    let { message: t, author: n } = e,
        l = fY(t);
    return (0, u.jsx)(fg.Ay, {
        message: t,
        channel: fz,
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
function f1(e) {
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
        f = (0, cR.vm)(l),
        m = o.useMemo(() => (0, uy.FT)(f, null), [f]),
        { referenced: h, selected: g, isAssistantTarget: p } = fQ(a),
        x = o.useMemo(() => c6(t), [t]),
        v = x?.body ?? t,
        b = (0, cE.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: fz.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, sQ.Ay)({ channelId: fz.id, content: v, author: f });
            return (0, sJ.rh)({
                ...e,
                timestamp: fH(n, e.timestamp),
                state: eQ.cmJ.SENT,
                ...(null != j ? { type: eQ.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, u.jsx)(
              f2,
              {
                  message: y,
                  author: m,
                  content: v,
                  selected: x?.label,
                  referenced: h,
                  replySelected: g,
                  isAssistantReplyTarget: p,
                  onJumpToReplied: s,
                  accessories: r,
                  groupStart: i,
                  onQueuedAction: c,
                  onReply: d,
              },
              b,
          );
}
function f2(e) {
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
        h = fX(t, l);
    return (0, u.jsx)(fm.A, {
        className: fD.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, u.jsx)(fJ, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: o,
                  }),
        childrenHeader: d || null != i ? (0, u.jsx)(f0, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, u.jsxs)("div", {
                      className: fD.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: fD.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fD.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: fD.WO, children: h }),
                      ],
                  }),
        childrenAccessories: fK(c, "" !== l),
        childrenButtons: (0, u.jsx)(fG, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function f3(e) {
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
        { text: d, revealing: f } = fP(t, { streaming: (0, h.bG)([fA.A], () => s && fA.A.isFocused(), [s]) }),
        m = o.useMemo(() => (0, uy.FT)(null, null), []),
        g = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        { referenced: p, selected: x, isAssistantTarget: v } = fQ(r),
        b = o.useMemo(() => (null == r ? void 0 : { channel_id: fz.id, message_id: r.id }), [r]),
        [j] = o.useState(() => (0, sQ.Ay)({ channelId: fz.id, content: "", author: fB })),
        y = o.useMemo(
            () =>
                (0, sJ.rh)({
                    ...j,
                    timestamp: fH(n, j.timestamp),
                    state: eQ.cmJ.SENT,
                    ...(null != b ? { type: eQ.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = o.useMemo(() => y.set("content", d), [y, d]),
        k = o.useMemo(
            () => (0, fj.A)({ message: y, channel: fz, author: g, guildId: void 0, isGroupStart: a }),
            [y, g, a],
        ),
        A = fX(w, d, fD.OS);
    return (0, u.jsxs)("div", {
        className: fD.$4,
        "data-replying": null != p ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(fm.A, {
                className: fD.yE,
                author: g,
                childrenRepliedMessage:
                    null == p
                        ? null
                        : (0, u.jsx)(fJ, {
                              baseMessage: y,
                              referenced: p,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: fK(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: fD.st, src: fU, alt: "" }) : null,
        ],
    });
}
var f4 = n(981879);
function f5(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, sJ.rh)(
                    { ...(0, sQ.Ay)({ channelId: fz.id, content: "" }), id: `conjure:${t}`, state: eQ.cmJ.SENT },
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
                (rl.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: fz.id,
                    messageId: l.id,
                    users: [fB],
                    emoji: e,
                    reactionType: fc.v6.NORMAL,
                }),
                    rl.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: fz.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: fc.v6.NORMAL,
                    }));
            }
            return (
                t(),
                rl.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    rl.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: f4.H,
            children: (0, u.jsx)(fd.A, {
                message: l,
                channel: fz,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var f6 = n(990779),
    f8 = n(155899);
function f7(e) {
    let { onSelect: t, onClose: n = tu.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(ta.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(ta.Dr, {
                          id: "reply",
                          label: eh.intl.string(eh.t["5IEsGx"]),
                          icon: uv.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(ta.Dr, {
                          id: "restore-version",
                          label: eh.intl.string(em.default.H8Jfhu),
                          icon: nu.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(ta.Dr, { id: "view-trace", label: "View Trace", icon: fT.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function f9(e) {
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
            secretRequestStatus: m,
            isNewest: g = !1,
            onPickIdea: p,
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
        w = null != y && null != v ? () => me(y, v) : void 0,
        k =
            ((t =
                ek() && "assistant" === j.role && (0, nV.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, h.bG)(
                [f6.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : f6.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((ej = { projectId: e, traceId: t }), [...eb])) n(e);
                      })(l, k)
                : void 0,
        I = null != o && d9(j, n.content) ? () => o(fe(j, "" !== n.content ? n.content : void 0)) : void 0,
        C = d7(j),
        S = a?.id ?? j.in_reply_to,
        N = j.restoreProposal;
    return (0, u.jsx)(dx, {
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
                          void (0, tu.jA)(t, (e) =>
                              (0, u.jsx)(f7, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, u.jsx)(f3, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(f$, {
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
            accessories: (0, u.jsx)(oK, {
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
                secretRequestStatus: m,
                settingsRequest: n.active ? void 0 : j.settingsRequest,
                settingsAskId: j.id,
                publishCta: n.active ? null : j.publishCta,
                onPickIdea: p,
                onApprovePlan: x,
                restoreProposal: N,
                publishScheduleProposal: j.publishScheduleProposal,
                publishScheduleProposalCurrent: g,
                serverChange: n.active ? void 0 : j.serverChange,
                serverChangeCurrent: g,
                discordAccessRequest: n.active ? void 0 : j.discordAccessRequest,
                discordAccessRequestCurrent: g,
                onCardReply: b,
                onRestoreProposal:
                    null != N && null != v && g
                        ? () =>
                              me(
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
function me(e, t) {
    (0, f8.F)({ onConfirm: () => t(e) });
}
var mt = n(288539),
    mn = n(677683),
    ml = n(677690),
    mr = n(159711);
function mi(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, h.bG)([mn.A], () => mn.A.getOutcome(l))),
            (n = (0, h.bG)(
                [rk.A, lN.default, rA.A],
                () => {
                    let e = t?.status === "pinned" ? rk.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, rw.m1)(e, lN.default, rA.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eh.intl.string(em.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(lH, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: mr.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eh.intl.formatToPlainString(em.default.gKe6Lw, { channelName: i ?? "" })
                          : eh.intl.string(em.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(lH, { title: a, children: (0, u.jsx)(ma, { projectId: l }) });
}
function ma(e) {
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
            let n = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, h.yK)(
                        [ie.A, eV.A],
                        () =>
                            null == t
                                ? []
                                : ie.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === eQ.rbe.GUILD_VOICE && eV.A.can(eQ.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, i] = o.useState(null),
                [a, s] = o.useState(!1),
                [u, c] = o.useState(!1),
                d = l.find((e) => e.id === r) ?? null,
                f = n?.application_id,
                m = o.useCallback(async () => {
                    if (null == d || null == f) return;
                    (s(!0), c(!1));
                    let t = await (0, ml.pk)(d.id, f);
                    (s(!1), t ? (0, ml.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                g = o.useCallback(() => (0, ml.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: d,
                setPicked: i,
                pinning: a,
                failed: u,
                pin: m,
                skip: g,
            };
        })(t),
        f = (0, r4.A)(n, "voice"),
        m = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: mr.r,
        children: (0, u.jsxs)(rg.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eh.intl.string(em.default["1vVBAw"]),
                }),
                m.length > 0
                    ? (0, u.jsx)(rm.Z, {
                          selectionMode: "single",
                          label: eh.intl.string(em.default.peOi1H),
                          placeholder: eh.intl.string(em.default["9+dfPT"]),
                          options: m,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => i(e),
                          errorMessage: s ? eh.intl.string(em.default.d7EeAm) : void 0,
                          disabled: a,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eh.intl.string(em.default.JVUsIY),
                      }),
                (0, u.jsxs)("div", {
                    className: mr.o,
                    children: [
                        (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.Iw0l8o),
                            disabled: a,
                            onClick: d,
                        }),
                        m.length > 0
                            ? (0, u.jsx)(b.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eh.intl.string(em.default.FYI3qr),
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
var ms = n(504972);
function mu(e, t, n) {
    return (0, u.jsx)(mt.A, { userId: e, content: `@${t}` }, n);
}
function mo(e) {
    let { items: t } = e;
    return (0, u.jsx)("ul", {
        className: ms.e,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: ms.y,
                    children: (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: e }),
                },
                t,
            ),
        ),
    });
}
function mc(e) {
    var t;
    let { projectId: n, askId: l, event: r, canSend: i = !1 } = e,
        a = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, cR.Y_)(l);
            }, [l]);
            let r = (0, h.bG)([lN.default], () => (null == l ? null : lN.default.getUser(l)), [l]),
                i = (0, lE.tx)(r),
                a = fi(e),
                s =
                    (0, h.bG)([eH.A], () => (null == t.guild_id ? null : eH.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eh.intl.string(em.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, h.bG)([eH.A], () => (null == u ? null : eH.A.getGuild(u)?.name), [u]),
                d = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != u) {
                        let e = c ?? t.moved_to_guild_name ?? eh.intl.string(em.default.R1tPlP);
                        return null == d
                            ? eh.intl.format(em.default.NVM0sD, { app: a, server: s, newServer: e })
                            : eh.intl.format(em.default["/hlliy"], { app: a, server: s, newServer: e, ...d });
                    }
                    return null == d
                        ? eh.intl.format(em.default.Lwsrhg, { app: a, server: s })
                        : eh.intl.format(em.default.qqePfT, { app: a, server: s, ...d });
                case "bot_removed":
                    return null == d
                        ? eh.intl.format(em.default.mT7EQG, { app: a, server: s })
                        : eh.intl.format(em.default["lA/crI"], { app: a, server: s, ...d });
                case "preview_bot_removed":
                    return null == d
                        ? eh.intl.format(em.default["4LVIeo"], { app: a, server: s })
                        : eh.intl.format(em.default.YJOV6D, { app: a, server: s, ...d });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == d
                        ? eh.intl.format(em.default["4VQfid"], { channel: e, server: s })
                        : eh.intl.format(em.default.RlMIJN, { channel: e, server: s, ...d });
                }
                case "remixed":
                    if ("personal_to_server" === t.conversion)
                        return eh.intl.format(em.default.JWCfwt, { source: t.source_name });
                    if ("server_to_personal" === t.conversion)
                        return eh.intl.format(em.default.sdBqx4, { source: t.source_name });
                    return eh.intl.format(em.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eh.intl.string(em.default.UGAfl9);
                case "upstream_update_notice":
                    if (!0 === t.auto_applied)
                        return null != t.source_name
                            ? eh.intl.format(em.default.q2etFp, { source: t.source_name })
                            : eh.intl.string(em.default["ra+sQs"]);
                    return null != t.source_name
                        ? eh.intl.format(em.default["NJZ6X+"], { source: t.source_name })
                        : eh.intl.string(em.default.BEgrH8);
                case "staff_notice":
                    return t.message;
            }
        })(n, r, mu),
        s = dT(n, r, l),
        c = (0, h.bG)([iD.A], () => null != iD.A.getCopy(n), [n]),
        d = o.useCallback(() => {
            (0, ex.dv)(n, eh.intl.string(em.default.IzTY5k), void 0, { inReplyTo: l });
        }, [l, n]);
    if ("voice_channel_pin" === r.type) return (0, u.jsx)(mi, { projectId: n });
    if ("upstream_update_notice" === r.type)
        return (0, u.jsxs)(rg.B, {
            gap: 8,
            align: "start",
            children: [
                (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                (0, u.jsx)(mo, { items: r.summary }),
                !0 === r.auto_applied
                    ? null
                    : (0, u.jsx)(b.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eh.intl.string(em.default.jNjtpQ),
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
                              eh.intl.format(em.default.YNr0YO, {}),
                              eh.intl.format(em.default["9BOi1s"], {}),
                              eh.intl.format(em.default.BjYCsY, {}),
                          ]
                        : [eh.intl.format(em.default.s8PIYh, {}), eh.intl.format(em.default.TQN0MY, {})])
                : [],
        m =
            "remixed" === r.type && f.length > 0
                ? (0, u.jsxs)(rg.B, {
                      gap: 8,
                      children: [
                          (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                          (0, u.jsx)(mo, { items: f }),
                      ],
                  })
                : (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a });
    return null == s
        ? m
        : (0, u.jsxs)(rg.B, {
              gap: 8,
              children: [m, (0, u.jsx)(oU, { projectId: n, kind: "settings", request: s.request, askId: l })],
          });
}
let md = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                o = n.message,
                c =
                    ((t = "user" === n.kind ? o.id : null),
                    l6.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, a_.DW)(o.attachments, o.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = o.in_reply_to,
                        f = null != s.onReply && d9(o) ? () => s.onReply?.(fe(o)) : void 0;
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: o.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f1, {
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
                                              null != t ? (0, u.jsx)(ly, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, u.jsx)(o3, { send: c }) : null,
                                              null != o.agentReaction
                                                  ? (0, u.jsx)(f5, { messageId: o.id, reaction: o.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: aP(l, o, a),
                        }),
                    });
                }
                case "prose": {
                    let { replyTo: e, onJumpTo: t } = s;
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f3, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            replyTo: e,
                            onJumpToReplied: null != e && null != t ? () => t(e.id) : void 0,
                            createdAt: o.created_at,
                            accessories:
                                n.hostsAttachments && null != o.attachments
                                    ? (0, u.jsx)(ly, { projectId: l, attachments: o.attachments })
                                    : void 0,
                        }),
                    });
                }
                case "activity":
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oW, {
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
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f3, {
                            groupStart: n.groupStart,
                            content: null == o.publishNotice ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(fu, { projectId: l, notice: o.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        anchorId: o.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f3, {
                            groupStart: n.groupStart,
                            content: null == o.projectEvent ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(mc, {
                                          projectId: l,
                                          askId: o.id,
                                          event: o.projectEvent,
                                          canSend: null != s.onCardReply,
                                      }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oW, { projectId: l, interrupted: !0, steps: o.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(dx, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oW, {
                            projectId: l,
                            steps: mf,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(f9, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, ft.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, ft.A)(e.row, t.row, ["message"]) &&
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
                (0, ft.A)(e.replyTo, t.replyTo) &&
                (0, ft.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    mf = [],
    mm = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    mh = new WeakMap();
function mg(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function mp(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let mx = ["wheel", "touchstart", "pointerdown", "keydown"];
function mv(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, t2.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let mb = o.memo(function (e) {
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
            onCardReply: m,
            replyingToId: g,
            onReply: p,
            scrollerRef: x,
            stickToBottomRef: v,
            pinned: b,
            onUnpin: j,
            onPinToBottom: y,
            onScrollToBottom: w,
            handleRef: A,
            onShowsLatestChange: I,
        } = e,
        C = o.useRef(null),
        [S, N] = o.useState(null),
        E = o.useCallback((e) => {
            ((C.current = e), N(e));
        }, []),
        [_, M] = o.useState(null),
        P = o.useRef(0);
    o.useEffect(() => () => window.clearTimeout(P.current), []);
    let R = o.useCallback((e) => {
            (M(e), window.clearTimeout(P.current), (P.current = window.setTimeout(() => M(null), 1600)));
        }, []),
        T = (0, h.bG)([tG.A], () => tG.A.getPublishStatus(t)),
        L = (0, h.bG)([lN.default], () => lN.default.getCurrentUser()?.id),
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
                                        let t = (0, nH.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = mh.get(r);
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
                                (0, nV.ST)(e) ||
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
                        let i = !(0, nV.BL)(e),
                            a = aF({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nH.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nH.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && mm.test(n.prose.content)) f = !0;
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
                                        turnActive: nX(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = mm.test(e.content ?? "");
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
                    (mh.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return u9(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = ot.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), ot.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        F = o.useMemo(() => D.map((e) => e.key), [D]),
        [O, q] = o.useState(null),
        G = (function (e, t, n) {
            if (null == t) return mg(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : mp(e, t.endKey, t.end - 1) + 1,
                i = mp(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), mg(e, i, r));
        })(F, O, b),
        $ = o.useRef(G),
        U = o.useRef(F),
        z = o.useRef(D),
        B = o.useRef(null),
        W = o.useRef(null),
        [K] = o.useState(() => (0, dd.eg)(t)),
        H = o.useRef(new Set(K ? F : [])),
        V = o.useRef(null),
        X = o.useRef(!1),
        Y = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = X.current ? mv(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [x]);
    o.useLayoutEffect(() => {
        let e = x.current?.getScrollerNode();
        if (null == e || null == S) return;
        let t = () => {
            X.current = !1;
        };
        for (let n of mx) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of mx) e.removeEventListener(n, t);
        };
    }, [x, S]);
    let Z = o.useCallback(() => {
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
        J = o.useCallback(() => {
            let e = x.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), mg(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), mg(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? mg(e, a, t.end) : null;
            })(U.current, $.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, ex.P6)(t) : null != n && q(n);
        }, [x, v, t]),
        Q = o.useRef(null),
        ee = o.useCallback(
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
                    (j(), q($.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let s = z.current.findIndex(
                    (t) => ("user" === t.kind || "closing" === t.kind) && (t.message.id === e || d7(t.message) === e),
                );
                if (-1 === s) {
                    (0, ex.P6)(t) && (Q.current = e);
                    return;
                }
                (j(),
                    (W.current = () => {
                        (C.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    q(((n = U.current), mg(n, (l = Math.max(0, s - 30)), l + 60))));
            },
            [R, j, t],
        );
    (o.useEffect(() => {
        let e = Q.current;
        null != e && ee(e);
    }, [D, ee]),
        o.useImperativeHandle(
            A,
            () => ({
                handleScroll() {
                    (Z(),
                        q((e) => {
                            let t = $.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        J());
                },
                recordAnchor: Z,
                showLatest(e) {
                    if (((X.current = !1), null == $.current.endKey)) {
                        ((W.current = null), q(null), e?.());
                        return;
                    }
                    ((W.current = e ?? null), q(null));
                },
                snapshot() {
                    let e = B.current;
                    return null == e ? null : { window: $.current, anchor: e };
                },
                restore(e) {
                    let { window: t, anchor: n } = e;
                    if (!U.current.includes(n.key)) return !1;
                    (j(), (B.current = n));
                    let l = $.current;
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
    let et = o.useCallback(() => {
        null != w ? w() : x.current?.scrollToBottom();
    }, [w, x]);
    o.useLayoutEffect(() => {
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
    (o.useLayoutEffect(() => I?.(en), [en, I]),
        o.useLayoutEffect(() => {
            (($.current = G), (U.current = F), (z.current = D));
        }),
        o.useLayoutEffect(() => {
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
                if (r && v.current && null != mv(l)) (j(), q($.current), (X.current = !0), Y());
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
                ((W.current = null), u?.(), Z(), J());
            }
            H.current = new Set(F);
        }, [t, n, D, F, G.start, G.end, L, x, et, v, j, y, Y, Z, J]));
    let el = o.useMemo(() => i0(n), [n]),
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
        ei = (0, h.bG)([ai.A], () => ai.A.getQueuedMessages(t), [t]),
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
                                if (d8(n)) continue;
                                let e = fe(n);
                                d6(e.id) && (t.set(e.id, e), n.id !== e.id && d6(n.id) && t.set(n.id, e));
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
                        if ((0, nV.ST)(n)) continue;
                        let s = a(n.in_reply_to, "user" === n.role || "queued" === n.acknowledges);
                        if ((null != s && l.set(n.render_id, { direct: s }), "user" === n.role)) {
                            (null != n.user_id && r.add(n.user_id), (t = n.id), i++);
                            continue;
                        }
                        for (let l of (0, nH.B4)(n.steps)) {
                            if ("message" !== l.type) continue;
                            let n = a(l.inReplyTo);
                            (null != n && (e ??= new Map()).set(l.key, n), (t = void 0), (i = 0));
                        }
                        null != e && l.set(n.render_id, { direct: s, prose: e });
                        let u = !(0, nV.B5)(n) && !0 !== n.continued && (0, nV.BL)(n);
                        (("" !== n.content ||
                            (0, nV.B5)(n) ||
                            u ||
                            n.steps.some(nH.Gs) ||
                            null != (0, nH.lt)(n.steps)) &&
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
                : !eu.setupRequestCanceled && (0, nV.BL)(eu)
                  ? eu.awaitingUser
                  : null) ?? void 0,
        ec = (0, h.bG)([ar.A], () => ar.A.getSettings(t)?.secrets, [t]),
        ed = (0, df.WT)(t),
        ef = o.useMemo(() => an(n, ec), [n, ec]);
    if (!(0, nV.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(dg.x7, dg.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: dg.Ub, children: (0, u.jsx)(e9.y, {}) }),
            });
        let e = "unavailable" === l ? em.default.Td4Sf4 : em.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: dg.x7,
            children: (0, u.jsx)(dx, { role: "assistant", children: (0, u.jsx)(f3, { content: eh.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(dp.Provider, {
        value: H,
        children: (0, u.jsxs)("ol", {
            ref: E,
            className: dg.x7,
            children: [
                D.slice(G.start, G.end).map((e) => {
                    let n = e.message,
                        l = es.get(n.render_id),
                        i = "prose" === e.kind || "closing" === e.kind ? e.proseKey : void 0,
                        a = null != i ? l?.prose?.get(i) : l?.direct,
                        o = d7(n),
                        c = null != g && (g === o || g === n.id);
                    if ("closing" !== e.kind)
                        return (0, u.jsx)(
                            md,
                            {
                                row: e,
                                projectId: t,
                                highlighted: ("user" === e.kind || "projectEvent" === e.kind) && _ === n.id,
                                replying: "user" === e.kind && c,
                                currentUserId: "user" === e.kind ? L : void 0,
                                replyTo: a,
                                onJumpTo: ee,
                                onReply: "user" === e.kind ? p : void 0,
                                onCardReply: "projectEvent" === e.kind ? m : void 0,
                            },
                            e.key,
                        );
                    let d = n === eu;
                    return (0, u.jsx)(
                        md,
                        {
                            row: e,
                            projectId: t,
                            highlighted: _ === o || _ === n.id,
                            replying: c,
                            replyTo: a,
                            onJumpTo: ee,
                            onReply: p,
                            planVersion: er.get(n.render_id),
                            pickedIdeaIds: ea.get(n.render_id),
                            secretRequestAwaiting: d ? eo : void 0,
                            secretRequestStatus: ef.get(n.render_id),
                            isNewest: d,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === el ? s : void 0,
                            onRestoreVersion: f,
                            onCardReply: m,
                        },
                        e.key,
                    );
                }),
                en
                    ? ed.map((e) =>
                          (0, u.jsx)(
                              dx,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(f3, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(dh, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eo && en
                    ? (0, u.jsx)(dx, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(f3, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, u.jsx)(k.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eh.intl.string(em.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                en ? (0, u.jsx)(d4, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var mj = n(731084),
    my = n(336288),
    mw = n(966507),
    mk = n(187447);
function mA(e) {
    let { activity: t, id: n } = e,
        l = (0, nK.j)(),
        { text: r, revealing: i } = fP(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: mk.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(nU.Ch, {
                ref: a,
                onScroll: f,
                className: mk.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(oB.PT, mk.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, oz.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var mI = n(53659);
function mC(e) {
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
            spoken: g,
            onSpokenChange: p,
        } = e,
        x = o.useRef(null),
        v = o.useId(),
        [b, j] = o.useState(null),
        y = (0, mj.xu)({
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
        w = (0, mw.A)(l),
        A = (0, mj.e5)(y, l, w),
        I = y === mj.kx["0"],
        C = y === em.default.rOmyii,
        [S, N] = o.useState(g ?? A),
        [E, _] = o.useState(C);
    E !== C && _(C);
    let M = (0, nK.j)();
    (r || C || E || (0, mj.E4)(A, S) || (!M && !I)) && S !== A && N(A);
    let P = o.useRef(A);
    (o.useEffect(() => {
        P.current = A;
    }, [A]),
        o.useEffect(() => {
            E || p?.(S);
        }, [S, E, p]));
    let R = o.useRef(null),
        T = o.useRef(S);
    o.useEffect(() => {
        T.current = S;
    }, [S]);
    let L = o.useRef(I),
        D = o.useRef(0);
    (o.useEffect(() => {
        ((L.current = I), !I && (0, mj.E8)(T.current) && N(P.current));
    }, [I]),
        o.useEffect(() => {
            if (!M) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, mj.E8)(T.current) ? D.current + 1 : 0), N((0, mj.Ov)(D.current)))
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
        $ = o.useCallback(() => j(null), []);
    return (0, u.jsx)(to.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: $,
        renderPopout: () => (0, u.jsx)(mA, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(ts.D, {
                innerRef: x,
                className: d()(mI.hF, F && mI.Xd),
                "aria-label": eh.intl.string(
                    i
                        ? em.default.qqlUiW
                        : y === em.default.j8tmjK
                          ? em.default.j8tmjK
                          : I
                            ? mj.kx["0"]
                            : em.default["Uuj/gh"],
                ),
                "aria-expanded": q,
                "aria-describedby": q ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: G,
                children: [
                    (0, u.jsx)("span", {
                        className: mI.bl,
                        children: (0, u.jsx)(my.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: mI.xu,
                        "aria-hidden": !!c || !!I || !!C || void 0,
                        children:
                            M && !C
                                ? (0, u.jsx)(oV.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: mI.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: mI.yE,
                                      children: S,
                                  }),
                    }),
                    C && null != l ? (0, u.jsx)(te.A, { children: (0, mj.FC)(l) }) : null,
                ],
            }),
    });
}
let mS = { second: 1e3, minute: 6e4 };
function mN(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = mS[t];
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
var mE = n(719374);
function m_(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = mN(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: mE.$,
        "data-conjure-turn-timer": !0,
        children: (0, nJ.C7)(l),
    });
}
function mM(e) {
    let { startedAt: t } = e,
        n = mN(t, "minute");
    return (0, u.jsx)(te.A, { role: "timer", children: (0, nJ.Us)(n) });
}
var mP = n(885574),
    mR = n(242779),
    mT = n(436804);
function mL(e) {
    return e.toLocaleString();
}
function mD(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: mT.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: mT.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [mL((0, mR.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    mL(n.input_tokens),
                    " in \xb7 ",
                    mL(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${mL(n.cache_creation_input_tokens)} cache write \xb7 ${mL(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function mF(e) {
    let { project: t } = e,
        n = (0, mR.wU)(t.compaction),
        l = (0, mR.wU)(t.classifier),
        r = (0, mR.wU)(t.image),
        i = (0, mR.wV)(t.orchestrator, t.codegen),
        a = (0, mR.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: mT.si,
        role: "dialog",
        "aria-label": eh.intl.string(em.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: mT.Q$,
                children: (0, u.jsxs)("div", {
                    className: mT.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eh.intl.formatToPlainString(em.default.gMuw5d, {
                                mp: mL((0, mR.a7)(t.cost_usd)),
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
            (0, u.jsx)(mD, { label: eh.intl.string(em.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(mD, { label: eh.intl.string(em.default.ANCEo3), usage: n }),
            (0, u.jsx)(mD, { label: eh.intl.string(em.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(mD, { label: eh.intl.string(em.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: mT.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eh.intl.string(em.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, mR.sj)(a) ? "\u2014" : `${Math.round(100 * (0, mR.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function mO(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(to.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(mF, { project: t }),
        children: (e) =>
            (0, u.jsx)(ts.D, {
                innerRef: n,
                className: mT.Y$,
                "aria-label": eh.intl.string(em.default.Z96gxQ),
                ...e,
                children: (0, u.jsx)(mP.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var mq = n(997421);
function mG(e) {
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
            projectUsage: m,
            connState: g,
        } = e,
        p = (0, eA.Zv)(t),
        x = (0, h.bG)([tG.A], () => tG.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, h.bG)([tG.A], () => (0, t$.fc)(tG.A.getPublishStatus(t), tG.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, mj.E8)(e) || e === eh.intl.string(em.default.mKK6wB) || e === eh.intl.string(em.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == m ? null : (0, mj.uc)(m),
        A = null != i,
        I = i ?? (n ? l : void 0),
        C = n || r || A || !0 === f,
        S = iL(g);
    return (0, u.jsxs)("div", {
        className: mq.jf,
        children: [
            (0, u.jsxs)("div", {
                className: mq.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    C || a || p || x
                        ? (0, u.jsx)(mC, {
                              activity: s,
                              compacting: c,
                              retry: d,
                              saving: f,
                              restoring: r,
                              remixing: A,
                              recalling: a,
                              controlling: p,
                              publishPending: x && C,
                              publishing: x,
                              publishAdds: v,
                              spoken: b,
                              onSpokenChange: y,
                          })
                        : null,
                    null != I ? (0, u.jsx)(m_, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, u.jsx)(mM, { startedAt: I }) : null,
            null == m || null == w
                ? null
                : (0, u.jsxs)("span", {
                      className: mq.BP,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": w.aria,
                              children: w.text,
                          }),
                          (0, u.jsx)(mO, { project: m }),
                      ],
                  }),
            "open" !== g && ("connecting" !== g || S)
                ? (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eh.intl.formatToPlainString(em.default["tCo+ZM"], { status: (0, mj.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: mq.XF,
                      children: (0, mj.Db)(g),
                  })
                : null,
        ],
    });
}
var m$ = n(698638),
    mU = n(608711);
function mz(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        { projectId: d, restoreState: f, onRestoreVersion: m, onImportProject: p, visible: x = !0 } = e,
        v = (0, h.bG)([ai.A], () => ai.A.getMessages(d), [d]),
        b = (0, h.bG)([ex.Ay], () => ex.Ay.getConnState(d), [d]),
        j = (0, h.bG)([ai.A], () => ai.A.getProjectUsage(d), [d]),
        y = (0, h.bG)([ai.A], () => ai.A.getThinkingActivity(d), [d]),
        w = (0, h.bG)([ai.A], () => ai.A.isCompacting(d), [d]),
        k = (0, h.bG)([ai.A], () => ai.A.getModelRetry(d), [d]),
        A = (0, h.bG)([ai.A], () => ai.A.isSaving(d), [d]),
        I = (0, h.bG)([iU.A], () => iU.A.getModelSettings(d), [d]),
        C = o.useRef(null),
        S = o.useRef(null),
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
                [h, g] = o.useState(!0),
                p = o.useRef(!0),
                x = o.useCallback((e) => {
                    ((p.current = e), g(e));
                }, []);
            o.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of mx) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of mx) t.removeEventListener(e, f);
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
                    if (!c && t.current && p.current) return;
                    s.current = !1;
                }
                let f = !a.current && d < 32 && p.current;
                t.current = f;
                let m = d > 1 || !p.current;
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
                showsLatestRef: p,
                handleShowsLatestChange: x,
                updatePin: v,
            };
        })(S),
        $ = o.useCallback(() => {
            (T(), N.current?.showLatest(L));
        }, [T, L]),
        U = o.useCallback(() => {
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
            (D(), O.current ? e() : N.current?.showLatest(e));
        }, [D, O]),
        z = o.useCallback(() => {
            (G(), N.current?.handleScroll());
            let e = E.current;
            null != e && (e.position = _.current ? null : (N.current?.snapshot() ?? null));
        }, [G, _]),
        B = o.useContext(eP.A) === d;
    o.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eT.A.getProjectView(d).chatScroll };
        return ((E.current = e), () => (0, eR.g7)(d, { chatScroll: e.position }));
    }, [B, d]);
    let W = o.useRef(!B);
    (o.useLayoutEffect(() => {
        if (W.current || !(0, nV.i_)(v)) return;
        W.current = !0;
        let e = eT.A.getProjectView(d).chatScroll;
        null != e && N.current?.restore(e) !== !0 && null != E.current && (E.current.position = null);
    }, [v, d]),
        o.useLayoutEffect(() => {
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
        o.useEffect(() => {
            (0, ex.ensureConnection)(d);
        }, [d]),
        (0, aR.E1)(d, (0, nK.j)()));
    let K = (function (e) {
            let t = (0, i1.ss)(e),
                n = (0, eZ.Ay)(e),
                l = n?.guildId ?? null,
                r = (0, h.bG)([eH.A], () => (null == l ? null : (eH.A.getGuild(l)?.name ?? null))),
                [i, a] = o.useState(null),
                s = n?.missingSurface ?? null;
            return null == s || i === e || "settling" === t || ("settled" === t && n?.adds === !0)
                ? null
                : {
                      message: eh.intl.format("channel" === s ? em.default["1cm4fj"] : em.default.Lm7IRC, {
                          server: r ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(d),
        H = (function (e) {
            let t = (0, h.bG)([aC.A], () => aC.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : aS.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = aI.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eh.intl.format(em.default["bw/n4C"], { helpdeskURL: e })
                            : eh.intl.format(em.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eh.intl.formatToPlainString(em.default.GHgG2B, { percent: l, limit: n }) };
        })(d),
        V =
            ((t = (0, h.bG)([i9.A], () => i9.A.getFailure(d))),
            (n = o.useCallback(() => (0, ae.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eh.intl.format(em.default.Up6Ssw, { reason: t }),
                      retry: { text: eh.intl.string(em.default["ywA+ET"]), onClick: n },
                  }),
        X = (0, h.bG)([i9.A], () => i9.A.getSetupStartedAt(d), [d]),
        [Y, Z] = o.useState(null),
        J = Y?.projectId === d ? Y.target : null,
        [Q, ee] = o.useState(0),
        et = o.useCallback(
            (e) => {
                (Z({ projectId: d, target: e }), ee((e) => e + 1));
            },
            [d],
        ),
        en = o.useCallback(() => Z(null), []),
        el = o.useCallback(() => {
            null != J && N.current?.jumpTo(J.id);
        }, [J]),
        er = o.useCallback(
            (e, t, n) => {
                ($(), (0, ex.dv)(d, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [$, d],
        ),
        ei = o.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    ($(), n(e, t, l));
                    return;
                }
                er(e, t, l);
            },
            [$, er],
        ),
        ea = o.useCallback(
            (e) => {
                let t = iD.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !i$ &&
                        ((i$ = !0),
                        (0, eo.A)({
                            title: eh.intl.string(em.default["5+rrdk"]),
                            subtitle: eh.intl.string(em.default.vroUpo),
                            confirmText: eh.intl.string(em.default.m6iDSK),
                            cancelText: eh.intl.string(eh.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                i$ = !1;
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
                for (let [n, l] of l5)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, ex.re)(e, l.nonce),
                        (function (e) {
                            let t = l5.get(e);
                            (l5.delete(e), l8(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                ai.A.isThinking(d)) &&
                (0, ex.fu)(d);
        }, [d]),
        eu = o.useCallback(
            (e) => {
                ($(), (0, l9.RQ)(d, e.implementation_prompt));
            },
            [$, d],
        ),
        ec = o.useCallback(
            (e) => {
                ($(), (0, l9.RQ)(d, e));
            },
            [$, d],
        ),
        [ed, ef] = (function (e) {
            let [t, n] = o.useState(() => aL(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? aL(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        eg = (function (e) {
            let t = (0, h.bG)([iD.A], () => iD.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, iO.cg)(e),
                [a, s] = o.useState(() => Date.now()),
                u = n?.status === "updating";
            o.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = o.useCallback(() => {
                (0, iF.PO)(e);
            }, [e]);
            return o.useMemo(() => {
                if (null == t) return null;
                let e = t.sourceName;
                return t.updatesPaused
                    ? {
                          tone: "neutral",
                          title: eh.intl.string(em.default.afXzZ1),
                          subtitle:
                              null != e
                                  ? eh.intl.formatToPlainString(em.default["+lAaTT"], { name: e })
                                  : eh.intl.string(em.default["O/blcf"]),
                          action: null,
                          checking: !1,
                          onCheckNow: null,
                      }
                    : u || l
                      ? {
                            tone: "neutral",
                            title: eh.intl.string(em.default["5/M5Gm"]),
                            subtitle: eh.intl.string(u ? em.default.FbHw7C : em.default.pNteZ7),
                            action: null,
                            checking: !0,
                            onCheckNow: c,
                        }
                      : n?.status === "held"
                        ? {
                              tone: "warning",
                              title: eh.intl.string(em.default["VzGvA/"]),
                              subtitle: null,
                              action: {
                                  label: eh.intl.string(em.default.tIYcrF),
                                  prompt: eh.intl.string(em.default.setC1f),
                              },
                              checking: !1,
                              onCheckNow: null,
                          }
                        : i
                          ? null
                          : n?.status === "failed"
                            ? {
                                  tone: "critical",
                                  title: eh.intl.string(em.default.H6hbWW),
                                  subtitle: null,
                                  action: {
                                      label: eh.intl.string(em.default.sQQL6V),
                                      prompt: eh.intl.string(em.default.WpSU8x),
                                  },
                                  checking: !1,
                                  onCheckNow: null,
                              }
                            : {
                                  tone: "neutral",
                                  title: eh.intl.string(em.default["5/M5Gm"]),
                                  subtitle:
                                      null != r
                                          ? (function (e, t) {
                                                let n = Math.floor(Math.max(0, t - e) / 6e4);
                                                if (n < 1) return eh.intl.string(em.default["6VNsHS"]);
                                                if (n < 60)
                                                    return eh.intl.formatToPlainString(em.default.N3QD6W, {
                                                        minutes: n,
                                                    });
                                                let l = Math.floor(n / 60);
                                                return eh.intl.formatToPlainString(em.default.KctnEC, { hours: l });
                                            })(r, Math.max(a, r))
                                          : null,
                                  action: null,
                                  checking: !1,
                                  onCheckNow: c,
                              };
            }, [t, n, u, l, i, r, a, c]);
        })(d),
        ep = o.useCallback(() => er(eh.intl.string(em.default["t5CN3+"])), [er]),
        ev = o.useCallback(
            (e, t, n) => {
                ($(), (0, l9.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [$, d],
        ),
        eb = o.useCallback((e) => (0, iz.X)(d, e), [d]),
        ej = o.useCallback((e) => (0, t6.vX)(d, e), [d]),
        ey = o.useCallback((e) => (0, t9.gn)(d, "chat", Array.from(e), ej), [d, ej]),
        ew = iL(b),
        ek = f?.status === "restoring",
        eA = "open" === b && !ek,
        eI = v[v.length - 1],
        eC = eI?.render_id ?? null,
        eS = null != eI && "assistant" === eI.role && null != eI.proposal,
        eN = eI?.role === "assistant" ? (eI.proposal ?? null) : null,
        eE = null != eN ? eI.id : null,
        e_ = o.useMemo(() => i0(v), [v]),
        eM = o.useRef(!1),
        eL = o.useRef(null),
        eD = o.useRef(!0);
    (o.useEffect(
        () => (
            (eD.current = !0),
            () => {
                eD.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            eL.current = null;
        }, [d]),
        o.useEffect(() => {
            (eA && null != e_) || (eL.current = null);
        }, [eA, e_]));
    let eF = o.useRef({
        canSend: eA,
        pendingProposalMessageId: eE,
        pendingPlanId: e_,
        lastMessageKey: eC,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eF.current = { canSend: eA, pendingProposalMessageId: eE, pendingPlanId: e_, lastMessageKey: eC, projectId: d };
    }, [eA, eE, e_, eC, d]);
    let eO = o.useCallback(async () => {
            let e = e_ ?? eE,
                t = null != e && eL.current?.key === e && eL.current.lastMessageKey === eC;
            if (!eM.current && eA && !t) {
                eM.current = !0;
                try {
                    if (($(), null != eN && !(await iQ(d, eN)))) return;
                    let e = eF.current;
                    if (!eD.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eE) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eL.current?.key === t && eL.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eL.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, l9.RQ)(d, eh.intl.string(em.default.Zc7gML)));
                } finally {
                    eM.current = !1;
                }
            }
        }, [eA, $, d, eN, eE, e_, eC]),
        [eq, eG] = o.useState(null),
        e$ = o.useMemo(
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
                                    !(0, nV.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nV.BL)(t) ||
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
        eU = null != e$ && e$.id !== eq ? e$ : null,
        ez = o.useCallback(() => {
            null != eU && eG(eU.id);
        }, [eU]),
        [eB, eW] = o.useState(null),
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
                                summary: eh.intl.string(em.default["o2++BO"]),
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
        eV = eI?.appBuildRequest != null && (0, nV.BL)(eI) && eI.appBuildRequest.id !== eB ? eI.appBuildRequest : null,
        eX = eK.request ?? (null == eU ? eV : null),
        eY = null == eK.request ? eU : null,
        eJ = null != eX && eX === eK.request,
        { close: eQ, sent: e0 } = eK,
        e1 = eK.request?.id,
        e2 = o.useCallback(() => {
            eJ ? eQ() : null != eX && eW(eX.id);
        }, [eX, eJ, eQ]),
        e3 = o.useCallback(
            (e) => {
                (null != e1 && e0(e1),
                    (0, g.P0)({
                        text: eh.intl.formatToPlainString(em.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [e1, e0],
        ),
        e4 =
            ((l = (0, h.bG)([ar.A], () => ar.A.getSettings(d), [d])),
            (r = am()),
            (i = o.useMemo(
                () =>
                    (function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ay;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            if (null == r || "assistant" !== r.role) continue;
                            let i = (function (e, t, n, l) {
                                let r = (0, nV.BL)(e) ? e.secretRequest : void 0;
                                if (null != r && r.fields.length > 0)
                                    return {
                                        kind: "keys",
                                        request: r,
                                        status: an(t, n?.secrets).get(e.render_id) ?? "open",
                                    };
                                let i = ah(e);
                                return null == i
                                    ? null
                                    : {
                                          kind: "settings",
                                          request: i,
                                          askId: e.id,
                                          canceled: e.setupRequestCanceled,
                                          saved: ap(e.id, t, l),
                                          superseded: ag(t).has(e.id),
                                      };
                            })(r, e, t, n);
                            if (null == i) continue;
                            if (null != r.turn_id && null == r.settled_at && !e[(0, nV.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = aj(i, t);
                            return a > 0 ? { id: (0, nV.MI)(r), needed: a, form: s } : null;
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
                            let e = await (0, at.h)(d, "/agent/cancel-setup-request", {
                                method: "POST",
                                query: { id: a },
                            });
                            if (!e.ok) throw Error(`Cancel setup request failed (${e.status})`);
                            (rl.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                ab.A.showToast({ text: eh.intl.string(em.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            ab.A.showToast({ text: eh.intl.string(em.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e5, e6] = o.useState(null),
        e8 = eY?.id ?? eX?.id,
        e7 = null != eU || null != eX;
    o.useLayoutEffect(() => {
        let e = S.current?.getScrollerNode(),
            t = e5?.firstElementChild;
        if (null == e5 || null == e || !(0, t2.vq)(t, HTMLElement) || null == e8) return;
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
    }, [e5, e8, S, L, _]);
    let e9 = aN({
            historyLoaded: (0, h.bG)([ai.A], () => ai.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, h.bG)([ai.A], () => ai.A.isHistoryUnavailable(d), [d]),
            connState: b,
        }),
        te = !(0, nV.i_)(v),
        tt = "loading" === e9 && te,
        tn = o.useMemo(() => {
            for (let e = v.length - 1; e >= 0; e--) {
                let t = v[e];
                if ("assistant" === t.role && !(0, nV.BL)(t)) return t;
            }
        }, [v]),
        tl = null != tn,
        tr = (0, i2.XY)(d, x, tl, ed),
        ti =
            ((s = (0, h.bG)([ai.A], () => ai.A.getMessages(d), [d])),
            (c = (0, h.bG)([ai.A], () => ai.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        ta = null != tn ? (0, aE.S)(tn) : void 0,
        ts = eS && eA ? eO : void 0,
        tu = o.useCallback(() => {
            let e = eF.current;
            eD.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eL.current?.key !== e.pendingPlanId || eL.current.lastMessageKey !== e.lastMessageKey) &&
                ((eL.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                $(),
                (0, l9.RQ)(d, eh.intl.string(em.default.EMgIuY)));
        }, [$, d]),
        [to, tf] = o.useState(null),
        [tm, th] = o.useState(tl);
    (tm !== tl && (th(tl), tl || tf(null)),
        o.useEffect(() => {
            if (!tl) return;
            let e = S.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? tf(null)
                        : tf(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [tl, tn?.steps, F]));
    let tg = F ? to : "bottom",
        tp = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), (0, nH.w)(e) ?? eh.intl.string(em.default.t8skVB)) : "";
        }, [tn]),
        tx = o.useMemo(() => (null != tn ? ((0, nH.lt)(tn.steps) ?? tn.todos) : void 0), [tn]),
        tv = tn?.provisionalTodo,
        tb = null != tn && nX(tn),
        tj = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), a4((0, nH.Jf)(e, !0).tasks)) : void 0;
        }, [tn]);
    return (0, u.jsxs)("section", {
        ref: C,
        "data-conjure-chat": !0,
        className: mU.TE,
        children: [
            eA
                ? (0, u.jsx)(nW.A, {
                      title: eh.intl.string(em.default.gy7byi),
                      description: eh.intl.string(em.default["dkv/WO"]),
                      icons: m$.ir,
                      onDrop: ey,
                  })
                : null,
            (0, u.jsx)(l4, {
                onJumpToActivity: U,
                line: tp,
                placement: tl && "top" === tg ? "top" : null,
                todos: tx,
                todosLive: tb,
                provisionalTodo: tv,
                agents: tj,
            }),
            (0, u.jsxs)("div", {
                className: mU.JX,
                children: [
                    (0, u.jsx)(nU.Ch, {
                        ref: S,
                        onScroll: z,
                        scrollbarGutter: tt ? "both-edges" : "stable",
                        className: P ? mU.N$ : `${mU.N$} ${mU.hB}`,
                        children: (0, u.jsx)(a_.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(mb, {
                                projectId: d,
                                messages: v,
                                emptyState: e9,
                                liveClarificationId: eY?.id,
                                onPickIdea: eA ? eu : void 0,
                                onAskForIdeas: eA ? ep : void 0,
                                draftHasText: ed,
                                onApprovePlan: eA ? tu : void 0,
                                onRestoreVersion: ek || tl ? void 0 : m,
                                onCardReply: eA ? ec : void 0,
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
                    (0, u.jsx)("div", {
                        className: mU.NJ,
                        children: (0, u.jsx)(mG, {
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
                    null == eY
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e6,
                              className: mU.B5,
                              children: (0, u.jsx)(
                                  iT,
                                  { projectId: d, clarification: eY, onSubmit: eA ? ev : void 0, onDismiss: ez },
                                  eY.id,
                              ),
                          }),
                    null == eX
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e6,
                              className: mU.B5,
                              children: (0, u.jsx)(
                                  ry,
                                  { projectId: d, request: eX, canSend: eA, onDismiss: e2, onSent: eJ ? e3 : void 0 },
                                  eX.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: mU.Jx,
                children: [
                    (0, u.jsx)(l4, {
                        onJumpToActivity: U,
                        line: tp,
                        placement: tl && "bottom" === tg ? "bottom" : null,
                        todos: tx,
                        todosLive: tb,
                        provisionalTodo: tv,
                        agents: tj,
                    }),
                    (0, u.jsx)(rf, { projectId: d }),
                    null == tr ? null : (0, u.jsx)(i7, { pending: tr }, tr.publishTurnId),
                    null == V
                        ? null
                        : (0, u.jsx)("div", {
                              className: mU.qB,
                              children: (0, u.jsx)(nz.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: V.message,
                                  action: V.retry,
                              }),
                          }),
                    null == K
                        ? null
                        : (0, u.jsxs)("div", {
                              className: mU.Db,
                              children: [
                                  (0, u.jsx)(nz.w, { type: "warning", role: "status", message: K.message }),
                                  (0, u.jsx)("div", {
                                      className: mU.jU,
                                      children: (0, u.jsx)(tc.m, {
                                          text: eh.intl.string(eh.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(td.K, {
                                              "aria-label": eh.intl.string(eh.t.WAI6xu),
                                              icon: nB.XSmallIcon,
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
                              className: mU.qB,
                              children: (0, u.jsx)(nz.w, {
                                  type: H.blocked ? "critical" : "warning",
                                  role: H.blocked ? "alert" : "status",
                                  message: H.message,
                              }),
                          }),
                    null == e4.ask ? null : (0, u.jsx)(aA, { projectId: d, ask: e4.ask, onDismiss: e4.dismiss }),
                    null == eg || e7 ? null : (0, u.jsx)(iG, { bar: eg, canSend: eA && !tl, onSendPrompt: er }),
                    (0, u.jsx)(dr, {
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
                        onImport: p,
                        onSendToOtherProjects: e7 ? void 0 : eK.open,
                        onApprove: ts,
                        questionOpen: e7,
                        secretPending: e4.ask?.form.kind === "keys",
                        modelSettings: I,
                        onModelSettingsChange: eb,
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
let mB = new Set();
var mW = n(142397);
function mK(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let t = (0, h.bG)(
                    [eX.Ay, eH.A],
                    () => {
                        let t = eX.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eH.A.getGuild(t);
                        return null != n && (0, om.Kt)(n);
                    },
                    [e],
                ),
                [n, l] = o.useState(() => mB.has(e));
            o.useEffect(() => {
                l(mB.has(e));
            }, [e]);
            let r = o.useCallback(() => {
                (mB.add(e), l(!0));
            }, [e]);
            return !t || n ? null : { message: eh.intl.string(em.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eh.intl.string(eh.t.WAI6xu);
    return (0, u.jsxs)("div", {
        role: "status",
        className: mW.M0,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-sm/normal",
                color: "none",
                className: mW.Kk,
                children: (0, u.jsx)(mP.CircleInformationIcon, {
                    size: "xs",
                    color: nf.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-strong", className: mW.iU, children: n.message }),
            (0, u.jsx)("div", {
                className: mW.VN,
                children: (0, u.jsx)(tc.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, u.jsx)(td.K, {
                        "aria-label": l,
                        icon: nB.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        onClick: n.onDismiss,
                    }),
                }),
            }),
        ],
    });
}
var mH = n(649361),
    mV = n(283973);
function mX(e) {
    let { projectId: t } = e,
        l = (0, h.bG)(
            [eX.Ay],
            () => {
                let e = eX.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, eX.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = o.useRef(null);
    if (null == l) return null;
    let i = eh.intl.string(em.default["08CnFY"]);
    return (0, u.jsx)(to.Q, {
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
            return (0, u.jsx)(tQ.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: mV.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var mY = n(761508),
    mZ = n(209695);
function mJ(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function mQ(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function m0(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function m1(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function m2(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function m3(e) {
    return eh.intl.string("preview" === e ? em.default["2yLYlG"] : em.default.eiAi57);
}
let m4 = ["all", "preview", "stable", "web"];
function m5(e) {
    switch (e.reason) {
        case "local":
            return eh.intl.string(em.default.mUeKML);
        case "unconfigured":
            return eh.intl.string(em.default.bGefb5);
        case "unauthorized":
            return eh.intl.string(em.default.KLx6Bb);
        default:
            return null != e.detail
                ? eh.intl.formatToPlainString(em.default.t09Q6q, { detail: e.detail })
                : eh.intl.string(em.default["t+tG59"]);
    }
}
function m6(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eh.intl.formatToPlainString(em.default["XO/bN4"], {
              p50: mJ(e.memory_p50_bytes ?? 0),
              p999: mJ(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let m8 = {
    logs: () => em.default.KtPwZU,
    db: () => em.default["7l+DFG"],
    db_preview: () => em.default.FAuffi,
    runtime: () => em.default["Gkl+ab"],
    runtime_preview: () => em.default.ynpJzv,
    bot: () => em.default["5/i0cj"],
    bot_preview: () => em.default.m2jsnw,
};
var m7 = n(911608),
    m9 = n(177427),
    he = n(400154);
function ht(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: he.Mf, children: t });
}
function hn(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: m9.KE,
        children: [
            (0, u.jsx)("div", {
                className: m9.IQ,
                children:
                    "loading" === n
                        ? (0, u.jsx)(e9.y, { type: e9.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eh.intl.string(em.default.ZVByPX),
                            })
                          : null != t
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eh.intl.formatToPlainString(em.default.INVO50, { time: m1(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(b.$, { variant: "secondary", size: "sm", text: eh.intl.string(em.default.oKEgiu), onClick: l }),
        ],
    });
}
function hl(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function hr(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: m9.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: m9.Gf, children: t }),
            n,
        ],
    });
}
function hi(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: m9.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m9.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: m9.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: m9.kS,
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
function ha(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: m9.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m9.x7,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, u.jsx)(m7.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? m9.dh : void 0,
            }),
        ],
    });
}
function hs(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(hi, {
            label: eh.intl.string(em.default.SXP7pD),
            value: eh.intl.string(em.default.E5hKVi),
            hint: m5(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(hi, {
            label: eh.intl.string(em.default.SXP7pD),
            value: "\u2014",
            hint: eh.intl.string(em.default.AGvoMJ),
        });
    let l = m6(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hi, { label: eh.intl.string(em.default["H/X+FI"]), value: mQ(n.cpu_ms) }),
            null != l ? (0, u.jsx)(hi, { label: eh.intl.string(em.default.lmFmMO), value: l }) : null,
        ],
    });
}
function hu(e) {
    let { analytics: t } = e,
        n = eh.intl.string(em.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(hr, { title: n, children: (0, u.jsx)(hl, { children: m5(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? m8[t] : null) ? eh.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(hr, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(hl, { children: eh.intl.string(em.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          hi,
                          {
                              label: n,
                              value: eh.intl.formatToPlainString(em.default["w/2voO"], { cpu: mQ(t.cpu_ms) }),
                              hint: m6(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function ho(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(hr, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(hl, { children: eh.intl.string(em.default.umcjif) }),
        })
    );
}
function hc(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(hi, {
                      label: eh.intl.formatToPlainString(em.default["01ZMS4"], { env: m3(n) }),
                      value: ((t = l.connected), eh.intl.string(t ? em.default.Wv025I : em.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(hi, {
                      label: eh.intl.string(em.default["z1dh+F"]),
                      value: m0(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${m1(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(hi, { label: eh.intl.string(em.default.Iz5GnJ), value: m0(l.guild_count) }),
                  (0, u.jsx)(hi, {
                      label: eh.intl.string(em.default["7UqtNv"]),
                      value: m0(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eh.intl.formatToPlainString(em.default.MasSly, {
                                    code: l.last_close_code,
                                    time: m1(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default["x3+JXJ"]),
                            value: m0(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(hi, { label: m3(n), value: eh.intl.string(em.default.lTHQss) });
}
function hd(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(hi, {
        label: m3(t),
        value: eh.intl.formatToPlainString(em.default["Xq+wHT"], {
            requests: m0(n.requests),
            failures: m0(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eh.intl.formatToPlainString(em.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: m1(n.last_failure.at),
                  })
                : eh.intl.formatToPlainString(em.default["7KlGT6"], { time: m1(n.since) }),
    });
}
function hf(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hi, {
                label: eh.intl.formatToPlainString(em.default["92gVTm"], { env: m3(t) }),
                value: m0(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    hi,
                    {
                        label: eh.intl.formatToPlainString(em.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eh.intl.formatToPlainString(em.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eh.intl.formatToPlainString(em.default.wxAWNv, { time: m1(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function hm(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(hi, {
        label: m3(t),
        value: eh.intl.formatToPlainString(em.default.suAOj9, { calls: m0(n.calls), errors: m0(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function hh(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(hr, {
            title: t,
            children: (0, u.jsx)(hl, { children: eh.intl.string(em.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(hr, {
        title: t,
        children: [
            (0, u.jsx)(hi, {
                label: eh.intl.string(em.default.xtD4Zp),
                value: m0(n.requests),
                hint: eh.intl.formatToPlainString(em.default["7KlGT6"], { time: m1(n.since) }),
            }),
            (0, u.jsx)(hi, { label: eh.intl.string(em.default.gfRhR3), value: m0(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(ha, {
                              label: eh.intl.string(em.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: mQ,
                          }),
                          (0, u.jsx)(hi, {
                              label: eh.intl.string(em.default.mSKImM),
                              value: mQ(n.cpu_ms_total / n.requests),
                              hint: eh.intl.formatToPlainString(em.default.JqMU05, {
                                  total: mQ(n.cpu_ms_total),
                                  wall: mQ(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(hi, {
                      label: eh.intl.string(em.default.LEJ5r3),
                      value: eh.intl.string(em.default["2Ekb2b"]),
                      hint: eh.intl.string(em.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(hi, { label: eh.intl.string(em.default.xvmL1D), value: mQ(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(hi, {
                      label: eh.intl.string(em.default["4sQYwH"]),
                      value: m0(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(hi, {
                label: eh.intl.string(em.default.bQenOy),
                value: m0(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eh.intl.formatToPlainString(em.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(hi, { label: eh.intl.string(em.default.xgpn4Y), value: m2(n.build) }) : null,
        ],
    });
}
function hg(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eh.intl.string(em.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: m3("preview"), metrics: l },
                  { key: "stable", label: m3("stable"), metrics: n },
              ];
    return (0, u.jsx)(hr, {
        title: eh.intl.string(em.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(hi, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(hi, {
                                  label: eh.intl.formatToPlainString(em.default.u7kJJ4, { env: n }),
                                  value: mJ(l.r2_bytes),
                                  hint: eh.intl.formatToPlainString(
                                      l.r2_truncated ? em.default.lH0oQw : em.default.m9h02S,
                                      { count: m0(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(ha, {
                                        label: eh.intl.formatToPlainString(em.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: mJ,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function hp(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(ht, {
        children: [
            (0, u.jsx)(hn, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hh, {
                              title: eh.intl.string(em.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hh, {
                              title: eh.intl.string(em.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hg, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(ho, {
                                    title: eh.intl.string(em.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hc, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(ho, {
                                    title: eh.intl.string(em.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hd, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(ho, {
                                    title: eh.intl.string(em.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hf, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(ho, {
                                    title: eh.intl.string(em.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hm, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(hu, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(hr, {
                              title: eh.intl.string(em.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(hi, {
                                      label: m3("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? m2(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(hi, {
                                      label: m3("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? m2(t.deployments.stable_build)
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
var hx = n(207438),
    hv = n(683438),
    hb = n(564218),
    hj = n(488412),
    hy = n(667931);
function hw(e, t) {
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
var hk = n(36986),
    hA = n(311540),
    hI = n(747653),
    hC = n(880449);
function hS(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var hN = n(575759),
    hE = n(296032),
    h_ = n(872892);
let hM = { running: h_.Vf, ok: h_.mo, error: h_.Sr };
function hP(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${h_.Om} ${hM[t]}`, role: "img", "aria-label": hj.Pv[t] });
}
function hR(e, t) {
    (0, t3.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function hT(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(ts.D, {
        className: h_.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: h_.sU,
                children: [
                    (0, u.jsx)(hP, { status: (0, hy.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: h_._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, hj.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, hj.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function hL(e) {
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
            (0, hb.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(to.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(ti.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eh.intl.string(em.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ta.rX, {
                    children: (0, u.jsx)(ta.Dr, {
                        id: "export",
                        label: eh.intl.string(em.default.Vfxk7i),
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, u.jsx)(td.K, {
                ...e,
                buttonRef: l,
                icon: ub.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function hD(e) {
    let t,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        { projectId: f } = e,
        [m, g] = o.useState(""),
        p =
            ((t = (0, h.yK)([f6.A], () => f6.A.getTimingTraces(f), [f])),
            (l = (0, h.yK)(
                [eX.Ay],
                () => {
                    let e = eX.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, h.bG)([hI.A], () => hI.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, hC.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => hw(t, m), [t, m])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        hw(
                            i.map((e) => e.trace),
                            m,
                        ),
                    )),
                    i.filter((t) => e.has(t.trace))
                );
            }, [i, m])),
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(hS(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(hS(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, hA.J)(hk.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return p.isEmpty
        ? (0, u.jsxs)("div", {
              className: h_.Ie,
              children: [
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eh.intl.string(em.default["25ufLG"]),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eh.intl.string(em.default.HEpbKX),
                  }),
                  (0, u.jsx)(hN.y, {}),
              ],
          })
        : (0, u.jsxs)("div", {
              className: h_.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: h_.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: h_.fH,
                              children: (0, u.jsx)(hv.I, {
                                  query: m,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: eh.intl.string(em.default.zNEBix),
                                  "aria-label": eh.intl.string(em.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(hN.y, {}),
                          (0, u.jsx)(hL, { projectId: f, traces: p.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(nU.Ch, {
                      className: h_.XG,
                      children: [
                          (0, u.jsx)(hE.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eh.intl.string(em.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: h_.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(hT, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, t3.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            hR(e, t.trace.id);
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
var hF = n(678708),
    hO = n(414499),
    hq = n(714800),
    hG = n(81466),
    h$ = n(424383),
    hU = n(816943),
    hz = n(268791),
    hB = n(872351),
    hW = n(708988),
    hK = n(417270);
let hH = "Restart Agent",
    hV = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function hX(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function hY(e, t) {
    return { label: e, value: null != t && "" !== t ? m1(t) : "Unknown", icon: "calendar" };
}
function hZ(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function hJ(e, t, n, l) {
    let [r, i] = hV[n.status];
    return { label: e, value: `${hZ(n.bytes)} of ${hZ(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function hQ(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = m1(e.at);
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
let h0 = { main: "Main vs Remote", wip: "WIP vs Remote" };
function h1(e) {
    let t = `container ${hX(e.local)} \xb7 remote ${hX(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: h0[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${m0(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${m0(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${m0(n)} Ahead, ${m0(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let h2 = ["main", "wip"],
    h3 = {
        checkout: hF.FolderIcon,
        edit: rO.PencilIcon,
        remote: hO.CloudIcon,
        commits: hq.ListNumberedIcon,
        calendar: hG.CalendarIcon,
        save: h$.SaveIcon,
        objects: oC.ServerIcon,
        download: hU.CloudDownloadIcon,
        size: hz.SpeedometerIcon,
        file: cY.FileIcon,
    },
    h4 = {
        ok: [oD.CircleCheckIcon, nf.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n4.WarningIcon, nf.A.colors.ICON_FEEDBACK_WARNING],
        error: [o0.CircleXIcon, nf.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [hB.ArrowSmallUpIcon, nf.A.colors.ICON_MUTED],
        behind: [hW.ArrowSmallDownIcon, nf.A.colors.ICON_MUTED],
    };
function h5(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, h.bG)([f6.A], () => f6.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, hx.DK)(t), [t]),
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
                    `Updated ${m1(r)}`,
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
    return (0, u.jsxs)(hr, {
        title: eh.intl.string(em.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: he.Lj,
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
                    if (!e.running || null != e.localError) return [hQ(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            hQ(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : m0(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = h2.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(h1))
                        : l.push(
                              { label: "Main", value: hX(e.heads.main), icon: "remote" },
                              { label: "WIP", value: hX(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? m0(e.commits) : "Unknown", icon: "commits" },
                            hY("Oldest Commit", e.oldest),
                            hY("Newest Commit", e.newest),
                            hQ(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${m0(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${m0(t.loose)} loose (${mJ(t.looseBytes)}) \xb7 ${m0(t.packed)} packed in ${n} (${mJ(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${m0(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${m0(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                hJ(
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
                                  hJ("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = h3[r],
                        [s, o] = null != i ? h4[i] : [null, void 0];
                    return (0, u.jsx)(
                        hi,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: nf.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function h6(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, h.bG)([f6.A], () => f6.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, hx.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = f6.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, hx.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                rl.h.dispatch({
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
            let s = o.useCallback(() => (0, hx.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: hH,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, eo.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: he.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: he.nM,
                children: [
                    (0, u.jsx)(rp.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: hK.RetryIcon,
                        text: hH,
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
                            return `Restarted \xb7 new instance since ${m1(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${m1(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function h8(e, t) {
    return (0, u.jsx)(hi, {
        label: e,
        value: eh.intl.formatToPlainString(em.default.yHJxuP, { count: m0((0, mR.aM)(t)) }),
        hint: eh.intl.formatToPlainString(em.default.yxj1Va, {
            input: m0(t.input_tokens),
            output: m0(t.output_tokens),
            cacheRead: m0(t.cache_read_input_tokens),
        }),
    });
}
function h7(e) {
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
        { projectId: m, status: g, fetchState: p, onRefresh: x } = e,
        {
            lastTurn: v,
            lastCompaction: j,
            lastDecline: y,
            forceState: w,
            restartState: A,
            turnRunning: I,
            handleForceCompaction: C,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, h.bG)([f6.A], () => f6.A.getLastTurnUsage(m), [m])),
        (n = (0, h.bG)([f6.A], () => f6.A.getLastCompaction(m), [m])),
        (l = (0, h.bG)([f6.A], () => f6.A.getLastCompactionDecline(m), [m])),
        (r = (0, h.bG)([f6.A], () => f6.A.getForceCompactionState(m), [m])),
        (i = (0, h.bG)([f6.A], () => f6.A.getSandboxRestartState(m), [m])),
        (a = (0, h.bG)([ai.A], () => ai.A.isThinking(m), [m])),
        (s = o.useCallback(() => (0, hx.Lj)(m), [m])),
        (c = o.useCallback(() => (0, hx.Lj)(m, !0), [m])),
        (d = o.useCallback(() => (0, hx.bq)(m), [m])),
        (f = g?.agent?.limits ?? null),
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
            lifetime: g?.agent?.lifetime ?? null,
            limits: f,
            session: g?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? f?.context_window_tokens ?? null,
        });
    return (0, u.jsxs)("div", {
        className: he.Mf,
        children: [
            (0, u.jsx)(hn, { generatedAt: g?.generated_at ?? null, fetchState: p, onRefresh: x }),
            (0, u.jsx)(hr, {
                title: eh.intl.string(em.default.JghNal),
                children:
                    null == E
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eh.intl.string(em.default.s0U5Fv),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hi, {
                                      label: eh.intl.string(em.default["9nqym2"]),
                                      value: m0((0, mR.a7)(E.cost_usd)),
                                      hint: eh.intl.formatToPlainString(em.default.NCdUIh, { count: m0(E.turns) }),
                                  }),
                                  h8(eh.intl.string(em.default.xtxP0e), E.orchestrator),
                                  h8(eh.intl.string(em.default["9Sj3SX"]), E.codegen),
                                  h8(eh.intl.string(em.default.ANCEo3), (0, mR.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(hi, {
                                          label: eh.intl.string(em.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${m0(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(hr, {
                title: eh.intl.string(em.default.dZHPE5),
                children:
                    null == v
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eh.intl.string(em.default.DfVjal),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  h8(eh.intl.string(em.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(hi, {
                                      label: eh.intl.string(em.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, mR.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(hr, {
                title: eh.intl.string(em.default.NbRk9a),
                children: [
                    null != j && null != P
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(ha, {
                                      label: eh.intl.string(em.default.Kw5wiQ),
                                      used: j.tokensAfter,
                                      max: P,
                                      formatValue: m0,
                                  }),
                                  (0, u.jsx)(hi, {
                                      label: eh.intl.string(em.default.mRbSns),
                                      value: `${m0(j.tokensBefore)} \u{2192} ${m0(j.tokensAfter)}`,
                                      hint: eh.intl.formatToPlainString(em.default.Vq3skS, {
                                          count: m0(j.retainedMessages),
                                          time: m1(j.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eh.intl.formatToPlainString(em.default.GMLCNv, { ceiling: m0(P) })
                                      : eh.intl.string(em.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default["4BX5KK"]),
                            value: `${m0(y.projected)} / ${m0(y.threshold)}`,
                            critical: !0,
                            hint: eh.intl.formatToPlainString(em.default["6ngCax"], { time: m1(y.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: he.Lj,
                        children: [
                            (0, u.jsx)(b.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eh.intl.string(em.default["1EiJeb"]),
                                disabled: "pending" === w,
                                onClick: C,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof w && "compacted" !== w.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eh.intl.string(em.default.wox6Ev);
                                    if ("pending" === e) return eh.intl.string(em.default.OcPHQ1);
                                    let t = m1(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eh.intl.formatToPlainString(em.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? em.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? em.default.YZb4hK
                                              : em.default.ZoUSVK;
                                    return eh.intl.formatToPlainString(n, {
                                        reason: e.reason ?? eh.intl.string(em.default["8bqZ/R"]),
                                        time: t,
                                    });
                                })(w),
                            }),
                            "object" == typeof w &&
                                !0 === w.pendingTurn &&
                                (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(b.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eh.intl.string(em.default.ZxG2AI),
                                            onClick: S,
                                        }),
                                        (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eh.intl.string(em.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, u.jsxs)("div", {
                        className: he.Lj,
                        children: [
                            (0, u.jsx)(b.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eh.intl.string(em.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || I,
                                onClick: N,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eh.intl.string(em.default.mlok8D);
                                    if ("pending" === e) return eh.intl.string(em.default["1ugSyK"]);
                                    let t = m1(e.observedAt);
                                    return eh.intl.formatToPlainString(
                                        "restarted" === e.outcome ? em.default["76mfqO"] : em.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, u.jsx)(h6, { projectId: m }),
                ],
            }),
            (0, u.jsx)(h5, { projectId: m }),
            (null != M || g?.analytics != null) &&
                (0, u.jsxs)(hr, {
                    title: eh.intl.string(em.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(hi, {
                                        label: eh.intl.string(em.default.CLXHAs),
                                        value: m1(M.instance_since),
                                        hint: eh.intl.string(em.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(hi, {
                                        label: eh.intl.string(em.default["8V8e1Z"]),
                                        value: m0(M.sockets),
                                    }),
                                    (0, u.jsx)(hi, {
                                        label: eh.intl.string(em.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eh.intl.string(em.default.Wv025I)
                                            : eh.intl.string(em.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, u.jsx)(hi, {
                                            label: eh.intl.string(em.default["3oUYnv"]),
                                            value: m0(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, u.jsx)(hs, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(hr, {
                    title: eh.intl.string(em.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default.IlDBN3),
                            value: m0(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default["ZdzKR+"]),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: m0(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default.cIhN2W),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: m0(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(hi, {
                            label: eh.intl.string(em.default["+fOn/q"]),
                            value: m0(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(hi, { label: eh.intl.string(em.default.kIHga0), value: m0(_.max_build_attempts) }),
                        (0, u.jsx)(hi, { label: eh.intl.string(em.default.Iw03yW), value: m0(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var h9 = n(237528),
    ge = n(629584),
    gt = n(697361),
    gn = n(531893);
function gl(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: gn.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eh.intl.string(em.default.h1SE6R),
              }),
          });
}
function gr(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: gn.qf,
              children: [
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eh.intl.string(em.default.h1SE6R),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eh.intl.string(em.default["8SErdg"]),
                  }),
              ],
          })
        : (0, u.jsxs)("div", {
              className: gn.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function gi(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: gn.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eh.intl.string(em.default.V7Ri8H),
              }),
          })
        : null;
}
var ga = n(109079);
let gs = o.memo(function (e) {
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
        className: ga.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: ga.Mt,
                selectable: !0,
                children: (0, gt.R)(n.ts) ?? n.ts,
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
                className: ga.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: ga.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: ga.Cq, children: (0, u.jsx)(h9.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: ga.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(h9.v, {
                                text: eh.intl.string(em.default.TrC9c8),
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
                                  (0, u.jsxs)(ts.D, {
                                      className: ga.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eh.intl.string(em.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(nQ.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(n0.ChevronSmallRightIcon, {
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
                                                  eh.intl.formatToPlainString(
                                                      "[\u2026]" === s.marker
                                                          ? em.default.kUhyUv
                                                          : em.default["N+fphl"],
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
                                          className: ga.dF,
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
function gu(e) {
    let { projectId: t } = e,
        n = (0, h.bG)([mZ.A], () => mZ.A.getLogs(t), [t]),
        l = (0, h.bG)([mZ.A], () => mZ.A.getHistoryState(t, "logs")),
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
    let m = o.useCallback(() => {
            let e = d.current;
            null != e && (f.current = 32 > e.getDistanceFromBottom());
        }, []),
        g = o.useMemo(
            () =>
                m4.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return m3(e);
                            case "web":
                                return eh.intl.string(em.default.IVzfVV);
                            default:
                                return eh.intl.string(em.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, u.jsxs)("div", {
        className: ga.$F,
        children: [
            (0, u.jsxs)("div", {
                className: ga.y4,
                children: [
                    (0, u.jsx)(ge.I, {
                        look: "pill",
                        "aria-label": eh.intl.string(em.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: ga.KT,
                        children: (0, u.jsx)(hv.I, {
                            query: a,
                            onChange: s,
                            onClear: () => s(""),
                            size: "sm",
                            placeholder: eh.intl.string(em.default["m2+37Y"]),
                            "aria-label": eh.intl.string(em.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, u.jsx)(gl, { state: l }),
            (0, u.jsxs)(nU.Ch, {
                ref: d,
                onScroll: m,
                overflow: "auto",
                className: ga.sx,
                children: [
                    (0, u.jsx)(gi, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(gr, {
                              state: l,
                              emptyTitle: eh.intl.string(em.default.S7qlPG),
                              emptyBody: eh.intl.string(em.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eh.intl.string(em.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, u.jsx)(gs, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var go = n(592465);
function gc(e) {
    let { projectId: t, onClose: n } = e,
        l = ek(),
        [r, i] = o.useState(() => (l && ej?.projectId === t ? "trace" : "logs")),
        a = (0, h.bG)([f6.A], () => f6.A.getStatus(t), [t]),
        s = (0, h.bG)([f6.A], () => f6.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, hx.R7)(t), (0, hx.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, ex.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ej || ej.projectId !== e) return null;
            let { traceId: t } = ej;
            return ((ej = null), t);
        })(t);
        return null != e && (hR(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        ey(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, fL.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: f6.A.getStatus(t),
                        last_turn_usage: f6.A.getLastTurnUsage(t),
                        last_compaction: f6.A.getLastCompaction(t),
                        last_compaction_decline: f6.A.getLastCompactionDecline(t),
                        timing_traces: f6.A.getTimingTraces(t),
                        logs: mZ.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, g.P0)({ text: eh.intl.string(em.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        m = eh.intl.string(em.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: go.nd,
        "aria-label": m,
        children: [
            (0, u.jsxs)(tQ.Ay, {
                "aria-label": m,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(tQ.Ay.Icon, {
                            icon: n8.CopyIcon,
                            tooltip: eh.intl.string(em.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(tQ.Ay.Icon, {
                            icon: nB.XSmallIcon,
                            tooltip: eh.intl.string(eh.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(tQ.Ay.ChannelIcon, { icon: fT.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(tQ.Ay.Title, { children: m }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: go.rf,
                children: [
                    (0, u.jsxs)(mY.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eh.intl.string(em.default.RvvWIh),
                        className: go.vR,
                        children: [
                            (0, u.jsx)(mY.V.Item, { id: "logs", children: eh.intl.string(em.default["+VRYCm"]) }),
                            (0, u.jsx)(mY.V.Item, { id: "worker", children: eh.intl.string(em.default["50D0FZ"]) }),
                            (0, u.jsx)(mY.V.Item, { id: "agent", children: eh.intl.string(em.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(mY.V.Item, { id: "trace", children: eh.intl.string(em.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(gu, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(hp, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(hD, { projectId: t })
                            : (0, u.jsx)(h7, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var gd = n(365912),
    gf = n(873715);
n(884868);
let gm = Object.freeze({ x: -1, y: -1 });
function gh(e) {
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
var gg = n(192888);
function gp(e, t) {
    return (0, gg.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(gh, () => ({ status: "failed" }));
}
var gx = n(108308);
function gv(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function gb(e) {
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
function gj(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = F(a),
        c = (0, eA.Zv)(a),
        d = (0, t3.Rv)(),
        f = (0, t3.Ry)(n5.K),
        [m, g] = o.useState(null),
        [p, x] = o.useState(!1),
        [v, b] = o.useState(!1),
        [j, y] = o.useState(null),
        [w, A] = o.useState(!1),
        I = o.useRef(null),
        C = o.useRef(null),
        S = o.useRef(null),
        [N, E] = o.useState(null),
        [_, M] = o.useState(!1),
        [P, R] = o.useState(null),
        [T, D] = o.useState(null),
        O = o.useRef(!1),
        [q, G] = o.useState(!1),
        $ = (0, h.bG)([t5.A], () => t5.A.hasLayers()),
        U = s && !c && !d && !$,
        z = f && s && !c && !$;
    null == P || ((U || z) && P.projectId === a) || R(null);
    let B = P?.projectId ?? null;
    o.useEffect(() => {
        if (null != B) return () => (0, l9.xJ)(B, "design");
    }, [B]);
    let W = nr(r, U || z);
    o.useEffect(() => {
        if (!U || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void b(!0);
        (x(!0), b(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, gf.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    x(!1);
                    let n = "completed" === t.status ? gb(t.response) : null;
                    null == n ? b(!0) : g(n);
                },
                () => {
                    e && (x(!1), b(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [U, r, a]);
    let K = o.useRef(null);
    o.useEffect(() => {
        if (!U || null == W || null == a) return;
        if (null == m) {
            K.current = W;
            return;
        }
        if (nl(K.current, W)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((K.current = W),
                (0, gf.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !Z.current) return;
                    let t = gb(e.response);
                    null != t && g(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [U, W, m, a, r]);
    let H = !U && !z;
    o.useEffect(() => {
        if (H)
            return () => {
                (y(null), R(null), g(null));
            };
    }, [H]);
    let V = o.useRef(null),
        X = o.useRef(null),
        Y = o.useRef(!1),
        Z = o.useRef(!1);
    o.useEffect(() => {
        ((Z.current = U), U || ((V.current = null), (X.current = null), (S.current = null), A(!1)));
    }, [U]);
    let J = o.useCallback(
            function e() {
                if (Y.current) return;
                let t = V.current;
                if (null == t) return;
                V.current = null;
                let n = r();
                null != n &&
                    ((Y.current = !0),
                    gp(n, t).then((t) => {
                        if (((Y.current = !1), Z.current)) {
                            if ("picked" !== t.status || gA(t.target, ei.current.rect, ei.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && M(!0);
                            else {
                                let e = c3(t.target);
                                (E((t) => (gk(t, e) ? t : e)),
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
        ee = o.useCallback(() => {
            if (null == P) return;
            let e = !O.current;
            (D({ at: P.at, label: P.label, draft: P.draft, instant: e }), G(e), R(null));
        }, [P]);
    (o.useEffect(() => {
        if (!q) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => G(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [q]),
        o.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => D(null), gy);
            return () => clearTimeout(e);
        }, [T]));
    let et = null == m || null == W || m.viewport.width < 1 ? 1 : W.width / m.viewport.width,
        en = null != m || v,
        er = o.useMemo(() => m?.elements ?? [], [m]),
        ei = o.useRef({ rect: null, scale: 1 });
    o.useLayoutEffect(() => {
        ei.current = { rect: W, scale: et };
    }, [W, et]);
    let ea = o.useCallback(
            (e, t, n) => {
                null != a &&
                    ((0, l9.xJ)(a, "design"),
                    (O.current = !1),
                    R({ projectId: a, target: e, anchor: t, draft: "", at: n, label: c3(e) }));
            },
            [a],
        ),
        es = o.useCallback((e, t) => ({ x: (e.clientX - t.left) / et, y: (e.clientY - t.top) / et }), [et]),
        eu = o.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = I.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = C.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    o.useLayoutEffect(eu);
    let eo = o.useCallback(
            (e) => {
                if (null == W) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), eu(), A(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > gw || Math.abs(e.clientY - P.at.y) > gw) && (O.current = !0);
                    return;
                }
                if (!en) return void y(null);
                let t = es(e, W);
                if (_) {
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
                        })(er, t.x, t.y),
                        n = null != e && gA(e, W, et) ? null : e;
                    if (null != n) {
                        let e = c3(n);
                        E((t) => (gk(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = X.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((X.current = n), (V.current = n), J());
            },
            [W, et, en, es, _, er, P, eu, J],
        ),
        ec = U && (w || P?.target.marker != null);
    o.useEffect(() => {
        if (ec)
            return () => {
                let e = r();
                null != e && gp(e, gm);
            };
    }, [ec, r]);
    let ed = o.useCallback(() => {
        (A(!1), y(null), (X.current = null), (V.current = null));
    }, []);
    o.useEffect(() => {
        if (!U || !w || !en || _ || null != P) return;
        let e = S.current,
            { rect: t, scale: n } = ei.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((X.current = l), (V.current = l), J());
    }, [U, w, en, _, P, J]);
    let ef = o.useCallback(
            (e) => {
                if (null != P) return void ee();
                if (null == j || null == W) return;
                let t = es(e, W);
                ea(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? c1
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, W, es, P, ea, ee],
        ),
        eg = o.useCallback(() => {
            null != a && (y(null), Q(a)?.active === !0 ? el(a) : L(a));
        }, [a]),
        ep = o.useCallback(() => {
            null != a && (null != P ? ee() : eg());
        }, [a, P, ee, eg]),
        ev = o.useRef(ep),
        eb = o.useRef(a),
        ej = o.useRef(eg);
    o.useLayoutEffect(() => {
        ((ev.current = ep), (eb.current = a), (ej.current = eg));
    });
    let ey = o.useRef(null);
    o.useEffect(() => {
        if (U)
            return (
                t4.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t4.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ev.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t2.vq)(t) ||
                ey.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, gd.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == eb.current || Q(eb.current)?.active !== !0) && ej.current());
        }
    }, [U, i]);
    let ew = o.useCallback(
            (e) => {
                if (null == a) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ep());
                    return;
                }
                if (null != P || 0 === er.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == j ? -1 : er.findIndex((e) => e.ref === j.ref);
                    y(er[(n + (t ? 1 : -1) + er.length) % er.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != j &&
                    (e.preventDefault(),
                    ea(j, c1, { x: (W?.left ?? 0) + j.rect.x * et, y: (W?.top ?? 0) + j.rect.y * et }));
            },
            [a, P, er, j, ea, ep, W, et],
        ),
        ek = o.useCallback(
            (e) => {
                null == a ||
                    null == P ||
                    ((c2(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, ex.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = c3(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${c4}${a}${c5}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        ee(),
                        y(null)));
            },
            [a, P, ee],
        ),
        eI = o.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, t6.vX)(a, e)), [a]),
        eC = s
            ? p
                ? eh.intl.string(em.default["Eb/YV9"])
                : v
                  ? eh.intl.string(em.default.FD30bh)
                  : eh.intl.string(em.default.dTSqLF)
            : "",
        eS = U && null != W,
        eN = P?.target ?? null,
        eE = P ?? T,
        e_ = P ?? (T?.instant === !0 ? null : T);
    return (0, t1.createPortal)(
        (0, u.jsxs)("div", {
            ref: ey,
            className: gx.Li,
            children: [
                (0, u.jsx)(te.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eC,
                }),
                eS
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gx.MT,
                                  style: { left: W.left, top: W.top, width: W.width, height: W.height },
                                  "data-plain-cursor": w ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eh.intl.string(em.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: eo,
                                  onMouseLeave: ed,
                                  onClick: ef,
                                  onKeyDown: ew,
                              }),
                              null != j && null == j.marker && null == P ? (0, u.jsx)(gI, { box: gv(j, W, et) }) : null,
                              (0, u.jsx)("div", {
                                  ref: I,
                                  className: gx.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: gx.xz,
                                      "data-shown": null != j && null == P ? "" : void 0,
                                      "data-instant": q ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: gx.Ux,
                                          children: [
                                              null == N
                                                  ? null
                                                  : (0, u.jsx)("span", { className: gx.Tl, children: N.kind }),
                                              null == N || "" === N.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: gx.kh, children: [" ", N.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: C,
                                  className: gx.Y,
                                  children: w ? (0, u.jsx)("div", { className: gx.u }) : null,
                              }),
                              null == e_
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: gx.aZ,
                                        style: { transform: `translate3d(${e_.at.x + 20}px, ${e_.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: gx.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: gx.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: gx.Tl, children: e_.label.kind }),
                                                    "" === e_.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: gx.kh,
                                                              children: [" ", e_.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != eN && null == eN.marker
                                  ? (0, u.jsx)("div", { className: gx.D0, style: gv(eN, W, et), "aria-hidden": !0 })
                                  : null,
                          ],
                      })
                    : null,
                (eS || (z && null != W)) && null != eE && null != a
                    ? (0, u.jsx)("div", {
                          hidden: !eS,
                          inert: !eS || void 0,
                          children: (0, u.jsx)(nt, {
                              projectId: a,
                              at: { x: eE.at.x + 20, y: eE.at.y + 20 },
                              bounds: W,
                              kind: eE.label.kind,
                              value: eE.draft,
                              canSubmit: null != P && c2(eE.draft),
                              onChange: (e) => {
                                  null != P && R({ ...P, draft: e });
                              },
                              onSubmit: ek,
                              onDismiss: ee,
                              onUploadFile: eI,
                              closing: null == P,
                          }),
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let gy = 300,
    gw = 2;
function gk(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function gA(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function gI(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: gx.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var gC = n(318774),
    gS = n(91242),
    gN = n(251363),
    gE = n(697744),
    g_ = n(944142),
    gM = n(532247),
    gP = n(501628);
function gR(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, gE.c)(),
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
            let l = (0, nK.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = ew.Q_.useSetting();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, u.jsx)("div", {
                className: gP.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, u.jsx)(
                        "span",
                        {
                            className: gP.PM,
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
function gT(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, h.bG)([g_.A], () => (i ? g_.A.getLiveReload(t) : null), [i, t]),
        s = (0, tD.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, gM.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, gM.QP)(e, a)));
            let d = (0, h.bG)(
                    [gS.A],
                    () => {
                        let e = gS.A.getFrame(n);
                        return (0, tO.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                f = o.useRef(d),
                m = o.useRef(!1);
            return (
                o.useEffect(() => {
                    ((f.current = d), d && (m.current = !0));
                }, [d]),
                o.useEffect(() => {
                    if (null == r) return;
                    function e() {
                        return i(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, gN.ow)(null, n) && e();
                    }
                    ((m.current = f.current), document.addEventListener("load", t, !0));
                    let l = window.setTimeout(() => {
                            m.current || e();
                        }, 4e3),
                        a = window.setTimeout(e, 15e3);
                    return () => {
                        (document.removeEventListener("load", t, !0), window.clearTimeout(l), window.clearTimeout(a));
                    };
                }, [r, n]),
                r
            );
        })(c, d, s),
        m = d ? null : (0, gM.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(te.A, { tag: "div", role: "status", "aria-live": "polite", children: m?.title ?? "" }),
            null != m
                ? (0, u.jsx)("div", {
                      className: gP.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(gR, { progress: m }),
                  })
                : null,
        ],
    });
}
let gL = 0;
var gD = n(878014),
    gF = n(357858),
    gO = n(429582),
    gq = n(343030),
    gG = n(759829),
    g$ = n(11411),
    gU = n(206600),
    gz = n(771293),
    gB = n(306788),
    gW = n(798556);
let gK = [
        [em.default["3eDPxr"], em.default["9roTln"]],
        [em.default.swzUJ3, em.default.h9rT1n],
        [em.default["UNrBO+"], em.default["S/2dV7"]],
        [em.default["5BJABd"], em.default.jJEtPS],
        [em.default.UIr83d, em.default["3MFXfs"]],
    ],
    gH =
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
function gV(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, nK.j)(),
        a = (0, h.bG)([s8.Ay], () => s8.Ay.useReducedMotion),
        s = (0, h.bG)(
            [ai.A, ex.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = ai.A.getMessages(r);
                return e.length > 0
                    ? null != i0(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        aN({
                            historyLoaded: ai.A.hasLoadedHistory(r),
                            historyUnavailable: ai.A.isHistoryUnavailable(r),
                            connState: ex.Ay.getConnState(r),
                        })
                      ? "waiting"
                      : "tips";
            },
            [r, l],
        ),
        c = "plan" === s,
        f = "tips" === s ? r : null,
        [m, g] = o.useState(f),
        p = c && m === r && !a;
    p || m === f || g(f);
    let [x, v] = o.useState(!1),
        [b, j] = o.useState(!1),
        y = x || b || !i || c,
        { rotation: w, continued: A } = (function (e) {
            let [t] = o.useState(gH.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * gK.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => gH.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), gH.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), gH.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % gK.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, i]),
                { rotation: n, continued: null != t }
            );
        })(y),
        [I, C] = o.useState(A);
    c && (I || x || b) && (C(!1), v(!1), j(!1));
    let S = o.useCallback((e) => {
        e.target.matches(":focus-visible") && j(!0);
    }, []);
    return (0, u.jsxs)("div", {
        className: d()(t, gW.zr, { [tt.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(gW.Qs, { [gW.Gc]: p }),
                      onAnimationEnd: () => g(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: gW.L0,
                              children: (0, u.jsx)(gB.TopicsIcon, {
                                  size: "md",
                                  color: nf.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eh.intl.string(em.default.YkMlvW),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: eh.intl.string(em.default["6JvkWE"]),
                          }),
                      ],
                  })
                : null,
            "tips" === s || p
                ? (0, u.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: d()(gW.Qs, gW.Xq, { [gW.Hu]: !I && !c, [gW.dv]: p }),
                      inert: c,
                      "aria-hidden": c,
                      "aria-label": eh.intl.string(em.default.apJvcn),
                      "aria-live": y ? "polite" : "off",
                      tabIndex: c ? -1 : 0,
                      onMouseOver: () => v(!0),
                      onMouseLeave: () => v(!1),
                      onFocus: S,
                      onBlur: () => j(!1),
                      children: [
                          (0, u.jsx)(k.E, {
                              className: gW.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eh.intl.string(em.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: gW.t$,
                              children: gK.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: gW.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: eh.intl.string(n),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: eh.intl.string(l),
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
            l ? (0, u.jsx)(te.A, { tag: "div", role: "status", children: eh.intl.string(eh.t.ZTNur7) }) : null,
        ],
    });
}
function gX(e) {
    return { width: e ? 844 : 390, height: e ? 390 : 844 };
}
var gY = n(685364),
    gZ = n(944100);
function gJ(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let gQ = { opacity: "", visibility: "", clipPath: "" };
var g0 = n(924464);
function g1(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function g2(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1, scalable: a = !0 } = e,
        { mobile: s, landscape: c } = (0, h.cf)([tF.A], () => ({
            mobile: tF.A.isBuilderPreviewMobile(),
            landscape: tF.A.isBuilderPreviewLandscape(),
        })),
        f = o.useRef(null),
        m = o.useRef(null),
        g = o.useRef(null),
        p = o.useRef(null),
        x = o.useRef(null),
        [v, b] = o.useState(null),
        [j, y] = o.useState({ mobile: s, landscape: c });
    o.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = gQ;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, gQ), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = gZ.A.getFrameEntry(n)?.container ?? null,
                        u = gZ.A.getWinningTarget(n),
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
                                        null != l && ((n *= gJ(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                        ((Math.max(0, gJ(n.borderTopLeftRadius, 0) - e.clientLeft) *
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
        let u = gZ.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, m]);
    let w = j.mobile !== s || j.landscape !== c,
        k = w && !i && !r;
    w && !k && y({ mobile: s, landscape: c });
    let A = l && !j.mobile;
    (o.useLayoutEffect(() => {
        let e = f.current,
            t = m.current;
        if (null == e || null == t) return;
        function n() {
            if (null == e || null == t) return;
            let n = getComputedStyle(e),
                l = g1(n.paddingLeft) + g1(n.paddingRight),
                r = g1(n.paddingTop) + g1(n.paddingBottom),
                i = {
                    width: Math.max(0, e.clientWidth - l),
                    height: Math.max(0, e.clientHeight - r),
                    borderWidth: t.offsetWidth - t.clientWidth,
                    borderHeight: t.offsetHeight - t.clientHeight,
                },
                a = g.current;
            (null == a ||
                a.width !== i.width ||
                a.height !== i.height ||
                a.borderWidth !== i.borderWidth ||
                a.borderHeight !== i.borderHeight) &&
                ((g.current = i), b(i));
        }
        n();
        let l = new ResizeObserver(n);
        return (l.observe(e), () => l.disconnect());
    }, [l, A, j.mobile]),
        o.useLayoutEffect(() => {
            let e = m.current;
            if (null != e)
                return (
                    i || (x.current = (0, gY.Tr)(e)),
                    () => {
                        e.classList.contains(tt.I0) || (0, gY.jp)(e);
                    }
                );
        }, [i]),
        o.useLayoutEffect(() => {
            if (!k) return;
            let e = m.current,
                t = p.current,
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, gY.eh)(e) });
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
            let e = m.current,
                t = x.current;
            null != e && null != t && null != v && ((x.current = null), (0, gY.JR)(e, t, !1));
        }, [j, v]));
    let I = null != v && v.width > 0 && v.height > 0 ? v : null,
        C = null == I ? void 0 : { width: I.width - I.borderWidth, height: I.height - I.borderHeight },
        S = j.mobile
            ? (function (e, t) {
                  let n = gX(e);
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
    return (0, u.jsx)("div", {
        ref: f,
        className: d()(g0.dw, { [g0.PQ]: j.mobile }),
        children: (0, u.jsx)("div", {
            ref: m,
            className: d()(g0.hq, { [g0.FP]: null != S, [tt.Gt]: l, [tt.kH]: !i, [tt.I0]: r, [tt.Zy]: k }),
            "data-conjure-preview-full-bleed": A ? "" : void 0,
            "data-conjure-preview-phone": l && j.mobile ? "" : void 0,
            style: E,
            children: (0, u.jsx)("div", {
                ref: p,
                className: d()(g0.R9, tt.hv, { [g0.Vg]: null != S && a }),
                children: t,
            }),
        }),
    });
}
var g3 = n(347927);
function g4(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(g3.Bf, l && g3.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: g3.Ux,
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
var g5 = n(332383),
    g6 = n(957272);
let g8 = d()(g6.qs, tt.Gt);
function g7(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(g9, { ...e, onRetry: l }, i) : (0, u.jsx)(pe, { ...e, onRetry: l }, i);
}
function g9(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tO.VA)(t, n),
        c = null != (0, gG.A)(s),
        { data: d, isLoading: f } = (0, e1.YY)(t),
        m = null != d && !(0, gD.D)(d),
        h = m || (null == d && f),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tR.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != gS.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tL.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
                } catch {
                    e || p(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, s, h]),
    c)
        ? (0, u.jsx)(pe, { ...e })
        : m
          ? (0, u.jsx)(pn, { state: gU.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(pn, { state: g ? gU.n.Error : gU.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function pe(e) {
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
        { frame: m, state: h } = (0, gU.A)({ applicationId: t, surface: n, launch: l }),
        [g, p] = o.useState(!1),
        x = o.useCallback(async () => {
            p(!0);
            let e = !1;
            try {
                (await (0, tR.$N)(t), (e = !0));
            } catch {}
            (p(!1), e && f());
        }, [t, f]);
    if (((0, gz.A)(t, n), h === gU.n.Launched)) {
        let e = (0, u.jsx)(g$.A, { frameId: m.id, level: gq.A.WithinAppContent, className: g6.Z7, overlay: r });
        return (0, e6.Q5)(n) || (0, e6.UT)(m)
            ? (0, u.jsx)(pt, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === gU.n.DoesNotSupportSurface
        ? (0, u.jsx)(pn, { state: gU.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: g })
        : (0, u.jsx)(pn, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function pt(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, g5.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tP.Sl, {}) : null, r] });
    return (0, e6.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: g6.bX, children: (0, u.jsx)(tn, { plain: l || !n }) }),
                  (0, u.jsx)(g2, {
                      frameId: t.id,
                      framed: n,
                      hidden: !o,
                      instant: s,
                      scalable: !s || (0, gO.GS)(),
                      children: c,
                  }),
              ],
          });
}
function pn(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? g8 : g6.qs;
    switch (t) {
        case gU.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(g4, {
                    title: eh.intl.string(em.default["9kpdo7"]),
                    body: eh.intl.string(em.default.iIA8Nj),
                }),
            });
        case gU.n.NoApplication:
            return (0, u.jsx)(gV, { className: g6.qs, framed: n, projectId: l ? null : i });
        case gU.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tP.Sl, {}) : null,
                    (0, u.jsx)(g4, {
                        wide: r,
                        title: eh.intl.string(r ? em.default.JZvIcM : em.default["7k4GyN"]),
                        body: eh.intl.string(r ? em.default.VXcQmF : em.default.zdIy3R),
                    }),
                ],
            });
        case gU.n.Error:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    (0, u.jsx)(w.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eh.intl.string(em.default.lTPbnG),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: g6.tj,
                        children: eh.intl.string(em.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: g6.pb,
                        children: (0, u.jsx)(b.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eh.intl.string(em.default["WFJ/vb"]),
                            onClick: a,
                            loading: s,
                        }),
                    }),
                ],
            });
        case gU.n.AwaitingLaunch:
        case gU.n.Loading:
            return (0, u.jsx)(tn, { plain: l || !n });
    }
}
var pl = n(308528),
    pr = n(334738),
    pi = n(5206),
    pa = n(365971);
let ps = null,
    pu = new Map();
var po = n(703462);
function pc(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(po.fB, tt.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(tm.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function pd(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, gY.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(po.gK, tt.Gt, tt.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(po.$w, tt.hv),
                children: [
                    (0, u.jsx)(tP.Sl, {}),
                    (0, u.jsx)(pi.A, { channel: t, guild: null, chatInputType: cl.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function pf(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eC("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, h.bG)(
            [rk.A, e4.default],
            () =>
                null != c
                    ? rk.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== ps) return null;
                            let l = pu.get(`${t}:${n}`),
                                r = null != l ? rk.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e4.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && pl.default.preload(eQ.ME, t);
        }, [t]),
        (n = (0, h.bG)([fA.A], () => fA.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, pa.Xg)();
            return (
                (0, pr.yl)(t, e),
                () => {
                    (0, pr.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, g] = o.useState(null),
        p = m === r;
    return (o.useEffect(() => {
        if (null != f || p) return;
        let e = !1;
        return (
            (i
                ? (async function (e, t) {
                      let n = e4.default.getId(),
                          l = await (0, eL.CN)(e);
                      if (null == n || e4.default.getId() !== n) return l;
                      ps !== n && (pu.clear(), (ps = n));
                      let r = `${e}:${t}`;
                      (pu.delete(r), pu.set(r, l));
                      let i = pu.keys().next();
                      return (pu.size > 8 && !0 !== i.done && pu.delete(i.value), l);
                  })(l, r)
                : (0, eL.CN)(l)
            ).then(
                (t) => {
                    e || s({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || g(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, f, p, i]),
    p)
        ? (0, u.jsx)(pc, { message: eh.intl.string(em.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(po.fB, tt.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(e9.y, {}),
            })
          : (0, u.jsx)(pd, { channel: f });
}
var pm = n(765671),
    ph = n(596977),
    pg = n(582063);
function pp(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eL.vX)(t, n?.id ?? null);
    }
    let s = eh.intl.string(em.default.Gl3XtE),
        o = eh.intl.string(em.default["3FvcrY"]);
    return (0, u.jsxs)("div", {
        className: pg.aF,
        children: [
            (0, u.jsx)(tc.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(td.K, {
                    icon: r$.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: pg.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eh.intl.formatToPlainString(em.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eh.intl.string(em.default.wVJL0P),
                          }),
            }),
            (0, u.jsx)(tc.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(td.K, {
                    icon: n0.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
let px = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function pv() {
    (0, g.P0)({ text: eh.intl.string(em.default.jj3abP), variant: "critical" });
}
function pb(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eh.intl.string(em.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(to.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(pj, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: pg.m2,
                        children: (0, u.jsx)(tc.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(td.K, {
                                "aria-label": r,
                                icon: v.SettingsIcon,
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
                accept: px.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (px.includes(n.type)
                                ? n.size > lt.aI
                                    ? (0, g.P0)({ text: eh.intl.string(em.default.T8Spiu), variant: "critical" })
                                    : (0, ez.M$)(t, n).catch(pv)
                                : (0, g.P0)({ text: eh.intl.string(em.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function pj(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, h.bG)([sx.A], () => sx.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(ti.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eh.intl.string(em.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(ta.rX, {
                children: [
                    (0, u.jsx)(ta.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eh.intl.string(em.default.uQpDky),
                        icon: ij.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(ta.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eh.intl.string(em.default.AiAz8J),
                        icon: hK.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, ez.Og)(t).catch(pv));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(ta.rX, {
                children: (0, u.jsx)(ta.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eh.intl.string(em.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, ez.Y1)(t, !i) || pv();
                    },
                }),
            }),
        ],
    });
}
function py(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, pm.Ay)(),
        { captures: c, selected: f } = sp(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: e$({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = e$({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, gY.Tf)(h),
        o.useEffect(() => (0, ph.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(pg.JH, tt.Gt),
            children: [
                (0, u.jsx)(sb, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: pg.dw,
                    children: (0, u.jsx)("div", {
                        className: pg.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(g7, {
                            applicationId: t,
                            surface: e6.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(pb, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(pp, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var pw = n(869146),
    pk = n(187645);
let pA = [],
    pI = d()(pk.t, pk.L);
function pC(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = pA } = e;
    !(function (e, t, n) {
        let l = (0, h.yK)([gS.A], () => (0, e6.Mm)(e, gS.A.getAllFrames()), [e]),
            r = (0, g5.Fh)(l, t),
            i = (0, h.bG)([pw.A], () => pw.A.getWindowOpen(eQ.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tO.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            u = null == s ? null : (0, tO.VA)(e, s),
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
                        await tL.A.launchFrame({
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
    let r = (0, h.yK)(
        [gS.A],
        () =>
            (0, e6.Mm)(t, gS.A.getAllFrames())
                .filter((e) => (0, tO.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t1.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(g$.A, { frameId: e, level: gq.A.Backstage, className: pI }, e)),
        }),
        document.body,
    );
}
function pS(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(g4, {
        title: eh.intl.string(em.default.xlEjZ8),
        body: eh.intl.string(em.default["4ByPbd"]),
        children: (0, u.jsx)(b.$, {
            size: "sm",
            variant: "primary",
            text: eh.intl.string(em.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var pN = n(187097),
    pE = n(388664),
    p_ = n(384739);
function pM(e) {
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
                        await (0, tR.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, pE.A)(await (0, p_.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(g4, {
        wide: !0,
        title: eh.intl.string(em.default.HSmn1d),
        body: eh.intl.string(em.default["5ptUPz"]),
        children: [
            (0, u.jsx)(b.$, {
                size: "sm",
                variant: "primary",
                text: eh.intl.string(em.default.vYIlne),
                loading: l,
                onClick: i,
            }),
            r
                ? (0, u.jsx)("div", {
                      role: "alert",
                      children: (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eh.intl.string(em.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var pP = n(652227);
let pR = d()(pP.qs, tt.Gt);
function pT(e) {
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
            widgetApplicationId: m,
            overlayWidgetSize: g = eq,
            projectId: p,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, h.bG)([i9.A], () => null != p && null != i9.A.getSetupStartedAt(p), [p]),
        w = (0, h.bG)([i9.A], () => null != p && i9.A.isStarting(p), [p]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, e1.YY)(n ? t : null),
                i = null != l && (0, gD.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && rl.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            rl.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => rl.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tR.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(p, t, (y || w) && "frame" === f && A),
        C = (0, h.bG)(
            [eX.Ay, tG.A],
            () => {
                if (null == p) return !1;
                let e = tG.A.getPublishStatus(p)?.surface;
                return null != e
                    ? "automod" === e
                    : eX.Ay.getProject(p)?.preview_supported_surfaces?.includes(eO.q7.AUTOMOD) === !0;
            },
            [p],
        ),
        S = (0, i1.ss)(p),
        N = "settling" === S;
    if (s?.type === "checking") return (0, u.jsx)(tn, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: pR,
            children: (0, u.jsx)(pS, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tn, { plain: !0 })
            : (0, u.jsx)(gV, { className: pP.qs, framed: !0, loading: y, projectId: p });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(pR, pP.Lk),
            role: "status",
            children: [
                (0, u.jsx)(e9.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eh.intl.string(em.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tn, { plain: j });
    let E = (0, eW.yf)(c, f);
    return (0, u.jsxs)(pL, {
        children: [
            (0, e6.Q5)(l) && !v
                ? (0, u.jsx)(pC, {
                      applicationId: t,
                      shownFrameId: E ? (0, tO.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(pD, { projectId: p, onResume: b })
                    : (0, u.jsx)(g7, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: A,
                          moved: "settled" === S && A,
                          isAutomod: C,
                          projectId: p,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != m
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, u.jsx)("div", {
                          className: pR,
                          children: (0, u.jsx)(g4, {
                              wide: !0,
                              title: eh.intl.string(em.default["08U+YO"]),
                              body: eh.intl.string(em.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != p
                      ? (0, u.jsx)("div", {
                            className: pP.qs,
                            children: (0, u.jsx)(pM, { projectId: p, applicationId: m }),
                        })
                      : (0, u.jsx)(pN.A, { applicationId: m })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, u.jsx)(py, { applicationId: t, projectId: p, size: g, frameOverlay: x?.(e6.p$) })
                : null,
            "bot" === f && null != n && null != p ? (0, u.jsx)(pf, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function pL(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == gH.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(pP.RG, { [pP.Lj]: n }), children: t });
}
function pD(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, gF.Pu)(t),
        (0, u.jsx)("div", {
            className: pR,
            children: (0, u.jsx)(g4, {
                wide: !0,
                title: eh.intl.string(em.default.MMWEH2),
                body: eh.intl.string(em.default.iKSu55),
                children:
                    null != n
                        ? (0, u.jsx)(b.$, {
                              size: "sm",
                              variant: "primary",
                              icon: ln.PlayIcon,
                              text: eh.intl.string(em.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var pF = n(175841),
    pO = n(156548),
    pq = n(750506),
    pG = n(867193),
    p$ = n(539197),
    pU = n(977020);
function pz(e) {
    let { projectId: t } = e,
        n = (0, p$.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, p$.Ie)(e);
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
        className: pU.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [p$.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(pU.hN, pU.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(pU.hN, pU.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(pU.UE, { [pU.SP]: n.shown, [pU.Vq]: n.pressed, [pU.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var pB = n(417760);
function pW(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, h.bG)([ai.A], () => null != e && ai.A.isThinking(e)),
                [n, l] = o.useState(!1),
                [r, i] = o.useState(t);
            (t !== r && (i(t), t || l(!1)),
                o.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = o.useCallback(() => {
                null != e && (l(!0), (0, ex.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, eA.CU)(n),
        s = "controlling" === t,
        c = eh.intl.string(s ? (a ? em.default["VJW/5P"] : em.default["+hD2Iz"]) : em.default["h+i1r9"]),
        f =
            null != r
                ? (0, u.jsx)(b.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eh.intl.string(em.default.oU59sU),
                      loading: i,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, u.jsxs)("div", {
              className: d()(pB.M0, pB.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(my.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(pF.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: pB.ID, children: c }),
                  s ? (0, u.jsx)(te.A, { children: eh.intl.string(em.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: pB.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: pB.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: pB.sp,
                      children: [
                          (0, u.jsx)(pF.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(my.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: pB.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: pB.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: pB.Rb,
                                            children: eh.intl.string(em.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: pB.lC, children: f }) : null,
              ],
          });
}
function pK(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, eA.Zv)(null != n && n === l ? t : null),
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
        c = (0, t3.Rv)(),
        d = (0, pO.cR)(i);
    o.useEffect(() => {
        a && d && null != i && (0, pO.BL)(i);
    }, [a, d, i]);
    let [f, m] = o.useState(null),
        [h, g] = o.useState(null),
        [p, x] = o.useState(null),
        v = "idle" !== s;
    o.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nn(r());
            m((t) => (nl(t, e) ? t : e));
            let t = null == h ? null : nn(h);
            (x((e) => (nl(e, t) ? e : t)), null != h && (0, pG.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, pG.C)(0));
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
                  })(f, p),
        A = (function () {
            let [e] = o.useContext(pq.uY),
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
                      ref: g,
                      className: pB.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: pB.QF,
                          children: (0, u.jsx)(pW, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t1.createPortal)(
                (0, u.jsx)(u.Fragment, {
                    children: (0, u.jsx)(te.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === s
                                ? eh.intl.string(em.default.oWcemF)
                                : "handoff" === s
                                  ? eh.intl.string(em.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t1.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: pB.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(cA.A, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: pB.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(pz, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var pH = n(621884),
    pV = n(853555),
    pX = n(11678);
let pY = new Map(),
    pZ = !1;
function pJ() {
    let e = new Map();
    for (let t of new Set([...ai.A.getActivityOrderedProjectIds(), ...(0, eA.T7)()])) {
        if (!(0, pX.h)(t) || eD.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eX.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e6.Rc)(t), (0, e6.Th)(t)].find(tO.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...pY]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            pY.delete(t),
            n.unregisterLookup(),
            gZ.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove());
    }
    for (let [t, n] of e)
        pY.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = pk.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    pQ(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (pY.set(e, l),
                    (l.unregisterLookup = (0, pV.Ng)(e, () => (0, gN.n5)(n, t))),
                    gZ.A.registerFrameTarget(t, n, gq.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of pY) pQ(t.element, e, t.frameId);
}
function pQ(e, t, n) {
    if (gS.A.getFrame(n)?.surface.type === m.U.OVERLAY) {
        let n = eU(eX.Ay.getProject(t));
        (e.classList.remove(pk.L), (e.style.width = `${n.width}px`), (e.style.height = `${n.height}px`));
        return;
    }
    let l = tF.A.isBuilderPreviewMobile();
    e.classList.toggle(pk.L, !l);
    let r = l ? gX(tF.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""), (e.style.height = null != r ? `${r.height}px` : ""));
}
var p0 = n(860658),
    p1 = n(47671),
    p2 = n(418842),
    p3 = n(413599);
let p4 = 0;
var p5 = n(487887);
let p6 = null;
var p8 = n(780338),
    p7 = n(782603),
    p9 = n(189714);
function xe(e) {
    let { projectId: t } = e,
        n = (0, p9.iI)(t),
        l = o.useRef(null),
        r = eh.intl.string(eh.t.h850Ss);
    return (0, u.jsx)(to.Y, {
        targetElementRef: l,
        animation: to.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(ti.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ta.rX, {
                    children: (0, u.jsx)(ta.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eh.intl.string(n ? em.default.s9rCuH : em.default["a+i/As"]),
                        action: () => (0, p9.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(tQ.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? p8.BellSlashIcon : p7.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var xt = n(541940);
function xn(e) {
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
            fullBleedApp: g,
            connectBuilder: p,
            previewPanelId: x,
            previewPanelLabelledBy: v,
            content: b,
            sidebar: j,
            showsFrame: y,
            paused: w,
            animateLaunchEntrance: k,
        } = e,
        [A, I] = o.useState(null),
        C = (0, tD.A)(l, i),
        S = C?.id ?? null;
    (!(function (e, t) {
        let n = (0, h.bG)([p3.A], () => (0, p0.x4)(p3.A.theme)),
            l = (0, h.bG)([p1.A], () => p1.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, h.cf)([s8.Ay], () => ({
                reducedMotion: s8.Ay.useReducedMotion,
                fontScale: (0, p0.U0)(),
                highContrast: s8.Ay.isHighContrastModeEnabled,
                forcedColors: s8.Ay.useForcedColors,
                underlineLinks: s8.Ay.alwaysShowLinkDecorations,
            })),
            c = ew.hH.useSetting(),
            d = (0, h.bG)([cW.A], () => cW.A.hidePersonalInformation),
            f = (0, p2.C)(),
            g = (0, h.bG)(
                [gS.A, tF.A],
                () => {
                    let e = gS.A.getFrame(t);
                    return tF.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== m.U.OVERLAY &&
                        e.applicationId === tF.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop";
                },
                [t],
            ),
            p = o.useRef(!1),
            x = o.useRef(!1),
            v = o.useRef(null),
            b = o.useCallback(() => {
                let l = (0, gN.n5)(e, t);
                if (null == l) return;
                v.current = l;
                let o = {
                    revision: ++p4,
                    baseTheme: n,
                    customTheme: (0, p0.Lq)(),
                    uiDensity: f,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: s,
                    underlineLinks: u,
                    formFactor: g,
                    hidePersonalInformation: d,
                };
                (0, gg.W)(l, "set-env", o, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, s, i, g, t, d, a, c, e, r, f, u]),
            j = o.useRef(b);
        o.useLayoutEffect(() => {
            j.current = b;
        });
        let y = o.useCallback(() => {
            p.current ||
                ((p.current = !0),
                queueMicrotask(() => {
                    ((p.current = !1), x.current || j.current());
                }));
        }, []);
        (o.useEffect(
            () => (
                (x.current = !1),
                () => {
                    x.current = !0;
                }
            ),
            [],
        ),
            o.useEffect(() => {
                y();
            }, [l, y]),
            o.useLayoutEffect(() => {
                (b(), y());
            }, [y, b]),
            o.useLayoutEffect(() => {
                let n = (0, gN.n5)(e, t);
                null != n && n !== v.current && y();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, gN.n5)(e, t) && ((v.current = null), y());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, y]),
            o.useEffect(() => {
                let e = new MutationObserver(y);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [y]));
    })(A, S),
        o.useEffect(() => {
            if (null != t && p) return (0, pV.Ng)(t, () => (0, gN.n5)(A, S));
        }, [t, p, A, S]));
    let N = o.useCallback(() => (0, gN.ow)(A, S), [A, S]),
        E = o.useCallback(() => (y ? (0, gN.ow)(A, S) : A), [y, A, S]),
        _ = f || g,
        M = null == c ? null : (0, u.jsx)("div", { className: xt.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(xt.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: xt.dw,
                        children: [
                            f ? M : null,
                            (0, u.jsxs)("div", {
                                className: d()(xt.Ji, { [xt.g3]: _ }),
                                "data-conjure-full-bleed-canvas": _ ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: xt.qj }),
                                    g
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: xt.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: xt.q3,
                                                      children: (0, u.jsx)("div", { className: xt.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : M,
                                    (0, u.jsxs)("div", {
                                        className: xt.jN,
                                        children: [
                                            w || !p
                                                ? null
                                                : (0, u.jsx)(pK, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: E,
                                                      frameId: S,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: I,
                                                id: x,
                                                role: null == x ? void 0 : "tabpanel",
                                                "aria-labelledby": v,
                                                "data-conjure-entrance": k ? "" : void 0,
                                                className: d()(xt.fm, { [xt.u]: k }),
                                                children: b,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            j,
            w || !p
                ? null
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(gj, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: N,
                              toggleRef: n,
                          }),
                          (0, u.jsx)(nq, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: N }),
                      ],
                  }),
        ],
    });
}
function xl(e) {
    var t, n, l;
    let r,
        i,
        {
            projectId: a,
            guildId: s,
            designFeedbackToggleRef: c,
            applicationId: f,
            previewApplicationId: g,
            surface: p,
            frameLaunchParams: x,
            backgroundPreviewSurfaces: v,
            header: b,
            controlBar: j,
            solidToolbar: y = !1,
            fullBleedApp: w = !1,
            connectBuilder: k = !0,
            previewPanelId: A,
            previewPanelLabelledBy: I,
            chatOpen: C,
            onCloseChat: S,
            onRestoreVersion: N,
            onImportProject: E,
            debugOpen: _ = !1,
            onCloseDebug: M,
            restoreState: P,
            previewReady: R,
            previewGate: T,
            availability: L,
            activeMode: D,
            widgetApplicationId: F,
            overlayWidgetSize: O,
            previewPaused: q = !1,
            onResumePreview: G,
        } = e;
    (0, pH.k)(k ? a : null, k ? F : null);
    let $ = p.type === m.U.MAIN || (0, e6.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, h.cf)([tF.A], () => ({
            mobile: tF.A.isBuilderPreviewMobile(),
            landscape: tF.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? p5.aX.LANDSCAPE : p5.aX.PORTRAIT), (p6 = e));
                else {
                    if (p6 !== e) return;
                    ((l = p5.aX.UNHANDLED), (p6 = null));
                }
                rl.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? f : null);
    let U = o.useRef(null),
        [z, B] = o.useState(0),
        [W] = o.useState(() => null != a && (0, dd.eg)(a));
    ((t = k ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, n$.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, n$.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let K = (0, eW.yf)(L, D),
        H = "overlay" === D && L.modes.includes("overlay") ? e6.p$ : p,
        V = null != f && (0, e6.Q5)(p);
    ((n = V ? f : null),
        (l = V && K ? (0, tO.VA)(f, p) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, e6.Mm)(n)) e.id !== r.current && (0, e2.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            $ && ((i.current = ++gL), (0, eL.HV)(f));
        }, [f, $]),
        o.useEffect(() => {
            if (!$) return;
            let e = i.current;
            return () => {
                e === gL && (0, eL.HV)(null);
            };
        }, [f, $]),
        o.useEffect(() => {
            if (null != a && k)
                return (
                    pZ ||
                        ((pZ = !0),
                        ai.A.addChangeListener(pJ),
                        eX.Ay.addChangeListener(pJ),
                        gS.A.addChangeListener(pJ),
                        tF.A.addChangeListener(pJ),
                        eD.A.addChangeListener(pJ),
                        (0, eA.W3)(pJ),
                        pJ()),
                    (0, ex.y5)(a)
                );
        }, [a, k]),
        o.useLayoutEffect(() => {
            let e = U.current;
            if (null == e) return;
            function t() {
                null != e && B(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let X = Math.max(450, z - 320),
        Y = (0, t0.P)({ maxWidth: X, minWidth: 450 }),
        Z = k && (C || $);
    return (0, u.jsx)("div", {
        className: xt.cL,
        children: (0, u.jsx)("div", {
            ref: U,
            className: xt.LB,
            children: (0, u.jsx)(xn, {
                projectId: a,
                designFeedbackToggleRef: c,
                applicationId: f,
                previewApplicationId: g,
                surface: H,
                header: b,
                controlBar: j,
                solidToolbar: y,
                fullBleedApp: w,
                connectBuilder: k,
                previewPanelId: A,
                previewPanelLabelledBy: I,
                showsFrame: K,
                paused: q,
                animateLaunchEntrance: W,
                mainClassName: null == b ? void 0 : d()(xt.ez, { [xt.zt]: C }),
                content: (0, u.jsx)(pT, {
                    applicationId: f,
                    previewApplicationId: g,
                    surface: p,
                    frameLaunchParams: x,
                    backgroundPreviewSurfaces: v,
                    previewReady: R,
                    previewGate: T,
                    availability: L,
                    activeMode: D,
                    widgetApplicationId: F,
                    overlayWidgetSize: O,
                    projectId: a,
                    paused: q,
                    onResume: G,
                    plainLoading: w,
                    renderFrameOverlay: k
                        ? (e) => (0, u.jsx)(gT, { projectId: a, applicationId: f, previewApplicationId: g, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != a && Z
                        ? (0, u.jsx)("div", {
                              "data-conjure-entrance": W ? "" : void 0,
                              className: C ? d()(xt.v7, { [xt.z4]: Y, [xt.iu]: Y && null != j, [xt.QW]: W }) : xt.LL,
                              children: (0, u.jsx)(tJ.A, {
                                  sidebarType: tJ.X.CallChatSidebar,
                                  maxWidth: X,
                                  capturePointer: !0,
                                  children: (0, u.jsx)("div", {
                                      className: xt.cO,
                                      children: _
                                          ? (0, u.jsx)(gc, { projectId: a, onClose: M ?? (() => {}) }, a)
                                          : (0, u.jsxs)(u.Fragment, {
                                                children: [
                                                    (0, u.jsx)(gC.Ay, { projectId: a }),
                                                    (0, u.jsx)(xr, { projectId: a, guildId: s, onClose: S }),
                                                    (0, u.jsx)(mK, { projectId: a }),
                                                    (0, u.jsx)("div", {
                                                        className: xt.cb,
                                                        children: (0, u.jsx)(
                                                            mz,
                                                            {
                                                                projectId: a,
                                                                restoreState: P,
                                                                onRestoreVersion: N,
                                                                onImportProject: E,
                                                                visible: C,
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
function xr(e) {
    let { projectId: t, guildId: n, onClose: l } = e,
        r = eh.intl.string(em.default.vLoFRs),
        i = eh.intl.string(em.default.JD6Oit);
    return (0, u.jsx)(tQ.Ay, {
        "aria-label": r,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(mH.A, { projectId: t, guildId: n }),
                (0, u.jsx)(mX, { projectId: t }),
                (0, u.jsx)(xe, { projectId: t }),
                (0, u.jsx)(tQ.Ay.Icon, { icon: tZ.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, u.jsx)(tQ.Ay.Title, { children: r }),
    });
}
var xi = n(609731),
    xa = n(788120),
    xs = n(473935);
let xu = new Set([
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
var xo = n(421682);
let xc = new Set();
var xd = n(530165),
    xf = n(127139),
    xm = n(167483),
    xh = n(256616),
    xg = n(719588),
    xp = n(273569);
function xx(e) {
    (0, g.P0)({ text: e, variant: "critical" });
}
function xv(e) {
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
            pinnedToRail: m = !1,
            onPinToRail: g,
            onUnpinFromRail: p,
            onCloseMenu: x,
        } = e,
        v = (0, xg.A)(t, n),
        b = (0, ov.CU)(t),
        j = (0, ov.nO)(t),
        y = (0, xd.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = o.useState(xc),
                r = o.useRef(xc),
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
                                        n = await (0, at.h)(e, "/agent/external-auth/authorize-url", {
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
                                                (e = "string" == typeof r && xu.has(r) ? r : null));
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
                                    ? (0, xo.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" == ("not_configured" === l.error ? "setup" : "generic")
                                              ? eh.intl.string(em.default["jCQ/1B"])
                                              : eh.intl.string(em.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, xx),
        A = (0, h.bG)([ar.A], () => ar.A.getDeclaredConnections(t), [t]),
        I = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eh.intl.string(em.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eh.intl.formatToPlainString(em.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eh.intl.formatToPlainString(em.default.GnHcWc, { label: e.label }),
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
        C = o.useMemo(() => new Map(A.map((e) => [e.type, e])), [A]);
    return (0, u.jsxs)(ti.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: x,
        onSelect: x,
        children: [
            f && (null != g || null != p)
                ? (0, u.jsx)(ta.rX, {
                      children:
                          m && null != p
                              ? (0, u.jsx)(ta.Dr, {
                                    id: "unpin-from-rail",
                                    label: eh.intl.string(em.default.fQk4Zq),
                                    icon: xi.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: xi.PinUprightSlashIcon },
                                    action: p,
                                })
                              : m || null == g
                                ? null
                                : (0, u.jsx)(ta.Dr, {
                                      id: "pin-to-rail",
                                      label: eh.intl.string(em.default.ACVCM1),
                                      icon: xa.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: xa.PinUprightIcon },
                                      action: g,
                                  }),
                  })
                : null,
            null != d
                ? (0, u.jsx)(ta.rX, {
                      children: (0, u.jsx)(ta.Dr, { id: "remix", label: eh.intl.string(em.default.SKQZHi), action: d }),
                  })
                : null,
            (0, u.jsxs)(ta.rX, {
                children: [
                    r
                        ? (0, u.jsx)(ta.Dr, {
                              id: "move",
                              label: eh.intl.string(em.default.J9OF2X),
                              action: () => (0, xp.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(ta.Dr, { id: "export", label: eh.intl.string(em.default.WsEEP7), action: i }),
                    (0, u.jsx)(ta.Dr, { id: "history", label: eh.intl.string(em.default["3hIVou"]), action: a }),
                ],
            }),
            fL.p5 || null != s
                ? (0, u.jsxs)(ta.rX, {
                      children: [
                          fL.p5
                              ? (0, u.jsx)(ta.Dr, {
                                    id: "copy-project-id",
                                    label: eh.intl.string(em.default["nm/zuU"]),
                                    icon: xs.IdIcon,
                                    leadingAccessory: { type: "icon", icon: xs.IdIcon },
                                    action: () => (0, xf.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(ta.sL, {
                                    id: "debug",
                                    label: eh.intl.string(em.default.Mt5k9d),
                                    leftIcon: fT.BugIcon,
                                    leadingAccessory: { type: "icon", icon: fT.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
            I.length > 0
                ? (0, u.jsx)(ta.rX, {
                      children: I.map((e) =>
                          (0, u.jsx)(
                              ta.Dr,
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
                ? (0, u.jsxs)(ta.rX, {
                      children: [
                          b
                              ? (0, u.jsx)(ta.Dr, {
                                    id: "unpublish",
                                    label: eh.intl.string(em.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = eX.Ay.getProject(t);
                                        null != e && (0, xh.A)({ project: e });
                                    },
                                })
                              : null,
                          j
                              ? (0, u.jsx)(ta.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eh.intl.string(em.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = eX.Ay.getProject(t);
                                        null != e && (0, xh.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(ta.Dr, {
                              id: "delete",
                              label: eh.intl.string(eh.t.oyYWHE),
                              color: "danger",
                              action: v,
                          }),
                      ],
                  })
                : null,
            null != y
                ? (0, u.jsx)(ta.rX, {
                      children: (0, u.jsx)(ta.Dr, {
                          id: "unpublish-from-server",
                          label: eh.intl.string(em.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = eX.Ay.getProject(t);
                              null != e && (0, xm.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function xb(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xv, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(C.A.Icon, {
                ref: t,
                icon: ub.MoreHorizontalIcon,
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
var xj = n(31300),
    xy = n(646270),
    xw = n(831453),
    xk = n(358618),
    xA = n(80291),
    xI = n(152916),
    xC = n(770689),
    xS = n(342296),
    xN = n(29630),
    xE = n(372423),
    x_ = n(560094),
    xM = n(437093),
    xP = n(870857);
let xR = lC._3.SIZE_20;
function xT(e) {
    var t;
    let n,
        l,
        r,
        { project: i, previewApplicationId: a, previewFrameId: s, solid: c = !1 } = e;
    ((t = i.id),
        (n = (0, h.bG)([ex.Ay], () => (null != t ? ex.Ay.getConnState(t) : "closed"), [t])),
        (l = (0, h.bG)([xE.A], () => xE.A.getLocalActivity(a), [a])),
        (r = o.useRef(null)),
        o.useEffect(() => {
            if (null == t || "open" !== n) {
                r.current = null;
                return;
            }
            if (null != l) {
                (0, x_.I)(t, l) && (r.current = { projectId: t, activity: l });
                return;
            }
            r.current?.projectId === t && ((0, x_.I)(t, null), (r.current = null));
        }, [n, l, t]),
        o.useEffect(
            () => () => {
                let e = r.current;
                null != e && ((0, x_.I)(e.projectId, null), (r.current = null));
            },
            [t],
        ));
    let { currentUser: f, localActivity: m, localUpdatedAt: g, collaborators: p } = (0, xN.OP)(i.id, a),
        x = o.useRef(null),
        v = null != m && null != f,
        b = v ? f : p[0]?.user,
        j = v ? m : (p[0]?.activity ?? null);
    if (null == b || null == j) return null;
    let y = (0, xC.A)(j).text,
        w = (0, xN.oF)(j),
        A = v ? `${null != y && "" !== y ? `${y} ` : ""}${w}` : `${(0, lE.mG)(b)}: ${w}`,
        I = eh.intl.formatToPlainString(em.default.kVsMwh, { summary: A });
    return (0, u.jsx)(xS.A, {
        targetElementRef: x,
        user: b,
        guildId: i.guild_id,
        position: "bottom",
        align: "right",
        clickTrap: !0,
        renderPreviewActivity: (e) =>
            (0, u.jsx)(xM.A, {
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
            return (0, u.jsx)(tc.m, {
                text: n ? null : A,
                position: "bottom",
                ariaHidden: !0,
                children: (0, u.jsxs)(ts.D, {
                    ...e,
                    innerRef: x,
                    className: d()(xP.x6, { [xP.Co]: n, [xP.k5]: c }),
                    "aria-label": I,
                    "aria-haspopup": "dialog",
                    "aria-expanded": n,
                    children: [
                        (0, u.jsxs)("span", {
                            className: xP.Yf,
                            "aria-hidden": !0,
                            children: [
                                (0, u.jsx)(s9.eu, {
                                    src: b.getAvatarURL(i.guild_id, (0, lC.FT)(xR)),
                                    size: xR,
                                    "aria-hidden": !0,
                                }),
                                (0, u.jsx)("span", { className: d()(xP.Om, { [xP.lC]: v && g > 0 }) }, g),
                            ],
                        }),
                        (0, u.jsx)("span", {
                            className: xP.Pf,
                            children: v
                                ? (0, u.jsxs)(u.Fragment, {
                                      children: [
                                          null != y && "" !== y
                                              ? (0, u.jsx)(k.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-muted",
                                                    className: xP.w3,
                                                    children: y,
                                                })
                                              : null,
                                          (0, u.jsx)(k.E, {
                                              tag: "span",
                                              variant: "body-xs/semibold",
                                              color: "text-default",
                                              lineClamp: 1,
                                              className: xP.z,
                                              children: w,
                                          }),
                                      ],
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/semibold",
                                      color: "text-default",
                                      lineClamp: 1,
                                      className: xP.z,
                                      children: eh.intl.formatToPlainString(em.default["N+hGq1"], {
                                          name: (0, lE.mG)(b),
                                      }),
                                  }),
                        }),
                    ],
                }),
            });
        },
    });
}
var xL = n(533835),
    xD = n(65051),
    xF = n(51906),
    xO = n(851767),
    xq = n(555755),
    xG = n(150981),
    x$ = n(113494),
    xU = n(86147),
    xz = n(729475),
    xB = n(12470),
    xW = n(811893),
    xK = n(387758),
    xH = n(715482),
    xV = n(475815);
function xX(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: i,
            fullscreenFrame: a,
            onTogglePopout: s,
            poppedOut: o,
            onCloseMenu: c,
        } = e,
        d = (function (e, t) {
            let n = (0, pO.cR)(e?.id ?? null),
                l = (0, eA.Zv)(t),
                r = (0, h.bG)(
                    [pw.A, gS.A],
                    () => null != e && pw.A.getWindowOpen(eQ.MLl.ACTIVITY_POPOUT) && gS.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tO.x1)(e) || r || l) return null;
            let i = (0, pO.fl)(e.id);
            return null != i && (0, xV.Ub)(i) ? { active: n, toggle: () => (0, pO.U8)(e.id) } : null;
        })(a, t),
        f = n ? ln.PlayIcon : x$.PauseIcon,
        m = d?.active === !0 ? xU.FullscreenExitIcon : xz.FullscreenEnterIcon,
        g = o ? xB.WindowReturnIcon : xW.WindowLaunchIcon,
        p = eh.intl.string(em.default.WjdaFw),
        x = (0, pV.UJ)(t),
        v = null != x ? (0, gO.FO)(x) : null;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, u.jsxs)(ta.rX, {
            children: [
                (0, u.jsx)(ta.Dr, {
                    id: "toggle-pause",
                    icon: f,
                    leadingAccessory: { type: "icon", icon: f },
                    label: eh.intl.string(n ? em.default.ZKd2Cw : em.default.VHxerm),
                    subtext: i ? p : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != d
                    ? (0, u.jsx)(ta.Dr, {
                          id: "toggle-fullscreen",
                          icon: m,
                          leadingAccessory: { type: "icon", icon: m },
                          label: eh.intl.string(d.active ? eh.t.Z7MyNB : eh.t.OIDkcp),
                          action: d.toggle,
                      })
                    : null,
                null != s
                    ? (0, u.jsx)(ta.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: eh.intl.string(o ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                          subtext: i && !o ? p : void 0,
                          disabled: i && !o,
                          action: s,
                      })
                    : null,
                null != v
                    ? (0, u.jsx)(ta.Dr, {
                          id: "open-devtools",
                          icon: xK.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: xK.AngleBracketsIcon },
                          label: eh.intl.string(em.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function xY(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xX, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, u.jsx)(tQ.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nQ.ChevronSmallDownIcon : xH.ChevronLargeDownIcon,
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
var xZ = n(705609);
function xJ(e) {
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
function xQ(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(tQ.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function x0(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        g,
        v,
        j,
        y,
        w,
        k,
        I,
        C,
        S,
        {
            project: N,
            toolbar: E,
            activeMode: _,
            activeTarget: M,
            onCloseApp: P,
            onAdd: R,
            widgetRefreshApplicationId: T,
            previewPaused: L,
            onTogglePreviewPaused: D,
            onTogglePopout: F,
            poppedOut: O,
            agentDrivingPreview: q,
            previewControlsBlocked: G,
            blockedPreviewControlLabel: $,
            previewPanelId: U,
            editToggle: z,
            solid: B = !1,
            hidePinnedAppOpen: W = !1,
            animateEntrance: K = !1,
        } = e,
        {
            previewTargetOptions: H,
            handleSelectPreviewTarget: V,
            handleReorderPreviewTargets: X,
            previewFrame: Y,
            refreshFrame: Z,
            isRefreshing: J,
            handleRefresh: Q,
            mobilePreview: ee,
            mobilePreviewLabel: et,
            handleToggleMobilePreview: en,
            landscapePreview: el,
            rotatePreviewLabel: er,
            handleRotatePreview: ei,
        } = E,
        ea = "frame" === _,
        es = (0, A.A)(Y?.id),
        { pending: eo, refresh: ec } = (0, xA.A)(T),
        ed = eu(N.id) && !L,
        ef =
            ((n = (0, xL.A)(N)),
            (l = (0, of.fL)(N)),
            (r = N?.application_id ?? null),
            (i = N?.id ?? null),
            (s = null != (a = M?.mode === "frame" && M.surface === m.U.APP_CHANNEL ? M : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (g = (0, h.bG)(
                [rk.A, eV.A, lN.default, rA.A, tG.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tG.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(rk.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === eQ.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    eV.A.can(eQ.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, rw.m1)(e, lN.default, rA.A) === (0, xD.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, xD.A)(f);
                        return t.find((t) => (0, rw.m1)(t, lN.default, rA.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, s, l, r, i, c, f],
            )),
            (v = M?.mode === "widget"),
            o.useMemo(
                () =>
                    n
                        ? v
                            ? { type: "profile" }
                            : null != l && null != g
                              ? { type: "app_channel", guildId: l, channelId: g }
                              : null
                        : null,
                [n, v, l, g],
            )),
        eg =
            ((t = M?.mode === "widget"),
            (j = (0, xL.A)(N)),
            (y = (0, h.bG)([e4.default], () => e4.default.getId())),
            (w = t && ("guild" === N.install_scope || N.owner_user_id === y)),
            (k = j && N.supported_surfaces?.includes(eO.q7.PROFILE_WIDGET) === !0),
            (I = (0, h.bG)(
                [eX.Ay, tT.A],
                () =>
                    "user" === N.install_scope &&
                    (eX.Ay.getIntegrationStatus(N.id) ?? tT.A.getIntegrationStatus(N.id))
                        ?.owner_authorization_revoked === !0,
                [N.id, N.install_scope],
            )),
            (C = w && k && !I),
            o.useEffect(() => {
                C && (0, xF.yO)((0, sY.eO)(y));
            }, [C, y]),
            (S = (0, h.bG)(
                [xO.A],
                () => {
                    if (!C) return !1;
                    let e = xO.A.getUserProfile(y);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, uX.E)(e, N.application_id));
                },
                [C, y, N.application_id],
            )),
            t ? (w && !C ? "publish_first" : j && null != S ? (S ? "add" : "open") : null) : null),
        ep = o.useCallback(
            () =>
                (0, fn.D5)({
                    type: "profile_widget",
                    guildId: "guild" === N.install_scope ? (N.guild_id ?? void 0) : void 0,
                    applicationId: N.application_id,
                }),
            [N.application_id, N.guild_id, N.install_scope],
        ),
        ex = (0, xq.A)(N, ep, xG.A),
        ev = ea ? (0, xI.A)(Y) : null,
        eb = (0, h.bG)([tz.A], () => tz.A.isPinned(N.id), [N.id]),
        ej = ea && (0, tW._)(N, !0),
        ey = eh.intl.string(em.default.B6hJQC),
        ew = null;
    if ("publish_first" === eg) {
        let e = eh.intl.string(em.default.kDnsfQ);
        ew = (0, u.jsx)(tc.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, u.jsx)(b.$, {
                variant: "primary",
                size: "sm",
                text: ey,
                "aria-label": `${ey}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eg
            ? (ew = (0, u.jsx)(b.$, {
                  variant: "primary",
                  size: "sm",
                  text: ey,
                  loading: ex.adding,
                  disabled: ex.disabled,
                  onClick: ex.add,
              }))
            : "open" === eg
              ? (ew = (0, u.jsx)(b.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eh.intl.string(em.default["+W6q0F"]),
                    onClick: ep,
                }))
              : ef?.type === "app_channel"
                ? (ew = (0, u.jsx)(b.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eh.intl.string(em.default.BNaTA3),
                      onClick: () => (0, fn.D5)(ef),
                  }))
                : ej &&
                  (eb
                      ? W ||
                        (ew = (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.g9lhyb),
                            onClick: () => (0, tK.gD)(N.id),
                        }))
                      : (ew = (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            icon: xa.PinUprightIcon,
                            text: eh.intl.string(em.default.srLfk0),
                            onClick: () => (0, tK.x9)(N.id, N.name),
                        })));
    let ek = null;
    "widget" === _
        ? null != T &&
          (ek = (0, u.jsx)(xQ, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default["/nOi5n"]),
              disabled: eo,
              onClick: ec,
          }))
        : (0, tO.x1)(Z) &&
          (ek = (0, u.jsx)(xQ, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default.FZIHQN),
              disabled: J,
              onClick: Q,
          }));
    let eA = $(et),
        eI = $(er),
        eC =
            null != z || null != ek || ea || es
                ? (0, u.jsxs)("div", {
                      className: B ? xZ.RL : xZ.Io,
                      children: [
                          z,
                          ea
                              ? (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(xQ, {
                                            icon: ee ? xj.ScreenIcon : xy.MobilePhoneIcon,
                                            label: eA,
                                            disabled: G,
                                            onClick: en,
                                        }),
                                        ee
                                            ? (0, u.jsx)(tQ.Ay.Icon, {
                                                  icon: xw.RotateIcon,
                                                  tooltip: eI,
                                                  "aria-label": eI,
                                                  role: "switch",
                                                  "aria-checked": el,
                                                  selected: el,
                                                  disabled: G,
                                                  onClick: ei,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          ek,
                          null != ev
                              ? (0, u.jsx)(xQ, {
                                    icon: ev.muted ? xk.VoiceXIcon : th.VoiceNormalIcon,
                                    label: ev.label,
                                    onClick: ev.toggle,
                                })
                              : null,
                          es
                              ? (0, u.jsx)(xQ, {
                                    icon: x.DoorExitIcon,
                                    label: eh.intl.string(em.default["/TlGcK"]),
                                    onClick: P,
                                })
                              : null,
                          ea
                              ? (0, u.jsx)(xY, {
                                    projectId: N.id,
                                    previewPaused: L,
                                    pauseDisabled: !L && q,
                                    onTogglePreviewPaused: D,
                                    drawing: ed,
                                    fullscreenFrame: L ? null : Y,
                                    onTogglePopout: F,
                                    poppedOut: O,
                                    smallChevron: B,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": K ? "" : void 0,
        className: d()(xZ.M0, { [xZ.fR]: B, [tX.CI]: K }),
        onFocus: B ? xJ : void 0,
        children: [
            (0, u.jsx)(t_, {
                targets: H,
                activeTarget: M,
                projectName: N.name,
                onSelect: V,
                onReorder: X,
                onAdd: R,
                panelId: U,
                solid: B,
            }),
            (0, u.jsxs)("div", {
                className: xZ.o1,
                children: [
                    (0, u.jsx)(xT, {
                        project: N,
                        previewApplicationId: N.preview_application_id ?? N.application_id,
                        previewFrameId: (0, tO.x1)(Y) ? Y.id : null,
                        previewPaused: L,
                        solid: B,
                    }),
                    B ? null : ew,
                    eC,
                    B ? ew : null,
                ],
            }),
        ],
    });
}
function x1(e) {
    let {
            projectId: t,
            pinned: n,
            onPin: l,
            onUnpin: r,
            onEdit: i,
            onOpenSettings: a,
            onTogglePopout: s,
            poppedOut: c,
            onCloseApp: d,
        } = e,
        f = o.useRef(null),
        m = eh.intl.string(eh.t["UKOtz+"]),
        h = c ? xB.WindowReturnIcon : xW.WindowLaunchIcon;
    return (0, u.jsx)(to.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(ti.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eh.intl.string(eh.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    null != s || null != d
                        ? (0, u.jsxs)(ta.rX, {
                              children: [
                                  null != s
                                      ? (0, u.jsx)(ta.Dr, {
                                            id: "toggle-popout",
                                            label: eh.intl.string(c ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                                            icon: h,
                                            leadingAccessory: { type: "icon", icon: h },
                                            action: s,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(ta.Dr, {
                                            id: "close-app",
                                            label: eh.intl.string(em.default["/TlGcK"]),
                                            icon: x.DoorExitIcon,
                                            leadingAccessory: { type: "icon", icon: x.DoorExitIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != i || null != a
                        ? (0, u.jsxs)(ta.rX, {
                              children: [
                                  null != i
                                      ? (0, u.jsx)(ta.Dr, {
                                            id: "edit-app",
                                            label: eh.intl.string(em.default.jMMrDM),
                                            icon: oI.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: oI.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != a
                                      ? (0, u.jsx)(ta.Dr, {
                                            id: "settings",
                                            label: eh.intl.string(em.default.FzfmQ8),
                                            icon: v.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: v.SettingsIcon },
                                            action: a,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, u.jsx)(ta.rX, {
                        children: n
                            ? (0, u.jsx)(ta.Dr, {
                                  id: "unpin",
                                  label: eh.intl.string(em.default.fQk4Zq),
                                  icon: xi.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: xi.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(ta.Dr, {
                                  id: "pin",
                                  label: eh.intl.string(em.default.ACVCM1),
                                  icon: xa.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: xa.PinUprightIcon },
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
                ref: f,
                icon: ub.MoreHorizontalIcon,
                tooltip: l ? null : m,
                "aria-label": m,
                "aria-haspopup": "menu",
                "aria-expanded": l,
                selected: l,
                onClick: n,
            });
        },
    });
}
var x2 = n(134431),
    x3 = n(962998),
    x4 = n(984782),
    x5 = n(204857),
    x6 = n(550048),
    x8 = n(278416),
    x7 = n(456106),
    x9 = n(995273),
    ve = n(47031),
    vt = n(78921),
    vn = n(98329);
let vl = {
        ...vt.P,
        name: x8.TagIcon,
        description: mP.CircleInformationIcon,
        icon: oQ.ImageIcon,
        cover: x7.ImageTextIcon,
        permission: uL.ShieldIcon,
    },
    vr = [
        { group: "added", label: () => eh.intl.string(em.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eh.intl.string(em.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eh.intl.string(em.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eh.intl.string(em.default.TK2mQq), color: "text-feedback-warning" },
    ];
function vi(e) {
    let { change: t } = e,
        n = vl[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: vn.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vn.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: vn.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: vn.qn,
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
        className: vn.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vn.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? vn.Ep : vn.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: vn.qn,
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
function va(e) {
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
        m = (0, eZ.Ay)(d, f),
        {
            changes: h,
            summaryItems: g,
            summaryLoading: p,
            pendingBotPermissions: x,
            viewPlacement: v,
            appChannelsLimitCaption: b,
            removedAppChannelIds: j,
        } = (0, x2._k)(d),
        y = (0, x6.Ay)(d, m?.status ?? null, v, j),
        A = g.length > 0 || p,
        I = y.changed || g.length > 0 || h.some((e) => "cant_add" !== e.group),
        C = o.useId(),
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
            (0, x5.rJ)(t, {
                pendingBotPermissions: x,
                viewPlacement: y.viewPlacement,
                removedAppChannelIds: j,
                renames: y.renames,
            }));
    }
    return (0, u.jsxs)("div", {
        ref: c,
        className: vn.SW,
        role: "region",
        "aria-labelledby": C,
        onMouseEnter: l,
        onMouseLeave: r,
        onFocusCapture: i,
        onBlurCapture: a,
        onKeyDown: s,
        children: [
            (0, u.jsxs)("div", {
                className: vn.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: vn.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: C,
                                variant: "heading-md/semibold",
                                children: eh.intl.string(em.default.XhR1Pu),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eh.intl.string(I ? em.default.VkrhaO : em.default.zujdWF),
                            }),
                        ],
                    }),
                    A || h.length > 0
                        ? (0, u.jsxs)("div", {
                              className: vn.TN,
                              children: [
                                  A
                                      ? (0, u.jsxs)("section", {
                                            className: vn.Os,
                                            "aria-labelledby": S,
                                            children: [
                                                (0, u.jsx)(k.E, {
                                                    id: S,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eh.intl.string(em.default.wwaNfN),
                                                }),
                                                g.length > 0
                                                    ? (0, u.jsx)("ul", {
                                                          className: vn.QW,
                                                          children: g.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: vn.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: vn.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: vn.g5,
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
                                                          className: vn.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, u.jsx)(k.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eh.intl.string(em.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  vr.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = h.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${C}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: vn.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: vn.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? y.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: vn.nM,
                                                                        onKeyDown: _,
                                                                        children: (0, u.jsx)(ve.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(vi, { change: e }, e.key);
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
                              className: vn.Os,
                              "aria-labelledby": `${C}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${C}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eh.intl.string(em.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: vn.Ge,
                                      children: y.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: vn.nM,
                                                  onKeyDown: _,
                                                  children: [
                                                      (0, u.jsx)(ve.A, { ...n }),
                                                      y.renames?.some((e) => "id" in e && e.id === t)
                                                          ? (0, u.jsx)(k.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-subtle",
                                                                children: eh.intl.string(em.default.A7KWfD),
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
                      className: vn.qr,
                      children: (0, u.jsx)("div", {
                          className: vn.Ub,
                          children: (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: eh.intl.formatToPlainString(em.default.NuKw7I, { time: (0, x9.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let vs = (0, n(196765).v)(() => ({ request: null })),
    vu = new Map();
function vo(e) {
    vs.setState({ request: e });
}
function vc(e) {
    vs.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function vd(e) {
    return vs.getState().request?.projectId === e;
}
function vf(e) {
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
                    vu.set(t, (vu.get(t) ?? 0) + 1),
                    () => {
                        let e = (vu.get(t) ?? 1) - 1;
                        e > 0 ? vu.set(t, e) : (vu.delete(t), vd(t) && vc(t));
                    }
                ),
                [t],
            ),
            vs((e) => (e.request?.projectId === t ? e.request : null))),
        h = o.useCallback(() => {
            vc(t);
        }, [t]);
    return (0, u.jsx)(to.Y, {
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
                : ((0, t2.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || h();
        },
        renderPopout: () =>
            null == m
                ? null
                : (0, u.jsx)(va, {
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
var vm = n(323140);
let vh = "input:not([disabled]), textarea:not([disabled])";
function vg() {
    return (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: vm.Hv, itemClassName: vm.C5 });
}
function vp(e) {
    var t;
    let { project: n, button: l } = e,
        { publishOptions: r, publish: i, state: a, variant: s, text: c, hint: f } = l,
        m = (0, on.A)(n.id, i, r),
        g = i?.status?.safetyHold === !0,
        p = i?.isUpdate === !0 && !g,
        x = (function (e, t, n) {
            let { changes: l, listed: r, summaryItems: i } = (0, x2._k)(e),
                { changed: a } = (0, x6.Bl)(e);
            return r && (a || i.length > 0 || l.some((e) => "cant_add" !== e.group))
                ? "primary"
                : n && !(0, eZ.t8)(e)
                  ? "secondary"
                  : t;
        })(n.id, s, p),
        v = (0, x6.Bl)(n.id),
        j = (0, x5.r0)(n.id),
        y = ((t = n.id), vs((e) => e.request?.projectId === t)),
        w = (0, xd.UC)(n.id),
        k = i?.guildId ?? null,
        A = (0, h.bG)([sZ.A, xO.A], () => (0, ir.AS)(n, k), [n, k]),
        I = o.useRef(null),
        C = o.useRef(null),
        S = o.useRef(!1),
        N = o.useRef(!1),
        E = o.useRef(!1),
        _ = o.useRef(null),
        M = o.useRef(null),
        P = j || "publishing" === a,
        R = null != i && !i.disabled && !P && !g && (0, x2.SB)(i.status) && !(0, x4.Qg)(n.install_scope, i.status, A),
        T = f ?? ("up_to_date" !== a || R ? null : eh.intl.string(em.default.fkonYz)),
        L = null != i && ("guild" === n.install_scope || "primary" === s || "primary" === x || P || y || g),
        [D] = o.useState(L),
        F = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                null != M.current && (clearTimeout(M.current), (M.current = null)));
        }, []),
        O = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                !vd(n.id) ||
                    S.current ||
                    N.current ||
                    C.current?.contains(document.activeElement) === !0 ||
                    (null != M.current && clearTimeout(M.current),
                    (M.current = setTimeout(() => {
                        ((M.current = null),
                            S.current || N.current || C.current?.contains(document.activeElement) === !0 || vc(n.id));
                    }, 150))));
        }, [n.id]),
        q = o.useCallback(() => {
            null != M.current && (clearTimeout(M.current), (M.current = null));
        }, []),
        G = o.useCallback(() => {
            ((N.current = !0), q());
        }, [q]),
        $ = o.useCallback(() => {
            ((N.current = !1), O());
        }, [O]),
        U = o.useCallback(
            (e) => {
                let t = e.relatedTarget;
                ((0, t2.vq)(t, Node) && (C.current?.contains(t) === !0 || I.current?.contains(t))) ||
                    S.current ||
                    N.current ||
                    O();
            },
            [O],
        ),
        z = o.useCallback(() => {
            let e = C.current?.contains(document.activeElement) === !0;
            (F(), (N.current = !1), vc(n.id), e && ((E.current = !0), I.current?.focus(), (E.current = !1)));
        }, [F, n.id]),
        B = o.useCallback(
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
        (o.useEffect(() => {
            R || (F(), (N.current = !1), vc(n.id));
        }, [R, F, n.id]),
        o.useEffect(() => {
            !y && ((N.current = !1), v.blocked && (0, x6.KP)(n.id));
        }, [y, v.blocked, n.id]),
        o.useEffect(() => F, [F]),
        !L)
    )
        return null;
    function W() {
        null == i || i.disabled || P || g || ((0, x3.dx)(n.id), R && (0, x2.ms)(n.id));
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
            (W(), q(), vd(n.id) || vo({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
    }
    function H(e) {
        if (!vd(n.id)) return;
        let t = e.relatedTarget;
        ((0, t2.vq)(t, Node) && C.current?.contains(t) === !0) || S.current || N.current || vc(n.id);
    }
    function V(e) {
        if (vd(n.id)) {
            if ("Escape" === e.key) {
                (e.preventDefault(), F(), vc(n.id));
                return;
            }
            if ("ArrowDown" === e.key) {
                let t = C.current?.querySelector(vh);
                null != t && (e.preventDefault(), q(), t.focus());
            }
        }
    }
    function X() {
        if (v.blocked) {
            if (R && y) {
                let e =
                    C.current?.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]') ??
                    C.current?.querySelector(vh);
                e?.focus();
                return;
            }
            (0, x6.KP)(n.id);
        }
        (F(), (N.current = !1), vc(n.id), m("header"));
    }
    return (0, u.jsx)("div", {
        "data-conjure-entrance": !0,
        className: d()(vm.As, { [tX.CI]: !D }),
        onMouseEnter: function () {
            ((S.current = !0),
                W(),
                !R ||
                    (q(),
                    vd(n.id) ||
                        (null != _.current && clearTimeout(_.current),
                        (_.current = setTimeout(() => {
                            ((_.current = null),
                                vd(n.id) || vo({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
                        }, 250)))));
        },
        onMouseLeave: function () {
            ((S.current = !1), O());
        },
        onContextMenu:
            null == w
                ? void 0
                : (e) => {
                      (0, tu.jA)(e, () =>
                          (0, u.jsx)(ti.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eh.intl.string(eh.t.ogxXGq),
                              onClose: tu.Z_,
                              onSelect: tu.Z_,
                              children: (0, u.jsx)(ta.Dr, {
                                  id: "unpublish-from-server",
                                  label: eh.intl.string(em.default.mS61Dm),
                                  color: "danger",
                                  action: () => (0, xm.A)({ project: n, target: w, action: "remove" }),
                              }),
                          }),
                      );
                  },
        children: (0, u.jsx)(vf, {
            projectId: n.id,
            buttonRef: I,
            popoutRef: C,
            onPopoutMouseEnter: G,
            onPopoutMouseLeave: $,
            onPopoutFocusCapture: q,
            onPopoutBlurCapture: U,
            onPopoutKeyDown: B,
            onPopoutEscape: z,
            children: (e) =>
                (0, u.jsx)(tc.m, {
                    text: e ? null : T,
                    targetElementRef: I,
                    children: (0, u.jsx)(b.$, {
                        buttonRef: I,
                        size: "sm",
                        variant: P ? "primary" : x,
                        icon: P ? vg : void 0,
                        text:
                            j && "publishing" !== a
                                ? eh.intl.string(em.default.Rhx0rn)
                                : "secondary" !== s || g
                                  ? c
                                  : eh.intl.string(em.default["120EFN"]),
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
var vx = n(631417);
function vv(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: a = !1 } = e,
        s = eh.intl.string(em.default.FzfmQ8);
    return (0, u.jsx)(C.A, {
        hideSearch: !0,
        toolbar: n,
        className: vx.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: vx.QF,
            children: [
                null == r
                    ? (0, u.jsx)(oI.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nf.A.colors.ICON_STRONG,
                          className: vx.Kk,
                      })
                    : null,
                null != l
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)(C.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, u.jsx)(C.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r
                    ? null != i
                        ? (0, u.jsx)(tc.m, {
                              asContainer: !0,
                              text: s,
                              position: "bottom",
                              children: (0, u.jsx)(ts.D, {
                                  className: vx.FF,
                                  onClick: i,
                                  "aria-label": s,
                                  children: (0, u.jsx)(rv.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(rv.A, { project: r, size: "title", className: vx.VJ })
                    : null,
                (0, u.jsx)(C.A.Title, { className: vx.Qw, wrapperClassName: vx.DD, children: t }),
                a
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: vx.qY,
                          children: [
                              (0, u.jsx)(rO.PencilIcon, {
                                  size: "xxs",
                                  color: nf.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eh.intl.string(em.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
function vb(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        N = "pinned" === c,
        [E, _] = o.useState(!1),
        M = N && !E,
        P = o.useContext(eP.A),
        [R] = o.useState(() => (null != P ? eT.A.getProjectView(P) : null)),
        [D, O] = o.useState(!N && (R?.chatOpen ?? !0)),
        [q, G] = o.useState(!N && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != P && (0, eR.g7)(P, { chatOpen: D, debugOpen: q });
    }, [P, D, q]);
    let $ = o.useCallback(
            (e) => {
                null != P && (0, eR.g7)(P, { previewSelection: e });
            },
            [P],
        ),
        U = ek(),
        z = eC("ConjureSelectedProjectScreen"),
        B = o.useCallback(() => O(!0), []),
        W = o.useCallback(() => {
            (G(!1), O(!0));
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
                                (0, e_.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, g.P0)({
                                                        text: eh.intl.formatToPlainString(em.default.Z4n6LX, {
                                                            title: (0, eE.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eM.c)(o, r);
                                                null != e && (0, g.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, g.P0)({
                                                    text: eh.intl.string(em.default["PSdo+w"]),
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
            checkingIntegration: et,
            previewReady: en,
            hasFrame: ea,
        } = (function (e) {
            let [t, n] = o.useState(null),
                l = e?.id ?? null,
                r = o.useRef(l),
                i = o.useRef(null);
            r.current = l;
            let a = (0, h.bG)(
                    [eX.Ay, tT.A],
                    () => (null == l ? null : (eX.Ay.getIntegrationStatus(l) ?? tT.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, e1.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                m = a?.bot_permissions_changed === !0,
                g = (0, eW.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: d,
                    integrationInstalled: a?.integration_installed ?? null,
                    botPermissionsChanged: m,
                });
            o.useEffect(() => {
                g &&
                    !c &&
                    null != s &&
                    (async function (e) {
                        try {
                            await (0, e1.TA)(e);
                        } catch {}
                    })(s);
            }, [m, c, g, s]);
            let p = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tR.CG)(l)?.catch(() => (0, tR.U1)(l, e.signal)) ?? (0, tR.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || i.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                o.useEffect(
                    () => (
                        p(),
                        () => {
                            (i.current?.abort(), (i.current = null));
                        }
                    ),
                    [p],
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
        es = (0, h.bG)([tG.A], () => (null == V ? null : tG.A.getPublishStatus(V)), [V]),
        eb = (0, h.bG)([tq.A], () => (null == V ? null : tq.A.getPublishStatus(V)), [V]),
        ej = (0, t$.YF)(es, eb, r, X),
        { showControls: ew, onPreviewShown: eI } = (0, tP.Sr)(r, X, ej),
        eq = es?.previewAppChannels ?? X?.preview_app_channels ?? eb?.previewAppChannels,
        eG = ej?.views?.views,
        e$ = ej?.publishState ?? null,
        e9 = (0, f.zy)().state?.conjureEntryPoint,
        te = (0, h.bG)(
            [ex.Ay],
            () => {
                if (null == V) return !1;
                let e = ex.Ay.getConnState(V);
                return "failed" === e || "closed" === e;
            },
            [V],
        ),
        tt = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, h.cf)(
                [tG.A],
                () => {
                    let t = null == e ? null : tG.A.getPublishStatus(e);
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
                              title: l ?? eh.intl.string(em.default.sU2td9),
                              body: r ?? eh.intl.format(em.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(V),
        tn = (0, ev.A)(V),
        tl = (0, h.bG)([eF.A], () => (null == V ? null : eF.A.getOrder(V)), [V]),
        tr = (0, h.bG)([eF.A], () => null != V && eF.A.hasSynced(V), [V]),
        ti = o.useCallback(
            (e) => {
                if (null == V) return !1;
                let t = (0, ez.gR)(V, e);
                return (t || (0, g.P0)({ text: eh.intl.string(em.default.sxPbJj), variant: "critical" }), t);
            },
            [V],
        ),
        {
            availability: ta,
            activeMode: ts,
            setMode: tu,
            frameSurface: to,
            frameSurfaceOptions: tc,
            setFrameSurface: td,
            appChannel: tf,
            setAppChannel: tm,
            view: th,
            setView: tg,
            frameLaunchParams: tp,
            widgetApplicationId: tx,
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
                    previewAppChannels: d = e8,
                    previewViews: f = e7,
                    previewSurfaceOrder: g,
                    previewSurfaceOrderReady: p,
                    initialSelection: x,
                    onSelectionChange: v,
                } = e,
                b = p ?? null != g,
                [j, y] = o.useState(x?.mode ?? null),
                [w, k] = o.useState(x?.frameSurface ?? null),
                [A, I] = o.useState(x?.appChannel ?? null),
                [C, S] = o.useState(x?.view ?? null),
                [N, E] = o.useState(t),
                [_, M] = o.useState(() => ({ appId: t, order: g, settled: b }));
            N !== t
                ? (E(t),
                  M({ appId: t, order: g, settled: b }),
                  null != N &&
                      (y(x?.mode ?? null), k(x?.frameSurface ?? null), I(x?.appChannel ?? null), S(x?.view ?? null)))
                : !_.settled && (b || g !== _.order) && M({ appId: t, order: g, settled: b });
            let P = o.useRef(v);
            (o.useLayoutEffect(() => {
                P.current = v;
            }),
                o.useEffect(() => {
                    P.current?.({ mode: j, frameSurface: w, appChannel: A, view: C });
                }, [j, w, A, C]));
            let R = null != n && n === t ? n : null,
                T = (0, h.bG)([e4.default], () => e4.default.getId()),
                { applicationWidgetConfig: L } = (0, e0.A)(T, R ?? void 0),
                D = L?.surfaces,
                F = (0, eW.yZ)(D),
                O = null != R && (u ? F.hasMainCard : F.hasAny),
                { data: q } = (0, e1.YY)(n ?? void 0),
                G = null != n && q?.bot?.id != null,
                { data: $, isLoading: U } = (0, e1.YY)(t ?? void 0),
                z = l || (0, e3.X)($),
                B = null != t && U && null == $,
                W = (0, eW.P5)(r, {
                    legacy: { hasFrame: z, hasProfileWidget: O, hasBotDm: G },
                    widgetResolvable: null != R,
                    botDmResolvable: G,
                }),
                K = f.length > 0,
                H = (0, eW.Xm)({
                    installScope: i,
                    ...W,
                    hasFrame: W.hasFrame || K,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                V = o.useMemo(() => (0, e5.ku)(r, f), [r, f]),
                X = _.appId === t ? _.order : g,
                Y = o.useMemo(() => (0, eK.FO)((0, eK.Fd)(H.modes, V, d, f), X), [H.modes, V, d, f, X]),
                Z = o.useMemo(() => ({ ...H, defaultMode: Y[0]?.mode ?? H.defaultMode }), [H, Y]),
                J = o.useMemo(() => (0, eK.n4)(Y), [Y]),
                {
                    frameSurface: Q,
                    view: ee,
                    appChannel: et,
                } = (0, e5.hv)({ frameSurface: w, appChannel: A, view: C }, V, d, f, J),
                en = ee?.id ?? et,
                el = o.useMemo(() => (null == en ? void 0 : { customId: en }), [en]);
            return (
                o.useEffect(() => {
                    null != t && (0, e6.sY)(t, Q, en);
                }, [t, Q, en]),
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
                        n = V.map(e5.BR),
                        l = !K && (0 === e.length || V.includes(m.U.MAIN));
                    for (let r of (0, e6.Mm)(t)) {
                        let t = (0, e6._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === m.U.APP_CHANNEL ? l : !K) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e2.r)(r.id);
                    }
                }, [t, K, f, d, V]),
                {
                    availability: Z,
                    isResolving: B,
                    activeMode: B ? null : (0, eW.Qs)(j, Z),
                    setMode: y,
                    frameSurface: Q,
                    frameSurfaceOptions: V,
                    setFrameSurface: k,
                    appChannel: et,
                    setAppChannel: I,
                    view: ee,
                    setView: S,
                    frameLaunchParams: el,
                    widgetApplicationId: R,
                }
            );
        })({
            applicationId: r?.preview_application_id ?? null,
            previewApplicationId: r?.preview_application_id ?? null,
            declaredActivity: ea,
            previewSupportedSurfaces: r?.preview_supported_surfaces,
            installScope: r?.install_scope ?? null,
            ownerAuthorizationRevoked: X?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: X?.test_app_authorization_missing === !0,
            supportsOverlay: r?.preview_supported_surfaces?.includes(eO.q7.OVERLAY) === !0,
            previewAppChannels: eq,
            previewViews: eG,
            previewSurfaceOrder: tl,
            previewSurfaceOrderReady: tr,
            initialSelection: R?.previewSelection,
            onSelectionChange: $,
        }),
        tv = eU(r);
    ((0, eB.x)(V, (e) => {
        ta.modes.includes(e) && tu(e);
    }),
        ey(V, () => {
            (O(!0), G(!0));
        }));
    let tb = ta.modes.includes("frame"),
        tj = (0, h.bG)([eD.A], () => eD.A.isPaused(V), [V]),
        ty = (function (e) {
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
                    setFrameSurface: m,
                    setAppChannel: g,
                    setView: p,
                } = e,
                x = o.useMemo(() => (0, eK.FO)((0, eK.Fd)(n, i, a, s), u), [n, i, a, s, u]),
                v = o.useCallback((e) => (0, eK.IU)(e, f, m, g, p), [g, m, f, p]),
                b = o.useMemo(() => (null == c ? void 0 : (e) => c((0, eK.aw)(u, e.map(eK.F_)))), [c, u]),
                j = (0, h.bG)([tF.A], () => tF.A.isBuilderPreviewMobile()),
                y = eh.intl.string(j ? em.default.tKGF0Q : em.default.peqEOY),
                w = o.useCallback(() => (0, eL.GG)(!j), [j]),
                k = (0, h.bG)([tF.A], () => tF.A.isBuilderPreviewLandscape()),
                A = eh.intl.string(k ? em.default.tunI2l : em.default.DoNdjA),
                I = o.useCallback(() => (0, eL.Lw)(!k), [k]),
                C = (0, e6.jS)(t),
                S = d?.customId,
                N = o.useMemo(() => (0, e6.Op)(C, r, S), [C, r, S]),
                E = o.useMemo(
                    () =>
                        x.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === S ? [] : [(0, e6.Op)(C, e.surface, t)];
                        }),
                    [x, C, S],
                ),
                _ = (0, tD.A)(t?.preview_application_id ?? null, N),
                M = (0, tD.A)(t?.preview_application_id ?? null, e6.p$),
                P = "overlay" === l ? M : _,
                R = (0, tO.x1)(P) && P.data.proxyTicketRefreshing,
                T = o.useCallback(() => {
                    if (null != P && !R)
                        for (let e of "overlay" === l ? [P] : (0, e6.Mm)(P.applicationId))
                            (0, tO.x1)(e) && !e.data.proxyTicketRefreshing && tL.A.refreshProxyTicket(e.id);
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
            modes: ta.modes,
            activeMode: ts,
            frameSurface: to,
            frameSurfaceOptions: tc,
            previewAppChannels: eq,
            previewViews: eG,
            previewSurfaceOrder: tl,
            onReorderPreviewTargets: null == tt ? ti : void 0,
            frameLaunchParams: tp,
            setMode: tu,
            setFrameSurface: td,
            setAppChannel: tm,
            setView: tg,
        }),
        { previewSurface: tw, backgroundPreviewSurfaces: tk, previewFrame: tA } = ty,
        tI = r?.preview_application_id ?? null;
    o.useEffect(() => {
        null != tI &&
            (M && null != V && null != tA ? (0, eg.EQ)(tI, { frameId: tA.id, projectId: V }) : (0, eg.lw)(tI));
    }, [M, tI, tA, V]);
    let tC = (0, A.A)(tA?.id),
        tS = (0, I.A)(tA),
        tE = tb && !tj,
        t_ = eu(V),
        tZ = tS.isPoppedOut ? em.default.pmkK8i : tj ? em.default.Yet11p : null,
        tJ = null != tZ;
    function tQ(e) {
        return null == tZ ? e : eh.intl.formatToPlainString(tZ, { label: e });
    }
    let t0 = o.useCallback(() => O(!1), []),
        t1 = o.useCallback(() => {
            (_(!0), O(!0));
        }, []);
    o.useEffect(() => {
        if (N) return (0, tB._9)(V, t1);
    }, [N, V, t1]);
    let t2 = o.useCallback(() => {
            (null != V && er(V),
                ty.mobilePreview && ty.handleToggleMobilePreview(),
                ta.modes.includes("frame") &&
                    (tu("frame"), to !== m.U.APP_CHANNEL && tc.includes(m.U.APP_CHANNEL) && td(m.U.APP_CHANNEL)),
                _(!1),
                O(!1),
                G(!1));
        }, [V, ty, ta.modes, tu, to, tc, td]),
        t3 = (0, h.bG)([tz.A], () => tz.A.isPinned(V), [V]),
        t4 = (0, tW._)(r, tb),
        t5 = o.useCallback(() => {
            null != r && (0, tK.x9)(r.id, r.name);
        }, [r]),
        t6 = o.useCallback(() => {
            null != r && (0, tK.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t8,
            designFeedbackToggleRef: t7,
            agentDrivingPreview: t9,
            designFeedbackLabel: ne,
            handleToggleDesignFeedback: nt,
        } = (function (e, t, n) {
            let { active: l } = F(e);
            o.useEffect(() => {
                null != e && l && !t && L(e);
            }, [e, l, t]);
            let r = o.useRef(null),
                i = (0, eA.Zv)(e),
                a = eh.intl.string(i ? em.default.Sme0T0 : l ? em.default.vn5Rzu : em.default["cl/Jyl"]),
                s = o.useCallback(() => {
                    if (null != e) {
                        if (l) return void L(e);
                        (n(), T(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: a,
                handleToggleDesignFeedback: s,
            };
        })(V, tE && (!tS.isPoppedOut || t_), W),
        [nn] = o.useState(() => S.isPlatformEmbedded && (0, tM.qM)());
    o.useEffect(() => {
        null != V && t_ && !tE && er(V);
    }, [V, t_, tE]);
    let nl = o.useCallback(() => {
            null != V &&
                (W(),
                (function (e) {
                    let t = Q(e);
                    if (null != t) {
                        t.active || ee(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = Z.getState();
                    Z.setState({ byProject: { ...n, [e]: J } });
                })(V),
                ei(V, "marker"));
        }, [V, W]),
        nr = o.useCallback(
            (e) => {
                null != V && (W(), (0, ep.MP)(V, e));
            },
            [V, W],
        ),
        ni = o.useCallback(() => {
            null != V && el(V);
        }, [V]),
        na =
            tJ && !t_
                ? tQ(eh.intl.string(em.default["XWU+XF"]))
                : eh.intl.string(t_ ? em.default.tuQ5f3 : t9 ? em.default.agwlrD : em.default["XWU+XF"]),
        ns = tJ ? tQ(eh.intl.string(em.default["cl/Jyl"])) : ne,
        nu = o.useCallback(() => {
            G((e) => !e && (O(!0), !0));
        }, []),
        no = o.useCallback(() => G(!1), []),
        nc = o.useCallback(() => {
            null != V && (0, eL._j)(V);
        }, [V]),
        nd = o.useCallback(() => {
            null != V && (tj ? (0, eL._j)(V) : (0, eL.di)(V, tA?.id));
        }, [V, tj, tA?.id]),
        nf = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tA?.id), (0, ex.Bn)(e), (0, e2.r)(t), (0, eL.rO)(e)), a());
        }, [r, tA?.id, a]),
        nm =
            ((t = (0, ef.z)(r)),
            (n = o.useCallback(
                (e) => {
                    if (null == r) return;
                    let t = r.id,
                        n = (0, ed.vt)(e);
                    null != n
                        ? (0, g.P0)({ text: n, variant: "critical" })
                        : (0, eo.A)({
                              title: eh.intl.formatToPlainString(em.default["Gm+u1+"], { name: r.name }),
                              subtitle: eh.intl.string(em.default.M7H3sJ),
                              confirmText: eh.intl.string(em.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  B();
                                  try {
                                      await (0, ec.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, g.P0)({ text: (0, ec.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, B],
            )),
            { onExport: t, onImport: (l = (0, ed.yN)(n)).open, importInput: l.input }),
        nh = o.useCallback(async () => {
            if (
                !(
                    null == V ||
                    (await (async function (e, t) {
                        return (0, eY.Qq)(eX.Ay.getIntegrationStatus(e))
                            ? (await (0, eJ.b)(e), eX.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, eZ.vL)(e, t)) !== "failed";
                    })(V, s))
                )
            ) {
                let e, t;
                (0, g.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? eX.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? eH.A.getGuild(e)
                                    : null) && eV.A.can(eQ.xBc.MANAGE_GUILD, t)
                            ? eh.intl.string(em.default.omAJZf)
                            : eh.intl.string(em.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        ng = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eO._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, eY.Qq)(t),
                s = (0, h.bG)([ex.Ay], () => null != l && ex.Ay.isPreviewBotReady(l), [l]),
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
        })(r, X, ts)
            ? (0, eW.aN)(ts, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: nh, loading: Y }
                : et && null == X && !(null != e$ ? "nothing_built" === e$ : "create" === e9 || "remix" === e9)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        np = (0, h.bG)([eX.Ay], () => null != V && eX.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || np) && a();
    }, [r, i, np, a]);
    let nx = (0, tU.A)(V, s, et || Y),
        { publishOptions: nv, pendingChanges: nb } = nx,
        nj = o.useCallback(() => {
            null != r && (0, tH.A)(r, s);
        }, [r, s]),
        ny = "frame" === ts && !tj && (0, tO.x1)(tA) && (tS.isPoppedOut || tS.canPopout),
        nw = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eN.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: K?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, K?.status, H],
        );
    (0, eS.z)(V, nw);
    let nk =
            null == r || tn
                ? void 0
                : () =>
                      (0, tV.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => nw("database"),
                      }),
        nA = ta.modes.includes("widget") && "available" === ta.profileState ? tx : null,
        nI = null != tt,
        nC = eh.intl.string(em.default.FzfmQ8),
        nS = eh.intl.string(em.default.xjJAQm),
        nN = eh.intl.string(em.default.FZIHQN),
        nE = eh.intl.string(em.default["/TlGcK"]),
        n_ = (0, u.jsx)(vv, {
            title: r?.name ?? eh.intl.string(em.default.G1WwgK),
            project: r,
            onOpenProjectSettings: M ? void 0 : nk,
            draft: !M && nb && !nI,
            actions:
                null == r
                    ? null
                    : M
                      ? (0, u.jsxs)("div", {
                            className: vm.FO,
                            children: [
                                (0, tO.x1)(ty.refreshFrame)
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: nN,
                                          "aria-label": nN,
                                          disabled: ty.isRefreshing,
                                          onClick: ty.handleRefresh,
                                      })
                                    : null,
                                tC
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: x.DoorExitIcon,
                                          tooltip: nE,
                                          "aria-label": nE,
                                          onClick: nf,
                                      })
                                    : null,
                                (0, u.jsx)(x1, {
                                    projectId: r.id,
                                    pinned: t3,
                                    onPin: t5,
                                    onUnpin: t6,
                                    onEdit: tn ? void 0 : t1,
                                    onOpenSettings: nk,
                                    onTogglePopout: ny ? (tS.isPoppedOut ? tS.popIn : tS.popOut) : void 0,
                                    poppedOut: tS.isPoppedOut,
                                    onCloseApp: (0, tO.x1)(tA) ? nf : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: vm.FO,
                            children: [
                                null != nk
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: v.SettingsIcon,
                                          tooltip: nC,
                                          "aria-label": nC,
                                          onClick: nk,
                                      })
                                    : null,
                                (0, u.jsx)(xb, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eX.PV)(r),
                                    onExport: nm.onExport,
                                    onHistory: () => nw(),
                                    onToggleDebug: U ? nu : void 0,
                                    debugOpen: q,
                                    onRemix: (0, eX.H_)(r) ? nj : void 0,
                                    canPinToRail: t4,
                                    pinnedToRail: t3,
                                    onPinToRail: t5,
                                    onUnpinFromRail: t6,
                                }),
                                (0, u.jsxs)("div", {
                                    className: vm.Cl,
                                    children: [
                                        ew
                                            ? (0, u.jsxs)(
                                                  o.Fragment,
                                                  {
                                                      children: [
                                                          (0, u.jsx)(tY, { projectId: r.id }),
                                                          nI ? null : (0, u.jsx)(vp, { project: r, button: nx }),
                                                      ],
                                                  },
                                                  r.id,
                                              )
                                            : null,
                                        N
                                            ? (0, u.jsx)(b.$, {
                                                  variant: "primary",
                                                  size: "sm",
                                                  text: eh.intl.string(em.default["OqbD+H"]),
                                                  onClick: t2,
                                              })
                                            : null,
                                    ],
                                }),
                                D || tn
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: vm.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(C.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nS,
                                                  "aria-label": nS,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nM = o.useId(),
        nP = (0, eK.M1)(ts, to, tf, th),
        nR = tb
            ? nn
                ? (0, u.jsx)(C.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: na,
                      "aria-label": na,
                      role: "switch",
                      "aria-checked": t_,
                      selected: t_,
                      disabled: (tJ || t9) && !t_,
                      onClick: t_ ? ni : nl,
                  })
                : (0, u.jsx)(C.A.Icon, {
                      ref: t7,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: ns,
                      "aria-label": ns,
                      role: "switch",
                      "aria-checked": t8,
                      selected: t8,
                      disabled: tJ || t9,
                      onClick: nt,
                  })
            : null,
        nT = ew && !M && null != r && ((null == es && !!te) || (null != e$ && "nothing_built" !== e$)),
        [nL, nD] = o.useState(() => ({ projectId: V, shown: nT }));
    nL.projectId !== V && nD({ projectId: V, shown: nT });
    let nF = nL.projectId === V ? nL.shown : nT,
        nO = nT
            ? (0, u.jsx)(x0, {
                  solid: z,
                  editToggle: nR,
                  project: r,
                  toolbar: ty,
                  activeMode: ts,
                  activeTarget: nP,
                  onCloseApp: nf,
                  onAdd: nr,
                  widgetRefreshApplicationId: nA,
                  previewPaused: tj,
                  onTogglePreviewPaused: nd,
                  onTogglePopout: ny ? (tS.isPoppedOut ? tS.popIn : tS.popOut) : void 0,
                  poppedOut: tS.isPoppedOut,
                  agentDrivingPreview: t9,
                  previewControlsBlocked: tJ,
                  blockedPreviewControlLabel: tQ,
                  previewPanelId: nM,
                  hidePinnedAppOpen: N,
                  animateEntrance: !nF,
              })
            : null,
        nq = (0, u.jsxs)("div", {
            className: d()(vm.nj, tX.TU),
            children: [
                nm.importInput,
                (0, u.jsx)("main", {
                    className: vm.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: vm.j5,
                                  children: [
                                      n_,
                                      (0, u.jsxs)("div", {
                                          className: vm.sD,
                                          children: [
                                              (0, u.jsx)(w.D, {
                                                  variant: "heading-lg/semibold",
                                                  children: eh.intl.string(em.default.G1WwgK),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-muted",
                                                  children: eh.intl.string(em.default.fINulo),
                                              }),
                                              (0, u.jsx)(b.$, {
                                                  variant: "secondary",
                                                  size: "sm",
                                                  text: eh.intl.string(em.default["WFJ/vb"]),
                                                  onClick: () => (0, tR.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : tn
                              ? (0, u.jsxs)("div", {
                                    className: vm.j5,
                                    children: [
                                        n_,
                                        (0, u.jsx)("div", {
                                            className: vm.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eh.intl.string(em.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != tt
                                ? (0, u.jsx)(eZ.bI.Provider, {
                                      value: nv,
                                      children: (0, u.jsxs)("div", {
                                          className: vm.j5,
                                          children: [
                                              n_,
                                              (0, u.jsxs)("div", {
                                                  className: vm.$b,
                                                  children: [
                                                      (0, u.jsx)(w.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: tt.title,
                                                      }),
                                                      (0, u.jsx)(k.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: tt.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, u.jsx)(eZ.bI.Provider, {
                                      value: nv,
                                      children: (0, u.jsx)(
                                          xl,
                                          {
                                              projectId: r.id,
                                              guildId: s,
                                              designFeedbackToggleRef: t7,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tw,
                                              frameLaunchParams: tp,
                                              backgroundPreviewSurfaces: tk,
                                              header: n_,
                                              controlBar: nO,
                                              solidToolbar: z,
                                              fullBleedApp: M,
                                              connectBuilder: !M,
                                              previewPanelId: null == nO ? void 0 : nM,
                                              previewPanelLabelledBy: null == nO || null == nP ? void 0 : tN(nM, nP),
                                              chatOpen: !M && D,
                                              onCloseChat: t0,
                                              debugOpen: U && q,
                                              onCloseDebug: no,
                                              onRestoreVersion: H,
                                              onImportProject: (0, eX.PV)(r) ? nm.onImport : void 0,
                                              restoreState: K,
                                              previewReady: en,
                                              previewGate: ng,
                                              availability: ta,
                                              activeMode: ts,
                                              widgetApplicationId: tx,
                                              overlayWidgetSize: tv,
                                              previewPaused: tj,
                                              onResumePreview: nc,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tP.gH.Provider, { value: eI, children: nq });
}
