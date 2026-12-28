let l, r, i;
n.d(t, { A: () => x0 });
var a,
    s,
    u = n(477900),
    o = n(582128),
    c = n(503698),
    d = n.n(c),
    f = n(806163),
    m = n(991690),
    h = n(855986),
    p = n(858899),
    g = n(663417),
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
    P = new Map(),
    M = new Set();
function R() {
    for (let e of [...M])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function T(e) {
    P.has(e) || (P.set(e, _), R());
}
function L(e) {
    P.delete(e) && R();
}
function D(e) {
    return (
        M.add(e),
        () => {
            M.delete(e);
        }
    );
}
function q(e) {
    let t = o.useCallback(() => (null == e ? E : (P.get(e) ?? E)), [e]);
    return o.useSyncExternalStore(D, t, t);
}
(n(134528), n(947204));
let O = { past: [], present: [], future: [] };
function F(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function $(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function G(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => $(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: $(e.from, t, n), to: $(e.to, t, n) };
        case "text":
            return { ...e, at: $(e.at, t, n) };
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
function K(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function W(e, t) {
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
                    return F(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return F(
                        e,
                        e.present.map((e) => (e.id === t.id ? G(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : F(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : F(e, []);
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
    ep = n(536608),
    eg = n(596556),
    ex = n(2177);
let ev = new Set(),
    eb = null;
function ej(e, t) {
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
                ev.add(t),
                () => {
                    ev.delete(t);
                }
            );
        }, [e]));
}
var ey = n(253932);
function ew() {
    return ey.Q_.useSetting() || !1;
}
var ek = n(573083);
let eA = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function eI(e) {
    return eA.useConfig({ location: e }).enabled;
}
var eC = n(686507),
    eS = n(380682),
    eN = n(128761),
    eE = n(517222),
    e_ = n(967008),
    eP = n(227007),
    eM = n(398773),
    eR = n(735769),
    eT = n(513845),
    eL = n(802905),
    eD = n(951178);
let eq = { width: 320, height: 240 };
function eO(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eq;
}
function eF(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e$(e) {
    return eO(e?.preview_overlay_widget ?? null);
}
var eG = n(855859),
    eU = n(238490);
function ez(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var eB = n(696645);
function eK(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var eW = n(71393),
    eH = n(576705),
    eV = n(260498),
    eX = n(814662),
    eY = n(738604),
    eZ = n(378749),
    eJ = n(652215),
    eQ = n(294323),
    e0 = n(627363),
    e1 = n(457827),
    e2 = n(25451),
    e4 = n(46653),
    e3 = n(373677),
    e5 = n(754027);
let e6 = [],
    e7 = [];
var e8 = n(289873),
    e9 = n(140735),
    te = n(178630);
function tt(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: te.u1, role: "status", children: (0, u.jsx)(e8.y, {}) })
        : (0, u.jsx)(e9.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eh.intl.string(eh.t.ZTNur7),
          });
}
var tn = n(52724),
    tl = n(939249),
    tr = n(165862),
    ti = n(477782),
    ta = n(954040),
    ts = n(866665),
    tu = n(408278),
    to = n(499373),
    tc = n(323384),
    td = n(983851),
    tf = n(794083),
    tm = n(861004),
    th = n(687966),
    tp = n(430392);
let tg = { [m.U.APP_CHANNEL]: tc.AppsIcon, [m.U.VOICE_CHANNEL]: td.VoiceNormalIcon, [m.U.MAIN]: tf.ActivitiesIcon };
function tx(e) {
    switch (e.mode) {
        case "frame":
            return tg[e.surface];
        case "widget":
            return tm.UserSquareIcon;
        case "overlay":
            return th.GameControllerIcon;
        case "bot":
            return tp.RobotIcon;
    }
}
var tv = n(989171);
let tb = [
    {
        id: "app-channel",
        icon: tx({ mode: "frame", surface: m.U.APP_CHANNEL }),
        label: em.default.giV2I7,
        prompt: em.default.cmSEup,
    },
    { id: "bot", icon: tx({ mode: "bot" }), label: em.default.hPEQqZ, prompt: em.default.we48he },
    { id: "profile-widget", icon: tx({ mode: "widget" }), label: em.default.UZRBAV, prompt: em.default.fQjSfg },
    { id: "overlay-widget", icon: tx({ mode: "overlay" }), label: em.default.SvQFfA, prompt: em.default["2mTz98"] },
];
function tj(e) {
    return eh.intl.string(!0 === e ? em.default.SWSZlt : em.default.h2z6Lc);
}
function ty(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, u.jsx)(tr.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tj(l),
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(ti.rX, {
            children: tb.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, u.jsx)(
                    ti.Dr,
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
function tw(e) {
    let t = o.useRef(null),
        n = tj(e.solid);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: ta.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(ty, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: tv.W,
                children: (0, u.jsx)(ts.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(tu.K, {
                        icon: to.PlusMediumIcon,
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
var tk = n(388155);
function tA(e, t) {
    return `${e}-tab-${eK(t).replace(/\s+/g, "-")}`;
}
function tI(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tC(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: i, panelId: a, solid: s = !1 } = e,
        c = null == n ? null : eK(n),
        f = t.some((e) => eK(e) === c) ? c : t.length > 0 ? eK(t[0]) : null,
        h = o.useRef(null),
        p = o.useRef(null),
        g = o.useRef(null);
    o.useEffect(() => {
        let e = h.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [h]);
    let x = (function (e, t) {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tk.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(h, t);
    async function v(e) {
        let t,
            n = p.current;
        if (null == n) return;
        let l = (0, tn.C)({
                getFocusableElements: () => Array.from(n.querySelectorAll('[role="tab"]')),
                getActiveElement: () => n.ownerDocument.activeElement,
            }),
            r = "rtl" === getComputedStyle(n).direction;
        switch (e.key) {
            case "ArrowLeft":
            case "ArrowRight":
                t =
                    ("ArrowRight" === e.key) !== r
                        ? l.getNextFocusableElement({ wrap: !0 })
                        : l.getPreviousFocusableElement({ wrap: !0 });
                break;
            case "Home":
                t = l.getFirstFocusableElement();
                break;
            case "End":
                t = l.getLastFocusableElement();
                break;
            default:
                return;
        }
        (e.preventDefault(), (await t)?.focus());
    }
    function b(e) {
        let t = h.current,
            n = e.currentTarget.closest(`.${tk.Mf}`);
        null != t && null != n && tI(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = h.current,
                t = g.current;
            null != e && null != t && tI(e, t);
        }, [c]),
        (0, u.jsxs)("div", {
            className: d()(tk.Os, { [tk.F$]: s }),
            children: [
                (0, u.jsx)("div", {
                    ref: h,
                    className: d()(tk.vR, { [tk.e$]: x.left, [tk.Rh]: x.right }),
                    children: (0, u.jsx)("div", {
                        ref: p,
                        className: tk.gj,
                        role: "tablist",
                        "aria-label": eh.intl.string(em.default.I2ucou),
                        children: t.map((e) => {
                            let t = eK(e),
                                n = t === c,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return eh.intl.string(em.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === m.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? ez(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, eB.X)(e.surface)
                                                : eh.intl.formatToPlainString(em.default["6xVl+N"], {
                                                      surface: (0, eB.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return eh.intl.string(em.default.y5GiL1);
                                        case "overlay":
                                            return eh.intl.string(em.default["2940LX"]);
                                        case "bot":
                                            return eh.intl.string(em.default.tjpaGN);
                                    }
                                })(e, l),
                                o = tx(e);
                            return (0, u.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: d()(tk.Mf, { [tk.yR]: n, [tk.Vh]: s }),
                                    children: (0, u.jsxs)(tl.D, {
                                        id: tA(a, e),
                                        className: tk.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? a : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, u.jsx)(o, { size: "xs", color: "currentColor", className: tk.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tk.Gn,
                                                children: i,
                                            }),
                                        ],
                                    }),
                                },
                                t,
                            );
                        }),
                    }),
                }),
                (0, u.jsx)(tw, { onAdd: i, panelId: a, solid: s }),
            ],
        })
    );
}
var tS = n(27184),
    tN = n(9039),
    tE = n(233470),
    t_ = n(153207),
    tP = n(625180),
    tM = n(672929),
    tR = n(111534),
    tT = n(165610),
    tL = n(401549),
    tD = n(722701),
    tq = n(811587),
    tO = n(719593),
    tF = n(827813),
    t$ = n(331779),
    tG = n(697712),
    tU = n(137801),
    tz = n(95264),
    tB = n(616334),
    tK = n(606128);
function tW(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, h.cf)(
            [eV.Ay, t_.A, tD.A, tL.A],
            () => {
                let e = eV.Ay.getProject(t),
                    n = eV.Ay.getIntegrationStatus(t) ?? t_.A.getIntegrationStatus(t),
                    l = (0, tq.YF)(tD.A.getPublishStatus(t), tL.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eV.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tq.lE)(l)) };
            },
            [t],
        ),
        [r] = o.useState(l),
        i = o.useRef(null),
        a = o.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(991335),
                n.e(422716),
                n.e(984084),
                n.e(268622),
            ]).then(n.bind(n, 140445));
            return () => (0, u.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : tK.CI,
              children: (0, u.jsx)(ta.Q, {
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
var tH = n(450030),
    tV = n(812771),
    tX = n(58736),
    tY = n(743898),
    tZ = n(333007),
    tJ = n(621466),
    tQ = n(192308),
    t0 = n(775121),
    t1 = n(186111),
    t2 = n(989145),
    t4 = n(81369),
    t3 = n(826745),
    t5 = n(34595),
    t6 = n(470779);
function t7(e) {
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
        } = (0, t5.FM)({ projectId: t, surface: "design", onUploadFile: h }),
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
        [P, M] = o.useState(null);
    o.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => M({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = P?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        D = Math.max(n.x, T),
        q = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, u.jsxs)("div", {
        ref: _,
        className: d()(t6.M0, { [t6.ho]: N && !m, [t6.ET]: m }),
        style: { left: D, top: q },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: t6.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(ts.m, {
                              position: "bottom",
                              text: eh.intl.string(em.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: t6.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eh.intl.string(em.default.lgvqSB),
                                  children: (0, u.jsx)(t4.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t6.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(t3.y, {
                autoFocus: !0,
                rows: 1,
                className: t6.hF,
                value: i,
                placeholder: x ?? ("" === r ? eh.intl.string(em.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eh.intl.string(em.default.KCYqWL),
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
                ? (0, u.jsx)("div", {
                      className: t6.ZO,
                      children: b.map((e) => (0, u.jsx)(t5.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function t8(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function t9(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function ne(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? t8(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t8(e());
                l((e) => (t9(e, t) ? e : t));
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
var nt = n(876798),
    nn = n(48507),
    nl = n(193885),
    nr = n(744898),
    ni = n(803656),
    na = n(241326),
    ns = n(972213),
    nu = n(646514);
function no(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nc(e, t, n) {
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
let nd = nc("red", no(nu.A.unsafe_rawColors.RED_400), () => eh.intl.string(em.default.tvXfjt)),
    nf = [
        nd,
        nc("yellow", no(nu.A.unsafe_rawColors.YELLOW_300), () => eh.intl.string(em.default.FYuaJ1)),
        nc("green", no(nu.A.unsafe_rawColors.GREEN_360), () => eh.intl.string(em.default["Vv+paS"])),
        nc("blue", no(nu.A.unsafe_rawColors.BLUE_345), () => eh.intl.string(em.default.k9b1QJ)),
        nc("white", no(nu.A.unsafe_rawColors.WHITE), () => eh.intl.string(em.default["1sOXwH"])),
    ];
function nm(e) {
    return nf.find((t) => t.id === e) ?? nd;
}
var nh = n(39416);
function np(e) {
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
function ng(e) {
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
function nx(e) {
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
function nv(e) {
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
let nb = V.map((e) => nv(Math.min(16, e + 3))),
    nj = X.map((e) => nv(Math.min(16, e / 2.5))),
    ny = [em.default.jZtZUr, em.default.cTQdD0, em.default.J3ucEg],
    nw = {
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
function nk(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(ts.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: nh.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(nt.k, {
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
function nA(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(ts.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(tu.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nI(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: nh.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: nh.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function nC(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nm(n.colorId),
        h = nw[o],
        p = eh.intl.string(em.default.hUm825),
        g = eh.intl.string(em.default.n5IA3a),
        x = eh.intl.string(em.default.r5dX6t),
        v = eh.intl.string(em.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: nh.t$,
        children: [
            (0, u.jsx)("div", {
                className: nh.NT,
                children: (0, u.jsx)(nk, {
                    icon: ng,
                    label: eh.intl.string(em.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ei(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: nh.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eh.intl.string(em.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(nk, {
                        icon: np,
                        label: eh.intl.string(em.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ei(t, "move"),
                    }),
                    (0, u.jsx)(nk, {
                        icon: nn.LettersIcon,
                        label: eh.intl.string(em.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ei(t, "text"),
                    }),
                    (0, u.jsx)(nI, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nk, {
                                icon: nl.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ei(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nb.map((n, l) =>
                                (0, u.jsx)(
                                    nk,
                                    {
                                        icon: n,
                                        label: eh.intl.string(ny[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nI, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(nk, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ei(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nw).map((n) =>
                                (0, u.jsx)(
                                    nk,
                                    {
                                        icon: nw[n].icon,
                                        label: nw[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ei(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nI, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nk, {
                                icon: nx,
                                label: g,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ei(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nj.map((n, l) =>
                                (0, u.jsx)(
                                    nk,
                                    {
                                        icon: n,
                                        label: eh.intl.string(ny[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nI, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(nA, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nf.map((n) =>
                                (0, u.jsx)(
                                    nk,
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
                    (0, u.jsx)("div", { className: nh.Gz, role: "separator" }),
                    (0, u.jsx)(nA, {
                        icon: nr.UndoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default["j/XmBQ"] : em.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(nA, {
                        icon: ni.RedoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default.C7jhpn : em.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(nA, {
                        icon: na.TrashIcon,
                        label: eh.intl.string(em.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: nh.Gz, role: "separator" }),
                    (0, u.jsx)(nA, { icon: ns.XLargeIcon, label: eh.intl.string(em.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nS = nu.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nN = nu.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nE = nu.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function n_(e, t, n) {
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
                    (e.strokeStyle = nE),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nP(e) {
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
let nM = { dx: 0, dy: 0 },
    nR = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nT = 1;
function nL(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Z.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = q(i),
        c = (0, tQ.Rv)(),
        d = (0, h.bG)([t1.A], () => t1.A.hasLayers()),
        [f, m] = o.useState(!1);
    o.useEffect(() => {
        if (null != i)
            return () => {
                Q(i)?.active === !0 && er(i);
            };
    }, [i]);
    let p = a?.active === !0 && "pick" === a.tool;
    o.useEffect(() => {
        null == i || !p || s || c || d || T(i);
    }, [i, p, s, c, d]);
    let g = o.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tS.wn)(e);
        if (null != t) return t;
        function n() {
            m(!1);
        }
        (0, tZ.flushSync)(() => m(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tS.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (et(i, g), () => et(i, null));
    }, [i, g]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(nD, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function nD(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = ne(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, p] = o.useState(nM),
        g = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = nm(n.colorId),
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
                                  i(n, `fill="none" stroke="${nN}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nS}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nS}" stroke="${nN}" stroke-width="1"`),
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
            s = null == a ? w.present : w.present.map((e) => (e.id === a.id ? G(e, h.dx, h.dy) : e)),
            u = v.current;
        n_(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
    }, [i, w.present, h]);
    o.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let P = o.useCallback(
            (e) =>
                null == i ? { x: 0, y: 0 } : { x: (e.clientX - i.left) / i.width, y: (e.clientY - i.top) / i.height },
            [i],
        ),
        M = o.useCallback(() => {
            let e = j.current;
            if (null == e || null == i) return;
            j.current = null;
            let n = {
                id: `mark-${nT++}`,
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
                if (null != j.current) return void M();
                let t = P(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * i.width, y: t.y * i.height },
                            l = null == N ? null : W(N, i),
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
                                                                  if (B(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = K(e.from, n),
                                                                  r = K(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => B(l, e, a[(t + 1) % 4]) <= i);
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
                                                              let t = W(e, n);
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
                                id: `mark-${nT++}`,
                                kind: "erase",
                                width: X[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nT++}`,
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
                                id: `mark-${nT++}`,
                                kind: y,
                                color: k.value,
                                width: 4 / i.width,
                                from: t,
                                to: t,
                            }));
                }
                _();
            },
            [i, y, k, N, w.present, n.markerSize, n.eraserSize, P, M, _],
        ),
        L = o.useCallback(
            (e) => {
                let t = P(e),
                    n = b.current;
                if (null != n) return void p({ dx: t.x - n.origin.x, dy: t.y - n.origin.y });
                let l = v.current;
                null != l &&
                    ("marker" === l.kind || "erase" === l.kind
                        ? (v.current = { ...l, points: [...l.points, t] })
                        : ("circle" === l.kind || "square" === l.kind) && (v.current = { ...l, to: t }),
                    _());
            },
            [P, _],
        ),
        D = o.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(nM), ea(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (ea(t, { type: "commit", shape: n }), es(t)) : _());
        }, [t, i, h, _]),
        q = o.useCallback(() => el(t), [t]),
        O = o.useCallback(() => ea(t, { type: "undo" }), [t]),
        F = o.useCallback(() => ea(t, { type: "redo" }), [t]),
        $ = o.useCallback(() => ea(t, { type: "clear" }), [t]),
        H = o.useRef({ tool: y, selected: N, exit: q, undo: O, redo: F });
    if (
        (o.useLayoutEffect(() => {
            H.current = { tool: y, selected: N, exit: q, undo: O, redo: F };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, tJ.Cw)((0, tJ.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nR[s];
                null != u && (e.preventDefault(), ei(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (t0.A.disable(), () => t0.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : W(null == b.current ? N : G(N, h.dx, h.dy), i);
    return (0, tZ.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: nh.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: nh.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: g,
                            className: nh.Ji,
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
                                  className: nh.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: nh.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: nh.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: nh.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: nh.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(t7, {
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
                          onSubmit: M,
                          onUploadFile: (e) => (0, t2.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: nh.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(nC, { projectId: t, state: n, onExit: q, onUndo: O, onRedo: F, onClear: $ }),
                }),
            ],
        }),
        document.body,
    );
}
var nq = n(308081),
    nO = n(516521),
    nF = n(683071),
    n$ = n(789645),
    nG = n(65593),
    nU = n(218394),
    nz = n(115982),
    nB = n(886540);
function nK(e) {
    return !(0, nB.BL)(e) && !0 !== e.stopRequested;
}
var nW = n(683063),
    nH = n(56681),
    nV = n(615839),
    nX = n(847374),
    nY = n(320448);
function nZ(e) {
    let [t, n] = o.useState(e),
        [l, r] = o.useState("idle"),
        [i, a] = o.useState(e),
        s = (0, nU.j)();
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
var nJ = n(59678);
function nQ(e) {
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
        { text: v, phase: b } = nZ(n),
        j = m ? nX.ChevronSmallDownIcon : nY.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: nJ.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(nJ.qo, { [nJ._q]: "exit" === b, [nJ.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: nJ.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: nJ.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: nJ.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(nJ.$m, nJ.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: p,
        className: nJ.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(tl.D, {
                      tag: "div",
                      className: d()(nJ.ep, nJ.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": eh.intl.formatToPlainString(em.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: nJ.ep, children: A }),
            (0, u.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: nJ.BA, children: a }),
        ],
    });
}
var n0 = n(738188),
    n1 = n(256905),
    n2 = n(922329),
    n4 = n(624479),
    n3 = n(32880),
    n5 = n(478016),
    n6 = n(442433),
    n7 = n(194085),
    n8 = n(666476),
    n9 = n(253400),
    le = n(800284),
    lt = n(182330);
function ln(e) {
    let { projectId: t, attachments: n, compact: l = !1 } = e,
        r = n.filter(n8.X9),
        [i, a] = o.useState(() => new Set()),
        [s, c] = o.useState(() => new Set()),
        f = o.useCallback((e) => {
            a((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        m = o.useCallback((e) => {
            c((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        h = r.filter((e) => !i.has(e.id) && !s.has(e.id)),
        p = n.filter((e) => !(0, n8.X9)(e) || i.has(e.id) || s.has(e.id)),
        g = 1 === h.length,
        x = h.length >= 3 && 4 !== h.length;
    return (0, u.jsxs)("div", {
        className: lt.kL,
        children: [
            h.length > 0
                ? (0, u.jsx)("div", {
                      className: g ? d()(lt.aX, { [lt.FH]: l }) : d()(lt.Qc, { [lt.cE]: x, [lt.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: h.map((e, n) =>
                          (0, u.jsx)(
                              la,
                              {
                                  projectId: t,
                                  attachment: e,
                                  inlineImages: h,
                                  viewerIndex: n,
                                  markUnavailable: f,
                                  markFallback: m,
                                  single: g,
                                  compact: l,
                              },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, u.jsx)("div", {
                      className: lt.Bv,
                      children: p.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(ll, { name: e.name }, n)
                              : i.has(e.id)
                                ? (0, u.jsx)(ll, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(lr, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function ll(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eh.intl.formatToPlainString(em.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(n2.p, { name: l, compact: !0 });
}
function lr(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(async () => {
            try {
                (await (0, le.c)(t, n)) || i(!0);
            } catch {}
        }, [t, n]);
    return r
        ? (0, u.jsx)(ll, { name: l, unavailable: !0 })
        : (0, u.jsx)(n2.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: l }),
              onClick: a,
          });
}
function li(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = n6.Z_, onSelect: i } = e;
    return (0, u.jsx)(tr.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        children: (0, u.jsxs)(ti.rX, {
            children: [
                t
                    ? (0, u.jsx)(ti.Dr, {
                          id: "copy-image",
                          label: eh.intl.string(em.default.oHX1gh),
                          icon: n4.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(ti.Dr, {
                    id: "download-image",
                    label: eh.intl.string(em.default.jg2MqY),
                    icon: n3.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function la(e) {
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
        [g, x] = o.useState(null),
        [v, b] = o.useState(0),
        [j, y] = o.useState(!1),
        w = o.useRef(0),
        k = S.isPlatformEmbedded
            ? n9.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, t2.PK)(t, f);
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
                        url: await (0, t2.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, le.B)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, n1.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (S.isPlatformEmbedded) {
                        let l = await (0, t2.PK)(e, t);
                        if (n9.Ay.canCopyImage(l)) return void (await n9.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, t2.PK)(e, t),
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
                    (0, p.P0)({ text: eh.intl.string(eh.t.bhUpvC), variant: "success" }));
            } catch {
                (0, p.P0)({ text: eh.intl.string(eh.t.PTPbjx), variant: "critical" });
            }
        }, [t, f, h]),
        C = o.useCallback(async () => {
            try {
                (await (0, le.c)(t, f)) || i(f);
            } catch {}
        }, [t, f, i]),
        N = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, n6.jA)(e, (e) => (0, u.jsx)(li, { ...e, canCopy: k, onCopy: I, onDownload: C })));
            },
            [k, I, C],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, t2.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(lt.Qb, { [lt.qI]: !s }),
        onContextMenu: N,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(tl.D, {
                className: lt.QY,
                onClick: A,
                "aria-label": eh.intl.formatToPlainString(em.default.GtNukg, { name: m }),
                children:
                    null != g
                        ? (0, u.jsx)("img", {
                              src: g,
                              alt: m,
                              className: s ? d()(lt.H3, { [lt.u3]: c }) : lt.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(lt.h2, { [lt.Ik]: c }) : lt.XD }),
            }),
            null != g
                ? (0, u.jsx)("div", {
                      className: lt.Lv,
                      children: (0, u.jsxs)(n7.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(n7.qv, {
                                        label: eh.intl.string(j ? em.default["4x3Dkr"] : em.default.oHX1gh),
                                        icon: j ? n5.CheckmarkSmallIcon : n4.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, u.jsx)(n7.qv, {
                                  label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: m }),
                                  tooltipText: eh.intl.string(em.default.jg2MqY),
                                  icon: n3.DownloadIcon,
                                  onClick: C,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var ls = n(463660),
    lu = n(778712),
    lo = n(730134),
    lc = n(287809),
    ld = n(427262);
function lf(e) {
    let { userId: t } = e,
        n = (0, h.bG)([lc.default], () => lc.default.getUser(t), [t]),
        l = (0, ld.tx)(n);
    if (null == n || null == l) return null;
    let r = eh.intl.formatToPlainString(em.default["664n2O"], { name: l });
    return (0, u.jsx)(ts.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: nJ.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(lo.A, { user: n, size: lu._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let lm = /^(.*?)\s*\(([^()]+)\)$/,
    lh = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lp = /[[\]{}<>`\xab\xbb;$\\=]/,
    lg = /'[^']*'|"[^"]*"/,
    lx = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lv(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: nJ.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: lx[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lb(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lh : lm).exec(t);
    return null == r || lp.test(r[2]) || lg.test(r[2])
        ? lv(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  lv(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? nJ.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? nJ.eh
                                  : nJ.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lj = n(162052);
function ly(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, nz.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = d()(nJ.iq, { [lj.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: nJ.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, u.jsx)(lb, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? nX.ChevronSmallDownIcon : nY.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: nJ.Dx,
        children: [
            (0, u.jsxs)(tl.D, {
                tag: "div",
                className: nJ.kG,
                "aria-expanded": r,
                "aria-controls": a,
                "aria-label": eh.intl.formatToPlainString(em.default["KE1KI+"], { step: c }),
                onClick: s,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: x,
                        color: p,
                        className: g,
                        children: (0, u.jsx)(lb, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: nJ.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: nJ.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: nJ.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [lj.Hz]: l && h }),
                                        children: (0, u.jsx)(lb, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(lf, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(ts.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: nJ.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(n0.WarningIcon, {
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
                              className: nJ.y8,
                              children: b.map((e) => (0, u.jsx)(lk, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(ln, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function lw() {}
function lk(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, ls.aF)(t, n).then(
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
            (0, ls.aF)(t, n).then((e) => {
                (0, n1.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lw);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(n2.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var lA = n(895253);
function lI(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: lA.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: lA.tE, className: d()(nJ.Z$, nJ.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: lA.tW, className: d()(nJ.Z$, nJ.Q_) }),
        ],
    });
}
function lC(e) {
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
        c = (0, nz.SY)(n),
        d = (0, nH.Q7)(eh.intl.string(em.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, nV.nY)(f) : null != c ? (0, nz.WQ)(c) : (l ?? eh.intl.string(em.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(nQ, {
        glyph: (0, u.jsx)(nW.u, {
            asset: (0, u.jsx)(lI, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: nJ.nC, children: (0, u.jsx)(lI, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: nJ.dO,
                  children: n.map((e) => (0, u.jsx)(ly, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lS = n(643278),
    lN = n(138212);
function lE(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(lN.wx, null != n && lN.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(lN.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(tl.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var l_ = n(148590);
function lP(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lM(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, p] = o.useState(l);
    h !== l && (p(l), m(!l));
    let g = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(lE, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: l_.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(nY.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(l_.vg, f && l_.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && l_.y6, !f && l_.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && l_.PH, !f && l_.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: l_.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
n(321073);
var lR = n(883646);
let lT = [];
function lL(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(lR.xL, {
            [lR.Vb]: "in_progress" === t,
            [lR.cT]: "completed" === t,
            [lR.GZ]: "unfinished" === t,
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
            (0, u.jsx)(e8.y, {
                type: e8.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lR.Qd,
                itemClassName: lR.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: lR.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: lR.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lD(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : lT), [n, t]),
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
        className: lR.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    nW.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: lR.MA,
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
                      className: lR.qA,
                      children: `+${g}`,
                  })
                : null,
        ],
    });
}
function lq(e) {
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
            ((t = (r ?? lT).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lT),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: lR.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(lR.AS, { [lR.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(lL, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lR.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: lR.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(lD, { agents: s.get(e.id) ?? lT, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: lR.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(lL, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lR.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: lR.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lO(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eh.intl.formatToPlainString(em.default["P/I+JW"], { completed: s, total: o }),
        d = eh.intl.formatToPlainString(em.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(lM, {
        title: eh.intl.string(em.default.RtzECX),
        meta: (0, u.jsx)(lP, { children: c }),
        superseded: a,
        className: lR.Nr,
        bodyClassName: lR.rf,
        beforeBody: r && !a ? (0, u.jsx)(e9.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(lq, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lF = n(903847);
function l$(e) {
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
              className: lF.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(lF.vK, { [lF.ho]: g && c, [lF.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(lF.Rk, nJ.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(nQ, {
                                        glyph: (0, u.jsx)(lI, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(tl.D, {
                                    className: lF.pZ,
                                    onClick: s,
                                    "aria-label": eh.intl.string(em.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(lF.Rk, nJ.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(nQ, {
                                            glyph: (0, u.jsx)(lI, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(ts.m, {
                                    text: eh.intl.string(em.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(tl.D, {
                                        className: lF.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eh.intl.string(em.default.RtzECX),
                                        children: (0, u.jsx)(lS.ClipboardListIcon, {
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
                            className: d()(lF.vB, { [lF.pg]: v && A, [lF.ui]: !v }),
                            children: (0, u.jsx)(lO, {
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
(n(323874), n(14289), n(35956));
let lG = new Map(),
    lU = (0, N.D)(() => ({ byMessageKey: {} }));
function lz(e, t) {
    let { [e]: n, ...l } = lU.getState().byMessageKey;
    lU.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lB = n(195880),
    lK = n(287111),
    lW = n(16619);
function lH(e) {
    let t = (0, lW.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lV = n(337232),
    lX = n(73153);
let lY = new Map(),
    lZ = new Set(),
    lJ = !1;
function lQ() {
    for (let e of lZ) e();
}
function l0(e) {
    let t = lY.get(e);
    null != t && (clearTimeout(t.timer), lY.delete(e), lQ());
}
function l1(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...lY.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? l0(e.callerProjectId)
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
                                              ? l0(t.callerProjectId)
                                              : ((t.phase = "connecting"), lQ()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => l0(t.callerProjectId), 36e4)),
                                          lQ());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, lV.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (lY.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), lQ());
                                          return;
                                      }
                                      if (lY.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void lQ());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), lQ());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? l0(t.callerProjectId)
                                          : ((t.phase = "connecting"), lQ());
                                  })(e)
                                : ((e.phase = "connecting"), lQ())));
                })(e, t));
    }
}
function l2(e) {
    let t = lY.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var l4 = n(515883);
function l3(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => l2(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(l2(e));
                    }
                    return (
                        t(),
                        lZ.add(t),
                        () => {
                            lZ.delete(t);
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
              className: l4.lm,
              children: (0, u.jsx)(nF.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: l4.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(e8.y, { type: e8.t.SPINNING_CIRCLE_SIMPLE, className: l4.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: l4.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(tu.K, {
                      icon: n$.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eh.intl.string(em.default.KQUuAZ),
                      onClick: () => {
                          l0(t);
                      },
                  }),
              ],
          });
}
var l5 = n(890497),
    l6 = n(103557),
    l7 = n(331322),
    l8 = n(150934),
    l9 = n(123292),
    re = n(845079),
    rt = n(29073),
    rn = n(590077);
function rl(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: m, onSent: p } = e,
        g = (function (e, t, n, l, r) {
            let i = lH(e),
                [a, s] = o.useState(null),
                [u, c] = o.useState([]),
                [d, f] = o.useState(t.prompt),
                [m, p] = o.useState(!0),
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
                C = o.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                S = (0, h.cf)(
                    [eV.Ay],
                    () => Object.fromEntries(C.map((e) => [e.projectId, eV.Ay.getProject(e.projectId) ?? null])),
                    [C],
                ),
                N = (0, h.cf)(
                    [tD.A],
                    () => Object.fromEntries(C.map((e) => [e.projectId, tD.A.getPublishStatus(e.projectId)])),
                    [C],
                ),
                E = o.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = o.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                P = o.useMemo(
                    () =>
                        null != r
                            ? []
                            : C.filter((e) => {
                                  let t = S[e.projectId];
                                  if (null == t || !(0, eV.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, S, N, C],
                ),
                M = o.useMemo(
                    () => P.filter((e) => _.has(e.projectId) || N[e.projectId]?.publishState === "live_outdated"),
                    [_, P, N],
                ),
                R = P.length > 0,
                T = o.useCallback((e) => {
                    s(e.slice(0, 10));
                }, []),
                L = d.trim(),
                D = n && !g && (C.length > 0 ? "" !== L : u.length > 0),
                q = o.useCallback(
                    (t) => {
                        if (!w.current)
                            if (((w.current = !0), x(!0), null != r)) r(t.map((e) => e.target));
                            else {
                                let n = new Set(M.map((e) => e.projectId)),
                                    l = new Set(P.filter((e) => m || !n.has(e.projectId)).map((e) => e.projectId)),
                                    r = l.size > 0;
                                (!(function (e, t, n) {
                                    let { publishAfterUpdate: l, publishProjectIds: r } = n;
                                    if (0 === t.length) return;
                                    (lJ ||
                                        ((lJ = !0),
                                        lX.h.subscribe("CONJURE_TURN_SETTLED", l1),
                                        lX.h.subscribe("CONJURE_TURN_NOTIFICATION", l1),
                                        lX.h.subscribe("CONJURE_CHAT_TURN_FINISHED", l1)),
                                        l0(e));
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
                                        timer: setTimeout(() => l0(e), 6e5),
                                    };
                                    (lY.set(e, i), lQ());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, lK.RQ)(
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
                    [M, r, e, m, P],
                ),
                O = o.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === C.length) return void q(u);
                    (x(!0), b(!1));
                    let l =
                        ((t = eV.Ay.getProject(e)?.name ?? e),
                        (n = eh.intl.formatToPlainString(em.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        C.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lB.m)() }), j.current.set(e.projectId, t)),
                                (0, lV.so)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = C.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...u, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === C.length || y.current) {
                            n.length > 0 && q(n);
                            return;
                        }
                        (c(n), s(C.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, q, u, e, C, L]),
                F = o.useCallback(() => {
                    ((y.current = !0), u.length > 0 && !g && q(u), l());
                }, [q, u, l, g]);
            return {
                projects: k,
                targets: C,
                targetProjects: S,
                targetIds: I,
                setTargetIds: T,
                prompt: d,
                setPrompt: f,
                canPublishTargets: R,
                driftTargets: M,
                publishAfterUpdate: m,
                setPublishAfterUpdate: p,
                sending: g,
                failed: v,
                canSubmit: D,
                submit: O,
                dismiss: F,
            };
        })(s, c, f, m, p),
        x = g.targets.length > 0 && "" !== g.prompt.trim() && null == p,
        [v, j] = o.useState(!x),
        y = v || !x || g.failed,
        w = g.driftTargets.length > 0,
        A = g.canPublishTargets && g.publishAfterUpdate,
        I = o.useMemo(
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
        S =
            y && 0 === g.targets.length
                ? c.summary
                : ((t = g.targets),
                  (n = c.summary),
                  1 === t.length
                      ? eh.intl.formatToPlainString(em.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? eh.intl.formatToPlainString(em.default["xFr/Q+"], { count: t.length })
                        : n),
        N =
            null == p
                ? 1 === (l = g.targets).length
                    ? eh.intl.formatToPlainString(em.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? eh.intl.string(em.default["8uZLia"])
                      : null
                : null;
    return (0, u.jsxs)("section", {
        className: d()(rt.nd, rt.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: rt.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rt.TK,
                        children: S,
                    }),
                    (0, u.jsx)(tu.K, {
                        icon: n$.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: g.dismiss,
                        "aria-label": eh.intl.string(em.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rn.rf,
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
                                      : (0, u.jsx)(l5.Z, {
                                            label: eh.intl.string(em.default["29gr8j"]),
                                            placeholder: eh.intl.string(em.default.twlOb6),
                                            options: I,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...g.targetIds],
                                            onSelectionChange: g.setTargetIds,
                                            disabled: g.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, u.jsx)(l6.f, {
                                      label: eh.intl.string(em.default.XZNsDA),
                                      value: g.prompt,
                                      onChange: g.setPrompt,
                                      maxLength: 4e3,
                                      disabled: g.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: g.failed ? eh.intl.string(em.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, u.jsxs)(l7.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: rn.zV,
                                      children: g.targets.map((e) => {
                                          let t = g.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: rn.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(re.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: rn.Pz,
                                                                children: (0, u.jsx)(tc.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: nu.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                        ? (0, u.jsxs)(l7.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(l8.S, {
                                      label:
                                          1 === (r = g.driftTargets).length
                                              ? eh.intl.formatToPlainString(em.default.lOHlck, { name: r[0].name })
                                              : eh.intl.string(em.default["6rbn4J"]),
                                      checked: g.publishAfterUpdate,
                                      disabled: g.sending,
                                      onChange: g.setPublishAfterUpdate,
                                  }),
                                  A
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-feedback-warning",
                                            children:
                                                1 === (i = g.driftTargets).length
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
                        : g.canPublishTargets || y || null == N
                          ? null
                          : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: N }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rt.qr,
                children: [
                    x
                        ? (0, u.jsx)(l9.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: y
                                  ? eh.intl.string(em.default["h/6q4B"])
                                  : ((a = g.targets),
                                    eh.intl.string(1 === a.length ? em.default.Yj0oT9 : em.default.hGUZMk)),
                              disabled: g.sending,
                              onClick: () => j((e) => !e),
                          })
                        : null,
                    (0, u.jsx)("div", {
                        className: rt.zt,
                        children: (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                g.targets.length > 0
                                    ? eh.intl.string(em.default.huArw2)
                                    : eh.intl.string(em.default.gG4j6o),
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
var rr = n(47167),
    ri = n(734057),
    ra = n(994500),
    rs = n(360047);
function ru(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function ro(e) {
    return 0 === e.options.length && null == e.input;
}
function rc(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rd(e, t, n) {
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
function rf(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function rm(e, t, n, l) {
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
let rh = {
    [eJ.rbe.GUILD_TEXT]: "text",
    [eJ.rbe.GUILD_VOICE]: "voice",
    [eJ.rbe.GUILD_CATEGORY]: "category",
    [eJ.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [eJ.rbe.GUILD_STAGE_VOICE]: "stage",
    [eJ.rbe.GUILD_FORUM]: "forum",
    [eJ.rbe.GUILD_MEDIA]: "media",
};
function rp(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = ri.A.getChannel(t)?.type) ? void 0 : rh[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = lc.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rg = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rx = {
        channel: [em.default["9+dfPT"], em.default.pGSJqE],
        role: [em.default["2VkCoD"], em.default.c8YlX8],
        user: [em.default.GZIAxl, em.default["4bptbQ"]],
        project: [em.default.twlOb6, em.default.twlOb6],
        server: [em.default.ZWXDeI, em.default.ZWXDeI],
    };
function rv(e, t, n) {
    return "channel" === e && "category" === n
        ? eh.intl.string(t ? em.default.PGwenO : em.default["8sgO6Y"])
        : eh.intl.string(rx[e][+!!t]);
}
var rb = n(658675),
    rj = n(22231),
    ry = n(900797),
    rw = n(762026),
    rk = n(921853),
    rA = n(377626);
function rI(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: rA.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: rA.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rA.xk,
                      children: (0, u.jsx)(rk.ChevronSmallLeftIcon, { size: "xxs", color: nu.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rA.WO,
                      children: (0, u.jsx)(nY.ChevronSmallRightIcon, { size: "xxs", color: nu.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: rA.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rC = n(900276);
function rS(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: rC.yA,
        children: [
            null != n
                ? (0, u.jsx)(re.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: rC.Pz,
                      children: (0, u.jsx)(tc.AppsIcon, { size: "xxs", color: nu.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rN(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: rC.wx,
        role: "img",
        "aria-label": (0, rw.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(rS, { name: t, project: l }),
            (0, u.jsx)(rI, { flow: i, play: a }),
            (0, u.jsx)(rS, { name: n, project: r }),
        ],
    });
}
var rE = n(985965),
    r_ = n(831819);
function rP(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: r_.N,
        children: (0, u.jsxs)(l7.B, {
            gap: 4,
            children: [
                (0, u.jsx)(rN, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(rE.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rM = n(155078);
function rR(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rT = [];
function rL(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eh.intl.string(em.default.ZZ641e)
          : eh.intl.string(1 === e.options.length ? em.default["2g3gk9"] : em.default.dkzChE);
}
let rD = {};
function rq(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rO(e, t) {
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
var rF = n(682163),
    r$ = n(300344),
    rG = n(614733),
    rU = n(904363),
    rz = n(950902),
    rB = n(136722),
    rK = n(778858),
    rW = n(808728),
    rH = n(696451),
    rV = n(488926),
    rX = n(426035),
    rY = n(246338);
let rZ = rB.kg(eJ.xBc.VIEW_CHANNEL, eJ.xBc.SEND_MESSAGES);
var rJ = n(384017);
function rQ(e) {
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
        return rp(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rJ.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(l5.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, u.jsx)(l5.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function r0(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, r$.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: u } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, h.bG)(
                    [eV.Ay],
                    () => {
                        let e = t ? eV.Ay.getProject(l) : null;
                        return null == e ? null : (0, rX.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || rH.Ay.isMember(r, n) || rK.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, h.bG)(
                    [rW.A, rH.Ay, eW.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eW.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rW.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, rY.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && rH.Ay.isMember(r, n))
                            return rV.$3({ permission: rZ, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? rB.BY;
                        return rB.X8(s, rZ) ? null : a;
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
                            u(((e = []), rp("channel", [c.id], () => (0, rr.m1)(c, lc.default, ra.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(rQ, {
              ...r,
              guildId: n,
              options: i,
              placeholder: rv("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function r1(e) {
    let { guildId: t, ...n } = e,
        l = (0, rU.A)(t);
    return (0, u.jsx)(rQ, { ...n, guildId: t, options: l, placeholder: rv("role", !0 === n.question.multi_select) });
}
function r2(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rG.A)(t);
    return (0, u.jsx)(rQ, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rv("user", !0 === n.question.multi_select),
    });
}
function r4(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lH(t),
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
    return 0 === i.length ? n : (0, u.jsx)(rQ, { ...l, options: i, placeholder: rv("project", !1) });
}
function r3(e) {
    let t = e.target;
    (0, tJ.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function r5(e) {
    let { fallback: t, ...n } = e,
        l = (0, lW.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rF.Ay, { guild: e, size: rF.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: r3,
              onMouseUp: r3,
              children: (0, u.jsx)(rQ, { ...n, options: r, placeholder: rv("server", !1) }),
          });
}
function r6(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rz.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(r4, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(r5, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(r0, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(r1, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(r2, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var r7 = n(87221),
    r8 = n(771871),
    r9 = n(26430),
    ie = n(750943),
    it = n(173936),
    il = n(95477),
    ir = n(490707),
    ii = n(907702);
function ia(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, ir._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(ii.Gt, ii.b6),
              children: [
                  (0, u.jsx)(r7.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eh.intl.string(em.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(ii.Gt, { [ii.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: ii.Sl,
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
function is(e) {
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
        x = eh.intl.formatToPlainString(em.default.JGjZMs, { answer: r.label });
    return (0, u.jsxs)("div", {
        className: d()(ii.Vs, { [ii.Q9]: a, [ii.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(tl.D, {
                className: d()(ii.Up, { [ii.XF]: null != r.image }),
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
                        className: ii.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(ia, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, u.jsx)("span", { className: ii.Gt }),
                            (0, u.jsx)("span", {
                                className: ii.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(rb.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(r8.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: ii.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rM.E)(t) : "")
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
                      className: ii.B4,
                      children: (0, u.jsx)(ts.m, {
                          text: eh.intl.string(em.default.HQEXJM),
                          children: (0, u.jsx)(tu.K, {
                              icon: na.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: g,
                              disabled: s,
                              "aria-label": eh.intl.string(em.default.HQEXJM),
                              tabIndex: o ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, u.jsx)("span", {
                        className: ii.B4,
                        children: (0, u.jsx)(ts.m, {
                            text: eh.intl.string(em.default["4/eeDD"]),
                            children: (0, u.jsx)(tu.K, {
                                icon: r9.MaximizeIcon,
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
function iu(e) {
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
                      label: eh.intl.string(em.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [s.image]),
        j = o.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t2.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, n1.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, le.B)(t, n[l].image.attachment_id),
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
        className: ii.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(ii.fF, "gallery" === m ? ii.nV : ii.nM, { [ii.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  is,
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
                                    is,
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
            (0, u.jsx)(io, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eh.intl.string(/\bicons?\b/i.test(n.question) ? em.default.qU4WN6 : em.default.cbMDDB),
            }),
        ],
    });
}
function io(e) {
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
        className: ii.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: ii.QJ,
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: ie.ImagePlusIcon,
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
                              icon: it.LinkIcon,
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
                        className: ii.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lK.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: ii.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: ii.Hs,
                              children: (0, u.jsx)(il.k, {
                                  label: eh.intl.string(em.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eh.intl.string(em.default.AVhvn8),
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
                              className: ii.gd,
                              children: [
                                  (0, u.jsx)(b.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eh.intl.string(em.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, u.jsx)(l9.Q, {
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
function ic(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(tl.D, {
        className: d()(rJ.uK, { [rJ.ue]: l, [rJ.h4]: !0 === a }),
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
                ? (0, u.jsx)("span", { className: rJ.dy, children: (0, u.jsx)(rb.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: rJ.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: rJ.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: rJ.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rJ.ed,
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
                      className: rJ.rM,
                      children: eh.intl.string(em.default.zku6r1),
                  })
                : null,
        ],
    });
}
function id(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return rR(n)
        ? (0, u.jsx)(iu, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      ic,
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
let im = [],
    ih = [];
function ip(e) {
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
        f = !0 === n.multi_select ? eh.intl.string(em.default.tE8qbz) : rL(n);
    return (0, u.jsxs)("div", {
        className: d()(rJ.Ge, rJ.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rJ.aK,
                      children: f,
                  }),
            (0, u.jsx)(id, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: rO(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rR(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: rJ.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: rJ.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rj.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(rJ.Pu, rJ.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: rJ.$0,
                      children: (0, u.jsx)(l9.Q, {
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
function ig(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: i } = e,
        [a, s] = o.useState({}),
        [c, f] = o.useState({}),
        [m, p] = o.useState({}),
        [g, x] = o.useState(() =>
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
                                let l = ru(e, t, n[t.id] ?? []);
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
                                let l = await (0, rs.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let s = (0, h.cf)(
                [eV.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, eV.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: rD,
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
                                callerHasPreview: null == f || (0, eD._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, rw.xP)(h?.link_purpose ?? u.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, g),
        [A, I] = o.useState(!1),
        [C, S] = o.useState(0),
        [N, E] = o.useState(null),
        [_, P] = o.useState(null),
        [M, R] = o.useState(null),
        [T, L] = o.useState(!1),
        D = o.useRef(null),
        [q, O] = o.useState(null),
        F = o.useRef(null),
        $ = o.useRef(0),
        G = null == r,
        U = l.questions.length,
        z = Math.min(C, U - 1),
        B = l.questions[z],
        [K, W] = o.useState({ id: B.id, expanded: !1 }),
        H = K.id === B.id && K.expanded,
        [V, X] = o.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        J = rR(B),
        Q = Z ? eh.intl.string(em.default.tE8qbz) : rL(B),
        ee = Z
            ? (m[B.id] ?? im)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rT),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eh.intl.string(em.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : rq(t[e.id])),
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
                        if (o) return rO(h, f(s));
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
                                    null != l && (0, t2.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t2.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rq(e[d])) return e;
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
                                                error: { source: "upload", text: eh.intl.string(em.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                p({ busy: "link", error: null }),
                                (0, t2.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        p({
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
        { text: er, phase: ei } = nZ(B.question),
        ea = er === B.question,
        es = ea && V?.id === B.id && V.truncated;
    o.useLayoutEffect(() => {
        if (null == q || H || !ea) return;
        function e() {
            if (null == q) return;
            let e = q.scrollHeight > q.clientHeight + 1;
            X((t) => (t?.id === B.id && t.truncated === e ? t : { id: B.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(q), () => t.disconnect());
    }, [ea, q, B.id, H]);
    let eu = eh.intl.string(H ? eh.t.iTcuma : eh.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = rf(t, n);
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
                                              let r = ru(e, t, [n]);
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
                                              return (0, rs.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, y, r);
            },
            [l, y, r, n],
        ),
        ec = o.useCallback(
            (e, t) => {
                $.current += 1;
                let n = $.current;
                (E({ direction: t, moves: n }),
                    P({ question: B, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    S(e));
            },
            [Y, en, el, B, ee],
        ),
        ed = o.useCallback(() => {
            let e = D.current,
                t = F.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    o.useLayoutEffect(() => {
        let e = D.current,
            t = F.current;
        if (null == e || null == t) return;
        ed();
        let n = new ResizeObserver(ed);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ed]);
    let ef = N?.moves;
    o.useEffect(() => {
        if (null == ef) return;
        let e = setTimeout(() => P(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ef]);
    let ep = o.useCallback(
            (e) => {
                let t = rd(l, e, z);
                null == t ? eo(e) : ec(t, t < z ? "back" : "forward");
            },
            [l, z, eo, ec],
        ),
        eg = o.useCallback(
            (e) => {
                if (G) return;
                let t = { ...a, [B.id]: e };
                (s(t), ep(t));
            },
            [ep, a, G, B.id],
        ),
        ex = o.useCallback(() => {
            G || 0 === z || ec(z - 1, "back");
        }, [G, z, ec]),
        ev = z > 0 && !G,
        eb = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [B.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                J ? G || s((e) => ({ ...e, [B.id]: t })) : eg(t);
            },
            [G, J, B.id, eg],
        ),
        ej = o.useCallback(() => {
            (f((e) => ({ ...e, [B.id]: "" })), eg({ kind: "custom", text: eh.intl.string(em.default.zxSq2q) }));
        }, [B.id, eg]),
        { multiPartFor: ey } = et,
        ew = o.useMemo(() => (Z ? rm(B, ee, Y, ey(B)) : null), [Y, Z, ey, B, ee]),
        ek = g[B.id] ?? ih,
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
                              let n = "channel" === e && "category" === t.channel_type ? "" : rg[e];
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
        eE = et.controlsFor(B, G),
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
                        ? rm(B, [t.optionId], Y)
                        : rm(B, [], Y, t)
            );
        }, [a, Y, B]),
        eP = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, ew ?? e_, Y),
            [Y, ew, e_, eI],
        ),
        eM = o.useCallback(() => {
            null != eP && eg(eP);
        }, [eP, eg]),
        [eR, eT] = o.useState(!1),
        [eL, eq] = o.useState(!1);
    o.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eT(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eO = o.useCallback(() => {
            null != i && (eq(!0), setTimeout(i, 150));
        }, [i]),
        eF = eP ?? (null == eI && null == ew ? (a[B.id] ?? null) : null),
        e$ = o.useMemo(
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
                          return null == rd(e, r, n) && "" === rf(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eF],
        ),
        eG = null != e$,
        eU = (null != eF || eG) && !G,
        ez = z === U - 1,
        eB = o.useCallback(() => {
            G || (null != eF ? eg(eF) : null != e$ && (s(e$), ep(e$)));
        }, [ep, G, eF, eg, e$]),
        eK = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, tJ.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tJ.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tJ.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ev
                            ? (e.preventDefault(), ex())
                            : "ArrowRight" === e.key && eU && (e.preventDefault(), eB())));
            },
            [ev, eU, ex, eB],
        ),
        eW =
            J && !0 !== B.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: rJ.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: rJ.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rj.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(t3.y, {
                              value: Y,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  f((e) => ({ ...e, [B.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eM());
                              },
                              placeholder: eh.intl.string(ro(B) ? em.default.yLN1x6 : em.default["tOC+tn"]),
                              "aria-label": eh.intl.formatToPlainString(em.default["4JeYPB"], { question: B.question }),
                              disabled: G,
                              rows: 1,
                              className: rJ.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(rJ.$O, { [rJ.fI]: eR && !eL, [rJ.Oh]: eL }),
        role: "dialog",
        "aria-label": B.question,
        "data-conjure-clarification": l.id,
        "data-state": G ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": z,
        tabIndex: -1,
        onKeyDown: eK,
        children: [
            (0, u.jsxs)("div", {
                className: rJ.rf,
                style: null == M ? void 0 : { height: M.heading + M.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: rJ.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: O,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(rt.TK, rJ.R_, { [rJ.TB]: "exit" === ei, [rJ.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: rt.Q7,
                                      children: (0, u.jsx)(ts.m, {
                                          text: eu,
                                          children: (0, u.jsx)(tu.K, {
                                              icon: H ? ry.ChevronSmallUpIcon : nX.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => W({ id: B.id, expanded: !H }),
                                              "aria-label": eu,
                                              "aria-controls": `${B.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, u.jsx)(tl.D, {
                                      className: d()(rt.gb, rt.Q7),
                                      onClick: eO,
                                      "aria-label": eh.intl.string(em.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(n$.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: rJ.Cg,
                        style: null == M ? void 0 : { insetBlockStart: M.heading },
                        children: (0, u.jsxs)("div", {
                            className: rJ.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: F,
                                    className: rJ.Ge,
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
                                                  className: rJ.aK,
                                                  children: Q,
                                              }),
                                        (0, u.jsx)(id, {
                                            projectId: n,
                                            question: B,
                                            selected: ee,
                                            disabled: G,
                                            onPick: (e) =>
                                                Z
                                                    ? p((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [B.id]:
                                                                  ((n = t[B.id] ?? im),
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
                                            ? (0, u.jsx)(r6, {
                                                  projectId: n,
                                                  question: B,
                                                  value: ek,
                                                  disabled: G,
                                                  onChange: eC,
                                                  onFocus: eS,
                                                  onBlur: eN,
                                                  fallback: rc(B) ? null : eW,
                                              })
                                            : null,
                                        null != eA ? (0, u.jsx)(rP, { link: eA, disabled: G }) : null,
                                        null != B.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rJ.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        rc(B) ? eW : null,
                                        !0 === B.upload
                                            ? (0, u.jsx)("div", {
                                                  className: rJ.$0,
                                                  children: (0, u.jsx)(l9.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eh.intl.string(em.default.zxSq2q),
                                                      disabled: G,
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
                                          ip,
                                          {
                                              projectId: n,
                                              question: _.question,
                                              draft: _.draft,
                                              selected: _.selected,
                                              ownImage: _.ownImage,
                                              ownSelected: _.ownSelected,
                                              direction: _.direction,
                                              disabled: G,
                                          },
                                          _.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            U > 1 || Z || J || null != B.input || !0 === B.optional || ro(B)
                ? (0, u.jsxs)("div", {
                      className: rt.qr,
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
                              className: rt.zt,
                              children: [
                                  ev
                                      ? (0, u.jsx)(l9.Q, {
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
                                          : eh.intl.string(eG ? em.default.ZcrbKz : em.default.w1nRmT),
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
var ix = n(782068),
    iv = n(821759),
    ib = n(60498),
    ij = n(346396);
function iy(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = t.action;
    return "warning" === t.tone || "critical" === t.tone
        ? (0, u.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: ij.lm,
              children: (0, u.jsx)(nF.w, {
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
              className: ij.M0,
              children: [
                  (0, u.jsx)("span", {
                      className: ij.Kk,
                      children: (0, u.jsx)(g.RefreshIcon, {
                          size: "md",
                          color: nu.A.colors.ICON_SUBTLE,
                          "aria-hidden": !0,
                      }),
                  }),
                  (0, u.jsxs)("div", {
                      className: ij.Pf,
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
let iw = !1;
var ik = n(557744),
    iA = n(223347),
    iI = n(611599);
n(205816);
var iC = n(155718),
    iS = n(886094);
function iN(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iE = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function i_(e) {
    let t = Object.hasOwn(iE, e) ? iE[e] : e;
    return Object.hasOwn(eJ.xBc, t) ? eJ.xBc[t] : null;
}
function iP(e) {
    return e.type === iC.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iC.kc.USER || e.type === iC.kc.MESSAGE
          ? ""
          : "/";
}
let iM = new iI.Vy("allowConjurePlanPermissions"),
    iR = new Map();
async function iT(e, t) {
    if (iR.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = eV.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, eX.Qq)(eV.Ay.getIntegrationStatus(e)))
            try {
                await (0, tE.U1)(e);
            } catch (e) {
                iM.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eV.Ay.getProject(e),
                r = l?.guild_id == null ? null : eW.A.getGuild(l.guild_id),
                i = eV.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, eX.Qq)(i)) return null;
            let a = rB.WQ(rB.iu(i?.approved_bot_permissions ?? "0"), rB.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = i_(t);
                    return null == n || rB.aI(n, eJ.xBc.ADMINISTRATOR) || rB.X8(a, n) ? e : rB.WQ(e, n);
                }, rB.BY);
            return rB.aI(s, rB.BY) ? null : (0, rX.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tE.rj)(e, l);
            } catch (e) {
                iM.warn("Could not allow the plan permissions", e);
            }
    })();
    iR.set(e, n);
    try {
        return (await n, !0);
    } finally {
        iR.get(e) === n && iR.delete(e);
    }
}
function iL(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nB.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var iD = n(624048),
    iq = n(890698),
    iO = n(27232),
    iF = n(505930);
let i$ = [1, 2, 3, 4, 5];
n(786986);
var iG = n(693654);
function iU(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: iG.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, iq.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: iG.uf,
                children: i$.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? iO.StarIcon : iF.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: iG.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: iG.hF,
                                    "aria-label": (0, iq.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(iG.d4, { [iG.cO]: i }),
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
function iz(e) {
    let { pending: t } = e,
        n = (0, iq.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: iG.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: iG.X8,
                children: (0, u.jsx)(ts.m, {
                    text: eh.intl.string(eh.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(tu.K, {
                        "aria-label": eh.intl.string(eh.t.WAI6xu),
                        icon: n$.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(l7.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(l7.B, {
                        gap: 4,
                        className: iG.wx,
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
                    (0, u.jsxs)(l7.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    iU,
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
                    (0, u.jsx)(l6.f, {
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
                    (0, u.jsx)(l7.B, {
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
var iB = n(894443),
    iK = n(525530),
    iW = n(688954);
function iH(e, t) {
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
        if (0 === u.length || !(0, nB.BL)(s)) continue;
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
function iV(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var iX = n(442331),
    iY = n(513425);
function iZ(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eh.intl.string(em.default.F2yVHg) };
}
var iJ = n(512976),
    iQ = n(661095);
let i0 = new Set(),
    i1 = new Set();
function i2(e) {
    return (
        i1.add(e),
        () => {
            i1.delete(e);
        }
    );
}
function i4(e) {
    if (!i0.has(e)) for (let t of ((i0 = new Set([...i0, e])), i1)) t();
}
function i3() {
    return o.useSyncExternalStore(i2, () => i0);
}
function i5(e) {
    if ("assistant" !== e.role) return null;
    let t = iZ(e.projectEvent);
    return null != t ? t : (0, nB.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function i6(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? i5(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function i7(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eh.intl.string(em.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != i5(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let i8 = [];
function i9(e, t, n) {
    let l = i3(),
        r = (0, h.bG)([iY.A], () => null != n && i7(n, iY.A.getMessages(e), l), [e, n, l]),
        i = (0, h.bG)(
            [iY.A],
            () => null != n && iY.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, h.bG)([iY.A], () => null != n && i6(iY.A.getMessages(e)).has(n), [e, n]),
        summary: (0, h.yK)(
            [iX.A, ri.A],
            () => {
                var n;
                let l = iX.A.getSettings(e);
                return null == t || null == l
                    ? i8
                    : ((n = (e) => ri.A.getChannel(e)?.name ?? null),
                      (0, iJ.f8)(t, l).flatMap((e) => {
                          let t = (0, iJ.Fk)(e, l);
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
                                                      })(t.def, (0, iQ.MQ)(l, t.def), n),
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
var ae = n(519325);
function at(e, t) {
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
            let l = (0, iJ.f8)(e, t);
            return l.length > 0 && 0 === (0, iJ.C3)({ keys: l }, t, !0);
        })(n, t, r),
        s = e.canceled ? "canceled" : a ? "saved" : i ? "superseded" : "open";
    return {
        status: s,
        presentation: (0, iJ.xn)(n, t),
        needed: "open" === s ? (0, iJ.C3)(n, t, r) : 0,
        form: { kind: "settings", request: n, askId: l },
    };
}
let an = new Set();
function al(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, tQ.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tB.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => i4(i) : void 0,
    });
}
var ar = n(694264);
function ai(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => al(t, n.form), [n, t]),
        i = eh.intl.string(em.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: ar.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: ar.P,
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
            (0, u.jsx)(ts.m, {
                text: eh.intl.string(em.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(tu.K, {
                    "aria-label": eh.intl.string(em.default["920tul"]),
                    icon: n$.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var aa = n(975571),
    as = n(427123);
let au = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
function ao(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var ac = n(874421),
    ad = n(932111),
    af = n(765178),
    am = n(940874);
function ah(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, am.tp)(e, t.id, n);
}
var ap = n(404373),
    ag = n(89222);
function ax(e) {
    return "" !== ag.A.getDraft(e).trim();
}
var av = n(29080);
function ab(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nz.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nz.Lf)(r) }),
    };
}
var aj = n(62617);
function ay(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aw(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ak(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aA(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aI(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aC(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aS(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aN(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aE(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function a_(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, aj.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((ay.asset = { kind: "illocon", width: 64, height: 64 }),
    (aw.asset = { kind: "illocon", width: 64, height: 64 }),
    (ak.asset = { kind: "illocon", width: 64, height: 64 }),
    (aA.asset = { kind: "illocon", width: 64, height: 64 }),
    (aI.asset = { kind: "illocon", width: 64, height: 64 }),
    (aC.asset = { kind: "illocon", width: 64, height: 64 }),
    (aS.asset = { kind: "illocon", width: 64, height: 64 }),
    (aN.asset = { kind: "illocon", width: 64, height: 64 }),
    (aE.asset = { kind: "illocon", width: 64, height: 64 }),
    (a_.asset = { kind: "illocon", width: 64, height: 64 }));
var aP = n(182368);
let aM = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aR = {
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
    aT = {
        snail: { Illocon: ay, tint: "var(--illo-yellow-40)" },
        goat: { Illocon: aw, tint: "var(--illo-orange-40)" },
        frog: { Illocon: ak, tint: "var(--illo-green-40)" },
        bunny: { Illocon: aA, tint: "var(--illo-pink-40)" },
        cat: { Illocon: aI, tint: "var(--illo-pink-40)" },
        caterpillar: { Illocon: aC, tint: "var(--illo-green-40)" },
        butterfly: { Illocon: aS, tint: "var(--illo-purple-40)" },
        dog: { Illocon: aN, tint: "var(--illo-yellow-40)" },
        spider: { Illocon: aE, tint: "var(--illo-orange-40)" },
        bee: { Illocon: a_, tint: "var(--illo-yellow-40)" },
        bot: { Illocon: aP.u, tint: "var(--illo-purple-40)" },
    };
function aL(e) {
    return { ...aT[e], name: eh.intl.string(aR[e]()) };
}
function aD(e) {
    return aM.includes(e) ? aL(e) : void 0;
}
function aq(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aM.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aM[(t + n) % aM.length]);
            }),
            l
        );
    })(e))
        t.set(n, aL(l));
    return t;
}
function aO(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eh.intl.string(em.default.KcFvbo);
}
function aF(e) {
    let t = (0, nz.SY)(e.steps);
    return null != t ? (0, nz.WQ)(t) : aO(e.task);
}
function a$(e) {
    let t = aq(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? aD(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aO(e.task),
                      todoId: e.task.todoId,
                      line: aF(e),
                  },
              ];
    });
}
function aG(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        o = "running" === s.status,
        c = (0, nz.SY)(n.steps),
        d = o
            ? aF(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aO(e));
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
                                  duration: (0, nV.MB)(e.durationMs),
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
                                    className: nJ.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(ly, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: nJ.iq,
                                      children: (0, u.jsx)(lb, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(nQ, {
        glyph: (0, u.jsx)(nW.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: aO(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: nJ.nC,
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
var aU = n(998445),
    az = n(643210),
    aB = n(648127),
    aK = n(372795),
    aW = n(163897);
let aH = "conjure-browser-viewer";
function aV(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, h.yK)(
            [az.A],
            () =>
                n.flatMap((e) => {
                    let n = az.A.getTab(t, e);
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
        className: aW.kR,
        "aria-label": eh.intl.string(em.default.Uvkr1G),
        children: l.map((e) =>
            (0, u.jsx)("li", { children: (0, u.jsx)(aX, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function aX(e) {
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
        s = (0, tQ.Ry)(aH),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, aB.i)(l.session);
    return (0, u.jsxs)(tl.D, {
        innerRef: i,
        className: d()(aW.Nr, h && aW.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, tQ.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, u.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: aH },
                )
            );
        },
        "aria-label": eh.intl.formatToPlainString(em.default.G3a822, { title: p }),
        children: [
            (0, u.jsxs)("div", {
                className: aW.Gt,
                children: [
                    (0, u.jsx)(aK.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: aW.Ji,
                        "aria-label": eh.intl.formatToPlainString(em.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, u.jsx)("div", {
                              className: aW.qf,
                              children: (0, u.jsx)(aU.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, u.jsx)("div", {
                              className: aW.HS,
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
                className: aW.pG,
                children: [
                    (0, u.jsx)("span", { className: d()(aW.W9, h && aW.oM) }),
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
var aY = n(268409);
let aZ = new WeakMap(),
    aJ = new WeakMap();
function aQ(e) {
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
            [iY.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = aZ.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = aJ.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), aJ.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (aZ.set(e, n), n);
                })(iY.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, u.jsx)("li", { className: aY.h, children: (0, u.jsx)(aV, { projectId: t, sessionIds: a }) });
}
var a0 = n(413334);
function a1(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: i,
            actions: a,
            ownerOnly: s,
            error: c,
        } = (function (e, t, n, l) {
            let r = (0, h.bG)(
                    [eV.Ay],
                    () => {
                        let t = eV.Ay.getProject(e);
                        return null != t && (0, eV.PV)(t);
                    },
                    [e],
                ),
                i = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, h.bG)(
                    [iY.A],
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
                        })(iY.A.getMessages(e), t, i),
                    [e, t, i],
                ),
                [s, u] = o.useState(null),
                c = a ?? s,
                d = o.useRef(!1),
                [f, m] = o.useState(!1),
                [p, g] = o.useState(null),
                x = n && null == c,
                v = o.useCallback(async () => {
                    if (null != l && !d.current) {
                        ((d.current = !0), m(!0), g(null));
                        try {
                            await (0, tE.r)(e);
                        } catch {
                            ((d.current = !1), m(!1));
                            let e = eh.intl.string(em.default["xSbZZ/"]);
                            (g(e), af.O.announce(e, "assertive"));
                            return;
                        }
                        (m(!1),
                            u("allowed"),
                            af.O.announce(eh.intl.string(em.default["3uwqln"]), "polite"),
                            l(eh.intl.string(em.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        af.O.announce(eh.intl.string(em.default["7xEld5"]), "polite"),
                        l(eh.intl.string(em.default.peWVwI)));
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
    let m = null;
    return (
        "allowed" === i
            ? (m = eh.intl.string(em.default["3uwqln"]))
            : "declined" === i
              ? (m = eh.intl.string(em.default["7xEld5"]))
              : s && (m = eh.intl.string(em.default.h9mXYY)),
        (0, u.jsx)(lE, {
            title: eh.intl.string(em.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: a0.r,
                children: (0, u.jsxs)(l7.B, {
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
                            ? (0, u.jsxs)(l7.B, {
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
var a2 = n(469393);
function a4(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eN.lG)(t.authored_at);
    return (0, u.jsx)(lE, {
        title: eh.intl.string(em.default["t+b0rz"]),
        children: (0, u.jsxs)("div", {
            className: a2.r,
            children: [
                (0, u.jsxs)("div", {
                    className: a2.z,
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
var a3 = n(288610),
    a5 = n(493490),
    a6 = n(17742);
let a7 = [];
function a8(e) {
    let t = (0, h.bG)([a5.A], () => (null != e ? a5.A.getCaptures(e) : a7)),
        n = (0, h.bG)([a5.A], () => (null != e ? a5.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, a6._F)(e, n);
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
var a9 = n(714917),
    se = n(970211);
function st(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, h.bG)([a9.A], () => (null != e ? a9.A.getBackground(e) : null)),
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
                                r = await (0, ls.Mg)(e, l);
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
        a = a8(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: se.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(se.LO, { [se.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
function sn(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let sl = ["command", "user_command", "message_command", "message"],
    sr = new Set([iC.kc.CHAT, iC.kc.USER, iC.kc.MESSAGE]);
function si(e) {
    return e.type ?? iC.kc.CHAT;
}
function sa(e) {
    return sr.has(si(e));
}
function ss(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function su(e, t) {
    let n = sl.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !ss(e)), ...n.filter(ss)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || ss(r) || l.push(r);
    }
    return sl.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function so(e, t, n) {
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
    let s = e.commands.filter(sa).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (si(e)) {
                    case iC.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iC.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(ss),
        o = i.length > 0 ? su([...i, ...u], !0) : su("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var sc = n(595198),
    sd = n.n(sc);
let sf = {
        [eD.q7.APP_CHANNEL]: em.default["3/aHX6"],
        [eD.q7.VOICE_CHANNEL]: em.default["3/aHX6"],
        [eD.q7.ACTIVITY]: em.default["3/aHX6"],
        [eD.q7.OVERLAY]: em.default["rPpf5/"],
        [eD.q7.PROFILE_WIDGET]: null,
        [eD.q7.AUTOMOD]: null,
        [eD.q7.BOT]: null,
        [eD.q7.APPLICATION_COMMANDS]: null,
    },
    sm = [eD.q7.ACTIVITY, eD.q7.APP_CHANNEL, eD.q7.VOICE_CHANNEL, eD.q7.OVERLAY];
function sh(e) {
    return sm.find((t) => sn(e, t)) ?? null;
}
let sp = 1920 / 1018;
function sg(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let sx = sg(24, 1018),
    sv = sg(24, 1920);
function sb(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var sj = n(90947),
    sy = (((a = {}).IMAGE = "image"), a),
    sw = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    sk = n(142288),
    sA = n(773669);
let sI = [],
    sC = {},
    sS = {};
function sN(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sE(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sy.IMAGE,
        visibility: sw.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var s_ = n(127258),
    sP = n(803306),
    sM = n(587895),
    sR = n(432005),
    sT = n(963852),
    sL = n(95701),
    sD = n(619019);
let sq = new sL.nA({ id: "1337", guild_id: "1337", type: eJ.rbe.GUILD_TEXT, name: "preview" });
function sO(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, h.bG)([lc.default], () => lc.default.getUser(e), [e]);
    return (
        o.useEffect(() => {
            r && i?.username !== t && (0, sP.nj)(new sD.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let sF = /^@\S+/,
    s$ = /\s*\(Preview\)$/i,
    sG = /^[\p{L}\p{N}\p{M}_-]/u;
var sU = n(775602);
let sz = [em.default["3eTjcV"], em.default.l3j5nS];
var sB = n(97808),
    sK = n(486020),
    sW = n(46054),
    sH = n(200700);
let sV = {
        alert: { label: () => eh.intl.string(em.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eh.intl.string(em.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eh.intl.string(em.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eh.intl.string(em.default.RGzFNK), blockedStyle: !1 },
    },
    sX = {
        blocked: { label: () => eh.intl.string(em.default.YdnZ8q), tone: "red" },
        alert: { label: () => eh.intl.string(em.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eh.intl.string(em.default.RGzFNK), tone: "green" },
    },
    sY = ["blocked", "alert", "allowed"],
    sZ = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function sJ(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eh.intl.formatToPlainString(eh.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, sH.getFriendlyDurationString)(n))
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
var sQ = n(984097),
    s0 = n(13673);
let s1 = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function s2(e) {
    let { example: t } = e,
        n = sJ(t);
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
let s4 = ["glazedgamer", "sprinkles", "donutking"];
function s3(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = sV[n.outcome];
    return (0, u.jsxs)("li", {
        className: d()(sQ.nM, { [d()(sQ.HV, s0.DX)]: a }),
        children: [
            (0, u.jsx)(e9.A, { children: `${i()}: ` }),
            (0, u.jsx)("span", {
                className: sQ.my,
                children: (0, u.jsx)(sB.eu, {
                    src: (0, sK.AE)(void 0, void 0),
                    size: lu._3.SIZE_24,
                    "aria-label": eh.intl.string(em.default["1yI0xV"]),
                }),
            }),
            (0, u.jsxs)("div", {
                className: sQ.fw,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), sW.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, u.jsx)(s2, { example: n }) : null,
                ],
            }),
        ],
    });
}
function s5(e) {
    let { group: t, firstIndex: n } = e,
        l = o.useId(),
        r = sX[t.section],
        i = new Set(t.examples.map(sJ)),
        a = 1 === i.size ? t.examples.map(sJ)[0] : null;
    return (0, u.jsxs)("div", {
        className: sQ.UO,
        children: [
            (0, u.jsxs)("div", {
                className: sQ.RZ,
                children: [
                    (0, u.jsx)(k.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: s1[r.tone],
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
                                      className: sQ.IQ,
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
                className: sQ.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, u.jsx)(s3, { example: e, username: s4[(n + t) % s4.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function s6(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            sY
                .map((e) => ({ section: e, examples: t.filter((t) => sZ[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, u.jsxs)("div", {
        className: sQ.Nr,
        children: [
            "" !== r
                ? (0, u.jsx)("div", {
                      className: sQ.hk,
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
                    s5,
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
var s7 = n(276293),
    s8 = n(460905),
    s9 = n(110384),
    ue = n(365199),
    ut = n(633018),
    un = n(763754),
    ul = n(267508),
    ur = n(20851),
    ui = n(692508),
    ua = n(798819);
function us(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, u.jsxs)("div", {
        className: d()(ua.item, ua.labelContainer, ua.colorDefault, {
            [ua.focused]: !0 === t.highlighted,
            [ua.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, u.jsx)("div", {
                      className: ua.iconContainerLeft,
                      children: (0, u.jsx)(n, { color: "currentColor", className: ua.icon }),
                  })
                : null,
            (0, u.jsx)("div", { className: d()(ua.label, ui.Gy), children: t.label }),
            null != l
                ? (0, u.jsx)("div", {
                      className: ua.iconContainer,
                      children: (0, u.jsx)(l, { color: "currentColor", className: ua.icon }),
                  })
                : null,
        ],
    });
}
function uu(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = o.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, u.jsx)("img", { src: l, alt: "", className: d()(t, ui.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eh.intl.string(eh.t["5IEsGx"]), icon: s9.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eh.intl.string(eh.t.LYju5J), muted: !0 };
    return (0, u.jsx)("div", {
        className: d()(ua.menu, ui.MK),
        "aria-hidden": !0,
        children: (0, u.jsxs)("div", {
            className: ua.scroller,
            children: [
                (0, u.jsx)(us, { item: i }),
                (0, u.jsx)("div", { className: ua.separator }),
                (0, u.jsx)(us, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function uo() {}
function uc(e) {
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
        p,
        { projectId: g, exchanges: x } = e,
        {
            items: v,
            botIcon: b,
            appIconSrc: j,
        } = ((t = (0, h.bG)([lc.default], () => lc.default.getCurrentUser())),
        (n = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(g))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, h.bG)([sM.A], () => sM.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eh.intl.string(em.default.JEYq8M)),
        (a = (0, h.bG)([lc.default], () => (null != l ? lc.default.getUser(l) : void 0), [l])),
        (c = sO("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (m = sO("31338", eh.intl.string(em.default["9iAOsw"]), { discriminator: "0003" })),
        (p = sO("31339", (0, ld.mG)(t) ?? "", { enabled: null != t })),
        {
            items: o.useMemo(
                () =>
                    null == t || null == p || null == f || null == m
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
                                      a = (0, sR.rh)({
                                          ...(0, sT.Ay)({
                                              channelId: sq.id,
                                              content: e,
                                              author: t,
                                              type: l ?? eJ.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: eJ.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: s_.G.APPLICATION_COMMAND,
                                                        user: (0, sT.Vi)(s),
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
                                              messageType: eJ.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: eJ.lAJ.CONTEXT_MENU_COMMAND,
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
                                                  for (let e of [t.username, t.username.replace(s$, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!sG.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(sF, `<@${t.id}>`);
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
                              { bot: f, currentUser: t, viewer: p, member: m },
                              {
                                  targetMessage: eh.intl.string(em.default["y+QYes"]),
                                  memberMessage: eh.intl.string(em.default.BUTRDc),
                              },
                              i,
                          ),
                [x, f, i, t, p, m],
            ),
            botIcon: r,
            appIconSrc: r ?? f?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let y = sq.name;
    return (0, u.jsxs)("div", {
        className: ui.Ix,
        children: [
            (0, u.jsxs)("div", {
                className: ui.ZO,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(s7.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, u.jsx)("ol", {
                className: d()(ui.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, u.jsxs)(
                        "li",
                        {
                            className: null != r ? ui.Rz : void 0,
                            children: [
                                (0, u.jsx)(ur.A, {
                                    message: n,
                                    channel: sq,
                                    author: (0, un.FT)(n.author, sq),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, u.jsx)(ul.A, { message: n, channel: sq }) : void 0,
                                    usernameClassName: r?.target === "user" ? ui.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, u.jsx)("div", {
                                          className: ui.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, u.jsxs)(n7.Ay, {
                                              children: [
                                                  (0, u.jsx)(n7.qv, {
                                                      label: eh.intl.string(eh.t.lfIHs4),
                                                      icon: s8.ReactionIcon,
                                                      onClick: uo,
                                                  }),
                                                  (0, u.jsx)(n7.qv, {
                                                      label: eh.intl.string(eh.t["5IEsGx"]),
                                                      icon: s9.ArrowAngleLeftUpIcon,
                                                      onClick: uo,
                                                  }),
                                                  (0, u.jsx)(n7.qv, {
                                                      label: eh.intl.string(eh.t["UKOtz+"]),
                                                      icon: ue.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: uo,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, u.jsx)("div", {
                                          className: "user" === r.target ? ui.ET : ui.je,
                                          inert: !0,
                                          children: (0, u.jsx)(uu, {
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
                className: ui.DA,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(ut.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var ud = n(332173);
function uf(e) {
    let { name: t } = e;
    return (0, u.jsxs)(ud.A, { children: ["/", t] });
}
function um(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(sd());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(uf, { name: e.name }, e.start) : e.text));
}
n(827669);
var uh = n(757789),
    up = n(26137),
    ug = n(231483),
    ux = n(558393);
let uv = { frame: em.default.Z2bt4u, bot: em.default.EbvC13, commands: em.default.EbvC13, automod: em.default.tiMvei },
    ub = {
        user_widget: { server: em.default.VlI3et, personal: em.default.njJ4YL },
        overlay_widget: { server: em.default.nUcjJ1, personal: em.default.RDpKqP },
    };
function uj(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var uy = n(573634);
let uw = {
    frame: th.GameControllerIcon,
    overlay_widget: uh.WindowTopIcon,
    user_widget: up.UserCircleIcon,
    bot: tp.RobotIcon,
    commands: tp.RobotIcon,
    automod: ug.ShieldIcon,
};
function uk(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(uy.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uA(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: uy.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: uy.jw,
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
function uI(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: uy.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(uy.Vo, uy.G),
                children: (0, u.jsx)(tc.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: uy.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function uC(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: uy.wZ,
        children: t.map((e, t) => {
            let n = iP(e),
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
                                ? (0, u.jsx)(uf, { name: e.name })
                                : (0, u.jsx)(ud.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function uS(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: uy.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: uy.Aw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, u.jsx)(um, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function uN(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uj(t) ? tc.AppsIcon : uw[t.kind],
        o = (function (e, t) {
            if (uj(e)) return eh.intl.string(em.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = ub[e.kind];
                return eh.intl.string(t ? n.server : n.personal);
            }
            return eh.intl.string(uv[e.kind]);
        })(t, n),
        c = n && t.kind in ub ? eh.intl.string(em.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: uy.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: uy.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: uy.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: uy.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(um, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(uS, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: uy.PG, children: i }) : null,
        ],
    });
}
function uE(e) {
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
                                let n = t.map(sd()).join("|");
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
        className: uy.aN,
        children: [
            (0, u.jsxs)("div", {
                className: uy.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: uy.yF, role: "separator" }),
                            (0, u.jsx)(uN, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? ux.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: em.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = i_(e)) ? (0, iS.A)(t, r) : iN(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: em.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iN,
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
                                                      uk,
                                                      { caption: n, children: (0, u.jsx)(uA, { labels: l }) },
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
                                                        if (t.surfaces.includes(eD.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: ez(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eD.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eD.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, u.jsx)(
                                                                uk,
                                                                {
                                                                    className: uy.Iw,
                                                                    caption: eh.intl.formatToPlainString(
                                                                        em.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: uy.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                uI,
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
                                                                    uk,
                                                                    {
                                                                        caption: eh.intl.string(em.default.MY6UGJ),
                                                                        children: (0, u.jsx)(uA, { labels: r }),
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
                                                              uk,
                                                              {
                                                                  caption: eh.intl.string(eh.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(uC, { commands: e.commands }),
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
var u_ = n(633075),
    uP = n(268925),
    uM = n(27399);
function uR(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()),
        r = o.useMemo(() => new u_.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: uM.H,
              children: (0, u.jsx)(uP.A, {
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
var uT = n(443863);
function uL(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: sg(i.width * t, 1920), height: sg(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(st, { projectId: n }),
            (0, u.jsx)("div", {
                className: uT.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": sx,
                    "--custom-conjure-plan-overlay-widget-end": sv,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: uT.M7, onError: a }),
            }),
        ],
    });
}
function uD(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t2.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, n1.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, le.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function uq(e) {
    return new Promise((t) => setTimeout(t, e));
}
function uO(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await uq(50);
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
            className: d()(uT.nj, uT.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(sp) },
            children: (0, u.jsx)(uL, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function uF(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ir._)(t, r);
    return a
        ? null
        : (0, u.jsx)(tl.D, {
              className: uT.xX,
              onClick: () => uD(t, [{ id: r, alt: l }], 0),
              "aria-label": eh.intl.string(em.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: uT.sN, onError: s }),
          });
}
function u$(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ir._)(t, r),
        [c, f] = o.useState(!1),
        [m, p] = o.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, h.bG)([sU.Ay], () => sU.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % sz.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: sz.map((e) => eh.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || m }),
        b = eh.intl.string(em.default.mjryK4),
        j = eh.intl.string(em.default["rPpf5/"]),
        { generateImage: y } = (0, a3.R)({
            renderComponent: (e) =>
                null == i ? null : (0, u.jsx)(uO, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: uT.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, u.jsx)(tl.D, {
                      className: d()(uT.xX, uT.nj, { [uT.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(sp) },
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
                                  t = await (0, t2.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), uq(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, n1.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, le.B)(n, l) },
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
                      "aria-label": eh.intl.string(em.default.TvAPIm),
                      children:
                          null == i
                              ? null
                              : 0 === g
                                ? (0, u.jsx)("img", { src: i, alt: b, className: uT.Ac, onError: s })
                                : (0, u.jsx)(uL, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: uT._4,
                      role: "group",
                      "aria-label": eh.intl.string(em.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              tl.D,
                              {
                                  className: d()(uT.c, { [uT.Cw]: g === t }),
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
function uG(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, ir._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(tl.D, {
                  className: uT.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: uT.rA, onError: s }),
              }),
          });
}
function uU(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eh.intl.formatToPlainString(em.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: uT.Op,
              children: (0, u.jsxs)("div", {
                  className: uT.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eh.intl.string(em.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: uT.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(uG, { projectId: t, id: r, alt: i, onOpen: () => uD(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function uz(e) {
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
        { projectId: p, proposal: g, version: x, onApprove: v } = e,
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
        }, [p, g]));
    let { botExchanges: S } =
            ((n = sn(g, eD.q7.APPLICATION_COMMANDS)),
            (l =
                sn(g, eD.q7.BOT) || n
                    ? null != g.bot
                        ? g.bot.interaction
                        : n && g.commands.some(sa)
                          ? "commands"
                          : null
                    : null),
            (r = o.useMemo(
                () =>
                    null == l
                        ? []
                        : so(g, l, {
                              message: eh.intl.string(em.default.J7qggf),
                              reply: eh.intl.string(em.default.nqYtiy),
                              event: eh.intl.string(em.default["05lU9W"]),
                          }),
                [g, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sS } = t,
                r = (0, h.bG)([sA.default], () => sA.default.locale),
                i = (0, h.bG)([eV.Ay], () => {
                    let t = eV.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(sC);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t2.PK)(e, l.id).then(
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
                                                          ...sN(n),
                                                          ...(null != n.fallback ? { fallback: sN(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = sj.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  if (!(0, sk.n7)(a)) return null;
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
                                                              type: sj.oG.MEDIA,
                                                              media: { url: t, width: 256, height: 256 },
                                                          });
                                                  } else
                                                      "number" == typeof i
                                                          ? (r[e] = { type: sj.oG.NUMBER, value: i })
                                                          : (r[e] = { type: sj.oG.STRING, value: i });
                                              return r;
                                          })(e, t, n),
                                          applicationAssets: Object.keys(n).map(sE),
                                          getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                          localizedStrings: sI,
                                      },
                                  };
                              })(n, l, a, r),
                    [n, l, a, r],
                );
            return o.useMemo(() => (null == i || null == s ? null : { applicationId: i, rendererProps: s }), [i, s]);
        })(p, g),
        E = x?.superseded === !0,
        _ = o.useRef({ projectId: p, proposal: g, superseded: E, onApprove: v });
    _.current = { projectId: p, proposal: g, superseded: E, onApprove: v };
    let P = g.what_changed?.trim() ?? "",
        M =
            ((t = g.commands),
            o.useMemo(
                () =>
                    t
                        .filter((e) => "/" === iP(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = sh(g))
                    ? null
                    : (g.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (s = g.design_image) && s.id !== sb(g)?.id ? s : null),
            (d = sb(g)),
            (f =
                g.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? a),
            (m =
                g.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? a),
            {
                ui: null != c && null != f ? { experienceId: f, design: c } : null,
                overlay:
                    null != d && null != m ? { experienceId: m, design: d, size: eO(g.overlay_widget ?? null) } : null,
            }),
        T = o.useMemo(
            () =>
                g.commands.some(sa)
                    ? so({ ...g, bot: void 0 }, "commands", {
                          message: eh.intl.string(em.default.J7qggf),
                          reply: eh.intl.string(em.default.nqYtiy),
                          event: eh.intl.string(em.default["05lU9W"]),
                      })
                    : [],
            [g],
        ),
        L = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(p)?.name, [p]),
        D = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(p)?.install_scope === "guild", [p]),
        q = (0, h.bG)(
            [eV.Ay, eW.A],
            () => {
                let e = eV.Ay.getProject(p)?.guild_id;
                return null != e ? (eW.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        O =
            E && null != x
                ? eh.intl.formatToPlainString(em.default.YZ3qJs, { version: x.version })
                : eh.intl.string(em.default["3b6e7o"]),
        F = E ? (0, u.jsx)(lP, { children: eh.intl.string(em.default.hF2c41) }) : null;
    return (0, u.jsxs)(lM, {
        title: O,
        meta: F,
        superseded: E,
        bodyClassName: uT.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: uT.Qs,
                children: (0, u.jsx)(uE, {
                    appName: L ?? g.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: q,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(um, { text: g.summary, commandNames: M }),
                            }),
                            (0, u.jsx)(uU, { projectId: p, proposal: g }),
                            "" !== P
                                ? (0, u.jsxs)("section", {
                                      className: uT.uW,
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
                                              children: (0, u.jsx)(um, { text: P, commandNames: M }),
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
                                            ? (0, u.jsx)(uF, {
                                                  projectId: p,
                                                  design: R.ui.design,
                                                  alt: eh.intl.string(
                                                      null == (t = sh(g)) ? em.default["3/aHX6"] : sf[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, u.jsx)(u$, {
                                                  projectId: p,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, u.jsx)(uR, { ...N }) : null;
                            case "automod":
                                return null != g.automod && g.automod.examples.length > 0
                                    ? (0, u.jsx)(s6, { automod: g.automod })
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
                                        (r = l.some((e) => "command" === e.kind || ss(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, u.jsx)(uc, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: M,
                }),
            }),
            null == v || E
                ? null
                : (0, u.jsxs)("div", {
                      className: uT.qr,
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
                                          let e = await iT(p, g),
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
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === p &&
                                              e.proposal === g &&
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
function uB(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function uK(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && uB(t, e.status);
}
let uW = new WeakMap();
var uH = n(585412);
function uV(e) {
    let { projectId: t, publish: n } = e,
        l = (0, uH.A)(t, n);
    return (0, u.jsx)(b.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function uX(e) {
    let { projectId: t, cta: n } = e,
        l = (0, eY.Ay)(t);
    return null != l && uK(l, n)
        ? (0, u.jsxs)(l7.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(uV, { projectId: t, publish: l }),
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
var uY = n(303345),
    uZ = n(416473),
    uJ = n(289830);
function uQ(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, h.bG)(
                    [eV.Ay],
                    () => {
                        let t = eV.Ay.getProject(e);
                        return null != t && (0, eV.jf)(t);
                    },
                    [e],
                ),
                [r, i] = o.useState("idle"),
                [a, s] = o.useState(null),
                u = o.useCallback(async () => {
                    (i("sending"), s(null));
                    try {
                        (await (0, uZ.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof uY.A ? e.message : eh.intl.string(em.default.EXceox)), i("error"));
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
    return (0, u.jsx)(lE, {
        title: eh.intl.string(em.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: uJ.r,
            children: [
                (0, u.jsxs)("div", {
                    className: uJ.z,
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
var u0 = n(989271);
function u1(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(tl.D, {
        className: d()(u0.nM, { [u0.f1]: i, [u0.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eh.intl.formatToPlainString(em.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: u0.jo,
                children: [
                    n
                        ? (0, u.jsx)(n5.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: u0.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: u0.G9,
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
function u2(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(lE, {
        title: eh.intl.string(em.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                u1,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var u4 = n(313537),
    u3 = n(125372);
let u5 = {
        add_to_server: em.default["7SD3ul"],
        remove_from_server: em.default.ErhKil,
        change_server: em.default["1E5/ay"],
    },
    u6 = {
        add_to_server: em.default["Wy+mGW"],
        remove_from_server: em.default.vUWHZe,
        change_server: em.default.MfnSEe,
    };
var u7 = n(404938),
    u8 = n(905399),
    u9 = n(733791),
    oe = n(680032),
    ot = n(141227),
    on = n(127062),
    ol = n(280645),
    or = n(177953),
    oi = n(950305),
    oa = n(152367),
    os = n(664121),
    ou = n(32924);
let oo = {
    bots: tp.RobotIcon,
    channels: tc.AppsIcon,
    test_app: on.BeakerIcon,
    profile_widget: ol.IdCardIcon,
    overlay: th.GameControllerIcon,
    automod: ug.ShieldIcon,
    collaboration: or.GroupIcon,
    only_you: oi.UserIcon,
    location: oa.MagicWandIcon,
    server: os.ServerIcon,
    settings: v.SettingsIcon,
};
function oc(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(l7.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eh.intl.string(em.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: ou.aP,
                children: t.map((e) => {
                    let t = oo[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: ou.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: ou.Kk,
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
function od(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, tE.GO)(e.id), [e.id]);
            let i = (0, u9.Bs)(e.id),
                a = (0, h.bG)(
                    [eV.Ay, tD.A],
                    () => {
                        let t = tD.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                eV.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                p = o.useMemo(() => (0, oe.wJ)(e, c, d), [e, c, d]),
                g = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, iD.u6)(e.id));
                    try {
                        await (0, tE.kY)(e.id);
                    } catch {
                        return ((0, iD.MX)(e.id), r(eh.intl.string(em.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, ot.Ay)(e, "removed"));
                    let t = eV.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eh.intl.formatToPlainString(t ? em.default.tOu7uv : em.default.TWYUzf, { app: m });
                }, [m, a, i, e]);
            return {
                appName: m,
                rows: p,
                destructive: f,
                keptChannels: null == c ? null : (0, u9.Mi)(c),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(u7.a, {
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
                    null != e && ((0, p.P0)({ text: e, variant: "success" }), (0, tQ.s7)(), (0, u8.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(l7.B, {
            gap: 12,
            children: [
                (0, u.jsx)(oc, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var of = n(691885);
function om(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, u3.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        h = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rF.Ay, { guild: e, size: rF.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(u7.a, {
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
                    let n = eV.Ay.getProject(t);
                    ((0, p.P0)({ text: e, variant: "success" }), (0, tQ.s7)(), null != n && (0, u8.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(l7.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(of.l, {
                          label: eh.intl.string(em.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(oc, { rows: d }) : null,
            ],
        }),
    });
}
function oh(e) {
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
        p,
        g,
        { projectId: x, change: v, current: j, onReply: y } = e,
        {
            project: w,
            action: A,
            latest: I,
            done: C,
            note: S,
        } = ((n = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(x), [x])),
        (l = (0, u4.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, h.bG)([eW.A], () => eW.A.getGuild(t)?.name, [t]) ?? eh.intl.string(em.default["6bhivN"])),
        (a = (0, u3.Y3)(x).length > 0),
        (s = (0, h.bG)(
            [iY.A],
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
                })(iY.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, h.bG)(
                [iY.A],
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
                    })(iY.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, eV.PV)(n)),
        (m = "remove_from_server" !== v.action),
        (p = d && f ? { kind: v.action, label: eh.intl.string(u5[v.action]), disabled: m && !a } : null),
        (g = null),
        d && !f
            ? (g = eh.intl.string(em.default.Kt9exT))
            : p?.disabled === !0 && (g = eh.intl.string(em.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: s,
            done: o ? eh.intl.formatToPlainString(u6[v.action], { server: i }) : null,
            note: g,
        }),
        N = v.keep_label,
        E = j || I,
        _ = E && null != A,
        P = j && _ && null != N && null != y,
        M = C ?? (E ? S : null);
    return null != M || _
        ? (0, u.jsxs)(l7.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(l7.B, {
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
                                                  (0, tQ.qf)((t) => (0, u.jsx)(od, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, tQ.qf)((e) => (0, u.jsx)(om, { ...e, ...t }))));
                                    },
                                }),
                                P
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
                  null != M ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: M }) : null,
              ],
          })
        : null;
}
var op = n(431527),
    og = n(530557),
    ox = n(628284),
    ov = n(811359),
    ob = n(383668),
    oj = n(782973),
    oy = n(971824),
    ow = n(114339);
function ok(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, h.bG)([iX.A], () => iX.A.getSettings(e), [e]),
                i = i9(e, l?.request ?? null, l?.askId),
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
                s = at(a.ask, r),
                u = (function (e, t) {
                    let [n, l] = o.useState(() => iV(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(iV(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && i4(c);
                }, [c]),
                { keys: f } = a,
                m = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && f?.length === 1 && f[0] === oj.B;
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
                note: m ?? (p ? null : a.body),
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
        c = d()(ow.Nr, lj.XR, { [oy.O]: l.awaiting }),
        f = d()(c, { [ow.rO]: l.entering }),
        m =
            l.tags.length > 0
                ? (0, u.jsx)(op.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: og.KeyIcon })),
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
                        className: ow.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: ow.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(ox.CircleCheckIcon, {
                                    size: "xs",
                                    color: nu.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: ow.o1,
                        children: (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(eh.t.bt75uw),
                            onClick: () => al(t, l.editForm),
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
                ? (0, u.jsx)(ob.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            m,
        ],
    });
    return "button" === i
        ? (0, u.jsxs)("article", {
              className: c,
              children: [
                  p,
                  (0, u.jsx)("div", {
                      className: ow.o1,
                      children: (0, u.jsx)(b.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => al(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(ov.A, {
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
                              className: ow.o1,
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
var oA = n(505932),
    oI = n(165648);
function oC(e) {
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
        x = o.useMemo(() => (0, nz.Jf)(n, l), [n, l]),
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
            className: nJ.pj,
            "data-live": !1,
            children: (0, u.jsx)(nQ, {
                glyph: (0, u.jsx)(av.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eh.intl.string(em.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, nz.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = aq(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = a$(w);
    return (0, u.jsxs)("ol", {
        className: nJ.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(lC, {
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
                let l = null != e.task.helperMark ? aD(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, u.jsx)(
                          aG,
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
            (0, u.jsx)(aQ, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, u.jsx)("li", {
                      className: nJ.YO,
                      children: (0, u.jsx)(lO, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function oS(e) {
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
            hoistedAttachmentsHost: C,
            restoreProposal: S,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: P,
            serverChangeCurrent: M = !1,
            discordAccessRequest: R,
            discordAccessRequestCurrent: T = !1,
            onCardReply: L,
        } = e,
        D = o.useMemo(
            () => ab({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: q, lastStreamedMessage: O, showsClosingMessage: F, closingContent: $ } = D,
        G = (0, h.bG)([iX.A], () => null != iX.A.getSettings(t), [t]),
        U = (I ? C : void 0) ?? D.attachmentsHost,
        z = F && !I,
        B = null == s ? null : (0, u.jsx)(ln, { projectId: t, attachments: s }),
        K = null == B ? null : (0, u.jsx)("div", { className: nJ.MT, children: B }),
        W = w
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
        className: nJ.ue,
        children: [
            q.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: nJ.dO,
                      children: q
                          .filter((e) => "todos" !== e.type)
                          .map((e) =>
                              (0, u.jsxs)(
                                  "li",
                                  {
                                      className: nJ.DV,
                                      children: [
                                          (0, u.jsx)("div", {
                                              className: oI.PT,
                                              children: (0, oA.U)(e.content, !0, {
                                                  allowList: !0,
                                                  allowHeading: !0,
                                                  allowLinks: !0,
                                              }),
                                          }),
                                          "streamed" === U && e === O ? K : null,
                                      ],
                                  },
                                  e.key,
                              ),
                          ),
                  })
                : null,
            null != r
                ? (0, u.jsx)(uz, { projectId: t, proposal: r, version: i, onApprove: y })
                : z
                  ? (0, u.jsxs)("div", {
                        className: d()(nJ.ky, lj.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(oI.PT, nJ.cW),
                                children: (0, oA.U)($, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(ok, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: p,
                      awaiting: "open" === p ? m : void 0,
                  })
                : null,
            null != g && G ? (0, u.jsx)(ok, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || z) ? null : B,
            null != v ? (0, u.jsx)(uX, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(u2, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != S ? (0, u.jsx)(a4, { proposal: S, onRestore: N }) : null,
            null != P ? (0, u.jsx)(oh, { projectId: t, change: P, current: M, onReply: L }) : null,
            null != R ? (0, u.jsx)(a1, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(uQ, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : W,
        ],
    });
}
var oN = n(408634),
    oE = n(783977),
    o_ = n(140177),
    oP = n(339200),
    oM = n(234320),
    oR = n(191023),
    oT = n(285796),
    oL = n(153171);
function oD(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(n2.p, {
        name: eh.intl.string(em.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: nh.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(oR.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: nh.OY,
                    children: (0, u.jsx)(rj.PencilIcon, {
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
            className: oL.o1,
            onClick: () => {
                Q(t)?.active === !1 ? er(t) : ee(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eh.intl.string(em.default.N852dj),
            children: (0, u.jsx)(oT.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function oq(e) {
    let { send: t } = e,
        n = eh.intl.string(em.default.xhFsEP),
        l = o.useCallback(() => {
            null != t.thumbUrl &&
                (0, n1.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, u.jsxs)(n2.p, {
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
            "uploading" === t.status ? (0, u.jsx)(e8.y, { type: e8.t.SPINNING_CIRCLE_SIMPLE, className: oL.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(l9.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eh.intl.string(em.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var oO = n(831544),
    oF = n(933832),
    o$ = n(434899),
    oG = n(681531);
function oU(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eh.intl.string(em.default.tnTX4N);
    return (0, u.jsx)(ts.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            children: (0, u.jsx)(oO.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function oz(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, h.bG)([sU.Ay], () => sU.Ay.useReducedMotion),
        a = o.useRef(null);
    o.useEffect(() => a.current?.focus(), []);
    let s = "finishing" === t,
        c = eh.intl.string(em.default.b8I0p0),
        d = eh.intl.string(em.default.N3K0Bb);
    return (0, u.jsxs)("div", {
        className: oG.M,
        role: "group",
        "aria-label": eh.intl.string(em.default.C7gsU1),
        onKeyDown: function (e) {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
        },
        children: [
            (0, u.jsx)(ts.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(tu.K, {
                    icon: ns.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, u.jsx)(o$.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, u.jsx)(ts.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(tu.K, {
                    buttonRef: a,
                    icon: oF.CheckmarkLargeIcon,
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
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var oB = n(674966),
    oK = n(719442),
    oW = n(355622),
    oH = n(408018),
    oV = n(186306),
    oX = n(323350),
    oY = n(35277),
    oZ = n(306749),
    oJ = n(267102),
    oQ = n(259691);
let o0 = (0, sL.createChannelRecord)({ id: "1", type: eJ.rbe.DM });
function o1(e) {
    let t = oP.VW.end(e, []);
    return { anchor: t, focus: t };
}
function o2(e) {
    return (0, oX.WO)(oP.VW.richValue(e), { mode: "raw" });
}
function o4(e, t) {
    ((e.children = (0, oH.x7)(t)), (e.selection = o1(e)), e.onChange());
}
function o3(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ad.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(oQ.A, { attachmentId: r }), n] });
}
var o5 = n(382541);
class o6 {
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
        let { ticket: e, baseUrl: t } = await (0, o5.dv)(this.options.projectId);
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
var o7 = n(602674),
    o8 = n(24898);
let o9 = n.p + "worklet.bc3f3052e4ffcd05.js";
async function ce() {
    let e = o8.Ay.getInputDeviceId(),
        t = o8.Ay.getInputDevices()[e]?.name,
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
function ct(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function cn(e) {
    for (let t of e.getTracks()) t.stop();
}
var cl = n(765682);
n(518950);
var cr = n(495642);
function ci(e) {
    let { onDone: t } = e,
        n = null != t,
        l = o.useRef(t);
    return (
        o.useLayoutEffect(() => {
            l.current = t;
        }),
        o.useEffect(() => {
            if (!n) return;
            let e = setTimeout(() => l.current?.(), 2400);
            return () => clearTimeout(e);
        }, [n]),
        (0, u.jsx)("span", { className: d()(cr.hN, { [cr.Oo]: n }), "aria-hidden": !0 })
    );
}
var ca = n(950189),
    cs = n(347111),
    cu = n(120234),
    co = n(901173),
    cc = n(161431),
    cd = n(695184),
    cf = n(661191),
    cm = n(503275);
function ch(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        u = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(e), [e]),
        { creator: c, collaborators: d } =
            ((n = u?.id),
            (l = u?.owner_user_id),
            (r = (0, h.yK)(
                [iY.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  iY.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                null != l && ((0, cm.Y_)(l), r.forEach(cm.Y_));
            }, [l, r]),
            (i = (0, h.bG)([lc.default], () => (null == l ? null : lc.default.getUser(l)), [l])),
            (a = (0, h.yK)([lc.default], () => r.map((e) => lc.default.getUser(e)).filter((e) => null != e), [r])),
            o.useMemo(() => ({ creator: i ?? null, collaborators: a }), [i, a])),
        f = (0, h.bG)([e4.default], () => e4.default.getId()),
        m = null != u && (0, eD.pL)(u) ? u.guild_id : void 0,
        p = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            s && null != m && null != p && cd.A.requestMembers(m, p, 100);
        }, [s, m, p]),
        (0, h.yK)(
            [rH.Ay, eW.A, lc.default],
            () => {
                if (null == p) return [];
                let e = null != m ? eW.A.getGuild(m) : null,
                    t = (t) => (0, co.mO)(t, p, null != e ? rH.Ay.getNick(e.id, t.id) : null),
                    n = new Set(u?.collaborator_role_ids ?? []),
                    l = null != e && n.has(cf.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : rH.Ay.getMemberIds(e.id)
                                  .map((e) => lc.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (rH.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rV.$3({ permission: eJ.xBc.MANAGE_GUILD, user: r, context: e })),
                                  ),
                    i = new Set();
                return [...[...(null != c ? [c] : []), ...d].filter(t), ...r].filter(
                    (e) => !(e.id === f || e.bot || i.has(e.id)) && (i.add(e.id), !0),
                );
            },
            [u, m, p, c, d, f],
        )
    );
}
var cp = n(957071),
    cg = n(927659),
    cx = n(351906),
    cv = n(407653),
    cb = n(322915);
function cj(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, h.bG)([cx.A], () => cx.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      cg.Ay.User,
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
                      cg.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(cv.A, { projectId: n, file: e.file, className: cb.Vk }),
                          selected: t === r,
                          onHover: i,
                          onClick: a,
                      },
                      e.file.id,
                  ),
        ),
        f = l.findIndex((e) => "file" === e.kind),
        m = -1 === f ? d : d.slice(0, f),
        p = -1 === f ? [] : d.slice(f);
    return (0, u.jsx)(cg.Ay, {
        id: t,
        className: cb.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eh.intl.string(em.default.Vb3sUg),
            children: [
                m.length > 0
                    ? (0, u.jsx)(cy, { titleId: o, title: eh.intl.string(em.default.Vb3sUg), children: m })
                    : null,
                p.length > 0
                    ? (0, u.jsx)(cy, { titleId: c, title: eh.intl.string(em.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function cy(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: cb.Gf, children: n }),
            l,
        ],
    });
}
var cw = n(514042),
    ck = n(50311);
function cA(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()?.id),
        i = (0, h.bG)([iY.A], () => !iY.A.isSaving(n), [n]);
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
                ) && af.O.announce(eh.intl.formatToPlainString(em.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, u.jsx)("div", {
            className: ck.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: ck.p_,
                children: (0, u.jsx)(cC, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: ah(n, e, r),
                }),
            }),
        });
    }
    return (0, u.jsx)(cI, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function cI(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eh.intl.formatToPlainString(em.default.FcsvKd, { count: n.length }),
        d = eh.intl.string(em.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: ck.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(tl.D, {
                className: ck.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: ck.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: ck.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: ck.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: ck.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(s9.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: ck.Qs,
                                children: "" !== s.content ? s.content : eh.intl.string(em.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: ck.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(cw.FileIcon, { size: "xxs", color: "currentColor" }),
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
                    (0, u.jsx)(ry.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: ck.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: ck.NY,
        role: "region",
        "aria-label": eh.intl.string(em.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(tl.D, {
                className: ck.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: ck.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: ck.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: ck.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: ck.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(nX.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: ck.ai }),
                ],
            }),
            (0, u.jsx)(nO.Ch, {
                className: ck.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: ck.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(cC, { message: e, steerable: r, onAction: ah(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function cC(e) {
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
    let A = eh.intl.string(em.default.urZwpN),
        I = eh.intl.string(em.default.CXtLD2),
        C = eh.intl.string(em.default.DOb1HM),
        S = y > 0 ? eh.intl.formatToPlainString(em.default.JYmH0X, { count: y }) : null;
    return (0, u.jsxs)("li", {
        className: d()(ck.nM, { [ck.n6]: r, [ck.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => g(!0) : void 0,
        onMouseLeave: b ? () => g(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(ck.cQ, { [ck.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(ts.m, {
                                      text: eh.intl.string(em.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: ck.Pl,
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
                                      className: ck.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(ts.m, {
                              text: eh.intl.string(em.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(ck.t8, { [ck.c$]: w }),
                                  children: (0, u.jsx)(s9.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: ck.Qs,
                              children: eh.intl.string(em.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: ck.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(ck.Qs, { [ck.Rh]: w }),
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
                        ? (0, u.jsx)(ts.m, {
                              text: S,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: ck.be,
                                  "aria-label": S,
                                  children: [
                                      (0, u.jsx)(cw.FileIcon, { size: "xxs", color: "currentColor" }),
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
                      className: ck.o1,
                      children: [
                          n
                              ? (0, u.jsx)(ts.m, {
                                    text: C,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(tl.D, {
                                        className: ck.xy,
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
                          (0, u.jsx)(ts.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(tl.D, {
                                  className: ck.DT,
                                  "aria-label": A,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, u.jsx)(n$.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let cS = Object.freeze({ x: 0.5, y: 0.5 });
function cN(e) {
    return "" !== e.trim();
}
function cE(e) {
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
let c_ = "[conjure:selected] ",
    cP = " \u2014 ";
function cM(e) {
    if (!e.startsWith(c_)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(c_.length),
        i = r.indexOf(cP),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var cR = n(300024);
function cT(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, cm.vm)("user" === t.role ? t.userId : void 0),
        a = (0, ld.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eh.intl.string(eh.t.KD6OJJ)),
        c = o.useMemo(() => cM(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, co.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(cR.eU, { [cR.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(tl.D, {
                className: cR.aC,
                onClick: l,
                "aria-label": eh.intl.formatToPlainString(eh.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: cR.Pf,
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
                                      className: cR.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: cR.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(ts.m, {
                text: eh.intl.string(eh.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(tl.D, {
                    className: cR.b,
                    onClick: n,
                    "aria-label": eh.intl.string(eh.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(oT.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var cL = n(50583),
    cD = n(719818),
    cq = n(465410);
let cO = null;
function cF(e) {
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
        (0, u.jsx)(oN.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(cD.xM, { [cD.s2]: n }),
        })
    );
}
let c$ = o.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                aiPaused: l = !1,
                running: r,
                restoring: i = !1,
                onSend: a,
                replyingTo: s = null,
                onCancelReply: c,
                onJumpToReplying: f,
                replyFocusNonce: m = 0,
                confirmBeforeSend: g,
                onInterrupt: x,
                onUploadFile: v,
                onApprove: b,
                onImport: j,
                onSendToOtherProjects: y,
                questionOpen: w = !1,
                secretPending: k = !1,
                onDraftHasTextChange: A,
                modelSettings: I,
                onModelSettingsChange: C,
                queued: S = [],
                visible: N = !0,
            } = e,
            E = n && !l,
            _ = (function (e) {
                let t = o.useContext(oJ.Ay),
                    [n] = o.useState(() => {
                        let n = (0, oK.ie)();
                        return (
                            (n.children = (0, oH.x7)(e)),
                            (n.selection = o1(n)),
                            (0, oZ.a)({
                                editor: n,
                                chatInputType: oW.oU.GENERIC_RICH_TEXTAREA,
                                channel: o0,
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
                                    for (let [t, l] of oP.VW.nodes(e, { at: [], match: oP.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(ad.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        oV.o.withMergedEntry(e, () =>
                                            oP.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    oY.b.textToVoid(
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
            })(ag.A.getDraft(t)),
            [P, M] = o.useState(() => o2(_));
        (0, cu.N$)(P);
        let R = o.useRef(P),
            [T, L] = o.useState(null),
            D = o.useCallback(() => {
                let e = o2(_);
                (e !== R.current && ((R.current = e), (0, cs.I)(t, e), M(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !oP.ZF.isCollapsed(t)) return null;
                            let [n] = oP.VW.node(e, t.anchor.path);
                            return oP.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(_),
                    ));
            }, [_, t]),
            q = o.useCallback((e) => o4(_, e), [_]),
            F = "" !== P.trim(),
            $ = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()?.isStaff() === !0),
            G = (function (e) {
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
                                    n = oP.VW.end(e, []),
                                    l = e.selection?.focus ?? n,
                                    { path: r, offset: i } = null == oP.VW.void(e, { at: l }) ? l : n,
                                    [a] = oP.VW.node(e, r),
                                    s = oP.l5.isText(a) ? a.text : "",
                                    u = (0 === i && r[r.length - 1] > 0) || /\S/.test(s.charAt(i - 1)) ? " " : "",
                                    o = /[^\s.,!?;:)]/.test(s.charAt(i)) ? " " : "",
                                    c = null;
                                function d(n) {
                                    oP.VW.withoutNormalizing(e, () => {
                                        if (null != c) {
                                            for (let t of [...e.children])
                                                e.apply({ type: "remove_node", path: [0], node: t });
                                            t.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                        }
                                        "" !== n && e.apply({ type: "insert_text", path: r, offset: i, text: n });
                                        let l = { path: r, offset: i + Math.max(0, n.length - o.length) };
                                        oY.b.select(e, { anchor: l, focus: l });
                                    });
                                }
                                return (t) => {
                                    let n = "" === t ? "" : `${u}${t}${o}`;
                                    n !== (c ?? "") &&
                                        (null == c
                                            ? oV.o.withSingleEntry(e, () => d(n))
                                            : oV.o.withMergedEntry(e, () => d(n)),
                                        (c = n));
                                };
                            })(t),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new o6({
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
                            i.current === l && (u(), r("idle"), null != e && (0, p.P0)({ text: e }));
                        }
                        ((i.current = l),
                            r("listening"),
                            (async function () {
                                try {
                                    await (async function () {
                                        if (!(await oB.A.requestPermission(cl.iL.AUDIO))) return void s(null);
                                        if (i.current !== l) return;
                                        let e = await (async function (e) {
                                            let t = (0, o7.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await ce(),
                                                        t = await ct(e);
                                                    if (null != e) return t;
                                                    let n = await ce();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (cn(t), ct(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function u() {
                                                return (cn(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(o9),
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
            })({ editor: _, projectId: t }),
            U = "idle" !== G.phase,
            z = G.confirm;
        o.useEffect(() => {
            N || z();
        }, [N, z]);
        let B = o.useRef(!1);
        (o.useEffect(() => {
            (B.current && !U && cK(eQ.current) && oP.VW.focus(_), (B.current = U));
        }, [U, _]),
            o.useEffect(() => A?.(F), [F, A]));
        let K = o.useRef(t);
        o.useLayoutEffect(() => {
            K.current !== t && ((K.current = t), o4(_, ag.A.getDraft(t)));
        }, [_, t]);
        let W = (0, h.bG)([sU.Ay], () => sU.Ay.isSubmitButtonEnabled),
            [V, X] = o.useState(!1),
            [Y, J] = o.useState(!1);
        (o.useEffect(() => {
            r ? J(!1) : (V && J(!0), X(!1));
        }, [r, V]),
            o.useEffect(() => {
                if (!Y) return;
                let e = setTimeout(() => J(!1), cU);
                return () => clearTimeout(e);
            }, [Y]));
        let {
                drafts: et,
                addFiles: ei,
                pasteFiles: ea,
                removeDraft: es,
                settled: eu,
                takeRefs: eo,
            } = (0, t5.FM)({ projectId: t, surface: "chat", onUploadFile: v }),
            ec = Z.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && H(n);
            }),
            ed = Z.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            ef = o.useRef(ed);
        (o.useEffect(() => {
            let e = ef.current;
            ((ef.current = ed), E && null != e && null != ed && ed !== e && oP.VW.focus(_));
        }, [ed, E, _]),
            o.useEffect(() => {
                E && m > 0 && oP.VW.focus(_);
            }, [m, E, _]));
        let ex = o.useRef(0),
            [ev, eb] = o.useState(0),
            ej = o.useRef(0),
            ey = o.useCallback(() => {
                ((ej.current += 1), eb(ej.current));
            }, []),
            ew = o.useCallback(() => eb(0), []),
            ek = (0, tQ.Rv)();
        ((0, ep.mL)(t, N && !ek && !U, (e) => {
            (q((0, ep.hC)(R.current, e)), E)
                ? (cancelAnimationFrame(ex.current),
                  (ex.current = requestAnimationFrame(() => {
                      (oP.VW.focus(_), (_.selection = o1(_)), _.onChange(), ey());
                  })))
                : ey();
        }),
            o.useEffect(() => () => cancelAnimationFrame(ex.current), []));
        let eA = o.useRef(!1);
        o.useEffect(() => {
            if (!N) {
                eA.current = !1;
                return;
            }
            if (ek) {
                eA.current = !0;
                return;
            }
            if (eA.current || !E) return;
            let e = requestAnimationFrame(() => {
                ((eA.current = !0), cK(eQ.current) && oP.VW.focus(_));
            });
            return () => cancelAnimationFrame(e);
        }, [N, E, ek, _]);
        let eI = "" !== P.trim() || et.length > 0 || ec,
            eC = E && eI && eu && !U,
            [eS, eN] = o.useState(null),
            eE = o.useCallback(() => eN(null), []);
        o.useEffect(() => {
            if (null == eS) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eN(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eS]);
        let e_ = (0, cc.rU)(t),
            [eP, eM] = o.useState(null),
            [eR, eT] = o.useState(0),
            eL = o.useMemo(() => (null != T && E ? (0, co.OG)(T, T.length) : null), [T, E]),
            eD = eL?.start ?? null;
        o.useEffect(() => {
            null == eD ? eM(null) : (0, cc.IP)(t);
        }, [eD, t]);
        let eq = eD === eP ? null : eL,
            eO = ch(t, eq?.text ?? null),
            eF = ch(t, P.includes("@") ? "" : null, !1),
            e$ = o.useMemo(() => (null == eq ? [] : (0, co.l$)(eO, e_, eq.text)), [eq, eO, e_]),
            eG = eq?.text;
        o.useEffect(() => eT(0), [eG]);
        let eU = e$.length > 0,
            ez = Math.min(eR, Math.max(0, e$.length - 1)),
            eB = o.useId(),
            eK = o.useCallback(
                (e) => {
                    let t = e$[e];
                    null != eq &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (oY.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                oY.b.insertText(e, `${n} `));
                        })(_, eq.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [e$, eq, _],
            ),
            eW = o.useCallback(() => {
                if (eC) {
                    if (null != g) return void g(e);
                    e();
                }
                function e() {
                    let e = eo(),
                        n = ec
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
                                              { nonce: a, messageKey: s } = (0, eg.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (lG.set(s, u),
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
                                                                  l = nP(e),
                                                                  r = nP(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  n_(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, t2.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, t2.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, eg.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          lz(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (lG.delete(s),
                                                              window.setTimeout(() => {
                                                                  (lz(s, null),
                                                                      null != u.thumbUrl &&
                                                                          URL.revokeObjectURL(u.thumbUrl));
                                                              }, 6e4)));
                                                  },
                                              })));
                                      }
                                  );
                              })(t)
                            : null,
                        l = s?.id,
                        r = (0, co.wl)(P, eF),
                        i = e.length > 0 ? e : void 0;
                    null != l ? (a(r, i, n ?? void 0, l), c?.()) : a(r, i, n ?? void 0);
                    let u = (function (e, t, n) {
                        let l,
                            r,
                            i = n.indexOf("\n"),
                            a = -1 === i ? 256 : Math.min(i, 256),
                            s = n.slice(0, a);
                        if (null == e || "" === s) return s;
                        null == cO && (cO = document.createElement("canvas").getContext("2d"));
                        let u = cO;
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
                    })(cB(eQ.current), e8.current, (0, co.Lj)(P));
                    ("" !== u && eN(u), q(""), eM(null));
                }
            }, [eC, ec, t, P, eF, a, s, c, g, eo, q]),
            eH = o.useCallback(
                (e) => {
                    (e.preventDefault(), eW());
                },
                [eW],
            ),
            eV = o.useCallback(() => {
                null != x && !V && (X(!0), x(), E && oP.VW.focus(_));
            }, [x, V, E, _]),
            eX = (r && null != x) || Y,
            eY = o.useCallback(
                (e) => {
                    if (eU && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = e$.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eT((ez + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eK(ez));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eM(eq?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && Q(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), el(t));
                        return;
                    }
                    if ("Escape" === e.key && null != s && null != c) {
                        (e.preventDefault(), e.stopPropagation(), c());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != b && (e.preventDefault(), b());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eW());
                },
                [eW, b, eU, e$.length, ez, eK, eq, t, s, c],
            ),
            eZ = o.useCallback(
                (e) => {
                    E && ea(e);
                },
                [E, ea],
            );
        (0, oM.Vo)({
            event: eJ.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eZ(t);
            },
        });
        let eQ = o.useRef(null),
            e0 = o.useCallback(() => {
                let e = R.current;
                y?.((0, co.Lj)(e), () => {
                    R.current !== e || B.current || q("");
                });
            }, [y, q]),
            [e1, e2] = o.useState(0),
            [e4, e3] = o.useState(!1);
        o.useEffect(() => {
            if (0 === P.length) return void e3(!1);
            let e = cB(eQ.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && e2(t);
            }
            e3(!0);
            let t = setTimeout(() => e3(!1), cG);
            return () => clearTimeout(t);
        }, [P]);
        let e5 = o.useMemo(() => ({ "--custom-glow-x": `${e1}px` }), [e1]),
            e6 = e4 ? ` ${cD.EB}` : "",
            e7 = i
                ? eh.intl.string(em.default.qqlUiW)
                : l
                  ? eh.intl.string(em.default.Z0hyNL)
                  : E
                    ? ec
                        ? eh.intl.string(em.default["6rXxwa"])
                        : k
                          ? eh.intl.string(em.default.VxH5vv)
                          : w
                            ? eh.intl.string(em.default.IevBEw)
                            : eh.intl.string(r ? em.default["0BJa/0"] : em.default.TEeU7z)
                    : eh.intl.string(em.default.zZ9NgM),
            e8 = o.useRef(0),
            te = o.useRef(null),
            tt = o.useCallback((e) => {
                if ((te.current?.disconnect(), null == e)) return;
                e8.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    e8.current = e.clientWidth;
                });
                (t.observe(e), (te.current = t));
            }, []),
            tn = o.useId(),
            tl = o.useId(),
            tr = eS ?? e7,
            ti = "" === P && "" !== tr;
        return (0, u.jsxs)("form", {
            onSubmit: eH,
            className: cD.DA,
            children: [
                eU
                    ? (0, u.jsx)(cj, {
                          id: eB,
                          projectId: t,
                          suggestions: e$,
                          selectedIndex: ez,
                          onHover: eT,
                          onSelect: eK,
                      })
                    : null,
                S.length > 0 ? (0, u.jsx)(cA, { projectId: t, queued: S }) : null,
                null != s && null != c
                    ? (0, u.jsx)(cT, { replyingTo: s, onCancel: c, onJumpTo: f, attachedBelow: S.length > 0 })
                    : null,
                et.length > 0 || ec
                    ? (0, u.jsxs)("div", {
                          className: cD.lN,
                          children: [
                              et.map((e) => (0, u.jsx)(t5.Nl, { draft: e, drafts: et, onRemove: es }, e.localId)),
                              ec ? (0, u.jsx)(oD, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ev > 0
                    ? (0, u.jsx)("span", {
                          className: cD.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(ci, { onDone: ew }, ev),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${cD.wg} ${cD.LP}${e6}`, style: e5, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${cD.wg} ${cD.L3}${e6}`, style: e5, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: cD.VA,
                    ref: eQ,
                    children: [
                        (0, u.jsx)(cp.A, {
                            navId: "conjure-composer-attach",
                            disabled: !E || U,
                            buttonClassName: `${cD.Y0} ${cD.nu}`,
                            iconClassName: cD.Qu,
                            onAddFiles: ei,
                            onImport: j,
                            onSendToOtherProjects: null != y ? e0 : void 0,
                        }),
                        ti
                            ? (0, u.jsx)("div", {
                                  ref: tt,
                                  className: cD.ar,
                                  "aria-hidden": "true",
                                  children: (0, u.jsx)(
                                      cF,
                                      { text: tr, typed: null != eS, onBlur: eE },
                                      N ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, u.jsx)(e9.A, { id: tl, children: eh.intl.string(em.default.ldNl9x) }),
                        (0, u.jsx)(ad.Fu.Provider, {
                            value: t,
                            children: (0, u.jsx)(o_.A, {
                                editor: _,
                                containerClassName: d()(cD.sq, cq.dv),
                                className: cD.jp,
                                readOnly: !E || U,
                                canFocus: E && !U,
                                onChange: D,
                                onBlur: () => L(null),
                                onKeyDown: eY,
                                onPaste: eZ,
                                renderExtraElement: o3,
                                "aria-labelledby": tl,
                                "aria-describedby": ti ? tn : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eU,
                                "aria-controls": eU ? eB : void 0,
                                "aria-activedescendant": eU ? ((0, cg.aI)(ez) ?? void 0) : void 0,
                            }),
                        }),
                        ti ? (0, u.jsx)(e9.A, { id: tn, children: e7 }) : null,
                        (0, u.jsxs)("div", {
                            className: cD.Sz,
                            onMouseDown: eX ? cz : void 0,
                            children: [
                                $ && !U ? (0, u.jsx)(oU, { className: cD.Y0, disabled: !E, onClick: G.start }) : null,
                                U
                                    ? (0, u.jsx)(oz, { dictation: G })
                                    : eX
                                      ? (0, u.jsx)(ts.m, {
                                            text: eh.intl.string(em.default.wiguT0),
                                            ariaHidden: !0,
                                            children: (0, u.jsx)("button", {
                                                type: "button",
                                                className: `${cD.Y0} ${cD.$E} ${cD.PG}`,
                                                disabled: V || !r,
                                                onClick: eV,
                                                "aria-label": eh.intl.string(em.default.wiguT0),
                                                children: (0, u.jsx)(av.StopIcon, {
                                                    size: "custom",
                                                    width: 20,
                                                    height: 20,
                                                    color: "currentColor",
                                                }),
                                            }),
                                        })
                                      : null != I && null != C
                                        ? (0, u.jsx)(ca.A, {
                                              settings: I.tierSettings,
                                              tiers: I.tiers,
                                              choices: I.choices,
                                              disabled: !E,
                                              onChange: C,
                                              className: `${cD.Y0} ${cD.$E}`,
                                              icon: (0, u.jsx)(oE.FiltersHorizontalIcon, {
                                                  size: "custom",
                                                  width: 20,
                                                  height: 20,
                                                  color: "currentColor",
                                              }),
                                          })
                                        : null,
                            ],
                        }),
                        W
                            ? (0, u.jsx)("div", {
                                  className: cD.fF,
                                  children: (0, u.jsx)(cL.A, { type: "submit", disabled: !eC }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    cG = 1500,
    cU = 1e3;
function cz(e) {
    e.preventDefault();
}
function cB(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
function cK(e) {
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
var cW = n(772461),
    cH = n(825484);
function cV(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(l7.B, {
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
            (0, u.jsxs)(cH.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "primary",
                        onClick: () => (0, cW.kA)(t, l, "once"),
                        text: eh.intl.string(em.default.B05C3K),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cW.kA)(t, l, "always"),
                        text: eh.intl.string(em.default["rGv+om"]),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cW.kA)(t, l, "deny"),
                        text: eh.intl.string(em.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var cX = n(986109);
let cY = o.createContext(null);
function cZ(e) {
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
        f = o.useContext(cY),
        [m, h] = o.useState(() => sU.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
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
        className: d()(cX.xk, { [cX.g5]: m, [cX.Qo]: i, [cX.jL]: a, [cX.q3]: s }),
        children: n,
    });
}
function cJ(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function cQ(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != cJ(e) || r);
}
var c0 = n(506774);
let c1 = "conjureTipDismissals",
    c2 = new Set(),
    c4 = new Set(),
    c3 = 0;
function c5() {
    let e = c0.w.get(c1);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function c6(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return c2.has(((n = e.id), `${t}:${n}`));
        case "app":
            return c5().app[t]?.includes(e.id) === !0;
        case "forever":
            return c5().forever.includes(e.id);
    }
}
function c7(e, t) {
    if (null == e.dismissal || c6(e, t)) return;
    let n = c5();
    switch (e.dismissal) {
        case "session":
            var l;
            c2.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            c0.w.set(c1, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            c0.w.set(c1, { ...n, forever: [...n.forever, e.id] });
    }
    (c3++, c4.forEach((e) => e()));
}
function c8(e) {
    return (c4.add(e), () => c4.delete(e));
}
let c9 = {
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
            if (!t || n || r || i || a || cQ(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    de = new Map(),
    dt = "live_behind";
var dn = n(880084),
    dl = n(722268);
function dr(e, t, n) {
    let l = o.useMemo(() => iZ(t), [t]),
        { saved: r, canceled: i, superseded: a } = i9(e, l, n),
        s = (0, h.bG)(
            [iX.A],
            () => {
                let t = iX.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : at({ kind: "settings", request: l, askId: n, saved: r, canceled: i, superseded: a }, t).status;
            },
            [l, n, e, r, i, a],
        );
    return o.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var di = n(985751);
function da(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function ds(e) {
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
function du(e) {
    return ds(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let dc = [6e4, 9e4, 12e4];
var dd = n(292771);
function df(e) {
    let { presentation: t, render: n } = e,
        l = (0, h.bG)([sU.Ay], () => sU.Ay.useReducedMotion),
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
        let p = m.current !== a;
        if (((m.current = a), !p || l || null == o || null == u || null == i || null == h)) return;
        let g = u.width / Math.max(1, h.width);
        (i.animate(
            [
                {
                    transform: `translate(${u.left - h.left}px, ${u.top - h.top}px) scale(${g})`,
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
            className: dd.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(dd.qd, e.leaving ? dd.dv : dd.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var dm = n(247171);
function dh(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(dm.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(dm.gutter, dm[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: dm.content, children: i }),
        ],
    });
}
var dp = n(830205);
function dg(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dh, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: dp.aK,
        children: (0, u.jsxs)("div", {
            className: dp.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: dp.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)("div", {
                          className: dp.X8,
                          children: (0, u.jsx)(ts.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tu.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n$.XSmallIcon,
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
function dx(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = o.useRef(!1),
        a = o.useRef(!1);
    if (null == n || null == r) return null;
    let s = "allow" === r ? (l ?? n) : n,
        c = (0, eX.PR)(s),
        d = c.join(", "),
        f = c.length,
        m = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, eX.Zu)(await (0, tE.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, eX.PR)(n)),
                            r = (0, eX.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eg.dv)(
                                e,
                                eh.intl.formatToPlainString(em.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, p.P0)({ text: eh.intl.string(em.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    i.current = !1;
                }
            }
        },
        h = () => {
            !a.current &&
                ((a.current = !0),
                (0, eg.dv)(
                    t,
                    eh.intl.formatToPlainString(em.default.tPn7DK, { permissions: (0, eX.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(dg, {
        icon: ug.ShieldIcon,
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
var dv = n(443865),
    db = n(716502);
function dj(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dh, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: db.Nr,
        children: (0, u.jsxs)("section", {
            className: db.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: db.X8,
                          children: (0, u.jsx)(ts.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tu.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n$.XSmallIcon,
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
function dy(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: db.DD,
        children: t,
    });
}
function dw(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: db.rf,
        children: t,
    });
}
function dk(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: db.o1, children: t });
}
let dA = {
    ...c9,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(dj, {
            icon: dv.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(dy, { children: eh.intl.string(em.default.OJlbhX) }),
                (0, u.jsx)(dw, { children: eh.intl.string(em.default["3vJBni"]) }),
                (0, u.jsx)(dk, {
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
var dI = n(95635);
function dC(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, uH.A)(t, n);
    return (0, u.jsx)(dg, {
        icon: dI.UploadIcon,
        onDismiss: l,
        children: eh.intl.format(em.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let dS = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && cQ(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(dx, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: cJ(n),
                copy: (function (e) {
                    if (!cQ(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = cJ(e);
                    return null != t && null != n && rB.aI(rB.iu(t), rB.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rB.aI(rB.iu(l), rB.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: dt,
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
                (null != n.publishCta && uK(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(dt)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(dC, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    dA,
];
var dN = n(817921);
function dE(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, eY.Ay)(e),
                        s = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()?.id),
                        u = t.at(-1),
                        c = null != u ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null,
                        d = (0, dl.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        m = Math.max((0, di.r)(c, r), (0, di.r)(f, r)),
                        p = null != (0, iq.pL)(e),
                        g = (0, dl.$p)(e),
                        x = (0, h.bG)(
                            [tD.A],
                            () => tD.A.isProjectPublishing(e) || tD.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, h.bG)(
                            [tD.A],
                            () => {
                                let t = tD.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tq.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, h.yK)(
                            [eV.Ay, dn.Ay],
                            () => {
                                if (eV.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, eX.Zu)(eV.Ay.getIntegrationStatus(e)),
                                    n = dn.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, eX.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = o.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || da(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nB.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!da(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nB.BL)(n)) return n;
                                    if (!(0, nB.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != iL(t),
                        A = null == w || du(w) ? null : w,
                        I = null == w || ds(w) || k ? null : w,
                        C = u?.projectEvent?.type === "remixed" ? u.projectEvent : null,
                        S = dr(e, C, u?.id),
                        N = C?.settings_keys?.length ?? 0,
                        E = (0, h.bG)([iX.A], () => N > 0 && null == iX.A.getSettings(e), [N, e]),
                        _ = (0, cW.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nB.Ji)(t)) || !!(0, nB.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !du(w)) &&
                            !k &&
                            S?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != c ? Math.max(0, m - c) : 0,
                        quietMs: null != f ? Math.max(0, m - f) : 0,
                        justRemixed: null != C,
                        publishEvalPending: p,
                        publishEvalShown: g,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = de.get(`${e}:${n}`);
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
                        isDismissed: (t) => c6(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, dc);
            (o.useSyncExternalStore(c8, () => c3),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && c7(c9, t);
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
                                de.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => c7(e.tip, t) : void 0 },
                }))
            );
        })(dS, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(cZ, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: dN.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(df, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let d_ = /^m\d+$/;
function dP(e) {
    return !d_.test(e) && !e.startsWith("optimistic:");
}
function dM(e) {
    return (
        !0 === e.interrupted ||
        !0 === e.continued ||
        ("side_reply" === e.kind && !e.id.startsWith("at:")) ||
        "publish_notice" === e.kind ||
        ("project_event" === e.kind &&
            (e.projectEvent?.type !== "upstream_update_notice" || !0 === e.projectEvent.auto_applied))
    );
}
function dR(e) {
    return "assistant" !== e.role || !0 === e.continued || null == e.turn_id || e.id.startsWith("turn:")
        ? e.id
        : `turn:${e.turn_id}`;
}
function dT(e, t) {
    if (dM(e) || !dP(dR(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, nB.BL)(e) &&
              ("" !== n ||
                  null != e.proposal ||
                  (null != e.attachments && e.attachments.length > 0) ||
                  (e.projectEvent?.type === "upstream_update_notice" && !0 !== e.projectEvent.auto_applied));
}
function dL(e, t) {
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
        id: dR(e),
        role: e.role,
        content: n,
        ...("user" === e.role && null != e.user_id ? { userId: e.user_id } : {}),
        createdAt: e.created_at,
        ...(null != l ? { previewFallback: l } : {}),
    };
}
var dD = n(52133),
    dq = n(899434);
function dO(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eh.intl.format(n ? em.default.esEGL5 : em.default["XrN+Bg"], {
                onOpen: () => (0, dq.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var dF = n(521277);
function d$(e) {
    return (0, h.bG)([eV.Ay, sM.A], () => {
        let t = eV.Ay.getProject(e);
        return null == t ? "" : (sM.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var dG = n(951465),
    dU = n(369455);
function dz(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = d$(a),
        c =
            null ==
            (i = (0, h.bG)([eV.Ay, eW.A], () => {
                let e = eV.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (eW.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, h.cf)([eV.Ay, tD.A, eW.A, eH.A], () => {
            let e = eV.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eD.q7.AUTOMOD) === !0 ||
                    tD.A.getPublishStatus(a)?.surface === "automod",
                n = eW.A.getGuild(e.guild_id),
                l = null != n && eH.A.can(eJ.xBc.MANAGE_GUILD, n);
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
                        null != c && (0, dq.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(dO, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(dB, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function dB(e) {
    let { projectId: t, notice: n } = e,
        l = (0, dF.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eh.intl.format(em.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    tl.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: dU.Z,
                                        onClick: () => (0, dF.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eh.intl.format(em.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, dF.tA)(t, l);
                                null != e && (0, dG.A)(e);
                            },
                        }),
              ],
          });
}
var dK = n(505527),
    dW = n(367790),
    dH = n(354777),
    dV = n(491182),
    dX = n(74096),
    dY = n(549587),
    dZ = n(448368),
    dJ = n(21299),
    dQ = n(538355),
    d0 = n(715628),
    d1 = n(752636),
    d2 = n(9842),
    d4 = n(589022),
    d3 = n(967198),
    d5 = n(531685),
    d6 = n(863071),
    d7 = n(943444);
let d8 = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    d9 =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function fe(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function ft(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function fn(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = ft(e, t),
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
    if (fe(r) && fe(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && fe(ft(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function fl(e, t) {
    let { streaming: n } = t,
        l = (0, h.bG)([sU.Ay], () => sU.Ay.useReducedMotion),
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
                      for (; i > 0 && fn(t, i);) i--;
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
                                        for (; l > t + 1 && n - l < 12 && d8.has(e.charAt(l - 1));) l--;
                                        return d8.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var u = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    d9.lastIndex = 0;
                                    let a = d9.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = d9.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let o = u;
                                for (; o < t.length && o - u < 32 && fn(t, o);) o++;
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
var fr = n(890377),
    fi = n(92446),
    fa = n(957565),
    fs = n(180227);
function fu(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(fs.QE, { [fs.Rn]: t }),
              children: (0, u.jsx)(n7.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          n7.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function fo(e) {
    return null == e
        ? []
        : [{ id: "reply", label: eh.intl.string(eh.t["5IEsGx"]), icon: s9.ArrowAngleLeftUpIcon, onClick: e }];
}
function fc(e) {
    return fa.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eh.intl.string(eh.t.JrGD7E),
                  icon: n4.CopyIcon,
                  onClick: () => (0, fa.C)((0, d6.ON)(e)),
              },
          ]
        : [];
}
function fd(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eh.intl.string(em.default.CXtLD2),
                          tooltip: eh.intl.string(em.default.DOb1HM),
                          icon: fr.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eh.intl.string(em.default.urZwpN),
                          icon: n$.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(fu, { groupStart: n, actions: [...i, ...fo(r), ...fc(t)] });
}
function ff(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eh.intl.string(em.default.H8Jfhu), icon: nr.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: fi.BugIcon, onClick: i }];
    return (0, u.jsx)(fu, { groupStart: n, actions: [...fo(l), ...a, ...fc(t), ...s] });
}
var fm = n(767059);
let fh = (0, sL.createChannelRecord)({ id: "conjure-builder", type: eJ.rbe.DM }),
    fp = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    fg = { ...fp, id: "0" };
function fx(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(fs.Yq, { [fs.x1]: t }), children: e });
}
function fv(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let fb = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function fj(e, t, n) {
    let l = o.useMemo(() => (0, ad.aW)(e.content) || (0, d6.mU)(e.content) || (0, d7.qG)(e.content), [e.content]),
        { content: r } = (0, dQ.A)(l ? null : e, fb),
        i = o.useMemo(() => (l ? (0, dH.z2)(oA.U, e, fb).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: fh, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(dX.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, d0.A)(a, i);
}
function fy(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, dJ.m)(e, null, t.usernameProfile, l),
        a = (0, dJ.Jo)(t.avatarProfile, l),
        s = (0, h.bG)([d3.A], () => d3.A.getGuildId()),
        c = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = lc.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(d4.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let fw = { formatInline: !0, allowGameMentions: !0 };
function fk(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = o.useMemo(() => "" !== n.content && ((0, ad.aW)(n.content) || (0, d6.mU)(n.content)), [n.content]),
        { content: s } = (0, dQ.A)(a ? null : n, fw),
        c = o.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, dH.z2)(oA.U, n, fw).content : s;
            return null == r
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: fs.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fs.Rj,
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
            [ra.A],
            () => ({
                isReplyAuthorBlocked: !l && ra.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && ra.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        m = o.useMemo(() => (0, un.FT)(null, null), []),
        p = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        g = (0, un.X4)(l ? null : n),
        x = (0, un.X4)(t),
        v = fy(n),
        b = (0, u.jsx)(dZ.A, {
            repliedAuthor: l ? p : g,
            baseAuthor: x,
            baseMessage: t,
            channel: fh,
            referencedMessage: { state: d2.a.LOADED, message: n },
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
              className: fs.UP,
              children: [b, (0, u.jsx)("img", { className: fs._E, src: fm, alt: "" })],
          })
        : b;
}
function fA(e) {
    let t = e?.role === "assistant",
        n = (0, cm.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : cM(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, sT.Ay)({ channelId: fh.id, content: i, author: t ? fg : n });
            return (0, sR.rh)({ ...a, id: e.id, timestamp: fv(e.createdAt, a.timestamp), state: eJ.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function fI(e) {
    let { message: t, author: n } = e,
        l = fy(t);
    return (0, u.jsx)(dY.Ay, {
        message: t,
        channel: fh,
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
function fC(e) {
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
        f = (0, cm.vm)(l),
        m = o.useMemo(() => (0, un.FT)(f, null), [f]),
        { referenced: h, selected: p, isAssistantTarget: g } = fA(a),
        x = o.useMemo(() => cM(t), [t]),
        v = x?.body ?? t,
        b = (0, co.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: fh.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, sT.Ay)({ channelId: fh.id, content: v, author: f });
            return (0, sR.rh)({
                ...e,
                timestamp: fv(n, e.timestamp),
                state: eJ.cmJ.SENT,
                ...(null != j ? { type: eJ.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, u.jsx)(
              fS,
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
function fS(e) {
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
        h = fj(t, l);
    return (0, u.jsx)(dV.A, {
        className: fs.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, u.jsx)(fk, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: o,
                  }),
        childrenHeader: d || null != i ? (0, u.jsx)(fI, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, u.jsxs)("div", {
                      className: fs.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: fs.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fs.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: fs.WO, children: h }),
                      ],
                  }),
        childrenAccessories: fx(c, "" !== l),
        childrenButtons: (0, u.jsx)(fd, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function fN(e) {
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
        { text: d, revealing: f } = fl(t, { streaming: (0, h.bG)([d5.A], () => s && d5.A.isFocused(), [s]) }),
        m = o.useMemo(() => (0, un.FT)(null, null), []),
        p = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        { referenced: g, selected: x, isAssistantTarget: v } = fA(r),
        b = o.useMemo(() => (null == r ? void 0 : { channel_id: fh.id, message_id: r.id }), [r]),
        [j] = o.useState(() => (0, sT.Ay)({ channelId: fh.id, content: "", author: fp })),
        y = o.useMemo(
            () =>
                (0, sR.rh)({
                    ...j,
                    timestamp: fv(n, j.timestamp),
                    state: eJ.cmJ.SENT,
                    ...(null != b ? { type: eJ.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = o.useMemo(() => y.set("content", d), [y, d]),
        k = o.useMemo(
            () => (0, d1.A)({ message: y, channel: fh, author: p, guildId: void 0, isGroupStart: a }),
            [y, p, a],
        ),
        A = fj(w, d, fs.OS);
    return (0, u.jsxs)("div", {
        className: fs.$4,
        "data-replying": null != g ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(dV.A, {
                className: fs.yE,
                author: p,
                childrenRepliedMessage:
                    null == g
                        ? null
                        : (0, u.jsx)(fk, {
                              baseMessage: y,
                              referenced: g,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: fx(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: fs.st, src: fm, alt: "" }) : null,
        ],
    });
}
var fE = n(981879);
function f_(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, sR.rh)(
                    { ...(0, sT.Ay)({ channelId: fh.id, content: "" }), id: `conjure:${t}`, state: eJ.cmJ.SENT },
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
                (lX.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: fh.id,
                    messageId: l.id,
                    users: [fp],
                    emoji: e,
                    reactionType: dK.v6.NORMAL,
                }),
                    lX.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: fh.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: dK.v6.NORMAL,
                    }));
            }
            return (
                t(),
                lX.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    lX.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: fE.H,
            children: (0, u.jsx)(dW.A, {
                message: l,
                channel: fh,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var fP = n(990779),
    fM = n(155899);
function fR(e) {
    let { onSelect: t, onClose: n = n6.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, u.jsx)(tr.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(ti.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(ti.Dr, {
                          id: "reply",
                          label: eh.intl.string(eh.t["5IEsGx"]),
                          icon: s9.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(ti.Dr, {
                          id: "restore-version",
                          label: eh.intl.string(em.default.H8Jfhu),
                          icon: nr.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(ti.Dr, { id: "view-trace", label: "View Trace", icon: fi.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function fT(e) {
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
        w = null != y && null != v ? () => fL(y, v) : void 0,
        k =
            ((t =
                ew() && "assistant" === j.role && (0, nB.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, h.bG)(
                [fP.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : fP.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eb = { projectId: e, traceId: t }), [...ev])) n(e);
                      })(l, k)
                : void 0,
        I = null != o && dT(j, n.content) ? () => o(dL(j, "" !== n.content ? n.content : void 0)) : void 0,
        C = dR(j),
        S = a?.id ?? j.in_reply_to,
        N = j.restoreProposal;
    return (0, u.jsx)(cZ, {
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
                          void (0, n6.jA)(t, (e) =>
                              (0, u.jsx)(fR, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, u.jsx)(fN, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(ff, {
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
            accessories: (0, u.jsx)(oS, {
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
                              fL(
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
function fL(e, t) {
    (0, fM.F)({ onConfirm: () => t(e) });
}
var fD = n(288539),
    fq = n(677683),
    fO = n(677690),
    fF = n(159711);
function f$(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, h.bG)([fq.A], () => fq.A.getOutcome(l))),
            (n = (0, h.bG)(
                [ri.A, lc.default, ra.A],
                () => {
                    let e = t?.status === "pinned" ? ri.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, rr.m1)(e, lc.default, ra.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eh.intl.string(em.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(lE, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: fF.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eh.intl.formatToPlainString(em.default.gKe6Lw, { channelName: i ?? "" })
                          : eh.intl.string(em.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(lE, { title: a, children: (0, u.jsx)(fG, { projectId: l }) });
}
function fG(e) {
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
            let n = (0, h.bG)([eV.Ay], () => eV.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, h.yK)(
                        [rW.A, eH.A],
                        () =>
                            null == t
                                ? []
                                : rW.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === eJ.rbe.GUILD_VOICE && eH.A.can(eJ.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, fO.pk)(d.id, f);
                    (s(!1), t ? (0, fO.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                p = o.useCallback(() => (0, fO.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: d,
                setPicked: i,
                pinning: a,
                failed: u,
                pin: m,
                skip: p,
            };
        })(t),
        f = (0, r$.A)(n, "voice"),
        m = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: fF.r,
        children: (0, u.jsxs)(l7.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eh.intl.string(em.default["1vVBAw"]),
                }),
                m.length > 0
                    ? (0, u.jsx)(l5.Z, {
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
                    className: fF.o,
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
var fU = n(504972);
function fz(e, t, n) {
    return (0, u.jsx)(fD.A, { userId: e, content: `@${t}` }, n);
}
function fB(e) {
    let { items: t } = e;
    return (0, u.jsx)("ul", {
        className: fU.e,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: fU.y,
                    children: (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: e }),
                },
                t,
            ),
        ),
    });
}
function fK(e) {
    var t;
    let { projectId: n, askId: l, event: r, canSend: i = !1 } = e,
        a = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, cm.Y_)(l);
            }, [l]);
            let r = (0, h.bG)([lc.default], () => (null == l ? null : lc.default.getUser(l)), [l]),
                i = (0, ld.tx)(r),
                a = d$(e),
                s =
                    (0, h.bG)([eW.A], () => (null == t.guild_id ? null : eW.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eh.intl.string(em.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, h.bG)([eW.A], () => (null == u ? null : eW.A.getGuild(u)?.name), [u]),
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
        })(n, r, fz),
        s = dr(n, r, l),
        c = (0, h.bG)([ix.A], () => null != ix.A.getCopy(n), [n]),
        d = o.useCallback(() => {
            (0, eg.dv)(n, eh.intl.string(em.default.IzTY5k), void 0, { inReplyTo: l });
        }, [l, n]);
    if ("voice_channel_pin" === r.type) return (0, u.jsx)(f$, { projectId: n });
    if ("upstream_update_notice" === r.type)
        return (0, u.jsxs)(l7.B, {
            gap: 8,
            align: "start",
            children: [
                (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                (0, u.jsx)(fB, { items: r.summary }),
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
                ? (0, u.jsxs)(l7.B, {
                      gap: 8,
                      children: [
                          (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                          (0, u.jsx)(fB, { items: f }),
                      ],
                  })
                : (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a });
    return null == s
        ? m
        : (0, u.jsxs)(l7.B, {
              gap: 8,
              children: [m, (0, u.jsx)(ok, { projectId: n, kind: "settings", request: s.request, askId: l })],
          });
}
let fW = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                o = n.message,
                c =
                    ((t = "user" === n.kind ? o.id : null),
                    lU.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ad.DW)(o.attachments, o.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = o.in_reply_to,
                        f = null != s.onReply && dT(o) ? () => s.onReply?.(dL(o)) : void 0;
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: o.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fC, {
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
                                              null != t ? (0, u.jsx)(ln, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, u.jsx)(oq, { send: c }) : null,
                                              null != o.agentReaction
                                                  ? (0, u.jsx)(f_, { messageId: o.id, reaction: o.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: ah(l, o, a),
                        }),
                    });
                }
                case "prose": {
                    let { replyTo: e, onJumpTo: t } = s;
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fN, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            replyTo: e,
                            onJumpToReplied: null != e && null != t ? () => t(e.id) : void 0,
                            createdAt: o.created_at,
                            accessories:
                                n.hostsAttachments && null != o.attachments
                                    ? (0, u.jsx)(ln, { projectId: l, attachments: o.attachments })
                                    : void 0,
                        }),
                    });
                }
                case "activity":
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oC, {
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
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fN, {
                            groupStart: n.groupStart,
                            content: null == o.publishNotice ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(dz, { projectId: l, notice: o.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        anchorId: o.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fN, {
                            groupStart: n.groupStart,
                            content: null == o.projectEvent ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(fK, {
                                          projectId: l,
                                          askId: o.id,
                                          event: o.projectEvent,
                                          canSend: null != s.onCardReply,
                                      }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oC, { projectId: l, interrupted: !0, steps: o.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(cZ, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oC, {
                            projectId: l,
                            steps: fH,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(fT, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, dD.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, dD.A)(e.row, t.row, ["message"]) &&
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
                (0, dD.A)(e.replyTo, t.replyTo) &&
                (0, dD.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    fH = [],
    fV = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    fX = new WeakMap();
function fY(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function fZ(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let fJ = ["wheel", "touchstart", "pointerdown", "keydown"];
function fQ(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, tJ.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let f0 = o.memo(function (e) {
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
        C = o.useRef(null),
        [S, N] = o.useState(null),
        E = o.useCallback((e) => {
            ((C.current = e), N(e));
        }, []),
        [_, P] = o.useState(null),
        M = o.useRef(0);
    o.useEffect(() => () => window.clearTimeout(M.current), []);
    let R = o.useCallback((e) => {
            (P(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => P(null), 1600)));
        }, []),
        T = (0, h.bG)([tD.A], () => tD.A.getPublishStatus(t)),
        L = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()?.id),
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
                                        let t = (0, nz.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = fX.get(r);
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
                                (0, nB.ST)(e) ||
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
                        let i = !(0, nB.BL)(e),
                            a = ab({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nz.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nz.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && fV.test(n.prose.content)) f = !0;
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
                                        turnActive: nK(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = fV.test(e.content ?? "");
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
                    (fX.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return uB(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = uW.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), uW.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        q = o.useMemo(() => D.map((e) => e.key), [D]),
        [O, F] = o.useState(null),
        $ = (function (e, t, n) {
            if (null == t) return fY(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : fZ(e, t.endKey, t.end - 1) + 1,
                i = fZ(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), fY(e, i, r));
        })(q, O, b),
        G = o.useRef($),
        U = o.useRef(q),
        z = o.useRef(D),
        B = o.useRef(null),
        K = o.useRef(null),
        W = o.useRef(new Set()),
        H = o.useRef(null),
        V = o.useRef(!1),
        X = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = V.current ? fQ(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [x]);
    o.useLayoutEffect(() => {
        let e = x.current?.getScrollerNode();
        if (null == e || null == S) return;
        let t = () => {
            V.current = !1;
        };
        for (let n of fJ) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of fJ) e.removeEventListener(n, t);
        };
    }, [x, S]);
    let Y = o.useCallback(() => {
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
        Z = o.useCallback(() => {
            let e = x.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), fY(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), fY(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? fY(e, a, t.end) : null;
            })(U.current, G.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, eg.P6)(t) : null != n && F(n);
        }, [x, v, t]),
        J = o.useRef(null),
        Q = o.useCallback(
            (e) => {
                var n;
                let l;
                ((J.current = null), (V.current = !1));
                let r =
                        "u" > typeof CSS && "function" == typeof CSS.escape
                            ? CSS.escape(e)
                            : e.replace(/["\\]/g, "\\$&"),
                    i = `[data-conjure-message="${r}"]`,
                    a = C.current?.querySelector(i);
                if (null != a) {
                    (j(), F(G.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let s = z.current.findIndex(
                    (t) => ("user" === t.kind || "closing" === t.kind) && (t.message.id === e || dR(t.message) === e),
                );
                if (-1 === s) {
                    (0, eg.P6)(t) && (J.current = e);
                    return;
                }
                (j(),
                    (K.current = () => {
                        (C.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    F(((n = U.current), fY(n, (l = Math.max(0, s - 30)), l + 60))));
            },
            [R, j, t],
        );
    (o.useEffect(() => {
        let e = J.current;
        null != e && Q(e);
    }, [D, Q]),
        o.useImperativeHandle(
            A,
            () => ({
                handleScroll() {
                    (Y(),
                        F((e) => {
                            let t = G.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        Z());
                },
                recordAnchor: Y,
                showLatest(e) {
                    if (((V.current = !1), null == G.current.endKey)) {
                        ((K.current = null), F(null), e?.());
                        return;
                    }
                    ((K.current = e ?? null), F(null));
                },
                snapshot() {
                    let e = B.current;
                    return null == e ? null : { window: G.current, anchor: e };
                },
                restore(e) {
                    let { window: t, anchor: n } = e;
                    if (!U.current.includes(n.key)) return !1;
                    (j(), (B.current = n));
                    let l = G.current;
                    if (l.startKey === t.startKey && l.endKey === t.endKey) {
                        let e = x.current?.getScrollerNode(),
                            t = C.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                        null != e &&
                            null != t &&
                            (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                    } else F(t);
                    return !0;
                },
                jumpTo: Q,
            }),
            [Y, Z, j, x, Q],
        ));
    let ee = o.useCallback(() => {
        null != w ? w() : x.current?.scrollToBottom();
    }, [w, x]);
    o.useLayoutEffect(() => {
        if (null == S) return;
        let e = S.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), v.current)) return void ee();
                    (X(), Y());
                }
            });
        return (t.observe(S), () => t.disconnect());
    }, [S, X, Y, ee, v]);
    let et = null == $.endKey;
    (o.useLayoutEffect(() => I?.(et), [et, I]),
        o.useLayoutEffect(() => {
            ((G.current = $), (U.current = q), (z.current = D));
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
                    })(H, t, n);
            if (null != e && null != l) {
                let t = B.current,
                    n = -1;
                for (let e = D.length - 1; e >= 0; e--)
                    if (W.current.has(D[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? D.slice(n + 1) : [],
                    a = null != L && i.some((e) => "user" === e.kind && e.message.user_id === L),
                    s = V.current && i.some((e) => "user" === e.kind);
                if (r && v.current && null != fQ(l)) (j(), F(G.current), (V.current = !0), X());
                else if (a || s) ((V.current = !1), y?.(), F(null), ee());
                else if (v.current) ee();
                else if (V.current) X();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = K.current;
                ((K.current = null), u?.(), Y(), Z());
            }
            W.current = new Set(q);
        }, [t, n, D, q, $.start, $.end, L, x, ee, v, j, y, X, Y, Z]));
    let en = o.useMemo(() => iL(n), [n]),
        el = o.useMemo(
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
        er = (0, h.bG)([iY.A], () => iY.A.getQueuedMessages(t), [t]),
        ei = o.useMemo(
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
                })(n, er),
            [n, er],
        ),
        ea = o.useMemo(
            () =>
                (function (e) {
                    let t,
                        n = (function (e) {
                            let t = new Map();
                            for (let n of e) {
                                if (dM(n)) continue;
                                let e = dL(n);
                                dP(e.id) && (t.set(e.id, e), n.id !== e.id && dP(n.id) && t.set(n.id, e));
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
                        if ((0, nB.ST)(n)) continue;
                        let s = a(n.in_reply_to, "user" === n.role || "queued" === n.acknowledges);
                        if ((null != s && l.set(n.render_id, { direct: s }), "user" === n.role)) {
                            (null != n.user_id && r.add(n.user_id), (t = n.id), i++);
                            continue;
                        }
                        for (let l of (0, nz.B4)(n.steps)) {
                            if ("message" !== l.type) continue;
                            let n = a(l.inReplyTo);
                            (null != n && (e ??= new Map()).set(l.key, n), (t = void 0), (i = 0));
                        }
                        null != e && l.set(n.render_id, { direct: s, prose: e });
                        let u = !(0, nB.B5)(n) && !0 !== n.continued && (0, nB.BL)(n);
                        (("" !== n.content ||
                            (0, nB.B5)(n) ||
                            u ||
                            n.steps.some(nz.Gs) ||
                            null != (0, nz.lt)(n.steps)) &&
                            ((t = void 0), (i = 0)),
                            u && r.clear());
                    }
                    return l;
                })(n),
            [n],
        ),
        es = n.at(-1),
        eu =
            (es?.role !== "assistant" || null == es.awaitingUser || null == es.secretRequest
                ? null
                : !es.setupRequestCanceled && (0, nB.BL)(es)
                  ? es.awaitingUser
                  : null) ?? void 0,
        eo = (0, h.bG)([iX.A], () => iX.A.getSettings(t)?.secrets, [t]),
        ec = (0, cW.WT)(t),
        ed = o.useMemo(() => iH(n, eo), [n, eo]);
    if (!(0, nB.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(cX.x7, cX.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: cX.Ub, children: (0, u.jsx)(e8.y, {}) }),
            });
        let e = "unavailable" === l ? em.default.Td4Sf4 : em.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: cX.x7,
            children: (0, u.jsx)(cZ, { role: "assistant", children: (0, u.jsx)(fN, { content: eh.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(cY.Provider, {
        value: W,
        children: (0, u.jsxs)("ol", {
            ref: E,
            className: cX.x7,
            children: [
                D.slice($.start, $.end).map((e) => {
                    let n = e.message,
                        l = ea.get(n.render_id),
                        i = "prose" === e.kind || "closing" === e.kind ? e.proseKey : void 0,
                        a = null != i ? l?.prose?.get(i) : l?.direct,
                        o = dR(n),
                        c = null != p && (p === o || p === n.id);
                    if ("closing" !== e.kind)
                        return (0, u.jsx)(
                            fW,
                            {
                                row: e,
                                projectId: t,
                                highlighted: ("user" === e.kind || "projectEvent" === e.kind) && _ === n.id,
                                replying: "user" === e.kind && c,
                                currentUserId: "user" === e.kind ? L : void 0,
                                replyTo: a,
                                onJumpTo: Q,
                                onReply: "user" === e.kind ? g : void 0,
                                onCardReply: "projectEvent" === e.kind ? m : void 0,
                            },
                            e.key,
                        );
                    let d = n === es;
                    return (0, u.jsx)(
                        fW,
                        {
                            row: e,
                            projectId: t,
                            highlighted: _ === o || _ === n.id,
                            replying: c,
                            replyTo: a,
                            onJumpTo: Q,
                            onReply: g,
                            planVersion: el.get(n.render_id),
                            pickedIdeaIds: ei.get(n.render_id),
                            secretRequestAwaiting: d ? eu : void 0,
                            secretRequestStatus: ed.get(n.render_id),
                            isNewest: d,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === en ? s : void 0,
                            onRestoreVersion: f,
                            onCardReply: m,
                        },
                        e.key,
                    );
                }),
                et
                    ? ec.map((e) =>
                          (0, u.jsx)(
                              cZ,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(fN, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(cV, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eu && et
                    ? (0, u.jsx)(cZ, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(fN, {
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
                et ? (0, u.jsx)(dE, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var f1 = n(731084),
    f2 = n(336288),
    f4 = n(966507),
    f3 = n(187447);
function f5(e) {
    let { activity: t, id: n } = e,
        l = (0, nU.j)(),
        { text: r, revealing: i } = fl(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: f3.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(nO.Ch, {
                ref: a,
                onScroll: f,
                className: f3.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(oI.PT, f3.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, oA.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var f6 = n(53659);
function f7(e) {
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
        y = (0, f1.xu)({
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
        w = (0, f4.A)(l),
        A = (0, f1.e5)(y, l, w),
        I = y === f1.kx["0"],
        C = y === em.default.rOmyii,
        [S, N] = o.useState(p ?? A),
        [E, _] = o.useState(C);
    E !== C && _(C);
    let P = (0, nU.j)();
    (r || C || E || (0, f1.E4)(A, S) || (!P && !I)) && S !== A && N(A);
    let M = o.useRef(A);
    (o.useEffect(() => {
        M.current = A;
    }, [A]),
        o.useEffect(() => {
            E || g?.(S);
        }, [S, E, g]));
    let R = o.useRef(null),
        T = o.useRef(S);
    o.useEffect(() => {
        T.current = S;
    }, [S]);
    let L = o.useRef(I),
        D = o.useRef(0);
    (o.useEffect(() => {
        ((L.current = I), !I && (0, f1.E8)(T.current) && N(M.current));
    }, [I]),
        o.useEffect(() => {
            if (!P) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, f1.E8)(T.current) ? D.current + 1 : 0), N((0, f1.Ov)(D.current)))
                    : M.current !== T.current
                      ? N(M.current)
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
        }, [P]));
    let q = null != t && "" !== t.text,
        O = t?.session ?? null,
        F = q && null != O && b === O,
        $ = o.useCallback(() => {
            q && null != O && j((e) => (e === O ? null : O));
        }, [q, O]),
        G = o.useCallback(() => j(null), []);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: F,
        onRequestClose: G,
        renderPopout: () => (0, u.jsx)(f5, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(tl.D, {
                innerRef: x,
                className: d()(f6.hF, q && f6.Xd),
                "aria-label": eh.intl.string(
                    i
                        ? em.default.qqlUiW
                        : y === em.default.j8tmjK
                          ? em.default.j8tmjK
                          : I
                            ? f1.kx["0"]
                            : em.default["Uuj/gh"],
                ),
                "aria-expanded": F,
                "aria-describedby": F ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: $,
                children: [
                    (0, u.jsx)("span", {
                        className: f6.bl,
                        children: (0, u.jsx)(f2.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: f6.xu,
                        "aria-hidden": !!c || !!I || !!C || void 0,
                        children:
                            P && !C
                                ? (0, u.jsx)(oN.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: f6.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: f6.yE,
                                      children: S,
                                  }),
                    }),
                    C && null != l ? (0, u.jsx)(e9.A, { children: (0, f1.FC)(l) }) : null,
                ],
            }),
    });
}
let f8 = { second: 1e3, minute: 6e4 };
function f9(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = f8[t];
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
var me = n(719374);
function mt(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = f9(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: me.$,
        "data-conjure-turn-timer": !0,
        children: (0, nV.C7)(l),
    });
}
function mn(e) {
    let { startedAt: t } = e,
        n = f9(t, "minute");
    return (0, u.jsx)(e9.A, { role: "timer", children: (0, nV.Us)(n) });
}
var ml = n(885574),
    mr = n(242779),
    mi = n(436804);
function ma(e) {
    return e.toLocaleString();
}
function ms(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: mi.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: mi.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [ma((0, mr.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    ma(n.input_tokens),
                    " in \xb7 ",
                    ma(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${ma(n.cache_creation_input_tokens)} cache write \xb7 ${ma(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function mu(e) {
    let { project: t } = e,
        n = (0, mr.wU)(t.compaction),
        l = (0, mr.wU)(t.classifier),
        r = (0, mr.wU)(t.image),
        i = (0, mr.wV)(t.orchestrator, t.codegen),
        a = (0, mr.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: mi.si,
        role: "dialog",
        "aria-label": eh.intl.string(em.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: mi.Q$,
                children: (0, u.jsxs)("div", {
                    className: mi.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eh.intl.formatToPlainString(em.default.gMuw5d, {
                                mp: ma((0, mr.a7)(t.cost_usd)),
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
            (0, u.jsx)(ms, { label: eh.intl.string(em.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(ms, { label: eh.intl.string(em.default.ANCEo3), usage: n }),
            (0, u.jsx)(ms, { label: eh.intl.string(em.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(ms, { label: eh.intl.string(em.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: mi.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eh.intl.string(em.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, mr.sj)(a) ? "\u2014" : `${Math.round(100 * (0, mr.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function mo(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(mu, { project: t }),
        children: (e) =>
            (0, u.jsx)(tl.D, {
                innerRef: n,
                className: mi.Y$,
                "aria-label": eh.intl.string(em.default.Z96gxQ),
                ...e,
                children: (0, u.jsx)(ml.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var mc = n(997421);
function md(e) {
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
            connState: p,
        } = e,
        g = (0, ek.Zv)(t),
        x = (0, h.bG)([tD.A], () => tD.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, h.bG)([tD.A], () => (0, tq.fc)(tD.A.getPublishStatus(t), tD.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, f1.E8)(e) || e === eh.intl.string(em.default.mKK6wB) || e === eh.intl.string(em.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == m ? null : (0, f1.uc)(m),
        A = null != i,
        I = i ?? (n ? l : void 0),
        C = n || r || A || !0 === f;
    return (0, u.jsxs)("div", {
        className: mc.jf,
        children: [
            (0, u.jsxs)("div", {
                className: mc.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    C || a || g || x
                        ? (0, u.jsx)(f7, {
                              activity: s,
                              compacting: c,
                              retry: d,
                              saving: f,
                              restoring: r,
                              remixing: A,
                              recalling: a,
                              controlling: g,
                              publishPending: x && C,
                              publishing: x,
                              publishAdds: v,
                              spoken: b,
                              onSpokenChange: y,
                          })
                        : null,
                    null != I ? (0, u.jsx)(mt, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, u.jsx)(mn, { startedAt: I }) : null,
            null == m || null == w
                ? null
                : (0, u.jsxs)("span", {
                      className: mc.BP,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": w.aria,
                              children: w.text,
                          }),
                          (0, u.jsx)(mo, { project: m }),
                      ],
                  }),
            "open" === p
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eh.intl.formatToPlainString(em.default["tCo+ZM"], { status: (0, f1.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: mc.XF,
                      children: (0, f1.Db)(p),
                  }),
        ],
    });
}
var mf = n(698638),
    mm = n(608711);
function mh(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        { projectId: d, restoreState: f, onRestoreVersion: m, onImportProject: g, visible: x = !0 } = e,
        v = (0, h.bG)([iY.A], () => iY.A.getMessages(d), [d]),
        b = (0, h.bG)([eg.Ay], () => eg.Ay.getConnState(d), [d]),
        j = (0, h.bG)([iY.A], () => iY.A.getProjectUsage(d), [d]),
        y = (0, h.bG)([iY.A], () => iY.A.getThinkingActivity(d), [d]),
        w = (0, h.bG)([iY.A], () => iY.A.isCompacting(d), [d]),
        k = (0, h.bG)([iY.A], () => iY.A.getModelRetry(d), [d]),
        A = (0, h.bG)([iY.A], () => iY.A.isSaving(d), [d]),
        I = (0, h.bG)([ik.A], () => ik.A.getModelSettings(d), [d]),
        C = o.useRef(null),
        S = o.useRef(null),
        N = o.useRef(null),
        E = o.useRef(null),
        {
            stickToBottomRef: _,
            pinned: P,
            atBottom: M,
            unpin: R,
            pinToBottom: T,
            scrollToBottom: L,
            releasePinHold: D,
            showsLatest: q,
            showsLatestRef: O,
            handleShowsLatestChange: F,
            updatePin: $,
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
                    for (let e of fJ) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of fJ) t.removeEventListener(e, f);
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
            ($(), N.current?.handleScroll());
            let e = E.current;
            null != e && (e.position = _.current ? null : (N.current?.snapshot() ?? null));
        }, [$, _]),
        B = o.useContext(eP.A) === d;
    o.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eR.A.getProjectView(d).chatScroll };
        return ((E.current = e), () => (0, eM.g7)(d, { chatScroll: e.position }));
    }, [B, d]);
    let K = o.useRef(!B);
    (o.useLayoutEffect(() => {
        if (K.current || !(0, nB.i_)(v)) return;
        K.current = !0;
        let e = eR.A.getProjectView(d).chatScroll;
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
            (0, eg.ensureConnection)(d);
        }, [d]),
        (0, ap.E1)(d, (0, nU.j)()));
    let W = (function (e) {
            let t = (0, iD.ss)(e),
                n = (0, eY.Ay)(e),
                l = n?.guildId ?? null,
                r = (0, h.bG)([eW.A], () => (null == l ? null : (eW.A.getGuild(l)?.name ?? null))),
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
            let t = (0, h.bG)([as.A], () => as.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : au.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = aa.A.getSubmitRequestURL();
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
            ((t = (0, h.bG)([iB.A], () => iB.A.getFailure(d))),
            (n = o.useCallback(() => (0, iK.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eh.intl.format(em.default.Up6Ssw, { reason: t }),
                      retry: { text: eh.intl.string(em.default["ywA+ET"]), onClick: n },
                  }),
        X = (0, h.bG)([iB.A], () => iB.A.getSetupStartedAt(d), [d]),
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
                (G(), (0, eg.dv)(d, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [G, d],
        ),
        ei = o.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    (G(), n(e, t, l));
                    return;
                }
                er(e, t, l);
            },
            [G, er],
        ),
        ea = o.useCallback(
            (e) => {
                let t = ix.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !iw &&
                        ((iw = !0),
                        (0, eo.A)({
                            title: eh.intl.string(em.default["5+rrdk"]),
                            subtitle: eh.intl.string(em.default.vroUpo),
                            confirmText: eh.intl.string(em.default.m6iDSK),
                            cancelText: eh.intl.string(eh.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                iw = !1;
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
                for (let [n, l] of lG)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eg.re)(e, l.nonce),
                        (function (e) {
                            let t = lG.get(e);
                            (lG.delete(e), lz(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                iY.A.isThinking(d)) &&
                (0, eg.fu)(d);
        }, [d]),
        eu = o.useCallback(
            (e) => {
                (G(), (0, lK.RQ)(d, e.implementation_prompt));
            },
            [G, d],
        ),
        ec = o.useCallback(
            (e) => {
                (G(), (0, lK.RQ)(d, e));
            },
            [G, d],
        ),
        [ed, ef] = (function (e) {
            let [t, n] = o.useState(() => ax(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? ax(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        ep = (function (e) {
            let t = (0, h.bG)([ix.A], () => ix.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, ib.cg)(e),
                [a, s] = o.useState(() => Date.now()),
                u = n?.status === "updating";
            o.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = o.useCallback(() => {
                (0, iv.PO)(e);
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
        ex = o.useCallback(() => er(eh.intl.string(em.default["t5CN3+"])), [er]),
        ev = o.useCallback(
            (e, t, n) => {
                (G(), (0, lK.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [G, d],
        ),
        eb = o.useCallback((e) => (0, iA.X)(d, e), [d]),
        ej = o.useCallback((e) => (0, t2.vX)(d, e), [d]),
        ey = o.useCallback((e) => (0, t5.gn)(d, "chat", Array.from(e), ej), [d, ej]),
        ew = f?.status === "restoring",
        ek = "open" === b && !ew,
        eA = v[v.length - 1],
        eI = eA?.render_id ?? null,
        eC = null != eA && "assistant" === eA.role && null != eA.proposal,
        eS = eA?.role === "assistant" ? (eA.proposal ?? null) : null,
        eN = null != eS ? eA.id : null,
        eE = o.useMemo(() => iL(v), [v]),
        e_ = o.useRef(!1),
        eT = o.useRef(null),
        eL = o.useRef(!0);
    (o.useEffect(
        () => (
            (eL.current = !0),
            () => {
                eL.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            eT.current = null;
        }, [d]),
        o.useEffect(() => {
            (ek && null != eE) || (eT.current = null);
        }, [ek, eE]));
    let eD = o.useRef({
        canSend: ek,
        pendingProposalMessageId: eN,
        pendingPlanId: eE,
        lastMessageKey: eI,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eD.current = { canSend: ek, pendingProposalMessageId: eN, pendingPlanId: eE, lastMessageKey: eI, projectId: d };
    }, [ek, eN, eE, eI, d]);
    let eq = o.useCallback(async () => {
            let e = eE ?? eN,
                t = null != e && eT.current?.key === e && eT.current.lastMessageKey === eI;
            if (!e_.current && ek && !t) {
                e_.current = !0;
                try {
                    if ((G(), null != eS && !(await iT(d, eS)))) return;
                    let e = eD.current;
                    if (!eL.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eN) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eT.current?.key === t && eT.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eT.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lK.RQ)(d, eh.intl.string(em.default.Zc7gML)));
                } finally {
                    e_.current = !1;
                }
            }
        }, [ek, G, d, eS, eN, eE, eI]),
        [eO, eF] = o.useState(null),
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
                                    !(0, nB.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nB.BL)(t) ||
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
        eG = null != e$ && e$.id !== eO ? e$ : null,
        eU = o.useCallback(() => {
            null != eG && eF(eG.id);
        }, [eG]),
        [ez, eB] = o.useState(null),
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
        eH = eA?.appBuildRequest != null && (0, nB.BL)(eA) && eA.appBuildRequest.id !== ez ? eA.appBuildRequest : null,
        eV = eK.request ?? (null == eG ? eH : null),
        eX = null == eK.request ? eG : null,
        eZ = null != eV && eV === eK.request,
        { close: eJ, sent: eQ } = eK,
        e0 = eK.request?.id,
        e1 = o.useCallback(() => {
            eZ ? eJ() : null != eV && eB(eV.id);
        }, [eV, eZ, eJ]),
        e2 = o.useCallback(
            (e) => {
                (null != e0 && eQ(e0),
                    (0, p.P0)({
                        text: eh.intl.formatToPlainString(em.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [e0, eQ],
        ),
        e4 =
            ((l = (0, h.bG)([iX.A], () => iX.A.getSettings(d), [d])),
            (r = i3()),
            (i = o.useMemo(
                () =>
                    (function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : an;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            if (null == r || "assistant" !== r.role) continue;
                            let i = (function (e, t, n, l) {
                                let r = (0, nB.BL)(e) ? e.secretRequest : void 0;
                                if (null != r && r.fields.length > 0)
                                    return {
                                        kind: "keys",
                                        request: r,
                                        status: iH(t, n?.secrets).get(e.render_id) ?? "open",
                                    };
                                let i = i5(e);
                                return null == i
                                    ? null
                                    : {
                                          kind: "settings",
                                          request: i,
                                          askId: e.id,
                                          canceled: e.setupRequestCanceled,
                                          saved: i7(e.id, t, l),
                                          superseded: i6(t).has(e.id),
                                      };
                            })(r, e, t, n);
                            if (null == i) continue;
                            if (null != r.turn_id && null == r.settled_at && !e[(0, nB.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = at(i, t);
                            return a > 0 ? { id: (0, nB.MI)(r), needed: a, form: s } : null;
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
                            let e = await (0, iW.h)(d, "/agent/cancel-setup-request", {
                                method: "POST",
                                query: { id: a },
                            });
                            if (!e.ok) throw Error(`Cancel setup request failed (${e.status})`);
                            (lX.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                ae.A.showToast({ text: eh.intl.string(em.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            ae.A.showToast({ text: eh.intl.string(em.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e3, e5] = o.useState(null),
        e6 = eX?.id ?? eV?.id,
        e7 = null != eG || null != eV;
    o.useLayoutEffect(() => {
        let e = S.current?.getScrollerNode(),
            t = e3?.firstElementChild;
        if (null == e3 || null == e || !(0, tJ.vq)(t, HTMLElement) || null == e6) return;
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
    }, [e3, e6, S, L, _]);
    let e8 = ao({
            historyLoaded: (0, h.bG)([iY.A], () => iY.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, h.bG)([iY.A], () => iY.A.isHistoryUnavailable(d), [d]),
            connState: b,
        }),
        e9 = !(0, nB.i_)(v),
        te = "loading" === e8 && e9,
        tt = o.useMemo(() => {
            for (let e = v.length - 1; e >= 0; e--) {
                let t = v[e];
                if ("assistant" === t.role && !(0, nB.BL)(t)) return t;
            }
        }, [v]),
        tn = null != tt,
        tl = (0, iq.XY)(d, x, tn, ed),
        tr =
            ((s = (0, h.bG)([iY.A], () => iY.A.getMessages(d), [d])),
            (c = (0, h.bG)([iY.A], () => iY.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        ti = null != tt ? (0, ac.S)(tt) : void 0,
        ta = eC && ek ? eq : void 0,
        to = o.useCallback(() => {
            let e = eD.current;
            eL.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eT.current?.key !== e.pendingPlanId || eT.current.lastMessageKey !== e.lastMessageKey) &&
                ((eT.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                G(),
                (0, lK.RQ)(d, eh.intl.string(em.default.EMgIuY)));
        }, [G, d]),
        [tc, td] = o.useState(null),
        [tf, tm] = o.useState(tn);
    (tf !== tn && (tm(tn), tn || td(null)),
        o.useEffect(() => {
            if (!tn) return;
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
        }, [tn, tt?.steps, q]));
    let th = q ? tc : "bottom",
        tp = o.useMemo(() => {
            var e;
            return null != tt ? ((e = tt.steps), (0, nz.w)(e) ?? eh.intl.string(em.default.t8skVB)) : "";
        }, [tt]),
        tg = o.useMemo(() => (null != tt ? ((0, nz.lt)(tt.steps) ?? tt.todos) : void 0), [tt]),
        tx = tt?.provisionalTodo,
        tv = null != tt && nK(tt),
        tb = o.useMemo(() => {
            var e;
            return null != tt ? ((e = tt.steps), a$((0, nz.Jf)(e, !0).tasks)) : void 0;
        }, [tt]);
    return (0, u.jsxs)("section", {
        ref: C,
        "data-conjure-chat": !0,
        className: mm.TE,
        children: [
            ek
                ? (0, u.jsx)(nG.A, {
                      title: eh.intl.string(em.default.gy7byi),
                      description: eh.intl.string(em.default["dkv/WO"]),
                      icons: mf.ir,
                      onDrop: ey,
                  })
                : null,
            (0, u.jsx)(l$, {
                onJumpToActivity: U,
                line: tp,
                placement: tn && "top" === th ? "top" : null,
                todos: tg,
                todosLive: tv,
                provisionalTodo: tx,
                agents: tb,
            }),
            (0, u.jsxs)("div", {
                className: mm.JX,
                children: [
                    (0, u.jsx)(nO.Ch, {
                        ref: S,
                        onScroll: z,
                        scrollbarGutter: te ? "both-edges" : "stable",
                        className: M ? mm.N$ : `${mm.N$} ${mm.hB}`,
                        children: (0, u.jsx)(ad.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(f0, {
                                projectId: d,
                                messages: v,
                                emptyState: e8,
                                liveClarificationId: eX?.id,
                                onPickIdea: ek ? eu : void 0,
                                onAskForIdeas: ek ? ex : void 0,
                                draftHasText: ed,
                                onApprovePlan: ek ? to : void 0,
                                onRestoreVersion: ew || tn ? void 0 : m,
                                onCardReply: ek ? ec : void 0,
                                replyingToId: J?.id ?? null,
                                onReply: ek ? et : void 0,
                                scrollerRef: S,
                                stickToBottomRef: _,
                                pinned: P,
                                onUnpin: R,
                                onPinToBottom: T,
                                onScrollToBottom: L,
                                handleRef: N,
                                onShowsLatestChange: F,
                            }),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: mm.NJ,
                        children: (0, u.jsx)(md, {
                            projectId: d,
                            thinking: tn,
                            turnStartedAt: ti,
                            restoring: ew,
                            remixStartedAt: X,
                            recalling: te,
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
                              ref: e5,
                              className: mm.B5,
                              children: (0, u.jsx)(
                                  ig,
                                  { projectId: d, clarification: eX, onSubmit: ek ? ev : void 0, onDismiss: eU },
                                  eX.id,
                              ),
                          }),
                    null == eV
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e5,
                              className: mm.B5,
                              children: (0, u.jsx)(
                                  rl,
                                  { projectId: d, request: eV, canSend: ek, onDismiss: e1, onSent: eZ ? e2 : void 0 },
                                  eV.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: mm.Jx,
                children: [
                    (0, u.jsx)(l$, {
                        onJumpToActivity: U,
                        line: tp,
                        placement: tn && "bottom" === th ? "bottom" : null,
                        todos: tg,
                        todosLive: tv,
                        provisionalTodo: tx,
                        agents: tb,
                    }),
                    (0, u.jsx)(l3, { projectId: d }),
                    null == tl ? null : (0, u.jsx)(iz, { pending: tl }, tl.publishTurnId),
                    null == V
                        ? null
                        : (0, u.jsx)("div", {
                              className: mm.qB,
                              children: (0, u.jsx)(nF.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: V.message,
                                  action: V.retry,
                              }),
                          }),
                    null == W
                        ? null
                        : (0, u.jsxs)("div", {
                              className: mm.Db,
                              children: [
                                  (0, u.jsx)(nF.w, { type: "warning", role: "status", message: W.message }),
                                  (0, u.jsx)("div", {
                                      className: mm.jU,
                                      children: (0, u.jsx)(ts.m, {
                                          text: eh.intl.string(eh.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(tu.K, {
                                              "aria-label": eh.intl.string(eh.t.WAI6xu),
                                              icon: n$.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: W.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == H
                        ? null
                        : (0, u.jsx)("div", {
                              className: mm.qB,
                              children: (0, u.jsx)(nF.w, {
                                  type: H.blocked ? "critical" : "warning",
                                  role: H.blocked ? "alert" : "status",
                                  message: H.message,
                              }),
                          }),
                    null == e4.ask ? null : (0, u.jsx)(ai, { projectId: d, ask: e4.ask, onDismiss: e4.dismiss }),
                    null == ep || e7 ? null : (0, u.jsx)(iy, { bar: ep, canSend: ek && !tn, onSendPrompt: er }),
                    (0, u.jsx)(c$, {
                        projectId: d,
                        canSend: ek,
                        running: tn,
                        restoring: ew,
                        onSend: ei,
                        replyingTo: J,
                        onCancelReply: en,
                        onJumpToReplying: el,
                        replyFocusNonce: Q,
                        confirmBeforeSend: ea,
                        onInterrupt: ek ? es : void 0,
                        onUploadFile: ej,
                        onImport: g,
                        onSendToOtherProjects: e7 ? void 0 : eK.open,
                        onApprove: ta,
                        questionOpen: e7,
                        secretPending: e4.ask?.form.kind === "keys",
                        modelSettings: I,
                        onModelSettingsChange: eb,
                        onDraftHasTextChange: ef,
                        queued: tr,
                        aiPaused: H?.blocked === !0,
                        visible: x,
                    }),
                ],
            }),
        ],
    });
}
let mp = new Set();
var mg = n(142397);
function mx(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let t = (0, h.bG)(
                    [eV.Ay, eW.A],
                    () => {
                        let t = eV.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eW.A.getGuild(t);
                        return null != n && (0, u3.Kt)(n);
                    },
                    [e],
                ),
                [n, l] = o.useState(() => mp.has(e));
            o.useEffect(() => {
                l(mp.has(e));
            }, [e]);
            let r = o.useCallback(() => {
                (mp.add(e), l(!0));
            }, [e]);
            return !t || n ? null : { message: eh.intl.string(em.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eh.intl.string(eh.t.WAI6xu);
    return (0, u.jsxs)("div", {
        role: "status",
        className: mg.M0,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-sm/normal",
                color: "none",
                className: mg.Kk,
                children: (0, u.jsx)(ml.CircleInformationIcon, {
                    size: "xs",
                    color: nu.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-strong", className: mg.iU, children: n.message }),
            (0, u.jsx)("div", {
                className: mg.VN,
                children: (0, u.jsx)(ts.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, u.jsx)(tu.K, {
                        "aria-label": l,
                        icon: n$.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        onClick: n.onDismiss,
                    }),
                }),
            }),
        ],
    });
}
var mv = n(342296),
    mb = n(315780),
    mj = n(497147);
let my = lu._3.SIZE_24;
function mw(e) {
    let t,
        n,
        { projectId: l, guildId: r } = e,
        i =
            ((t = (0, h.bG)([mb.A], () => mb.A.getActiveUserIds(l), [l])),
            (n = (0, h.bG)([lc.default], () => lc.default.getCurrentUser()?.id)),
            o.useEffect(() => {
                for (let e of t) e !== n && (0, cm.Y_)(e);
            }, [t, n]),
            (0, h.yK)(
                [lc.default],
                () =>
                    t
                        .filter((e) => e !== n)
                        .map((e) => lc.default.getUser(e))
                        .filter((e) => null != e),
                [t, n],
            )),
        a = o.useRef(null),
        [s, c] = o.useState(0),
        d = o.useCallback((e) => {
            c((t) => Math.max(0, t + (e ? 1 : -1)));
        }, []),
        f = i.length > 4 ? i.slice(0, 3) : i,
        m = f.map((e) => e.id).join(",");
    if (
        (o.useEffect(() => {
            let e = a.current?.getAnimations?.({ subtree: !0 });
            if (null != e && 0 !== e.length) for (let t of e) t.currentTime = 0;
        }, [m]),
        0 === i.length)
    )
        return null;
    let p = i.length - f.length;
    return (0, u.jsxs)("div", {
        ref: a,
        className: mj.WM,
        "data-paused": s > 0 ? "true" : void 0,
        role: "group",
        "aria-label": eh.intl.string(em.default.pQZqMA),
        children: [
            f.map((e) =>
                (0, u.jsx)(
                    "div",
                    { className: mj.h$, children: (0, u.jsx)(mk, { user: e, guildId: r, onProfileOpenChange: d }) },
                    e.id,
                ),
            ),
            p > 0
                ? (0, u.jsxs)(k.E, {
                      variant: "body-xs/medium",
                      color: "interactive-text-default",
                      className: mj.OS,
                      children: [
                          (0, u.jsx)(e9.A, { children: eh.intl.formatToPlainString(eh.t.RGr9tj, { count: p }) }),
                          (0, u.jsx)("span", { "aria-hidden": !0, children: p > 99 ? ">99" : `+${p}` }),
                      ],
                  })
                : null,
        ],
    });
}
function mk(e) {
    let { user: t, guildId: n, onProfileOpenChange: l } = e,
        r = o.useRef(null);
    return (0, u.jsx)(mv.A, {
        targetElementRef: r,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, i) => {
            let { isShown: a } = i;
            return (0, u.jsx)(mA, {
                user: t,
                guildId: n,
                buttonRef: r,
                popoutProps: e,
                profileOpen: a,
                onProfileOpenChange: l,
            });
        },
    });
}
function mA(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i, onProfileOpenChange: a } = e;
    o.useEffect(() => {
        if (i) return (a(!0), () => a(!1));
    }, [a, i]);
    let s = (0, ld.mG)(t);
    return (0, u.jsx)(ts.m, {
        text: i ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, u.jsx)(tl.D, {
            ...r,
            innerRef: l,
            className: mj.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, u.jsx)(sB.eu, { src: t.getAvatarURL(n, (0, lu.FT)(my)), size: my, "aria-hidden": !0 }),
        }),
    });
}
var mI = n(283973);
function mC(e) {
    let { projectId: t } = e,
        l = (0, h.bG)(
            [eV.Ay],
            () => {
                let e = eV.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, eV.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = o.useRef(null);
    if (null == l) return null;
    let i = eh.intl.string(em.default["08CnFY"]);
    return (0, u.jsx)(ta.Q, {
        targetElementRef: r,
        position: "bottom",
        align: "right",
        animationPosition: "top",
        ignoreModalClicks: !0,
        renderPopout: async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(991335),
                n.e(801342),
                n.e(808375),
                n.e(984084),
                n.e(193696),
            ]).then(n.bind(n, 165539));
            return () => (0, u.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(tX.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: mI.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var mS = n(761508),
    mN = n(209695);
function mE(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function m_(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function mP(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function mM(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function mR(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function mT(e) {
    return eh.intl.string("preview" === e ? em.default["2yLYlG"] : em.default.eiAi57);
}
let mL = ["all", "preview", "stable", "web"];
function mD(e) {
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
function mq(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eh.intl.formatToPlainString(em.default["XO/bN4"], {
              p50: mE(e.memory_p50_bytes ?? 0),
              p999: mE(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let mO = {
    logs: () => em.default.KtPwZU,
    db: () => em.default["7l+DFG"],
    db_preview: () => em.default.FAuffi,
    runtime: () => em.default["Gkl+ab"],
    runtime_preview: () => em.default.ynpJzv,
    bot: () => em.default["5/i0cj"],
    bot_preview: () => em.default.m2jsnw,
};
var mF = n(911608),
    m$ = n(177427),
    mG = n(400154);
function mU(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: mG.Mf, children: t });
}
function mz(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: m$.KE,
        children: [
            (0, u.jsx)("div", {
                className: m$.IQ,
                children:
                    "loading" === n
                        ? (0, u.jsx)(e8.y, { type: e8.t.PULSING_ELLIPSIS })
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
                                  children: eh.intl.formatToPlainString(em.default.INVO50, { time: mM(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(b.$, { variant: "secondary", size: "sm", text: eh.intl.string(em.default.oKEgiu), onClick: l }),
        ],
    });
}
function mB(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function mK(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: m$.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: m$.Gf, children: t }),
            n,
        ],
    });
}
function mW(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: m$.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m$.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: m$.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: m$.kS,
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
function mH(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: m$.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m$.x7,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, u.jsx)(mF.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? m$.dh : void 0,
            }),
        ],
    });
}
function mV(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(mW, {
            label: eh.intl.string(em.default.SXP7pD),
            value: eh.intl.string(em.default.E5hKVi),
            hint: mD(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(mW, {
            label: eh.intl.string(em.default.SXP7pD),
            value: "\u2014",
            hint: eh.intl.string(em.default.AGvoMJ),
        });
    let l = mq(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mW, { label: eh.intl.string(em.default["H/X+FI"]), value: m_(n.cpu_ms) }),
            null != l ? (0, u.jsx)(mW, { label: eh.intl.string(em.default.lmFmMO), value: l }) : null,
        ],
    });
}
function mX(e) {
    let { analytics: t } = e,
        n = eh.intl.string(em.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(mK, { title: n, children: (0, u.jsx)(mB, { children: mD(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? mO[t] : null) ? eh.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(mK, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(mB, { children: eh.intl.string(em.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          mW,
                          {
                              label: n,
                              value: eh.intl.formatToPlainString(em.default["w/2voO"], { cpu: m_(t.cpu_ms) }),
                              hint: mq(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function mY(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(mK, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(mB, { children: eh.intl.string(em.default.umcjif) }),
        })
    );
}
function mZ(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(mW, {
                      label: eh.intl.formatToPlainString(em.default["01ZMS4"], { env: mT(n) }),
                      value: ((t = l.connected), eh.intl.string(t ? em.default.Wv025I : em.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(mW, {
                      label: eh.intl.string(em.default["z1dh+F"]),
                      value: mP(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${mM(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(mW, { label: eh.intl.string(em.default.Iz5GnJ), value: mP(l.guild_count) }),
                  (0, u.jsx)(mW, {
                      label: eh.intl.string(em.default["7UqtNv"]),
                      value: mP(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eh.intl.formatToPlainString(em.default.MasSly, {
                                    code: l.last_close_code,
                                    time: mM(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default["x3+JXJ"]),
                            value: mP(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(mW, { label: mT(n), value: eh.intl.string(em.default.lTHQss) });
}
function mJ(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(mW, {
        label: mT(t),
        value: eh.intl.formatToPlainString(em.default["Xq+wHT"], {
            requests: mP(n.requests),
            failures: mP(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eh.intl.formatToPlainString(em.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: mM(n.last_failure.at),
                  })
                : eh.intl.formatToPlainString(em.default["7KlGT6"], { time: mM(n.since) }),
    });
}
function mQ(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mW, {
                label: eh.intl.formatToPlainString(em.default["92gVTm"], { env: mT(t) }),
                value: mP(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    mW,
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
                                  ? eh.intl.formatToPlainString(em.default.wxAWNv, { time: mM(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function m0(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(mW, {
        label: mT(t),
        value: eh.intl.formatToPlainString(em.default.suAOj9, { calls: mP(n.calls), errors: mP(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function m1(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(mK, {
            title: t,
            children: (0, u.jsx)(mB, { children: eh.intl.string(em.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(mK, {
        title: t,
        children: [
            (0, u.jsx)(mW, {
                label: eh.intl.string(em.default.xtD4Zp),
                value: mP(n.requests),
                hint: eh.intl.formatToPlainString(em.default["7KlGT6"], { time: mM(n.since) }),
            }),
            (0, u.jsx)(mW, { label: eh.intl.string(em.default.gfRhR3), value: mP(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(mH, {
                              label: eh.intl.string(em.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: m_,
                          }),
                          (0, u.jsx)(mW, {
                              label: eh.intl.string(em.default.mSKImM),
                              value: m_(n.cpu_ms_total / n.requests),
                              hint: eh.intl.formatToPlainString(em.default.JqMU05, {
                                  total: m_(n.cpu_ms_total),
                                  wall: m_(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(mW, {
                      label: eh.intl.string(em.default.LEJ5r3),
                      value: eh.intl.string(em.default["2Ekb2b"]),
                      hint: eh.intl.string(em.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(mW, { label: eh.intl.string(em.default.xvmL1D), value: m_(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(mW, {
                      label: eh.intl.string(em.default["4sQYwH"]),
                      value: mP(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(mW, {
                label: eh.intl.string(em.default.bQenOy),
                value: mP(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eh.intl.formatToPlainString(em.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(mW, { label: eh.intl.string(em.default.xgpn4Y), value: mR(n.build) }) : null,
        ],
    });
}
function m2(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eh.intl.string(em.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: mT("preview"), metrics: l },
                  { key: "stable", label: mT("stable"), metrics: n },
              ];
    return (0, u.jsx)(mK, {
        title: eh.intl.string(em.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(mW, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(mW, {
                                  label: eh.intl.formatToPlainString(em.default.u7kJJ4, { env: n }),
                                  value: mE(l.r2_bytes),
                                  hint: eh.intl.formatToPlainString(
                                      l.r2_truncated ? em.default.lH0oQw : em.default.m9h02S,
                                      { count: mP(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(mH, {
                                        label: eh.intl.formatToPlainString(em.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: mE,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function m4(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(mU, {
        children: [
            (0, u.jsx)(mz, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(m1, {
                              title: eh.intl.string(em.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(m1, {
                              title: eh.intl.string(em.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(m2, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(mY, {
                                    title: eh.intl.string(em.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mZ, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(mY, {
                                    title: eh.intl.string(em.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mJ, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(mY, {
                                    title: eh.intl.string(em.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mQ, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(mY, {
                                    title: eh.intl.string(em.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(m0, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(mX, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(mK, {
                              title: eh.intl.string(em.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(mW, {
                                      label: mT("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? mR(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(mW, {
                                      label: mT("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? mR(t.deployments.stable_build)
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
var m3 = n(207438),
    m5 = n(683438),
    m6 = n(564218),
    m7 = n(488412),
    m8 = n(667931);
function m9(e, t) {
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
var he = n(36986),
    ht = n(311540),
    hn = n(747653),
    hl = n(880449);
function hr(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var hi = n(575759),
    ha = n(296032),
    hs = n(872892);
let hu = { running: hs.Vf, ok: hs.mo, error: hs.Sr };
function ho(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${hs.Om} ${hu[t]}`, role: "img", "aria-label": m7.Pv[t] });
}
function hc(e, t) {
    (0, tQ.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function hd(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(tl.D, {
        className: hs.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: hs.sU,
                children: [
                    (0, u.jsx)(ho, { status: (0, m8.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: hs._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, m7.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, m7.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function hf(e) {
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
            (0, m6.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: ta.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tr.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eh.intl.string(em.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ti.rX, {
                    children: (0, u.jsx)(ti.Dr, {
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
            return (0, u.jsx)(tu.K, {
                ...e,
                buttonRef: l,
                icon: ue.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function hm(e) {
    let t,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        { projectId: f } = e,
        [m, p] = o.useState(""),
        g =
            ((t = (0, h.yK)([fP.A], () => fP.A.getTimingTraces(f), [f])),
            (l = (0, h.yK)(
                [eV.Ay],
                () => {
                    let e = eV.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, h.bG)([hn.A], () => hn.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, hl.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => m9(t, m), [t, m])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        m9(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(hr(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(hr(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, ht.J)(he.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return g.isEmpty
        ? (0, u.jsxs)("div", {
              className: hs.Ie,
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
                  (0, u.jsx)(hi.y, {}),
              ],
          })
        : (0, u.jsxs)("div", {
              className: hs.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: hs.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: hs.fH,
                              children: (0, u.jsx)(m5.I, {
                                  query: m,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: eh.intl.string(em.default.zNEBix),
                                  "aria-label": eh.intl.string(em.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(hi.y, {}),
                          (0, u.jsx)(hf, { projectId: f, traces: g.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(nO.Ch, {
                      className: hs.XG,
                      children: [
                          (0, u.jsx)(ha.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eh.intl.string(em.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: hs.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(hd, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, tQ.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            hc(e, t.trace.id);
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
var hh = n(678708),
    hp = n(414499),
    hg = n(714800),
    hx = n(81466),
    hv = n(424383),
    hb = n(816943),
    hj = n(268791),
    hy = n(872351),
    hw = n(708988),
    hk = n(417270);
let hA = "Restart Agent",
    hI = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function hC(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function hS(e, t) {
    return { label: e, value: null != t && "" !== t ? mM(t) : "Unknown", icon: "calendar" };
}
function hN(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function hE(e, t, n, l) {
    let [r, i] = hI[n.status];
    return { label: e, value: `${hN(n.bytes)} of ${hN(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function h_(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = mM(e.at);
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
let hP = { main: "Main vs Remote", wip: "WIP vs Remote" };
function hM(e) {
    let t = `container ${hC(e.local)} \xb7 remote ${hC(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: hP[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${mP(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${mP(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${mP(n)} Ahead, ${mP(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let hR = ["main", "wip"],
    hT = {
        checkout: hh.FolderIcon,
        edit: rj.PencilIcon,
        remote: hp.CloudIcon,
        commits: hg.ListNumberedIcon,
        calendar: hx.CalendarIcon,
        save: hv.SaveIcon,
        objects: os.ServerIcon,
        download: hb.CloudDownloadIcon,
        size: hj.SpeedometerIcon,
        file: cw.FileIcon,
    },
    hL = {
        ok: [ox.CircleCheckIcon, nu.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n0.WarningIcon, nu.A.colors.ICON_FEEDBACK_WARNING],
        error: [oT.CircleXIcon, nu.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [hy.ArrowSmallUpIcon, nu.A.colors.ICON_MUTED],
        behind: [hw.ArrowSmallDownIcon, nu.A.colors.ICON_MUTED],
    };
function hD(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, h.bG)([fP.A], () => fP.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, m3.DK)(t), [t]),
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
                    `Updated ${mM(r)}`,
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
    return (0, u.jsxs)(mK, {
        title: eh.intl.string(em.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: mG.Lj,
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
                    if (!e.running || null != e.localError) return [h_(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            h_(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : mP(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = hR.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(hM))
                        : l.push(
                              { label: "Main", value: hC(e.heads.main), icon: "remote" },
                              { label: "WIP", value: hC(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? mP(e.commits) : "Unknown", icon: "commits" },
                            hS("Oldest Commit", e.oldest),
                            hS("Newest Commit", e.newest),
                            h_(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${mP(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${mP(t.loose)} loose (${mE(t.looseBytes)}) \xb7 ${mP(t.packed)} packed in ${n} (${mE(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${mP(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${mP(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                hE(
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
                                  hE("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = hT[r],
                        [s, o] = null != i ? hL[i] : [null, void 0];
                    return (0, u.jsx)(
                        mW,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: nu.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function hq(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, h.bG)([fP.A], () => fP.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, m3.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = fP.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, m3.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                lX.h.dispatch({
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
            let s = o.useCallback(() => (0, m3.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: hA,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, eo.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: mG.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: mG.nM,
                children: [
                    (0, u.jsx)(l8.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: hk.RetryIcon,
                        text: hA,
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
                            return `Restarted \xb7 new instance since ${mM(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${mM(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function hO(e, t) {
    return (0, u.jsx)(mW, {
        label: e,
        value: eh.intl.formatToPlainString(em.default.yHJxuP, { count: mP((0, mr.aM)(t)) }),
        hint: eh.intl.formatToPlainString(em.default.yxj1Va, {
            input: mP(t.input_tokens),
            output: mP(t.output_tokens),
            cacheRead: mP(t.cache_read_input_tokens),
        }),
    });
}
function hF(e) {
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
        { projectId: m, status: p, fetchState: g, onRefresh: x } = e,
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
            session: P,
            contextCeiling: M,
        } = ((t = (0, h.bG)([fP.A], () => fP.A.getLastTurnUsage(m), [m])),
        (n = (0, h.bG)([fP.A], () => fP.A.getLastCompaction(m), [m])),
        (l = (0, h.bG)([fP.A], () => fP.A.getLastCompactionDecline(m), [m])),
        (r = (0, h.bG)([fP.A], () => fP.A.getForceCompactionState(m), [m])),
        (i = (0, h.bG)([fP.A], () => fP.A.getSandboxRestartState(m), [m])),
        (a = (0, h.bG)([iY.A], () => iY.A.isThinking(m), [m])),
        (s = o.useCallback(() => (0, m3.Lj)(m), [m])),
        (c = o.useCallback(() => (0, m3.Lj)(m, !0), [m])),
        (d = o.useCallback(() => (0, m3.bq)(m), [m])),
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
        className: mG.Mf,
        children: [
            (0, u.jsx)(mz, { generatedAt: p?.generated_at ?? null, fetchState: g, onRefresh: x }),
            (0, u.jsx)(mK, {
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
                                  (0, u.jsx)(mW, {
                                      label: eh.intl.string(em.default["9nqym2"]),
                                      value: mP((0, mr.a7)(E.cost_usd)),
                                      hint: eh.intl.formatToPlainString(em.default.NCdUIh, { count: mP(E.turns) }),
                                  }),
                                  hO(eh.intl.string(em.default.xtxP0e), E.orchestrator),
                                  hO(eh.intl.string(em.default["9Sj3SX"]), E.codegen),
                                  hO(eh.intl.string(em.default.ANCEo3), (0, mr.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(mW, {
                                          label: eh.intl.string(em.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${mP(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(mK, {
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
                                  hO(eh.intl.string(em.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(mW, {
                                      label: eh.intl.string(em.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, mr.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(mK, {
                title: eh.intl.string(em.default.NbRk9a),
                children: [
                    null != j && null != M
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(mH, {
                                      label: eh.intl.string(em.default.Kw5wiQ),
                                      used: j.tokensAfter,
                                      max: M,
                                      formatValue: mP,
                                  }),
                                  (0, u.jsx)(mW, {
                                      label: eh.intl.string(em.default.mRbSns),
                                      value: `${mP(j.tokensBefore)} \u{2192} ${mP(j.tokensAfter)}`,
                                      hint: eh.intl.formatToPlainString(em.default.Vq3skS, {
                                          count: mP(j.retainedMessages),
                                          time: mM(j.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != M
                                      ? eh.intl.formatToPlainString(em.default.GMLCNv, { ceiling: mP(M) })
                                      : eh.intl.string(em.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default["4BX5KK"]),
                            value: `${mP(y.projected)} / ${mP(y.threshold)}`,
                            critical: !0,
                            hint: eh.intl.formatToPlainString(em.default["6ngCax"], { time: mM(y.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: mG.Lj,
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
                                    let t = mM(e.observedAt);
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
                        className: mG.Lj,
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
                                    let t = mM(e.observedAt);
                                    return eh.intl.formatToPlainString(
                                        "restarted" === e.outcome ? em.default["76mfqO"] : em.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, u.jsx)(hq, { projectId: m }),
                ],
            }),
            (0, u.jsx)(hD, { projectId: m }),
            (null != P || p?.analytics != null) &&
                (0, u.jsxs)(mK, {
                    title: eh.intl.string(em.default.EsSzCS),
                    children: [
                        null != P &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(mW, {
                                        label: eh.intl.string(em.default.CLXHAs),
                                        value: mM(P.instance_since),
                                        hint: eh.intl.string(em.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(mW, {
                                        label: eh.intl.string(em.default["8V8e1Z"]),
                                        value: mP(P.sockets),
                                    }),
                                    (0, u.jsx)(mW, {
                                        label: eh.intl.string(em.default["4pBzYW"]),
                                        value: P.turn_inflight
                                            ? eh.intl.string(em.default.Wv025I)
                                            : eh.intl.string(em.default["7/lsFY"]),
                                    }),
                                    P.queued_messages > 0 &&
                                        (0, u.jsx)(mW, {
                                            label: eh.intl.string(em.default["3oUYnv"]),
                                            value: mP(P.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, u.jsx)(mV, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(mK, {
                    title: eh.intl.string(em.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default.IlDBN3),
                            value: mP(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default["ZdzKR+"]),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mP(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default.cIhN2W),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mP(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(mW, {
                            label: eh.intl.string(em.default["+fOn/q"]),
                            value: mP(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(mW, { label: eh.intl.string(em.default.kIHga0), value: mP(_.max_build_attempts) }),
                        (0, u.jsx)(mW, { label: eh.intl.string(em.default.Iw03yW), value: mP(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var h$ = n(237528),
    hG = n(629584),
    hU = n(697361),
    hz = n(531893);
function hB(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: hz.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eh.intl.string(em.default.h1SE6R),
              }),
          });
}
function hK(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: hz.qf,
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
              className: hz.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function hW(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: hz.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eh.intl.string(em.default.V7Ri8H),
              }),
          })
        : null;
}
var hH = n(109079);
let hV = o.memo(function (e) {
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
        className: hH.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: hH.Mt,
                selectable: !0,
                children: (0, hU.R)(n.ts) ?? n.ts,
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
                className: hH.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: hH.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: hH.Cq, children: (0, u.jsx)(h$.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: hH.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(h$.v, {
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
                                  (0, u.jsxs)(tl.D, {
                                      className: hH.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eh.intl.string(em.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(nX.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(nY.ChevronSmallRightIcon, {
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
                                          className: hH.dF,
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
function hX(e) {
    let { projectId: t } = e,
        n = (0, h.bG)([mN.A], () => mN.A.getLogs(t), [t]),
        l = (0, h.bG)([mN.A], () => mN.A.getHistoryState(t, "logs")),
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
        p = o.useMemo(
            () =>
                mL.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return mT(e);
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
        className: hH.$F,
        children: [
            (0, u.jsxs)("div", {
                className: hH.y4,
                children: [
                    (0, u.jsx)(hG.I, {
                        look: "pill",
                        "aria-label": eh.intl.string(em.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: hH.KT,
                        children: (0, u.jsx)(m5.I, {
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
            n.length > 0 && (0, u.jsx)(hB, { state: l }),
            (0, u.jsxs)(nO.Ch, {
                ref: d,
                onScroll: m,
                overflow: "auto",
                className: hH.sx,
                children: [
                    (0, u.jsx)(hW, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(hK, {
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
                          : c.map((e) => (0, u.jsx)(hV, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var hY = n(592465);
function hZ(e) {
    let { projectId: t, onClose: n } = e,
        l = ew(),
        [r, i] = o.useState(() => (l && eb?.projectId === t ? "trace" : "logs")),
        a = (0, h.bG)([fP.A], () => fP.A.getStatus(t), [t]),
        s = (0, h.bG)([fP.A], () => fP.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, m3.R7)(t), (0, m3.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, eg.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eb || eb.projectId !== e) return null;
            let { traceId: t } = eb;
            return ((eb = null), t);
        })(t);
        return null != e && (hc(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        ej(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, fa.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: fP.A.getStatus(t),
                        last_turn_usage: fP.A.getLastTurnUsage(t),
                        last_compaction: fP.A.getLastCompaction(t),
                        last_compaction_decline: fP.A.getLastCompactionDecline(t),
                        timing_traces: fP.A.getTimingTraces(t),
                        logs: mN.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, p.P0)({ text: eh.intl.string(em.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        m = eh.intl.string(em.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: hY.nd,
        "aria-label": m,
        children: [
            (0, u.jsxs)(tX.Ay, {
                "aria-label": m,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(tX.Ay.Icon, {
                            icon: n4.CopyIcon,
                            tooltip: eh.intl.string(em.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(tX.Ay.Icon, {
                            icon: n$.XSmallIcon,
                            tooltip: eh.intl.string(eh.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(tX.Ay.ChannelIcon, { icon: fi.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(tX.Ay.Title, { children: m }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: hY.rf,
                children: [
                    (0, u.jsxs)(mS.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eh.intl.string(em.default.RvvWIh),
                        className: hY.vR,
                        children: [
                            (0, u.jsx)(mS.V.Item, { id: "logs", children: eh.intl.string(em.default["+VRYCm"]) }),
                            (0, u.jsx)(mS.V.Item, { id: "worker", children: eh.intl.string(em.default["50D0FZ"]) }),
                            (0, u.jsx)(mS.V.Item, { id: "agent", children: eh.intl.string(em.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(mS.V.Item, { id: "trace", children: eh.intl.string(em.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(hX, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(m4, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(hm, { projectId: t })
                            : (0, u.jsx)(hF, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var hJ = n(365912),
    hQ = n(873715);
n(884868);
let h0 = Object.freeze({ x: -1, y: -1 });
function h1(e) {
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
var h2 = n(192888);
function h4(e, t) {
    return (0, h2.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(h1, () => ({ status: "failed" }));
}
var h3 = n(108308);
function h5(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function h6(e) {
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
function h7(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = q(a),
        c = (0, ek.Zv)(a),
        d = (0, tQ.Rv)(),
        f = (0, tQ.Ry)(n1.K),
        [m, p] = o.useState(null),
        [g, x] = o.useState(!1),
        [v, b] = o.useState(!1),
        [j, y] = o.useState(null),
        [w, A] = o.useState(!1),
        I = o.useRef(null),
        C = o.useRef(null),
        S = o.useRef(null),
        [N, E] = o.useState(null),
        [_, P] = o.useState(!1),
        [M, R] = o.useState(null),
        [T, D] = o.useState(null),
        O = o.useRef(!1),
        [F, $] = o.useState(!1),
        G = (0, h.bG)([t1.A], () => t1.A.hasLayers()),
        U = s && !c && !d && !G,
        z = f && s && !c && !G;
    null == M || ((U || z) && M.projectId === a) || R(null);
    let B = M?.projectId ?? null;
    o.useEffect(() => {
        if (null != B) return () => (0, lK.xJ)(B, "design");
    }, [B]);
    let K = ne(r, U || z);
    o.useEffect(() => {
        if (!U || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void b(!0);
        (x(!0), b(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, hQ.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    x(!1);
                    let n = "completed" === t.status ? h6(t.response) : null;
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
    }, [U, r, a]);
    let W = o.useRef(null);
    o.useEffect(() => {
        if (!U || null == K || null == a) return;
        if (null == m) {
            W.current = K;
            return;
        }
        if (t9(W.current, K)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((W.current = K),
                (0, hQ.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !Z.current) return;
                    let t = h6(e.response);
                    null != t && p(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [U, K, m, a, r]);
    let H = !U && !z;
    o.useEffect(() => {
        if (H)
            return () => {
                (y(null), R(null), p(null));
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
                    h4(n, t).then((t) => {
                        if (((Y.current = !1), Z.current)) {
                            if ("picked" !== t.status || pt(t.target, ei.current.rect, ei.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && P(!0);
                            else {
                                let e = cE(t.target);
                                (E((t) => (pe(t, e) ? t : e)),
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
            if (null == M) return;
            let e = !O.current;
            (D({ at: M.at, label: M.label, draft: M.draft, instant: e }), $(e), R(null));
        }, [M]);
    (o.useEffect(() => {
        if (!F) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => $(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [F]),
        o.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => D(null), h8);
            return () => clearTimeout(e);
        }, [T]));
    let et = null == m || null == K || m.viewport.width < 1 ? 1 : K.width / m.viewport.width,
        en = null != m || v,
        er = o.useMemo(() => m?.elements ?? [], [m]),
        ei = o.useRef({ rect: null, scale: 1 });
    o.useLayoutEffect(() => {
        ei.current = { rect: K, scale: et };
    }, [K, et]);
    let ea = o.useCallback(
            (e, t, n) => {
                null != a &&
                    ((0, lK.xJ)(a, "design"),
                    (O.current = !1),
                    R({ projectId: a, target: e, anchor: t, draft: "", at: n, label: cE(e) }));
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
                if (null == K) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), eu(), A(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > h9 || Math.abs(e.clientY - M.at.y) > h9) && (O.current = !0);
                    return;
                }
                if (!en) return void y(null);
                let t = es(e, K);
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
                        n = null != e && pt(e, K, et) ? null : e;
                    if (null != n) {
                        let e = cE(n);
                        E((t) => (pe(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = X.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((X.current = n), (V.current = n), J());
            },
            [K, et, en, es, _, er, M, eu, J],
        ),
        ec = U && (w || M?.target.marker != null);
    o.useEffect(() => {
        if (ec)
            return () => {
                let e = r();
                null != e && h4(e, h0);
            };
    }, [ec, r]);
    let ed = o.useCallback(() => {
        (A(!1), y(null), (X.current = null), (V.current = null));
    }, []);
    o.useEffect(() => {
        if (!U || !w || !en || _ || null != M) return;
        let e = S.current,
            { rect: t, scale: n } = ei.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((X.current = l), (V.current = l), J());
    }, [U, w, en, _, M, J]);
    let ef = o.useCallback(
            (e) => {
                if (null != M) return void ee();
                if (null == j || null == K) return;
                let t = es(e, K);
                ea(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? cS
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, K, es, M, ea, ee],
        ),
        ep = o.useCallback(() => {
            null != a && (y(null), Q(a)?.active === !0 ? el(a) : L(a));
        }, [a]),
        ex = o.useCallback(() => {
            null != a && (null != M ? ee() : ep());
        }, [a, M, ee, ep]),
        ev = o.useRef(ex),
        eb = o.useRef(a),
        ej = o.useRef(ep);
    o.useLayoutEffect(() => {
        ((ev.current = ex), (eb.current = a), (ej.current = ep));
    });
    let ey = o.useRef(null);
    o.useEffect(() => {
        if (U)
            return (
                t0.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t0.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ev.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tJ.vq)(t) ||
                ey.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, hJ.J$)(e), !0);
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
                    (e.preventDefault(), e.stopPropagation(), ex());
                    return;
                }
                if (null != M || 0 === er.length) return;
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
                    ea(j, cS, { x: (K?.left ?? 0) + j.rect.x * et, y: (K?.top ?? 0) + j.rect.y * et }));
            },
            [a, M, er, j, ea, ex, K, et],
        ),
        eA = o.useCallback(
            (e) => {
                null == a ||
                    null == M ||
                    ((cN(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eg.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = cE(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${c_}${a}${cP}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        ee(),
                        y(null)));
            },
            [a, M, ee],
        ),
        eI = o.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, t2.vX)(a, e)), [a]),
        eC = s
            ? g
                ? eh.intl.string(em.default["Eb/YV9"])
                : v
                  ? eh.intl.string(em.default.FD30bh)
                  : eh.intl.string(em.default.dTSqLF)
            : "",
        eS = U && null != K,
        eN = M?.target ?? null,
        eE = M ?? T,
        e_ = M ?? (T?.instant === !0 ? null : T);
    return (0, tZ.createPortal)(
        (0, u.jsxs)("div", {
            ref: ey,
            className: h3.Li,
            children: [
                (0, u.jsx)(e9.A, {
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
                                  className: h3.MT,
                                  style: { left: K.left, top: K.top, width: K.width, height: K.height },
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
                              null != j && null == j.marker && null == M ? (0, u.jsx)(pn, { box: h5(j, K, et) }) : null,
                              (0, u.jsx)("div", {
                                  ref: I,
                                  className: h3.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: h3.xz,
                                      "data-shown": null != j && null == M ? "" : void 0,
                                      "data-instant": F ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: h3.Ux,
                                          children: [
                                              null == N
                                                  ? null
                                                  : (0, u.jsx)("span", { className: h3.Tl, children: N.kind }),
                                              null == N || "" === N.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: h3.kh, children: [" ", N.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: C,
                                  className: h3.Y,
                                  children: w ? (0, u.jsx)("div", { className: h3.u }) : null,
                              }),
                              null == e_
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: h3.aZ,
                                        style: { transform: `translate3d(${e_.at.x + 20}px, ${e_.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: h3.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: h3.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: h3.Tl, children: e_.label.kind }),
                                                    "" === e_.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: h3.kh,
                                                              children: [" ", e_.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != eN && null == eN.marker
                                  ? (0, u.jsx)("div", { className: h3.D0, style: h5(eN, K, et), "aria-hidden": !0 })
                                  : null,
                          ],
                      })
                    : null,
                (eS || (z && null != K)) && null != eE && null != a
                    ? (0, u.jsx)("div", {
                          hidden: !eS,
                          inert: !eS || void 0,
                          children: (0, u.jsx)(t7, {
                              projectId: a,
                              at: { x: eE.at.x + 20, y: eE.at.y + 20 },
                              bounds: K,
                              kind: eE.label.kind,
                              value: eE.draft,
                              canSubmit: null != M && cN(eE.draft),
                              onChange: (e) => {
                                  null != M && R({ ...M, draft: e });
                              },
                              onSubmit: eA,
                              onDismiss: ee,
                              onUploadFile: eI,
                              closing: null == M,
                          }),
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let h8 = 300,
    h9 = 2;
function pe(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function pt(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function pn(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: h3.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var pl = n(318774),
    pr = n(91242),
    pi = n(251363),
    pa = n(697744),
    ps = n(944142),
    pu = n(532247),
    po = n(501628);
function pc(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, pa.c)(),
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
            let l = (0, nU.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = ey.Q_.useSetting();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, u.jsx)("div", {
                className: po.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, u.jsx)(
                        "span",
                        {
                            className: po.PM,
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
function pd(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, h.bG)([ps.A], () => (i ? ps.A.getLiveReload(t) : null), [i, t]),
        s = (0, tM.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, pu.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, pu.QP)(e, a)));
            let d = (0, h.bG)(
                    [pr.A],
                    () => {
                        let e = pr.A.getFrame(n);
                        return (0, tT.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, pi.ow)(null, n) && e();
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
        m = d ? null : (0, pu.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(e9.A, { tag: "div", role: "status", "aria-live": "polite", children: m?.title ?? "" }),
            null != m
                ? (0, u.jsx)("div", {
                      className: po.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(pc, { progress: m }),
                  })
                : null,
        ],
    });
}
let pf = 0;
var pm = n(782134),
    ph = n(878014),
    pp = n(357858),
    pg = n(343030),
    px = n(759829),
    pv = n(11411),
    pb = n(206600),
    pj = n(240666),
    py = n(306788),
    pw = n(798556);
let pk = [
        [em.default["3eDPxr"], em.default["9roTln"]],
        [em.default.swzUJ3, em.default.h9rT1n],
        [em.default["UNrBO+"], em.default["S/2dV7"]],
        [em.default["5BJABd"], em.default.jJEtPS],
        [em.default.UIr83d, em.default["3MFXfs"]],
    ],
    pA =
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
function pI(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, nU.j)(),
        a = (0, h.bG)([sU.Ay], () => sU.Ay.useReducedMotion),
        s = (0, h.bG)(
            [iY.A, eg.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = iY.A.getMessages(r);
                return e.length > 0
                    ? null != iL(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        ao({
                            historyLoaded: iY.A.hasLoadedHistory(r),
                            historyUnavailable: iY.A.isHistoryUnavailable(r),
                            connState: eg.Ay.getConnState(r),
                        })
                      ? "waiting"
                      : "tips";
            },
            [r, l],
        ),
        c = "plan" === s,
        f = "tips" === s ? r : null,
        [m, p] = o.useState(f),
        g = c && m === r && !a;
    g || m === f || p(f);
    let [x, v] = o.useState(!1),
        [b, j] = o.useState(!1),
        y = x || b || !i || c,
        { rotation: w, continued: A } = (function (e) {
            let [t] = o.useState(pA.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * pk.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => pA.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), pA.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), pA.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % pk.length, previous: e.index })));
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
        className: d()(t, pw.zr, { [te.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(pw.Qs, { [pw.Gc]: g }),
                      onAnimationEnd: () => p(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: pw.L0,
                              children: (0, u.jsx)(py.TopicsIcon, {
                                  size: "md",
                                  color: nu.A.colors.ICON_SUBTLE,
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
            "tips" === s || g
                ? (0, u.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: d()(pw.Qs, pw.Xq, { [pw.Hu]: !I && !c, [pw.dv]: g }),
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
                              className: pw.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eh.intl.string(em.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: pw.t$,
                              children: pk.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: pw.uN,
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
            l ? (0, u.jsx)(e9.A, { tag: "div", role: "status", children: eh.intl.string(eh.t.ZTNur7) }) : null,
        ],
    });
}
let pC = { width: 1 / 0, height: 1 / 0 };
function pS(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pC;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var pN = n(685364),
    pE = n(944100);
function p_(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let pP = { opacity: "", visibility: "", clipPath: "" };
var pM = n(924464);
function pR(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1 } = e,
        { mobile: a, landscape: s } = (0, h.cf)([tR.A], () => ({
            mobile: tR.A.isBuilderPreviewMobile(),
            landscape: tR.A.isBuilderPreviewLandscape(),
        })),
        c = o.useRef(null),
        f = o.useRef(null),
        m = o.useRef(null),
        p = o.useRef(null),
        g = o.useRef(null),
        [x, v] = o.useState(null),
        [b, j] = o.useState({ mobile: a, landscape: s });
    o.useLayoutEffect(() => {
        let e = f.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = pP;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, pP), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = pE.A.getFrameEntry(n)?.container ?? null,
                        u = pE.A.getWinningTarget(n),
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
                                        null != l && ((n *= p_(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                i = t.offsetWidth > 0 && r.width > 0 ? r.width / t.offsetWidth : 1,
                                                a = l.left + e.clientLeft * i,
                                                s = l.top + e.clientTop * i,
                                                u = a + e.clientWidth * i,
                                                o = s + e.clientHeight * i,
                                                c = [s - r.top, r.right - u, r.bottom - o, a - r.left]
                                                    .map((e) => `${Math.max(0, Math.round((e / i) * 100) / 100)}px`)
                                                    .join(" "),
                                                d = Math.max(0, p_(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = pE.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, f]);
    let y = b.mobile !== a || b.landscape !== s,
        w = y && !i && !r;
    y && !w && j({ mobile: a, landscape: s });
    let k = l && !b.mobile;
    (o.useLayoutEffect(() => {
        let e = c.current,
            t = f.current;
        if (null == e || null == t) return;
        function n() {
            if (null == e || null == t) return;
            let n = {
                    width: e.clientWidth,
                    height: e.clientHeight,
                    borderWidth: t.offsetWidth - t.clientWidth,
                    borderHeight: t.offsetHeight - t.clientHeight,
                },
                l = m.current;
            (null == l ||
                l.width !== n.width ||
                l.height !== n.height ||
                l.borderWidth !== n.borderWidth ||
                l.borderHeight !== n.borderHeight) &&
                ((m.current = n), v(n));
        }
        n();
        let l = new ResizeObserver(n);
        return (l.observe(e), () => l.disconnect());
    }, [l, k]),
        o.useLayoutEffect(() => {
            let e = f.current;
            if (null != e)
                return (
                    i || (g.current = (0, pN.Tr)(e)),
                    () => {
                        e.classList.contains(te.I0) || (0, pN.jp)(e);
                    }
                );
        }, [i]),
        o.useLayoutEffect(() => {
            if (!w) return;
            let e = f.current,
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
                ((g.current = e), j({ mobile: a, landscape: s }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, pN.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function i(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", i);
            let u = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", i), window.clearTimeout(u));
            };
        }, [w, a, s]),
        o.useLayoutEffect(() => {
            let e = f.current,
                t = g.current;
            null != e && null != t && null != x && ((g.current = null), (0, pN.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        I = b.mobile
            ? pS(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        C = null == I ? void 0 : { width: I.width + (A?.borderWidth ?? 0), height: I.height + (A?.borderHeight ?? 0) };
    return (0, u.jsx)("div", {
        ref: c,
        className: pM.dw,
        children: (0, u.jsx)("div", {
            ref: f,
            className: d()(pM.hq, { [te.Gt]: l, [te.kH]: !i, [te.I0]: r, [te.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: C,
            children: (0, u.jsx)("div", { ref: p, className: d()(pM.R9, te.hv), children: t }),
        }),
    });
}
var pT = n(347927);
function pL(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(pT.Bf, l && pT.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: pT.Ux,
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
var pD = n(332383),
    pq = n(957272);
let pO = d()(pq.qs, te.Gt);
function pF(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(p$, { ...e, onRetry: l }, i) : (0, u.jsx)(pG, { ...e, onRetry: l }, i);
}
function p$(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tT.VA)(t, n),
        c = null != (0, px.A)(s),
        { data: d, isLoading: f } = (0, e0.YY)(t),
        m = null != d && !(0, ph.D)(d),
        h = m || (null == d && f),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tE.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != pr.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tP.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, u.jsx)(pG, { ...e })
        : m
          ? (0, u.jsx)(pz, { state: pb.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(pz, { state: p ? pb.n.Error : pb.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function pG(e) {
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
        { frame: m, state: h } = (0, pb.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = o.useState(!1),
        x = o.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tE.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, pj.A)(t, n), h === pb.n.Launched)) {
        let e = (0, u.jsx)(pv.A, { frameId: m.id, level: pg.A.WithinAppContent, className: pq.Z7, overlay: r });
        return (0, e5.Q5)(n) || (0, e5.UT)(m)
            ? (0, u.jsx)(pU, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === pb.n.DoesNotSupportSurface
        ? (0, u.jsx)(pz, { state: pb.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: p })
        : (0, u.jsx)(pz, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function pU(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, pD.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tN.Sl, {}) : null, r] });
    return (0, e5.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: pq.bX, children: (0, u.jsx)(tt, { plain: l || !n }) }),
                  (0, u.jsx)(pR, { frameId: t.id, framed: n, hidden: !o, instant: s, children: c }),
              ],
          });
}
function pz(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? pO : pq.qs;
    switch (t) {
        case pb.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(pL, {
                    title: eh.intl.string(em.default["9kpdo7"]),
                    body: eh.intl.string(em.default.iIA8Nj),
                }),
            });
        case pb.n.NoApplication:
            return (0, u.jsx)(pI, { className: pq.qs, framed: n, projectId: l ? null : i });
        case pb.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tN.Sl, {}) : null,
                    (0, u.jsx)(pL, {
                        wide: r,
                        title: eh.intl.string(r ? em.default.JZvIcM : em.default["7k4GyN"]),
                        body: eh.intl.string(r ? em.default.VXcQmF : em.default.zdIy3R),
                    }),
                ],
            });
        case pb.n.Error:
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
                        className: pq.tj,
                        children: eh.intl.string(em.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: pq.pb,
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
        case pb.n.AwaitingLaunch:
        case pb.n.Loading:
            return (0, u.jsx)(tt, { plain: l || !n });
    }
}
var pB = n(308528),
    pK = n(334738),
    pW = n(5206),
    pH = n(365971);
let pV = null,
    pX = new Map();
var pY = n(703462);
function pZ(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(pY.fB, te.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(tc.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function pJ(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, pN.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(pY.gK, te.Gt, te.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(pY.$w, te.hv),
                children: [
                    (0, u.jsx)(tN.Sl, {}),
                    (0, u.jsx)(pW.A, { channel: t, guild: null, chatInputType: oW.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function pQ(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eI("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, h.bG)(
            [ri.A, e4.default],
            () =>
                null != c
                    ? ri.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== pV) return null;
                            let l = pX.get(`${t}:${n}`),
                                r = null != l ? ri.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e4.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && pB.default.preload(eJ.ME, t);
        }, [t]),
        (n = (0, h.bG)([d5.A], () => d5.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, pH.Xg)();
            return (
                (0, pK.yl)(t, e),
                () => {
                    (0, pK.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, p] = o.useState(null),
        g = m === r;
    return (o.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (i
                ? (async function (e, t) {
                      let n = e4.default.getId(),
                          l = await (0, eT.CN)(e);
                      if (null == n || e4.default.getId() !== n) return l;
                      pV !== n && (pX.clear(), (pV = n));
                      let r = `${e}:${t}`;
                      (pX.delete(r), pX.set(r, l));
                      let i = pX.keys().next();
                      return (pX.size > 8 && !0 !== i.done && pX.delete(i.value), l);
                  })(l, r)
                : (0, eT.CN)(l)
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
        ? (0, u.jsx)(pZ, { message: eh.intl.string(em.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(pY.fB, te.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(e8.y, {}),
            })
          : (0, u.jsx)(pJ, { channel: f });
}
var p0 = n(765671),
    p1 = n(596977),
    p2 = n(582063);
function p4(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eT.vX)(t, n?.id ?? null);
    }
    let s = eh.intl.string(em.default.Gl3XtE),
        o = eh.intl.string(em.default["3FvcrY"]);
    return (0, u.jsxs)("div", {
        className: p2.aF,
        children: [
            (0, u.jsx)(ts.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(tu.K, {
                    icon: rk.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: p2.Dn,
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
            (0, u.jsx)(ts.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(tu.K, {
                    icon: nY.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
let p3 = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function p5() {
    (0, p.P0)({ text: eh.intl.string(em.default.jj3abP), variant: "critical" });
}
function p6(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eh.intl.string(em.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(ta.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(p7, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: p2.m2,
                        children: (0, u.jsx)(ts.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(tu.K, {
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
                accept: p3.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (p3.includes(n.type)
                                ? n.size > n8.aI
                                    ? (0, p.P0)({ text: eh.intl.string(em.default.T8Spiu), variant: "critical" })
                                    : (0, ls.M$)(t, n).catch(p5)
                                : (0, p.P0)({ text: eh.intl.string(em.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function p7(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, h.bG)([a9.A], () => a9.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(tr.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eh.intl.string(em.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(ti.rX, {
                children: [
                    (0, u.jsx)(ti.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eh.intl.string(em.default.uQpDky),
                        icon: ie.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(ti.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eh.intl.string(em.default.AiAz8J),
                        icon: hk.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, ls.Og)(t).catch(p5));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(ti.rX, {
                children: (0, u.jsx)(ti.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eh.intl.string(em.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, ls.Y1)(t, !i) || p5();
                    },
                }),
            }),
        ],
    });
}
function p8(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, p0.Ay)(),
        { captures: c, selected: f } = a8(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eF({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eF({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, pN.Tf)(h),
        o.useEffect(() => (0, p1.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(p2.JH, te.Gt),
            children: [
                (0, u.jsx)(st, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: p2.dw,
                    children: (0, u.jsx)("div", {
                        className: p2.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(pF, {
                            applicationId: t,
                            surface: e5.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(p6, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(p4, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var p9 = n(869146),
    ge = n(187645);
let gt = [],
    gn = d()(ge.t, ge.L);
function gl(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = gt } = e;
    !(function (e, t, n) {
        let l = (0, h.yK)([pr.A], () => (0, e5.Mm)(e, pr.A.getAllFrames()), [e]),
            r = (0, pD.Fh)(l, t),
            i = (0, h.bG)([p9.A], () => p9.A.getWindowOpen(eJ.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tT.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            u = null == s ? null : (0, tT.VA)(e, s),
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
                        await tP.A.launchFrame({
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
        [pr.A],
        () =>
            (0, e5.Mm)(t, pr.A.getAllFrames())
                .filter((e) => (0, tT.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tZ.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(pv.A, { frameId: e, level: pg.A.Backstage, className: gn }, e)),
        }),
        document.body,
    );
}
function gr(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(pL, {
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
var gi = n(187097),
    ga = n(388664),
    gs = n(384739);
function gu(e) {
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
                        await (0, tE.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, ga.A)(await (0, gs.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(pL, {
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
var go = n(652227);
let gc = d()(go.qs, te.Gt);
function gd(e) {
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
            overlayWidgetSize: p = eq,
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, h.bG)([iB.A], () => null != g && null != iB.A.getSetupStartedAt(g), [g]),
        w = (0, h.bG)([iB.A], () => null != g && iB.A.isStarting(g), [g]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, e0.YY)(n ? t : null),
                i = null != l && (0, ph.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && lX.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            lX.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => lX.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tE.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(g, t, (y || w) && "frame" === f && A),
        C = (0, h.bG)(
            [eV.Ay, tD.A],
            () => {
                if (null == g) return !1;
                let e = tD.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : eV.Ay.getProject(g)?.preview_supported_surfaces?.includes(eD.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        S = (0, iD.ss)(g),
        N = "settling" === S;
    if (s?.type === "checking") return (0, u.jsx)(tt, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: gc,
            children: (0, u.jsx)(gr, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tt, { plain: !0 })
            : (0, u.jsx)(pI, { className: go.qs, framed: !0, loading: y, projectId: g });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(gc, go.Lk),
            role: "status",
            children: [
                (0, u.jsx)(e8.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eh.intl.string(em.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tt, { plain: j });
    let E = (0, eU.yf)(c, f);
    return (0, u.jsxs)(gf, {
        children: [
            (0, e5.Q5)(l) && !v
                ? (0, u.jsx)(gl, {
                      applicationId: t,
                      shownFrameId: E ? (0, tT.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(gm, { projectId: g, onResume: b })
                    : (0, u.jsx)(pF, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: A,
                          moved: "settled" === S && A,
                          isAutomod: C,
                          projectId: g,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != m
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, u.jsx)("div", {
                          className: gc,
                          children: (0, u.jsx)(pL, {
                              wide: !0,
                              title: eh.intl.string(em.default["08U+YO"]),
                              body: eh.intl.string(em.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != g
                      ? (0, u.jsx)("div", {
                            className: go.qs,
                            children: (0, u.jsx)(gu, { projectId: g, applicationId: m }),
                        })
                      : (0, u.jsx)(gi.A, { applicationId: m })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, u.jsx)(p8, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(e5.p$) })
                : null,
            "bot" === f && null != n && null != g ? (0, u.jsx)(pQ, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function gf(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == pA.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(go.RG, { [go.Lj]: n }), children: t });
}
function gm(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, pp.Pu)(t),
        (0, u.jsx)("div", {
            className: gc,
            children: (0, u.jsx)(pL, {
                wide: !0,
                title: eh.intl.string(em.default.MMWEH2),
                body: eh.intl.string(em.default.iKSu55),
                children:
                    null != n
                        ? (0, u.jsx)(b.$, {
                              size: "sm",
                              variant: "primary",
                              icon: pm.PlayIcon,
                              text: eh.intl.string(em.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var gh = n(175841),
    gp = n(156548),
    gg = n(750506),
    gx = n(867193),
    gv = n(539197),
    gb = n(977020);
function gj(e) {
    let { projectId: t } = e,
        n = (0, gv.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gv.Ie)(e);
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
        className: gb.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [gv.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(gb.hN, gb.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(gb.hN, gb.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(gb.UE, { [gb.SP]: n.shown, [gb.Vq]: n.pressed, [gb.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gy = n(417760);
function gw(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, h.bG)([iY.A], () => null != e && iY.A.isThinking(e)),
                [n, l] = o.useState(!1),
                [r, i] = o.useState(t);
            (t !== r && (i(t), t || l(!1)),
                o.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = o.useCallback(() => {
                null != e && (l(!0), (0, eg.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, ek.CU)(n),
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
              className: d()(gy.M0, gy.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(f2.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(gh.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: gy.ID, children: c }),
                  s ? (0, u.jsx)(e9.A, { children: eh.intl.string(em.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: gy.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: gy.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: gy.sp,
                      children: [
                          (0, u.jsx)(gh.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(f2.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: gy.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gy.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gy.Rb,
                                            children: eh.intl.string(em.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: gy.lC, children: f }) : null,
              ],
          });
}
function gk(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, ek.Zv)(null != n && n === l ? t : null),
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
        c = (0, tQ.Rv)(),
        d = (0, gp.cR)(i);
    o.useEffect(() => {
        a && d && null != i && (0, gp.BL)(i);
    }, [a, d, i]);
    let [f, m] = o.useState(null),
        [h, p] = o.useState(null),
        [g, x] = o.useState(null),
        v = "idle" !== s;
    o.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t8(r());
            m((t) => (t9(t, e) ? t : e));
            let t = null == h ? null : t8(h);
            (x((e) => (t9(e, t) ? e : t)), null != h && (0, gx.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, gx.C)(0));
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
            let [e] = o.useContext(gg.uY),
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
                      className: gy.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: gy.QF,
                          children: (0, u.jsx)(gw, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tZ.createPortal)(
                (0, u.jsx)(u.Fragment, {
                    children: (0, u.jsx)(e9.A, {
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
                ? (0, tZ.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gy.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(ci, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: gy.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(gj, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gA = n(621884),
    gI = n(853555),
    gC = n(11678),
    gS = n(327152);
let gN = { width: 1280, height: 720 },
    gE = new Map(),
    g_ = !1;
function gP() {
    let e = new Map();
    for (let t of new Set([...iY.A.getActivityOrderedProjectIds(), ...(0, ek.T7)()])) {
        if (!(0, gC.h)(t) || eL.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eV.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e5.Rc)(t), (0, e5.Th)(t)].find(tT.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...gE]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            gE.delete(t),
            n.unregisterLookup(),
            pE.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, gS.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        gE.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = ge.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gM(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gE.set(e, l),
                    (l.unregisterLookup = (0, gI.Ng)(e, () => (0, pi.n5)(n, t))),
                    pE.A.registerFrameTarget(t, n, pg.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gE) gM(t.element, e, t.frameId);
}
function gM(e, t, n) {
    if (pr.A.getFrame(n)?.surface.type === m.U.OVERLAY) {
        let l = e$(eV.Ay.getProject(t));
        (e.classList.remove(ge.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, gS.Pn)(n, l));
        return;
    }
    let l = tR.A.isBuilderPreviewMobile();
    e.classList.toggle(ge.L, !l);
    let r = l ? pS(tR.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, gS.Pn)(n, r ?? gN));
}
var gR = n(860658),
    gT = n(47671),
    gL = n(418842),
    gD = n(413599);
let gq = 0;
var gO = n(487887);
let gF = null;
var g$ = n(780338),
    gG = n(782603),
    gU = n(189714);
function gz(e) {
    let { projectId: t } = e,
        n = (0, gU.iI)(t),
        l = o.useRef(null),
        r = eh.intl.string(eh.t.h850Ss);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: l,
        animation: ta.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tr.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ti.rX, {
                    children: (0, u.jsx)(ti.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eh.intl.string(n ? em.default.s9rCuH : em.default["a+i/As"]),
                        action: () => (0, gU.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(tX.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? g$.BellSlashIcon : gG.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var gB = n(541940);
function gK(e) {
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
            fullBleedApp: p,
            connectBuilder: g,
            previewPanelId: x,
            previewPanelLabelledBy: v,
            content: b,
            sidebar: j,
            showsFrame: y,
            paused: w,
        } = e,
        [k, A] = o.useState(null),
        I = (0, tM.A)(l, i),
        C = I?.id ?? null;
    (!(function (e, t) {
        let n = (0, h.bG)([gD.A], () => (0, gR.x4)(gD.A.theme)),
            l = (0, h.bG)([gT.A], () => gT.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, h.cf)([sU.Ay], () => ({
                reducedMotion: sU.Ay.useReducedMotion,
                fontScale: (0, gR.U0)(),
                highContrast: sU.Ay.isHighContrastModeEnabled,
                forcedColors: sU.Ay.useForcedColors,
                underlineLinks: sU.Ay.alwaysShowLinkDecorations,
            })),
            c = ey.hH.useSetting(),
            d = (0, h.bG)([cx.A], () => cx.A.hidePersonalInformation),
            f = (0, gL.C)(),
            p = (0, h.bG)(
                [pr.A, tR.A],
                () => {
                    let e = pr.A.getFrame(t);
                    return tR.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== m.U.OVERLAY &&
                        e.applicationId === tR.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop";
                },
                [t],
            ),
            g = o.useRef(!1),
            x = o.useRef(!1),
            v = o.useRef(null),
            b = o.useCallback(() => {
                let l = (0, pi.n5)(e, t);
                if (null == l) return;
                v.current = l;
                let o = {
                    revision: ++gq,
                    baseTheme: n,
                    customTheme: (0, gR.Lq)(),
                    uiDensity: f,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: s,
                    underlineLinks: u,
                    formFactor: p,
                    hidePersonalInformation: d,
                };
                (0, h2.W)(l, "set-env", o, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, s, i, p, t, d, a, c, e, r, f, u]),
            j = o.useRef(b);
        o.useLayoutEffect(() => {
            j.current = b;
        });
        let y = o.useCallback(() => {
            g.current ||
                ((g.current = !0),
                queueMicrotask(() => {
                    ((g.current = !1), x.current || j.current());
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
                let n = (0, pi.n5)(e, t);
                null != n && n !== v.current && y();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, pi.n5)(e, t) && ((v.current = null), y());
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
    })(k, C),
        o.useEffect(() => {
            if (null != t && g) return (0, gI.Ng)(t, () => (0, pi.n5)(k, C));
        }, [t, g, k, C]));
    let S = o.useCallback(() => (0, pi.ow)(k, C), [k, C]),
        N = o.useCallback(() => (y ? (0, pi.ow)(k, C) : k), [y, k, C]),
        E = f || p,
        _ = null == c ? null : (0, u.jsx)("div", { className: gB.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(gB.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: gB.dw,
                        children: [
                            f ? _ : null,
                            (0, u.jsxs)("div", {
                                className: d()(gB.Ji, { [gB.g3]: E }),
                                "data-conjure-full-bleed-canvas": E ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: gB.qj }),
                                    p
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: gB.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: gB.q3,
                                                      children: (0, u.jsx)("div", { className: gB.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : _,
                                    (0, u.jsxs)("div", {
                                        className: gB.jN,
                                        children: [
                                            w || !g
                                                ? null
                                                : (0, u.jsx)(gk, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: N,
                                                      frameId: C,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: A,
                                                id: x,
                                                role: null == x ? void 0 : "tabpanel",
                                                "aria-labelledby": v,
                                                className: gB.fm,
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
            w || !g
                ? null
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(h7, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: S,
                              toggleRef: n,
                          }),
                          (0, u.jsx)(nL, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: S }),
                      ],
                  }),
        ],
    });
}
function gW(e) {
    var t, n, l;
    let r,
        i,
        {
            projectId: a,
            guildId: s,
            designFeedbackToggleRef: c,
            applicationId: f,
            previewApplicationId: p,
            surface: g,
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
            onCloseDebug: P,
            restoreState: M,
            previewReady: R,
            previewGate: T,
            availability: L,
            activeMode: D,
            widgetApplicationId: q,
            overlayWidgetSize: O,
            previewPaused: F = !1,
            onResumePreview: $,
        } = e;
    (0, gA.k)(k ? a : null, k ? q : null);
    let G = g.type === m.U.MAIN || (0, e5.Q5)(g);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, h.cf)([tR.A], () => ({
            mobile: tR.A.isBuilderPreviewMobile(),
            landscape: tR.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gO.aX.LANDSCAPE : gO.aX.PORTRAIT), (gF = e));
                else {
                    if (gF !== e) return;
                    ((l = gO.aX.UNHANDLED), (gF = null));
                }
                lX.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(G ? f : null);
    let U = o.useRef(null),
        [z, B] = o.useState(0);
    ((t = k ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, nq.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nq.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let K = (0, eU.yf)(L, D),
        W = "overlay" === D && L.modes.includes("overlay") ? e5.p$ : g,
        H = null != f && (0, e5.Q5)(g);
    ((n = H ? f : null),
        (l = H && K ? (0, tT.VA)(f, g) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, e5.Mm)(n)) e.id !== r.current && (0, e1.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            G && ((i.current = ++pf), (0, eT.HV)(f));
        }, [f, G]),
        o.useEffect(() => {
            if (!G) return;
            let e = i.current;
            return () => {
                e === pf && (0, eT.HV)(null);
            };
        }, [f, G]),
        o.useEffect(() => {
            if (null != a && k)
                return (
                    g_ ||
                        ((g_ = !0),
                        iY.A.addChangeListener(gP),
                        eV.Ay.addChangeListener(gP),
                        pr.A.addChangeListener(gP),
                        tR.A.addChangeListener(gP),
                        eL.A.addChangeListener(gP),
                        (0, ek.W3)(gP),
                        gP()),
                    (0, eg.y5)(a)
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
    let V = Math.max(450, z - 320),
        X = (0, tY.P)({ maxWidth: V, minWidth: 450 }),
        Y = k && (C || G);
    return (0, u.jsx)("div", {
        className: gB.cL,
        children: (0, u.jsx)("div", {
            ref: U,
            className: gB.LB,
            children: (0, u.jsx)(gK, {
                projectId: a,
                designFeedbackToggleRef: c,
                applicationId: f,
                previewApplicationId: p,
                surface: W,
                header: b,
                controlBar: j,
                solidToolbar: y,
                fullBleedApp: w,
                connectBuilder: k,
                previewPanelId: A,
                previewPanelLabelledBy: I,
                showsFrame: K,
                paused: F,
                mainClassName: null == b ? void 0 : d()(gB.ez, { [gB.zt]: C }),
                content: (0, u.jsx)(gd, {
                    applicationId: f,
                    previewApplicationId: p,
                    surface: g,
                    frameLaunchParams: x,
                    backgroundPreviewSurfaces: v,
                    previewReady: R,
                    previewGate: T,
                    availability: L,
                    activeMode: D,
                    widgetApplicationId: q,
                    overlayWidgetSize: O,
                    projectId: a,
                    paused: F,
                    onResume: $,
                    plainLoading: w,
                    renderFrameOverlay: k
                        ? (e) => (0, u.jsx)(pd, { projectId: a, applicationId: f, previewApplicationId: p, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != a && Y
                        ? (0, u.jsx)("div", {
                              className: C ? d()(gB.v7, { [gB.z4]: X, [gB.iu]: X && null != j }) : gB.LL,
                              children: (0, u.jsx)(tV.A, {
                                  sidebarType: tV.X.CallChatSidebar,
                                  maxWidth: V,
                                  capturePointer: !0,
                                  children: (0, u.jsx)("div", {
                                      className: gB.cO,
                                      children: _
                                          ? (0, u.jsx)(hZ, { projectId: a, onClose: P ?? (() => {}) }, a)
                                          : (0, u.jsxs)(u.Fragment, {
                                                children: [
                                                    (0, u.jsx)(pl.Ay, { projectId: a }),
                                                    (0, u.jsx)(gH, { projectId: a, guildId: s, onClose: S }),
                                                    (0, u.jsx)(mx, { projectId: a }),
                                                    (0, u.jsx)("div", {
                                                        className: gB.cb,
                                                        children: (0, u.jsx)(
                                                            mh,
                                                            {
                                                                projectId: a,
                                                                restoreState: M,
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
function gH(e) {
    let { projectId: t, guildId: n, onClose: l } = e,
        r = eh.intl.string(em.default.vLoFRs),
        i = eh.intl.string(em.default.JD6Oit);
    return (0, u.jsx)(tX.Ay, {
        "aria-label": r,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(mw, { projectId: t, guildId: n }),
                (0, u.jsx)(mC, { projectId: t }),
                (0, u.jsx)(gz, { projectId: t }),
                (0, u.jsx)(tX.Ay.Icon, { icon: tH.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, u.jsx)(tX.Ay.Title, { children: r }),
    });
}
var gV = n(609731),
    gX = n(788120),
    gY = n(473935);
let gZ = new Set([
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
var gJ = n(421682);
let gQ = new Set();
var g0 = n(530165),
    g1 = n(127139),
    g2 = n(167483),
    g4 = n(256616),
    g3 = n(719588),
    g5 = n(273569);
function g6(e) {
    (0, p.P0)({ text: e, variant: "critical" });
}
function g7(e) {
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
            onPinToRail: p,
            onUnpinFromRail: g,
            onCloseMenu: x,
        } = e,
        v = (0, g3.A)(t, n),
        b = (0, u9.CU)(t),
        j = (0, u9.nO)(t),
        y = (0, g0.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = o.useState(gQ),
                r = o.useRef(gQ),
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
                                        n = await (0, iW.h)(e, "/agent/external-auth/authorize-url", {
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
                                                (e = "string" == typeof r && gZ.has(r) ? r : null));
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
                                    ? (0, gJ.h)({ href: l.url, trusted: !1 })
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
        })(t, g6),
        A = (0, h.bG)([iX.A], () => iX.A.getDeclaredConnections(t), [t]),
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
    return (0, u.jsxs)(tr.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: x,
        onSelect: x,
        children: [
            f && (null != p || null != g)
                ? (0, u.jsx)(ti.rX, {
                      children:
                          m && null != g
                              ? (0, u.jsx)(ti.Dr, {
                                    id: "unpin-from-rail",
                                    label: eh.intl.string(em.default.fQk4Zq),
                                    icon: gV.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: gV.PinUprightSlashIcon },
                                    action: g,
                                })
                              : m || null == p
                                ? null
                                : (0, u.jsx)(ti.Dr, {
                                      id: "pin-to-rail",
                                      label: eh.intl.string(em.default.ACVCM1),
                                      icon: gX.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: gX.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != d
                ? (0, u.jsx)(ti.rX, {
                      children: (0, u.jsx)(ti.Dr, { id: "remix", label: eh.intl.string(em.default.SKQZHi), action: d }),
                  })
                : null,
            (0, u.jsxs)(ti.rX, {
                children: [
                    r
                        ? (0, u.jsx)(ti.Dr, {
                              id: "move",
                              label: eh.intl.string(em.default.J9OF2X),
                              action: () => (0, g5.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(ti.Dr, { id: "export", label: eh.intl.string(em.default.WsEEP7), action: i }),
                    (0, u.jsx)(ti.Dr, { id: "history", label: eh.intl.string(em.default["3hIVou"]), action: a }),
                ],
            }),
            fa.p5 || null != s
                ? (0, u.jsxs)(ti.rX, {
                      children: [
                          fa.p5
                              ? (0, u.jsx)(ti.Dr, {
                                    id: "copy-project-id",
                                    label: eh.intl.string(em.default["nm/zuU"]),
                                    icon: gY.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gY.IdIcon },
                                    action: () => (0, g1.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(ti.sL, {
                                    id: "debug",
                                    label: eh.intl.string(em.default.Mt5k9d),
                                    leftIcon: fi.BugIcon,
                                    leadingAccessory: { type: "icon", icon: fi.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
            I.length > 0
                ? (0, u.jsx)(ti.rX, {
                      children: I.map((e) =>
                          (0, u.jsx)(
                              ti.Dr,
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
                ? (0, u.jsxs)(ti.rX, {
                      children: [
                          b
                              ? (0, u.jsx)(ti.Dr, {
                                    id: "unpublish",
                                    label: eh.intl.string(em.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = eV.Ay.getProject(t);
                                        null != e && (0, g4.A)({ project: e });
                                    },
                                })
                              : null,
                          j
                              ? (0, u.jsx)(ti.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eh.intl.string(em.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = eV.Ay.getProject(t);
                                        null != e && (0, g4.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(ti.Dr, {
                              id: "delete",
                              label: eh.intl.string(eh.t.oyYWHE),
                              color: "danger",
                              action: v,
                          }),
                      ],
                  })
                : null,
            null != y
                ? (0, u.jsx)(ti.rX, {
                      children: (0, u.jsx)(ti.Dr, {
                          id: "unpublish-from-server",
                          label: eh.intl.string(em.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = eV.Ay.getProject(t);
                              null != e && (0, g2.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function g8(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ta.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(g7, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(C.A.Icon, {
                ref: t,
                icon: ue.MoreHorizontalIcon,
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
var g9 = n(31300),
    xe = n(646270),
    xt = n(831453),
    xn = n(358618),
    xl = n(80291),
    xr = n(152916),
    xi = n(533835),
    xa = n(65051),
    xs = n(51906),
    xu = n(851767),
    xo = n(555755),
    xc = n(150981),
    xd = n(113494),
    xf = n(86147),
    xm = n(729475),
    xh = n(12470),
    xp = n(811893),
    xg = n(387758),
    xx = n(715482),
    xv = n(429582),
    xb = n(475815);
function xj(e) {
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
            let n = (0, gp.cR)(e?.id ?? null),
                l = (0, ek.Zv)(t),
                r = (0, h.bG)(
                    [p9.A, pr.A],
                    () => null != e && p9.A.getWindowOpen(eJ.MLl.ACTIVITY_POPOUT) && pr.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tT.x1)(e) || r || l) return null;
            let i = (0, gp.fl)(e.id);
            return null != i && (0, xb.Ub)(i) ? { active: n, toggle: () => (0, gp.U8)(e.id) } : null;
        })(a, t),
        f = n ? pm.PlayIcon : xd.PauseIcon,
        m = d?.active === !0 ? xf.FullscreenExitIcon : xm.FullscreenEnterIcon,
        p = o ? xh.WindowReturnIcon : xp.WindowLaunchIcon,
        g = eh.intl.string(em.default.WjdaFw),
        x = (0, gI.UJ)(t),
        v = null != x ? (0, xv.FO)(x) : null;
    return (0, u.jsx)(tr.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, u.jsxs)(ti.rX, {
            children: [
                (0, u.jsx)(ti.Dr, {
                    id: "toggle-pause",
                    icon: f,
                    leadingAccessory: { type: "icon", icon: f },
                    label: eh.intl.string(n ? em.default.ZKd2Cw : em.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != d
                    ? (0, u.jsx)(ti.Dr, {
                          id: "toggle-fullscreen",
                          icon: m,
                          leadingAccessory: { type: "icon", icon: m },
                          label: eh.intl.string(d.active ? eh.t.Z7MyNB : eh.t.OIDkcp),
                          action: d.toggle,
                      })
                    : null,
                null != s
                    ? (0, u.jsx)(ti.Dr, {
                          id: "toggle-popout",
                          icon: p,
                          leadingAccessory: { type: "icon", icon: p },
                          label: eh.intl.string(o ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                          subtext: i && !o ? g : void 0,
                          disabled: i && !o,
                          action: s,
                      })
                    : null,
                null != v
                    ? (0, u.jsx)(ti.Dr, {
                          id: "open-devtools",
                          icon: xg.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: xg.AngleBracketsIcon },
                          label: eh.intl.string(em.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function xy(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ta.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ta.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xj, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, u.jsx)(tX.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nX.ChevronSmallDownIcon : xx.ChevronLargeDownIcon,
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
var xw = n(705609);
function xk(e) {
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
function xA(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(tX.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function xI(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        p,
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
            activeTarget: P,
            onCloseApp: M,
            onAdd: R,
            widgetRefreshApplicationId: T,
            previewPaused: L,
            onTogglePreviewPaused: D,
            onTogglePopout: q,
            poppedOut: O,
            agentDrivingPreview: F,
            previewControlsBlocked: $,
            blockedPreviewControlLabel: G,
            previewPanelId: U,
            editToggle: z,
            solid: B = !1,
            hidePinnedAppOpen: K = !1,
            animateEntrance: W = !1,
        } = e,
        {
            previewTargetOptions: H,
            handleSelectPreviewTarget: V,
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
        } = E,
        ei = "frame" === _,
        ea = (0, A.A)(X?.id),
        { pending: es, refresh: eo } = (0, xl.A)(T),
        ec = eu(N.id) && !L,
        ed =
            ((n = (0, xi.A)(N)),
            (l = (0, u4.fL)(N)),
            (r = N?.application_id ?? null),
            (i = N?.id ?? null),
            (s = null != (a = P?.mode === "frame" && P.surface === m.U.APP_CHANNEL ? P : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (p = (0, h.bG)(
                [ri.A, eH.A, lc.default, ra.A, tD.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tD.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(ri.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === eJ.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    eH.A.can(eJ.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, rr.m1)(e, lc.default, ra.A) === (0, xa.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, xa.A)(f);
                        return t.find((t) => (0, rr.m1)(t, lc.default, ra.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, s, l, r, i, c, f],
            )),
            (v = P?.mode === "widget"),
            o.useMemo(
                () =>
                    n
                        ? v
                            ? { type: "profile" }
                            : null != l && null != p
                              ? { type: "app_channel", guildId: l, channelId: p }
                              : null
                        : null,
                [n, v, l, p],
            )),
        ef =
            ((t = P?.mode === "widget"),
            (j = (0, xi.A)(N)),
            (y = (0, h.bG)([e4.default], () => e4.default.getId())),
            (w = t && ("guild" === N.install_scope || N.owner_user_id === y)),
            (k = j && N.supported_surfaces?.includes(eD.q7.PROFILE_WIDGET) === !0),
            (I = (0, h.bG)(
                [eV.Ay, t_.A],
                () =>
                    "user" === N.install_scope &&
                    (eV.Ay.getIntegrationStatus(N.id) ?? t_.A.getIntegrationStatus(N.id))
                        ?.owner_authorization_revoked === !0,
                [N.id, N.install_scope],
            )),
            (C = w && k && !I),
            o.useEffect(() => {
                C && (0, xs.yO)((0, sP.eO)(y));
            }, [C, y]),
            (S = (0, h.bG)(
                [xu.A],
                () => {
                    if (!C) return !1;
                    let e = xu.A.getUserProfile(y);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, u_.E)(e, N.application_id));
                },
                [C, y, N.application_id],
            )),
            t ? (w && !C ? "publish_first" : j && null != S ? (S ? "add" : "open") : null) : null),
        ep = o.useCallback(
            () =>
                (0, dq.D5)({
                    type: "profile_widget",
                    guildId: "guild" === N.install_scope ? (N.guild_id ?? void 0) : void 0,
                    applicationId: N.application_id,
                }),
            [N.application_id, N.guild_id, N.install_scope],
        ),
        eg = (0, xo.A)(N, ep, xc.A),
        ex = ei ? (0, xr.A)(X) : null,
        ev = (0, h.bG)([tF.A], () => tF.A.isPinned(N.id), [N.id]),
        eb = ei && (0, tG._)(N, !0),
        ej = eh.intl.string(em.default.B6hJQC),
        ey = null;
    if ("publish_first" === ef) {
        let e = eh.intl.string(em.default.kDnsfQ);
        ey = (0, u.jsx)(ts.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, u.jsx)(b.$, {
                variant: "primary",
                size: "sm",
                text: ej,
                "aria-label": `${ej}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ef
            ? (ey = (0, u.jsx)(b.$, {
                  variant: "primary",
                  size: "sm",
                  text: ej,
                  loading: eg.adding,
                  disabled: eg.disabled,
                  onClick: eg.add,
              }))
            : "open" === ef
              ? (ey = (0, u.jsx)(b.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eh.intl.string(em.default["+W6q0F"]),
                    onClick: ep,
                }))
              : ed?.type === "app_channel"
                ? (ey = (0, u.jsx)(b.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eh.intl.string(em.default.BNaTA3),
                      onClick: () => (0, dq.D5)(ed),
                  }))
                : eb &&
                  (ev
                      ? K ||
                        (ey = (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.g9lhyb),
                            onClick: () => (0, tU.gD)(N.id),
                        }))
                      : (ey = (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            icon: gX.PinUprightIcon,
                            text: eh.intl.string(em.default.srLfk0),
                            onClick: () => (0, tU.x9)(N.id, N.name),
                        })));
    let ew = null;
    "widget" === _
        ? null != T &&
          (ew = (0, u.jsx)(xA, {
              icon: g.RefreshIcon,
              label: eh.intl.string(em.default["/nOi5n"]),
              disabled: es,
              onClick: eo,
          }))
        : (0, tT.x1)(Y) &&
          (ew = (0, u.jsx)(xA, {
              icon: g.RefreshIcon,
              label: eh.intl.string(em.default.FZIHQN),
              disabled: Z,
              onClick: J,
          }));
    let ek = G(ee),
        eA = G(el),
        eI =
            null != z || null != ew || ei || ea
                ? (0, u.jsxs)("div", {
                      className: B ? xw.RL : xw.Io,
                      children: [
                          z,
                          ei
                              ? (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(xA, {
                                            icon: Q ? g9.ScreenIcon : xe.MobilePhoneIcon,
                                            label: ek,
                                            disabled: $,
                                            onClick: et,
                                        }),
                                        Q
                                            ? (0, u.jsx)(tX.Ay.Icon, {
                                                  icon: xt.RotateIcon,
                                                  tooltip: eA,
                                                  "aria-label": eA,
                                                  role: "switch",
                                                  "aria-checked": en,
                                                  selected: en,
                                                  disabled: $,
                                                  onClick: er,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          ew,
                          null != ex
                              ? (0, u.jsx)(xA, {
                                    icon: ex.muted ? xn.VoiceXIcon : td.VoiceNormalIcon,
                                    label: ex.label,
                                    onClick: ex.toggle,
                                })
                              : null,
                          ea
                              ? (0, u.jsx)(xA, {
                                    icon: x.DoorExitIcon,
                                    label: eh.intl.string(em.default["/TlGcK"]),
                                    onClick: M,
                                })
                              : null,
                          ei
                              ? (0, u.jsx)(xy, {
                                    projectId: N.id,
                                    previewPaused: L,
                                    pauseDisabled: !L && F,
                                    onTogglePreviewPaused: D,
                                    drawing: ec,
                                    fullscreenFrame: L ? null : X,
                                    onTogglePopout: q,
                                    poppedOut: O,
                                    smallChevron: B,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": W ? "" : void 0,
        className: d()(xw.M0, { [xw.fR]: B, [tK.CI]: W }),
        onFocus: B ? xk : void 0,
        children: [
            (0, u.jsx)(tC, {
                targets: H,
                activeTarget: P,
                projectName: N.name,
                onSelect: V,
                onAdd: R,
                panelId: U,
                solid: B,
            }),
            (0, u.jsxs)("div", { className: xw.o1, children: [B ? null : ey, eI, B ? ey : null] }),
        ],
    });
}
function xC(e) {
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
        h = c ? xh.WindowReturnIcon : xp.WindowLaunchIcon;
    return (0, u.jsx)(ta.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: ta.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(tr.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eh.intl.string(eh.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    null != s || null != d
                        ? (0, u.jsxs)(ti.rX, {
                              children: [
                                  null != s
                                      ? (0, u.jsx)(ti.Dr, {
                                            id: "toggle-popout",
                                            label: eh.intl.string(c ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                                            icon: h,
                                            leadingAccessory: { type: "icon", icon: h },
                                            action: s,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(ti.Dr, {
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
                        ? (0, u.jsxs)(ti.rX, {
                              children: [
                                  null != i
                                      ? (0, u.jsx)(ti.Dr, {
                                            id: "edit-app",
                                            label: eh.intl.string(em.default.jMMrDM),
                                            icon: oa.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: oa.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != a
                                      ? (0, u.jsx)(ti.Dr, {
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
                    (0, u.jsx)(ti.rX, {
                        children: n
                            ? (0, u.jsx)(ti.Dr, {
                                  id: "unpin",
                                  label: eh.intl.string(em.default.fQk4Zq),
                                  icon: gV.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: gV.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(ti.Dr, {
                                  id: "pin",
                                  label: eh.intl.string(em.default.ACVCM1),
                                  icon: gX.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: gX.PinUprightIcon },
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
                icon: ue.MoreHorizontalIcon,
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
var xS = n(134431),
    xN = n(962998),
    xE = n(984782),
    x_ = n(204857),
    xP = n(550048),
    xM = n(278416),
    xR = n(456106),
    xT = n(995273),
    xL = n(47031),
    xD = n(78921),
    xq = n(98329);
let xO = {
        ...xD.P,
        name: xM.TagIcon,
        description: ml.CircleInformationIcon,
        icon: oR.ImageIcon,
        cover: xR.ImageTextIcon,
        permission: ug.ShieldIcon,
    },
    xF = [
        { group: "added", label: () => eh.intl.string(em.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eh.intl.string(em.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eh.intl.string(em.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eh.intl.string(em.default.TK2mQq), color: "text-feedback-warning" },
    ];
function x$(e) {
    let { change: t } = e,
        n = xO[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: xq.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xq.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: xq.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: xq.qn,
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
        className: xq.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xq.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? xq.Ep : xq.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: xq.qn,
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
function xG(e) {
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
        m = (0, eY.Ay)(d, f),
        {
            changes: h,
            summaryItems: p,
            summaryLoading: g,
            pendingBotPermissions: x,
            viewPlacement: v,
            appChannelsLimitCaption: b,
            removedAppChannelIds: j,
        } = (0, xS._k)(d),
        y = (0, xP.Ay)(d, m?.status ?? null, v, j),
        A = p.length > 0 || g,
        I = y.changed || p.length > 0 || h.some((e) => "cant_add" !== e.group),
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
            (0, x_.rJ)(t, {
                pendingBotPermissions: x,
                viewPlacement: y.viewPlacement,
                removedAppChannelIds: j,
                renames: y.renames,
            }));
    }
    return (0, u.jsxs)("div", {
        ref: c,
        className: xq.SW,
        role: "region",
        "aria-labelledby": C,
        onMouseEnter: l,
        onMouseLeave: r,
        onFocusCapture: i,
        onBlurCapture: a,
        onKeyDown: s,
        children: [
            (0, u.jsxs)("div", {
                className: xq.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: xq.wx,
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
                              className: xq.TN,
                              children: [
                                  A
                                      ? (0, u.jsxs)("section", {
                                            className: xq.Os,
                                            "aria-labelledby": S,
                                            children: [
                                                (0, u.jsx)(k.E, {
                                                    id: S,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eh.intl.string(em.default.wwaNfN),
                                                }),
                                                p.length > 0
                                                    ? (0, u.jsx)("ul", {
                                                          className: xq.QW,
                                                          children: p.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: xq.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: xq.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: xq.g5,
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
                                                          className: xq.rD,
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
                                  xF.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = h.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${C}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: xq.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: xq.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? y.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: xq.nM,
                                                                        onKeyDown: _,
                                                                        children: (0, u.jsx)(xL.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(x$, { change: e }, e.key);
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
                              className: xq.Os,
                              "aria-labelledby": `${C}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${C}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eh.intl.string(em.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: xq.Ge,
                                      children: y.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: xq.nM,
                                                  onKeyDown: _,
                                                  children: [
                                                      (0, u.jsx)(xL.A, { ...n }),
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
                      className: xq.qr,
                      children: (0, u.jsx)("div", {
                          className: xq.Ub,
                          children: (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: eh.intl.formatToPlainString(em.default.NuKw7I, { time: (0, xT.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let xU = (0, n(196765).v)(() => ({ request: null })),
    xz = new Map();
function xB(e) {
    xU.setState({ request: e });
}
function xK(e) {
    xU.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function xW(e) {
    return xU.getState().request?.projectId === e;
}
function xH(e) {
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
                    xz.set(t, (xz.get(t) ?? 0) + 1),
                    () => {
                        let e = (xz.get(t) ?? 1) - 1;
                        e > 0 ? xz.set(t, e) : (xz.delete(t), xW(t) && xK(t));
                    }
                ),
                [t],
            ),
            xU((e) => (e.request?.projectId === t ? e.request : null))),
        h = o.useCallback(() => {
            xK(t);
        }, [t]);
    return (0, u.jsx)(ta.Y, {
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
                : ((0, tJ.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || h();
        },
        renderPopout: () =>
            null == m
                ? null
                : (0, u.jsx)(xG, {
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
var xV = n(323140);
let xX = "input:not([disabled]), textarea:not([disabled])";
function xY() {
    return (0, u.jsx)(e8.y, { type: e8.t.SPINNING_CIRCLE_SIMPLE, className: xV.Hv, itemClassName: xV.C5 });
}
function xZ(e) {
    var t;
    let { project: n, button: l } = e,
        { publishOptions: r, publish: i, state: a, variant: s, text: c, hint: f } = l,
        m = (0, uH.A)(n.id, i, r),
        p = i?.status?.safetyHold === !0,
        g = i?.isUpdate === !0 && !p,
        x = (function (e, t, n) {
            let { changes: l, listed: r, summaryItems: i } = (0, xS._k)(e),
                { changed: a } = (0, xP.Bl)(e);
            return r && (a || i.length > 0 || l.some((e) => "cant_add" !== e.group))
                ? "primary"
                : n && !(0, eY.t8)(e)
                  ? "secondary"
                  : t;
        })(n.id, s, g),
        v = (0, xP.Bl)(n.id),
        j = (0, x_.r0)(n.id),
        y = ((t = n.id), xU((e) => e.request?.projectId === t)),
        w = (0, g0.UC)(n.id),
        k = i?.guildId ?? null,
        A = (0, h.bG)([sM.A, xu.A], () => (0, rX.AS)(n, k), [n, k]),
        I = o.useRef(null),
        C = o.useRef(null),
        S = o.useRef(!1),
        N = o.useRef(!1),
        E = o.useRef(!1),
        _ = o.useRef(null),
        P = o.useRef(null),
        M = j || "publishing" === a,
        R = null != i && !i.disabled && !M && !p && (0, xS.SB)(i.status) && !(0, xE.Qg)(n.install_scope, i.status, A),
        T = f ?? ("up_to_date" !== a || R ? null : eh.intl.string(em.default.fkonYz)),
        L = null != i && ("guild" === n.install_scope || "primary" === s || "primary" === x || M || y || p),
        [D] = o.useState(L),
        q = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                null != P.current && (clearTimeout(P.current), (P.current = null)));
        }, []),
        O = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                !xW(n.id) ||
                    S.current ||
                    N.current ||
                    C.current?.contains(document.activeElement) === !0 ||
                    (null != P.current && clearTimeout(P.current),
                    (P.current = setTimeout(() => {
                        ((P.current = null),
                            S.current || N.current || C.current?.contains(document.activeElement) === !0 || xK(n.id));
                    }, 150))));
        }, [n.id]),
        F = o.useCallback(() => {
            null != P.current && (clearTimeout(P.current), (P.current = null));
        }, []),
        $ = o.useCallback(() => {
            ((N.current = !0), F());
        }, [F]),
        G = o.useCallback(() => {
            ((N.current = !1), O());
        }, [O]),
        U = o.useCallback(
            (e) => {
                let t = e.relatedTarget;
                ((0, tJ.vq)(t, Node) && (C.current?.contains(t) === !0 || I.current?.contains(t))) ||
                    S.current ||
                    N.current ||
                    O();
            },
            [O],
        ),
        z = o.useCallback(() => {
            let e = C.current?.contains(document.activeElement) === !0;
            (q(), (N.current = !1), xK(n.id), e && ((E.current = !0), I.current?.focus(), (E.current = !1)));
        }, [q, n.id]),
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
            R || (q(), (N.current = !1), xK(n.id));
        }, [R, q, n.id]),
        o.useEffect(() => {
            !y && ((N.current = !1), v.blocked && (0, xP.KP)(n.id));
        }, [y, v.blocked, n.id]),
        o.useEffect(() => q, [q]),
        !L)
    )
        return null;
    function K() {
        null == i || i.disabled || M || p || ((0, xN.dx)(n.id), R && (0, xS.ms)(n.id));
    }
    function W(e) {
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
            (K(), F(), xW(n.id) || xB({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
    }
    function H(e) {
        if (!xW(n.id)) return;
        let t = e.relatedTarget;
        ((0, tJ.vq)(t, Node) && C.current?.contains(t) === !0) || S.current || N.current || xK(n.id);
    }
    function V(e) {
        if (xW(n.id)) {
            if ("Escape" === e.key) {
                (e.preventDefault(), q(), xK(n.id));
                return;
            }
            if ("ArrowDown" === e.key) {
                let t = C.current?.querySelector(xX);
                null != t && (e.preventDefault(), F(), t.focus());
            }
        }
    }
    function X() {
        if (v.blocked) {
            if (R && y) {
                let e =
                    C.current?.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]') ??
                    C.current?.querySelector(xX);
                e?.focus();
                return;
            }
            (0, xP.KP)(n.id);
        }
        (q(), (N.current = !1), xK(n.id), m("header"));
    }
    return (0, u.jsx)("div", {
        "data-conjure-entrance": !0,
        className: d()(xV.As, { [tK.CI]: !D }),
        onMouseEnter: function () {
            ((S.current = !0),
                K(),
                !R ||
                    (F(),
                    xW(n.id) ||
                        (null != _.current && clearTimeout(_.current),
                        (_.current = setTimeout(() => {
                            ((_.current = null),
                                xW(n.id) || xB({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
                        }, 250)))));
        },
        onMouseLeave: function () {
            ((S.current = !1), O());
        },
        onContextMenu:
            null == w
                ? void 0
                : (e) => {
                      (0, n6.jA)(e, () =>
                          (0, u.jsx)(tr.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eh.intl.string(eh.t.ogxXGq),
                              onClose: n6.Z_,
                              onSelect: n6.Z_,
                              children: (0, u.jsx)(ti.Dr, {
                                  id: "unpublish-from-server",
                                  label: eh.intl.string(em.default.mS61Dm),
                                  color: "danger",
                                  action: () => (0, g2.A)({ project: n, target: w, action: "remove" }),
                              }),
                          }),
                      );
                  },
        children: (0, u.jsx)(xH, {
            projectId: n.id,
            buttonRef: I,
            popoutRef: C,
            onPopoutMouseEnter: $,
            onPopoutMouseLeave: G,
            onPopoutFocusCapture: F,
            onPopoutBlurCapture: U,
            onPopoutKeyDown: B,
            onPopoutEscape: z,
            children: (e) =>
                (0, u.jsx)(ts.m, {
                    text: e ? null : T,
                    targetElementRef: I,
                    children: (0, u.jsx)(b.$, {
                        buttonRef: I,
                        size: "sm",
                        variant: M ? "primary" : x,
                        icon: M ? xY : void 0,
                        text:
                            j && "publishing" !== a
                                ? eh.intl.string(em.default.Rhx0rn)
                                : "secondary" !== s || p
                                  ? c
                                  : eh.intl.string(em.default["120EFN"]),
                        "aria-expanded": !!e || void 0,
                        "aria-busy": !!M || void 0,
                        "aria-disabled": !!M || void 0,
                        onFocus: W,
                        onBlur: H,
                        onKeyDown: V,
                        onClick: M ? void 0 : X,
                    }),
                }),
        }),
    });
}
var xJ = n(631417);
function xQ(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: a = !1 } = e,
        s = eh.intl.string(em.default.FzfmQ8);
    return (0, u.jsx)(C.A, {
        hideSearch: !0,
        toolbar: n,
        className: xJ.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: xJ.QF,
            children: [
                null == r
                    ? (0, u.jsx)(oa.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nu.A.colors.ICON_STRONG,
                          className: xJ.Kk,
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
                        ? (0, u.jsx)(ts.m, {
                              asContainer: !0,
                              text: s,
                              position: "bottom",
                              children: (0, u.jsx)(tl.D, {
                                  className: xJ.FF,
                                  onClick: i,
                                  "aria-label": s,
                                  children: (0, u.jsx)(re.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(re.A, { project: r, size: "title", className: xJ.VJ })
                    : null,
                (0, u.jsx)(C.A.Title, { className: xJ.Qw, wrapperClassName: xJ.DD, children: t }),
                a
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: xJ.qY,
                          children: [
                              (0, u.jsx)(rj.PencilIcon, {
                                  size: "xxs",
                                  color: nu.A.colors.ICON_SUBTLE,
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
function x0(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        N = "pinned" === c,
        [E, _] = o.useState(!1),
        P = N && !E,
        M = o.useContext(eP.A),
        [R] = o.useState(() => (null != M ? eR.A.getProjectView(M) : null)),
        [D, O] = o.useState(!N && (R?.chatOpen ?? !0)),
        [F, $] = o.useState(!N && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != M && (0, eM.g7)(M, { chatOpen: D, debugOpen: F });
    }, [M, D, F]);
    let G = o.useCallback(
            (e) => {
                null != M && (0, eM.g7)(M, { previewSelection: e });
            },
            [M],
        ),
        U = ew(),
        z = eI("ConjureSelectedProjectScreen"),
        B = o.useCallback(() => O(!0), []),
        K = o.useCallback(() => {
            ($(!1), O(!0));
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
                                (0, eE.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, p.P0)({
                                                        text: eh.intl.formatToPlainString(em.default.Z4n6LX, {
                                                            title: (0, eN.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, e_.c)(o, r);
                                                null != e && (0, p.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, p.P0)({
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
        })(r, K),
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
                    [eV.Ay, t_.A],
                    () => (null == l ? null : (eV.Ay.getIntegrationStatus(l) ?? t_.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, e0.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                m = a?.bot_permissions_changed === !0,
                p = (0, eU.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: d,
                    integrationInstalled: a?.integration_installed ?? null,
                    botPermissionsChanged: m,
                });
            o.useEffect(() => {
                p &&
                    !c &&
                    null != s &&
                    (async function (e) {
                        try {
                            await (0, e0.TA)(e);
                        } catch {}
                    })(s);
            }, [m, c, p, s]);
            let g = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tE.CG)(l)?.catch(() => (0, tE.U1)(l, e.signal)) ?? (0, tE.U1)(l, e.signal));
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
        es = (0, h.bG)([tD.A], () => (null == V ? null : tD.A.getPublishStatus(V)), [V]),
        ev = (0, h.bG)([tL.A], () => (null == V ? null : tL.A.getPublishStatus(V)), [V]),
        eb = (0, tq.YF)(es, ev, r, X),
        { showControls: ey, onPreviewShown: eA } = (0, tN.Sr)(r, X, eb),
        eq = es?.previewAppChannels ?? X?.preview_app_channels ?? ev?.previewAppChannels,
        eO = eb?.views?.views,
        eF = eb?.publishState ?? null,
        ez = (0, f.zy)().state?.conjureEntryPoint,
        eB = (0, h.bG)(
            [eg.Ay],
            () => {
                if (null == V) return !1;
                let e = eg.Ay.getConnState(V);
                return "failed" === e || "closed" === e;
            },
            [V],
        ),
        eK = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, h.cf)(
                [tD.A],
                () => {
                    let t = null == e ? null : tD.A.getPublishStatus(e);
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
        e8 = (0, ex.A)(V),
        {
            availability: e9,
            activeMode: te,
            setMode: tt,
            frameSurface: tn,
            frameSurfaceOptions: tl,
            setFrameSurface: tr,
            appChannel: ti,
            setAppChannel: ta,
            view: ts,
            setView: tu,
            frameLaunchParams: to,
            widgetApplicationId: tc,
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
                    previewAppChannels: d = e6,
                    previewViews: f = e7,
                    initialSelection: p,
                    onSelectionChange: g,
                } = e,
                [x, v] = o.useState(p?.mode ?? null),
                [b, j] = o.useState(p?.frameSurface ?? null),
                [y, w] = o.useState(p?.appChannel ?? null),
                [k, A] = o.useState(p?.view ?? null),
                [I, C] = o.useState(t);
            I !== t &&
                (C(t),
                null != I &&
                    (v(p?.mode ?? null), j(p?.frameSurface ?? null), w(p?.appChannel ?? null), A(p?.view ?? null)));
            let S = o.useRef(g);
            (o.useLayoutEffect(() => {
                S.current = g;
            }),
                o.useEffect(() => {
                    S.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, h.bG)([e4.default], () => e4.default.getId()),
                { applicationWidgetConfig: _ } = (0, eQ.A)(E, N ?? void 0),
                P = _?.surfaces,
                M = (0, eU.yZ)(P),
                R = null != N && (u ? M.hasMainCard : M.hasAny),
                { data: T } = (0, e0.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: q } = (0, e0.YY)(t ?? void 0),
                O = l || (0, e2.X)(D),
                F = null != t && q && null == D,
                $ = (0, eU.P5)(r, {
                    legacy: { hasFrame: O, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                G = f.length > 0,
                U = (0, eU.Xm)({
                    installScope: i,
                    ...$,
                    hasFrame: $.hasFrame || G,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                z = o.useMemo(() => (0, e3.ku)(r, f), [r, f]),
                {
                    frameSurface: B,
                    view: K,
                    appChannel: W,
                } = (0, e3.hv)({ frameSurface: b, appChannel: y, view: k }, z, d, f),
                H = K?.id ?? W,
                V = o.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                o.useEffect(() => {
                    null != t && (0, e5.sY)(t, B, H);
                }, [t, B, H]),
                o.useEffect(() => {
                    if (null == t) return;
                    let e = G
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = z.map(e3.BR),
                        l = !G && (0 === e.length || z.includes(m.U.MAIN));
                    for (let r of (0, e5.Mm)(t)) {
                        let t = (0, e5._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === m.U.APP_CHANNEL ? l : !G) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e1.r)(r.id);
                    }
                }, [t, G, f, d, z]),
                {
                    availability: U,
                    isResolving: F,
                    activeMode: F ? null : (0, eU.Qs)(x, U),
                    setMode: v,
                    frameSurface: B,
                    frameSurfaceOptions: z,
                    setFrameSurface: j,
                    appChannel: W,
                    setAppChannel: w,
                    view: K,
                    setView: A,
                    frameLaunchParams: V,
                    widgetApplicationId: N,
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
            supportsOverlay: r?.preview_supported_surfaces?.includes(eD.q7.OVERLAY) === !0,
            previewAppChannels: eq,
            previewViews: eO,
            initialSelection: R?.previewSelection,
            onSelectionChange: G,
        }),
        td = e$(r);
    ((0, eG.x)(V, (e) => {
        e9.modes.includes(e) && tt(e);
    }),
        ej(V, () => {
            (O(!0), $(!0));
        }));
    let tf = e9.modes.includes("frame"),
        tm = (0, h.bG)([eL.A], () => eL.A.isPaused(V), [V]),
        th = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: a,
                    previewViews: s,
                    frameLaunchParams: u,
                    setMode: c,
                    setFrameSurface: d,
                    setAppChannel: f,
                    setView: p,
                } = e,
                g = o.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return e.flatMap((e) =>
                                "frame" === e && l.length > 0
                                    ? l.map((t) => ({
                                          mode: e,
                                          surface: m.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === m.U.APP_CHANNEL && n.length > 1
                                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                                : [{ mode: e, surface: t }],
                                        )
                                      : [{ mode: e }],
                            );
                        })(n, i, a, s),
                    [n, i, a, s],
                ),
                x = o.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (d(e.surface), null != e.appChannel && f?.(e.appChannel), null != e.view && p?.(e.view.id)),
                            c(e.mode));
                    },
                    [f, d, c, p],
                ),
                v = (0, h.bG)([tR.A], () => tR.A.isBuilderPreviewMobile()),
                b = eh.intl.string(v ? em.default.tKGF0Q : em.default.peqEOY),
                j = o.useCallback(() => (0, eT.GG)(!v), [v]),
                y = (0, h.bG)([tR.A], () => tR.A.isBuilderPreviewLandscape()),
                w = eh.intl.string(y ? em.default.tunI2l : em.default.DoNdjA),
                k = o.useCallback(() => (0, eT.Lw)(!y), [y]),
                A = (0, e5.jS)(t),
                I = u?.customId,
                C = o.useMemo(() => (0, e5.Op)(A, r, I), [A, r, I]),
                S = o.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === I ? [] : [(0, e5.Op)(A, e.surface, t)];
                        }),
                    [g, A, I],
                ),
                N = (0, tM.A)(t?.preview_application_id ?? null, C),
                E = (0, tM.A)(t?.preview_application_id ?? null, e5.p$),
                _ = "overlay" === l ? E : N,
                P = (0, tT.x1)(_) && _.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != _ && !P)
                        for (let e of "overlay" === l ? [_] : (0, e5.Mm)(_.applicationId))
                            (0, tT.x1)(e) && !e.data.proxyTicketRefreshing && tP.A.refreshProxyTicket(e.id);
                }, [l, _, P]);
            return {
                previewTargetOptions: g,
                handleSelectPreviewTarget: x,
                mobilePreview: v,
                mobilePreviewLabel: b,
                handleToggleMobilePreview: j,
                landscapePreview: y,
                rotatePreviewLabel: w,
                handleRotatePreview: k,
                previewSurface: C,
                backgroundPreviewSurfaces: S,
                previewFrame: N,
                refreshFrame: _,
                isRefreshing: P,
                handleRefresh: M,
            };
        })({
            project: r,
            modes: e9.modes,
            activeMode: te,
            frameSurface: tn,
            frameSurfaceOptions: tl,
            previewAppChannels: eq,
            previewViews: eO,
            frameLaunchParams: to,
            setMode: tt,
            setFrameSurface: tr,
            setAppChannel: ta,
            setView: tu,
        }),
        { previewSurface: tp, backgroundPreviewSurfaces: tg, previewFrame: tx } = th,
        tv = (0, A.A)(tx?.id),
        tb = (0, I.A)(tx),
        tj = tf && !tm,
        ty = eu(V),
        tw = tb.isPoppedOut ? em.default.pmkK8i : tm ? em.default.Yet11p : null,
        tk = null != tw;
    function tI(e) {
        return null == tw ? e : eh.intl.formatToPlainString(tw, { label: e });
    }
    let tC = o.useCallback(() => O(!1), []),
        tH = o.useCallback(() => {
            (_(!0), O(!0));
        }, []);
    o.useEffect(() => {
        if (N) return (0, t$._9)(V, tH);
    }, [N, V, tH]);
    let tV = o.useCallback(() => {
            (null != V && er(V),
                th.mobilePreview && th.handleToggleMobilePreview(),
                e9.modes.includes("frame") &&
                    (tt("frame"), tn !== m.U.APP_CHANNEL && tl.includes(m.U.APP_CHANNEL) && tr(m.U.APP_CHANNEL)),
                _(!1),
                O(!1),
                $(!1));
        }, [V, th, e9.modes, tt, tn, tl, tr]),
        tX = (0, h.bG)([tF.A], () => tF.A.isPinned(V), [V]),
        tY = (0, tG._)(r, tf),
        tZ = o.useCallback(() => {
            null != r && (0, tU.x9)(r.id, r.name);
        }, [r]),
        tJ = o.useCallback(() => {
            null != r && (0, tU.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: tQ,
            designFeedbackToggleRef: t0,
            agentDrivingPreview: t1,
            designFeedbackLabel: t2,
            handleToggleDesignFeedback: t4,
        } = (function (e, t, n) {
            let { active: l } = q(e);
            o.useEffect(() => {
                null != e && l && !t && L(e);
            }, [e, l, t]);
            let r = o.useRef(null),
                i = (0, ek.Zv)(e),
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
        })(V, tj && (!tb.isPoppedOut || ty), K),
        [t3] = o.useState(() => S.isPlatformEmbedded && (0, tS.qM)());
    o.useEffect(() => {
        null != V && ty && !tj && er(V);
    }, [V, ty, tj]);
    let t5 = o.useCallback(() => {
            null != V &&
                (K(),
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
        }, [V, K]),
        t6 = o.useCallback(
            (e) => {
                null != V && (K(), (0, ep.MP)(V, e));
            },
            [V, K],
        ),
        t7 = o.useCallback(() => {
            null != V && el(V);
        }, [V]),
        t8 =
            tk && !ty
                ? tI(eh.intl.string(em.default["XWU+XF"]))
                : eh.intl.string(ty ? em.default.tuQ5f3 : t1 ? em.default.agwlrD : em.default["XWU+XF"]),
        t9 = tk ? tI(eh.intl.string(em.default["cl/Jyl"])) : t2,
        ne = o.useCallback(() => {
            $((e) => !e && (O(!0), !0));
        }, []),
        nt = o.useCallback(() => $(!1), []),
        nn = o.useCallback(() => {
            null != V && (0, eT._j)(V);
        }, [V]),
        nl = o.useCallback(() => {
            null != V && (tm ? (0, eT._j)(V) : (0, eT.di)(V, tx?.id));
        }, [V, tm, tx?.id]),
        nr = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tx?.id), (0, eg.Bn)(e), (0, e1.r)(t), (0, eT.rO)(e)), a());
        }, [r, tx?.id, a]),
        ni =
            ((t = (0, ef.z)(r)),
            (n = o.useCallback(
                (e) => {
                    if (null == r) return;
                    let t = r.id,
                        n = (0, ed.vt)(e);
                    null != n
                        ? (0, p.P0)({ text: n, variant: "critical" })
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
                                      (0, p.P0)({ text: (0, ec.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, B],
            )),
            { onExport: t, onImport: (l = (0, ed.yN)(n)).open, importInput: l.input }),
        na = o.useCallback(async () => {
            if (
                !(
                    null == V ||
                    (await (async function (e, t) {
                        return (0, eX.Qq)(eV.Ay.getIntegrationStatus(e))
                            ? (await (0, eZ.b)(e), eV.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, eY.vL)(e, t)) !== "failed";
                    })(V, s))
                )
            ) {
                let e, t;
                (0, p.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? eV.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? eW.A.getGuild(e)
                                    : null) && eH.A.can(eJ.xBc.MANAGE_GUILD, t)
                            ? eh.intl.string(em.default.omAJZf)
                            : eh.intl.string(em.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        ns = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eD._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, eX.Qq)(t),
                s = (0, h.bG)([eg.Ay], () => null != l && eg.Ay.isPreviewBotReady(l), [l]),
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
        })(r, X, te)
            ? (0, eU.aN)(te, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: na, loading: Y }
                : et && null == X && !(null != eF ? "nothing_built" === eF : "create" === ez || "remix" === ez)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nu = (0, h.bG)([eV.Ay], () => null != V && eV.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || nu) && a();
    }, [r, i, nu, a]);
    let no = (0, tO.A)(V, s, et || Y),
        { publishOptions: nc, pendingChanges: nd } = no,
        nf = o.useCallback(() => {
            null != r && (0, tz.A)(r, s);
        }, [r, s]),
        nm = "frame" === te && !tm && (0, tT.x1)(tx) && (tb.isPoppedOut || tb.canPopout),
        nh = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eS.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: W?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, W?.status, H],
        );
    (0, eC.z)(V, nh);
    let np =
            null == r || e8
                ? void 0
                : () =>
                      (0, tB.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => nh("database"),
                      }),
        ng = e9.modes.includes("widget") && "available" === e9.profileState ? tc : null,
        nx = null != eK,
        nv = eh.intl.string(em.default.FzfmQ8),
        nb = eh.intl.string(em.default.xjJAQm),
        nj = eh.intl.string(em.default.FZIHQN),
        ny = eh.intl.string(em.default["/TlGcK"]),
        nw = (0, u.jsx)(xQ, {
            title: r?.name ?? eh.intl.string(em.default.G1WwgK),
            project: r,
            onOpenProjectSettings: P ? void 0 : np,
            draft: !P && nd && !nx,
            actions:
                null == r
                    ? null
                    : P
                      ? (0, u.jsxs)("div", {
                            className: xV.FO,
                            children: [
                                (0, tT.x1)(th.refreshFrame)
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: g.RefreshIcon,
                                          tooltip: nj,
                                          "aria-label": nj,
                                          disabled: th.isRefreshing,
                                          onClick: th.handleRefresh,
                                      })
                                    : null,
                                tv
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: x.DoorExitIcon,
                                          tooltip: ny,
                                          "aria-label": ny,
                                          onClick: nr,
                                      })
                                    : null,
                                (0, u.jsx)(xC, {
                                    projectId: r.id,
                                    pinned: tX,
                                    onPin: tZ,
                                    onUnpin: tJ,
                                    onEdit: e8 ? void 0 : tH,
                                    onOpenSettings: np,
                                    onTogglePopout: nm ? (tb.isPoppedOut ? tb.popIn : tb.popOut) : void 0,
                                    poppedOut: tb.isPoppedOut,
                                    onCloseApp: (0, tT.x1)(tx) ? nr : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: xV.FO,
                            children: [
                                null != np
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: v.SettingsIcon,
                                          tooltip: nv,
                                          "aria-label": nv,
                                          onClick: np,
                                      })
                                    : null,
                                (0, u.jsx)(g8, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eV.PV)(r),
                                    onExport: ni.onExport,
                                    onHistory: () => nh(),
                                    onToggleDebug: U ? ne : void 0,
                                    debugOpen: F,
                                    onRemix: (0, eV.H_)(r) ? nf : void 0,
                                    canPinToRail: tY,
                                    pinnedToRail: tX,
                                    onPinToRail: tZ,
                                    onUnpinFromRail: tJ,
                                }),
                                (0, u.jsxs)("div", {
                                    className: xV.Cl,
                                    children: [
                                        ey
                                            ? (0, u.jsxs)(
                                                  o.Fragment,
                                                  {
                                                      children: [
                                                          (0, u.jsx)(tW, { projectId: r.id }),
                                                          nx ? null : (0, u.jsx)(xZ, { project: r, button: no }),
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
                                                  onClick: tV,
                                              })
                                            : null,
                                    ],
                                }),
                                D || e8
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: xV.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(C.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nb,
                                                  "aria-label": nb,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nk = o.useId(),
        nA = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: m.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(te, tn, ti, ts),
        nI = tf
            ? t3
                ? (0, u.jsx)(C.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: t8,
                      "aria-label": t8,
                      role: "switch",
                      "aria-checked": ty,
                      selected: ty,
                      disabled: (tk || t1) && !ty,
                      onClick: ty ? t7 : t5,
                  })
                : (0, u.jsx)(C.A.Icon, {
                      ref: t0,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: t9,
                      "aria-label": t9,
                      role: "switch",
                      "aria-checked": tQ,
                      selected: tQ,
                      disabled: tk || t1,
                      onClick: t4,
                  })
            : null,
        nC = ey && !P && null != r && ((null == es && !!eB) || (null != eF && "nothing_built" !== eF)),
        [nS, nN] = o.useState(() => ({ projectId: V, shown: nC }));
    nS.projectId !== V && nN({ projectId: V, shown: nC });
    let nE = nS.projectId === V ? nS.shown : nC,
        n_ = nC
            ? (0, u.jsx)(xI, {
                  solid: z,
                  editToggle: nI,
                  project: r,
                  toolbar: th,
                  activeMode: te,
                  activeTarget: nA,
                  onCloseApp: nr,
                  onAdd: t6,
                  widgetRefreshApplicationId: ng,
                  previewPaused: tm,
                  onTogglePreviewPaused: nl,
                  onTogglePopout: nm ? (tb.isPoppedOut ? tb.popIn : tb.popOut) : void 0,
                  poppedOut: tb.isPoppedOut,
                  agentDrivingPreview: t1,
                  previewControlsBlocked: tk,
                  blockedPreviewControlLabel: tI,
                  previewPanelId: nk,
                  hidePinnedAppOpen: N,
                  animateEntrance: !nE,
              })
            : null,
        nP = (0, u.jsxs)("div", {
            className: d()(xV.nj, tK.TU),
            children: [
                ni.importInput,
                (0, u.jsx)("main", {
                    className: xV.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: xV.j5,
                                  children: [
                                      nw,
                                      (0, u.jsxs)("div", {
                                          className: xV.sD,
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
                                                  onClick: () => (0, tE.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : e8
                              ? (0, u.jsxs)("div", {
                                    className: xV.j5,
                                    children: [
                                        nw,
                                        (0, u.jsx)("div", {
                                            className: xV.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eh.intl.string(em.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != eK
                                ? (0, u.jsx)(eY.bI.Provider, {
                                      value: nc,
                                      children: (0, u.jsxs)("div", {
                                          className: xV.j5,
                                          children: [
                                              nw,
                                              (0, u.jsxs)("div", {
                                                  className: xV.$b,
                                                  children: [
                                                      (0, u.jsx)(w.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: eK.title,
                                                      }),
                                                      (0, u.jsx)(k.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: eK.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, u.jsx)(eY.bI.Provider, {
                                      value: nc,
                                      children: (0, u.jsx)(
                                          gW,
                                          {
                                              projectId: r.id,
                                              guildId: s,
                                              designFeedbackToggleRef: t0,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tp,
                                              frameLaunchParams: to,
                                              backgroundPreviewSurfaces: tg,
                                              header: nw,
                                              controlBar: n_,
                                              solidToolbar: z,
                                              fullBleedApp: P,
                                              connectBuilder: !P,
                                              previewPanelId: null == n_ ? void 0 : nk,
                                              previewPanelLabelledBy: null == n_ || null == nA ? void 0 : tA(nk, nA),
                                              chatOpen: !P && D,
                                              onCloseChat: tC,
                                              debugOpen: U && F,
                                              onCloseDebug: nt,
                                              onRestoreVersion: H,
                                              onImportProject: (0, eV.PV)(r) ? ni.onImport : void 0,
                                              restoreState: W,
                                              previewReady: en,
                                              previewGate: ns,
                                              availability: e9,
                                              activeMode: te,
                                              widgetApplicationId: tc,
                                              overlayWidgetSize: td,
                                              previewPaused: tm,
                                              onResumePreview: nn,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tN.gH.Provider, { value: eA, children: nP });
}
