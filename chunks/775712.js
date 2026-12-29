let l, r, i;
n.d(t, { A: () => vv });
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
    C = n(646973),
    I = n(742589),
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
function O(e) {
    let t = o.useCallback(() => (null == e ? E : (P.get(e) ?? E)), [e]);
    return o.useSyncExternalStore(D, t, t);
}
(n(134528), n(947204));
let q = { past: [], present: [], future: [] };
function F(e, t) {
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
        history: q,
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
                        e.present.map((e) => (e.id === t.id ? $(e, t.dx, t.dy) : e)),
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
let eC = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function eI(e) {
    return eC.useConfig({ location: e }).enabled;
}
var eS = n(686507),
    eN = n(380682),
    eE = n(128761),
    e_ = n(503922),
    eP = n(967008),
    eM = n(227007),
    eR = n(398773),
    eT = n(735769),
    eL = n(513845),
    eD = n(802905),
    eO = n(951178);
let eq = { width: 320, height: 240 };
function eF(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eq;
}
function eG(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e$(e) {
    return eF(e?.preview_overlay_widget ?? null);
}
var eU = n(855859),
    ez = n(238490);
function eB(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var eW = n(696645);
function eK(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var eH = n(71393),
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
let e7 = [],
    e8 = [];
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
var tl = n(52724),
    tr = n(939249),
    ti = n(165862),
    ta = n(477782),
    ts = n(954040),
    tu = n(866665),
    to = n(408278),
    tc = n(499373),
    td = n(323384),
    tf = n(983851),
    tm = n(794083),
    th = n(861004),
    tg = n(687966),
    tp = n(430392);
let tx = { [m.U.APP_CHANNEL]: td.AppsIcon, [m.U.VOICE_CHANNEL]: tf.VoiceNormalIcon, [m.U.MAIN]: tm.ActivitiesIcon };
function tv(e) {
    switch (e.mode) {
        case "frame":
            return tx[e.surface];
        case "widget":
            return th.UserSquareIcon;
        case "overlay":
            return tg.GameControllerIcon;
        case "bot":
            return tp.RobotIcon;
    }
}
var tb = n(989171);
let tj = [
    {
        id: "app-channel",
        icon: tv({ mode: "frame", surface: m.U.APP_CHANNEL }),
        label: em.default.giV2I7,
        prompt: em.default.cmSEup,
    },
    { id: "bot", icon: tv({ mode: "bot" }), label: em.default.hPEQqZ, prompt: em.default.we48he },
    { id: "profile-widget", icon: tv({ mode: "widget" }), label: em.default.UZRBAV, prompt: em.default.fQjSfg },
    { id: "overlay-widget", icon: tv({ mode: "overlay" }), label: em.default.SvQFfA, prompt: em.default["2mTz98"] },
];
function ty(e) {
    return eh.intl.string(!0 === e ? em.default.SWSZlt : em.default.h2z6Lc);
}
function tw(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, u.jsx)(ti.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": ty(l),
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(ta.rX, {
            children: tj.map((e) => {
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
function tk(e) {
    let t = o.useRef(null),
        n = ty(e.solid);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: ts.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(tw, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: tb.W,
                children: (0, u.jsx)(tu.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(to.K, {
                        icon: tc.PlusMediumIcon,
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
var tA = n(388155);
function tC(e, t) {
    return `${e}-tab-${eK(t).replace(/\s+/g, "-")}`;
}
function tI(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tS(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: i, panelId: a, solid: s = !1 } = e,
        c = null == n ? null : eK(n),
        f = t.some((e) => eK(e) === c) ? c : t.length > 0 ? eK(t[0]) : null,
        h = o.useRef(null),
        g = o.useRef(null),
        p = o.useRef(null);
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tA.Mf}`))) a.observe(e);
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
            n = g.current;
        if (null == n) return;
        let l = (0, tl.C)({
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
            n = e.currentTarget.closest(`.${tA.Mf}`);
        null != t && null != n && tI(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = h.current,
                t = p.current;
            null != e && null != t && tI(e, t);
        }, [c]),
        (0, u.jsxs)("div", {
            className: d()(tA.Os, { [tA.F$]: s }),
            children: [
                (0, u.jsx)("div", {
                    ref: h,
                    className: d()(tA.vR, { [tA.e$]: x.left, [tA.Rh]: x.right }),
                    children: (0, u.jsx)("div", {
                        ref: g,
                        className: tA.gj,
                        role: "tablist",
                        "aria-label": eh.intl.string(em.default.I2ucou),
                        children: t.map((e) => {
                            let t = eK(e),
                                n = t === c,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return eh.intl.string(em.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === m.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? eB(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, eW.X)(e.surface)
                                                : eh.intl.formatToPlainString(em.default["6xVl+N"], {
                                                      surface: (0, eW.X)(e.surface),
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
                                o = tv(e);
                            return (0, u.jsx)(
                                "div",
                                {
                                    ref: n ? p : void 0,
                                    className: d()(tA.Mf, { [tA.yR]: n, [tA.Vh]: s }),
                                    children: (0, u.jsxs)(tr.D, {
                                        id: tC(a, e),
                                        className: tA.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? a : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, u.jsx)(o, { size: "xs", color: "currentColor", className: tA.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tA.Gn,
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
                (0, u.jsx)(tk, { onAdd: i, panelId: a, solid: s }),
            ],
        })
    );
}
var tN = n(27184),
    tE = n(9039),
    t_ = n(233470),
    tP = n(153207),
    tM = n(625180),
    tR = n(672929),
    tT = n(111534),
    tL = n(165610),
    tD = n(401549),
    tO = n(722701),
    tq = n(811587),
    tF = n(719593),
    tG = n(827813),
    t$ = n(331779),
    tU = n(697712),
    tz = n(137801),
    tB = n(95264),
    tW = n(616334),
    tK = n(606128);
function tH(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, h.cf)(
            [eX.Ay, tP.A, tO.A, tD.A],
            () => {
                let e = eX.Ay.getProject(t),
                    n = eX.Ay.getIntegrationStatus(t) ?? tP.A.getIntegrationStatus(t),
                    l = (0, tq.YF)(tO.A.getPublishStatus(t), tD.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eX.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tq.lE)(l)) };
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
              className: r ? void 0 : tK.CI,
              children: (0, u.jsx)(ts.Q, {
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
var tV = n(450030),
    tX = n(812771),
    tY = n(58736),
    tZ = n(743898),
    tJ = n(333007),
    tQ = n(621466),
    t0 = n(192308),
    t1 = n(775121),
    t2 = n(186111),
    t3 = n(989145),
    t4 = n(81369),
    t5 = n(826745),
    t6 = n(34595),
    t7 = n(470779);
function t8(e) {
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
        } = (0, t6.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        C = o.useRef(null),
        I = (f || b.length > 0) && k && !m,
        S = o.useCallback(() => {
            if (!I) return;
            let e = A();
            s(e.length > 0 ? e : void 0);
        }, [I, A, s]),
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
        O = Math.min(Math.max("point" === g ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, u.jsxs)("div", {
        ref: _,
        className: d()(t7.M0, { [t7.ho]: N && !m, [t7.ET]: m }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)("input", {
                              ref: C,
                              type: "file",
                              multiple: !0,
                              className: t7.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(tu.m, {
                              position: "bottom",
                              text: eh.intl.string(em.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: t7.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": eh.intl.string(em.default.lgvqSB),
                                  children: (0, u.jsx)(t4.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t7.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(t5.y, {
                autoFocus: !0,
                rows: 1,
                className: t7.hF,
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
                      className: t7.ZO,
                      children: b.map((e) => (0, u.jsx)(t6.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function t9(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function ne(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function nt(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? t9(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t9(e());
                l((e) => (ne(e, t) ? e : t));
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
var nn = n(876798),
    nl = n(48507),
    nr = n(193885),
    ni = n(744898),
    na = n(803656),
    ns = n(241326),
    nu = n(972213),
    no = n(646514);
function nc(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nd(e, t, n) {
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
let nf = nd("red", nc(no.A.unsafe_rawColors.RED_400), () => eh.intl.string(em.default.tvXfjt)),
    nm = [
        nf,
        nd("yellow", nc(no.A.unsafe_rawColors.YELLOW_300), () => eh.intl.string(em.default.FYuaJ1)),
        nd("green", nc(no.A.unsafe_rawColors.GREEN_360), () => eh.intl.string(em.default["Vv+paS"])),
        nd("blue", nc(no.A.unsafe_rawColors.BLUE_345), () => eh.intl.string(em.default.k9b1QJ)),
        nd("white", nc(no.A.unsafe_rawColors.WHITE), () => eh.intl.string(em.default["1sOXwH"])),
    ];
function nh(e) {
    return nm.find((t) => t.id === e) ?? nf;
}
var ng = n(39416);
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
function nx(e) {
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
function nv(e) {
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
function nb(e) {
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
let nj = V.map((e) => nb(Math.min(16, e + 3))),
    ny = X.map((e) => nb(Math.min(16, e / 2.5))),
    nw = [em.default.jZtZUr, em.default.cTQdD0, em.default.J3ucEg],
    nk = {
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
function nA(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(tu.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: ng.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(nn.k, {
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
function nC(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(tu.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(to.K, {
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
        className: ng.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: ng.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function nS(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nh(n.colorId),
        h = nk[o],
        g = eh.intl.string(em.default.hUm825),
        p = eh.intl.string(em.default.n5IA3a),
        x = eh.intl.string(em.default.r5dX6t),
        v = eh.intl.string(em.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: ng.t$,
        children: [
            (0, u.jsx)("div", {
                className: ng.NT,
                children: (0, u.jsx)(nA, {
                    icon: nx,
                    label: eh.intl.string(em.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ei(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: ng.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eh.intl.string(em.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(nA, {
                        icon: np,
                        label: eh.intl.string(em.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ei(t, "move"),
                    }),
                    (0, u.jsx)(nA, {
                        icon: nl.LettersIcon,
                        label: eh.intl.string(em.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ei(t, "text"),
                    }),
                    (0, u.jsx)(nI, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nA, {
                                icon: nr.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ei(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nj.map((n, l) =>
                                (0, u.jsx)(
                                    nA,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nw[l]),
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
                            (0, u.jsx)(nA, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ei(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nk).map((n) =>
                                (0, u.jsx)(
                                    nA,
                                    {
                                        icon: nk[n].icon,
                                        label: nk[n].label(),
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
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nA, {
                                icon: nv,
                                label: p,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ei(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            ny.map((n, l) =>
                                (0, u.jsx)(
                                    nA,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nw[l]),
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
                        trigger: (e) => (0, u.jsx)(nC, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nm.map((n) =>
                                (0, u.jsx)(
                                    nA,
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
                    (0, u.jsx)("div", { className: ng.Gz, role: "separator" }),
                    (0, u.jsx)(nC, {
                        icon: ni.UndoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default["j/XmBQ"] : em.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(nC, {
                        icon: na.RedoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default.C7jhpn : em.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(nC, {
                        icon: ns.TrashIcon,
                        label: eh.intl.string(em.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: ng.Gz, role: "separator" }),
                    (0, u.jsx)(nC, { icon: nu.XLargeIcon, label: eh.intl.string(em.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nN = no.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nE = no.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    n_ = no.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nP(e, t, n) {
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
                    (e.strokeStyle = n_),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nM(e) {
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
let nR = { dx: 0, dy: 0 },
    nT = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nL = 1;
function nD(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Z.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = O(i),
        c = (0, t0.Rv)(),
        d = (0, h.bG)([t2.A], () => t2.A.hasLayers()),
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
        let t = await (0, tN.wn)(e);
        if (null != t) return t;
        function n() {
            m(!1);
        }
        (0, tJ.flushSync)(() => m(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tN.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (et(i, p), () => et(i, null));
    }, [i, p]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(nO, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function nO(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = nt(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, g] = o.useState(nR),
        p = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = nh(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? V[n.markerSize] : "eraser" === n.tool ? X[n.eraserSize] : null,
        I = "eraser" === y ? null : k.value,
        S = o.useMemo(
            () =>
                null == C
                    ? void 0
                    : (function (e, t) {
                          let n = Math.ceil(Math.max(e, 24) / 2),
                              l = 2 * n + 4;
                          if (l > 128) return "crosshair";
                          let r = l / 2,
                              i = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              a = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  i(n, `fill="none" stroke="${nE}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nN}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nN}" stroke="${nE}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(C, I),
            [C, I],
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
        nP(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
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
                id: `mark-${nL++}`,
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
                                id: `mark-${nL++}`,
                                kind: "erase",
                                width: X[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nL++}`,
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
                                id: `mark-${nL++}`,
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
                if (null != n) return void g({ dx: t.x - n.origin.x, dy: t.y - n.origin.y });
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
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nR), ea(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (ea(t, { type: "commit", shape: n }), es(t)) : _());
        }, [t, i, h, _]),
        O = o.useCallback(() => el(t), [t]),
        q = o.useCallback(() => ea(t, { type: "undo" }), [t]),
        F = o.useCallback(() => ea(t, { type: "redo" }), [t]),
        G = o.useCallback(() => ea(t, { type: "clear" }), [t]),
        H = o.useRef({ tool: y, selected: N, exit: O, undo: q, redo: F });
    if (
        (o.useLayoutEffect(() => {
            H.current = { tool: y, selected: N, exit: O, undo: q, redo: F };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, tQ.Cw)((0, tQ.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nT[s];
                null != u && (e.preventDefault(), ei(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (t1.A.disable(), () => t1.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : K(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, tJ.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: ng.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: ng.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: p,
                            className: ng.Ji,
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
                                  className: ng.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: ng.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: ng.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: ng.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: ng.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(t8, {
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
                          onUploadFile: (e) => (0, t3.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: ng.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(nS, { projectId: t, state: n, onExit: O, onUndo: q, onRedo: F, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var nq = n(308081),
    nF = n(516521),
    nG = n(683071),
    n$ = n(789645),
    nU = n(65593),
    nz = n(218394),
    nB = n(115982),
    nW = n(886540);
function nK(e) {
    return !(0, nW.BL)(e) && !0 !== e.stopRequested;
}
var nH = n(683063),
    nV = n(56681),
    nX = n(615839),
    nY = n(847374),
    nZ = n(320448);
function nJ(e) {
    let [t, n] = o.useState(e),
        [l, r] = o.useState("idle"),
        [i, a] = o.useState(e),
        s = (0, nz.j)();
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
var nQ = n(59678);
function n0(e) {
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
        { text: v, phase: b } = nJ(n),
        j = m ? nY.ChevronSmallDownIcon : nZ.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: nQ.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(nQ.qo, { [nQ._q]: "exit" === b, [nQ.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: nQ.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: nQ.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: nQ.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(nQ.$m, nQ.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: g,
        className: nQ.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(tr.D, {
                      tag: "div",
                      className: d()(nQ.ep, nQ.EK),
                      "aria-expanded": m,
                      "aria-controls": p,
                      "aria-label": eh.intl.formatToPlainString(em.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: nQ.ep, children: A }),
            (0, u.jsx)("div", { id: p, hidden: !m, "data-conjure-entrance": !0, className: nQ.BA, children: a }),
        ],
    });
}
var n1 = n(738188),
    n2 = n(256905),
    n3 = n(922329),
    n4 = n(624479),
    n5 = n(32880),
    n6 = n(478016),
    n7 = n(442433),
    n8 = n(194085),
    n9 = n(666476),
    le = n(782134),
    lt = n(185585),
    ln = n(203982),
    ll = n(587481);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162), n(321073));
var lr = n(827762);
function li(e) {
    let t = new Uint8Array(e.length);
    for (let n = 0; n < e.length; n++) {
        let l = Math.max(0, Math.min(1, e[n]));
        t[n] = Math.round(255 * l);
    }
    return lr.fromByteArray(t);
}
n(518950);
var la = n(602674);
let ls = Promise.resolve();
function lu(e) {
    return e?.aborted === !0;
}
var lo = n(800284);
function lc(e) {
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
                        let a = await (0, t3.jX)(t, n, { signal: e.signal });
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
let ld = 'button:not([tabindex="-1"]), [role="button"]:not([tabindex="-1"])';
function lf(e) {
    let { ready: t, loading: n, containerRef: l, hostRef: r } = e,
        i = o.useRef(!1);
    o.useEffect(() => {
        if (!t || !i.current) return;
        i.current = !1;
        let e = r.current;
        if (null == e) return;
        let n = document.activeElement;
        if (null != n && n !== document.body && l.current?.contains(n) !== !0) return;
        let a = e.querySelector(ld);
        if (null != a) return void a.focus({ preventScroll: !0 });
        if ((e.focus({ preventScroll: !0 }), "function" != typeof MutationObserver)) return;
        let s = new MutationObserver(() => {
            let t = e.querySelector(ld);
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
var lm = n(182330);
function lh(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = `conjure-audio:${t}:${a}`,
        m = c <= n9.ap,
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
                    return li(n);
                })(a),
            [a],
        ),
        [x, v] = o.useState(p),
        [b, j] = o.useState(void 0),
        [y, w] = o.useState(!1),
        {
            blobUrl: A,
            loading: C,
            requestLoad: I,
        } = lc({
            projectId: t,
            attachmentId: a,
            eager: m,
            containerRef: h,
            markUnavailable: l,
            markFallback: r,
            onLoaded: async (e, t) => {
                let n = await (async function (e, t) {
                    if (e.size > n9.ap || lu(t)) return { waveform: void 0, durationSecs: void 0 };
                    let n = (0, la.v)();
                    return null == n || "function" != typeof n.decodeAudioData
                        ? { waveform: void 0, durationSecs: void 0 }
                        : await (async function (e) {
                              let t = ls,
                                  n = () => void 0;
                              ((ls = new Promise((e) => {
                                  n = e;
                              })),
                                  await t);
                              try {
                                  return await e();
                              } finally {
                                  n();
                              }
                          })(async () => {
                              if (lu(t)) return { waveform: void 0, durationSecs: void 0 };
                              try {
                                  let l = await e.arrayBuffer();
                                  if (lu(t)) return { waveform: void 0, durationSecs: void 0 };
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
                                      waveform: a.length > 0 ? li(a) : void 0,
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
                ln._.subscribe(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                () => {
                    ln._.unsubscribe(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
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
        } = lf({ ready: null != A, loading: C, containerRef: h, hostRef: g }),
        _ = o.useCallback(() => {
            C || (w(!0), S(), ln._.dispatch(eQ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: f }), I());
        }, [C, S, f, I]),
        P = (0, lo.BI)(t, a, l),
        M = o.useCallback(() => {
            r(a);
        }, [a, r]),
        R = eh.intl.formatToPlainString(em.default["tar/j3"], { name: s }),
        T = eh.intl.formatToPlainString(em.default.pTdlPp, { name: s }),
        L = C ? eh.intl.formatToPlainString(em.default.g53mTE, { name: s }) : R;
    return (0, u.jsxs)("div", {
        ref: h,
        className: d()(lm.cZ, { [lm.l0]: i }),
        role: "group",
        "aria-label": s,
        "data-testid": "conjure-inline-audio",
        children: [
            (0, u.jsxs)("div", {
                className: lm.G_,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        className: lm.gG,
                        children: s,
                    }),
                    (0, u.jsxs)("div", {
                        className: lm.nn,
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, n9.id)(c),
                            }),
                            (0, u.jsx)(tr.D, {
                                className: lm.hf,
                                onClick: P,
                                "aria-label": eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: s }),
                                children: (0, u.jsx)(n5.DownloadIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, u.jsx)("div", {
                ref: g,
                tabIndex: -1,
                className: lm.Y,
                children:
                    null != A
                        ? (0, u.jsx)(lt.A, {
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
                              volume: ll.v1,
                              onVolumeChange: ll.ls,
                              onMute: ll.y5,
                              onError: M,
                              playbackCacheKey: f,
                          })
                        : m
                          ? (0, u.jsx)("div", {
                                className: lm.xs,
                                role: "status",
                                "aria-label": eh.intl.formatToPlainString(em.default.g53mTE, { name: s }),
                                children: (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE }),
                            })
                          : (0, u.jsxs)(tr.D, {
                                className: lm.Xh,
                                onClick: _,
                                onFocus: N,
                                onBlur: E,
                                "aria-label": L,
                                "aria-busy": C,
                                children: [
                                    (0, u.jsx)("span", {
                                        className: lm.Td,
                                        "aria-hidden": "true",
                                        children: C
                                            ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE })
                                            : (0, u.jsx)(le.PlayIcon, { size: "sm", color: "currentColor" }),
                                    }),
                                    (0, u.jsx)(k.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: lm.gG,
                                        children: L,
                                    }),
                                ],
                            }),
            }),
        ],
    });
}
var lg = n(447991);
function lp(e) {
    let { onDownload: t, onClose: n = n7.Z_, onSelect: l } = e;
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
                icon: n5.DownloadIcon,
                action: t,
            }),
        }),
    });
}
function lx(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = c <= n9.xQ,
        m = o.useRef(null),
        h = o.useRef(null),
        [g, p] = o.useState(!1),
        {
            blobUrl: x,
            loading: v,
            requestLoad: b,
        } = lc({ projectId: t, attachmentId: a, eager: f, containerRef: m, markUnavailable: l, markFallback: r }),
        {
            armFocusRestore: j,
            handleTriggerFocus: y,
            handleTriggerBlur: w,
        } = lf({ ready: null != x, loading: v, containerRef: m, hostRef: h }),
        A = o.useCallback(() => {
            v || (p(!0), j(), b());
        }, [v, j, b]),
        C = (0, lo.BI)(t, a, l),
        I = o.useCallback(
            (e) => {
                (e.stopPropagation(), (0, n7.jA)(e, (e) => (0, u.jsx)(lp, { ...e, onDownload: C })));
            },
            [C],
        ),
        S = o.useCallback(() => {
            r(a);
        }, [a, r]),
        N = v
            ? eh.intl.formatToPlainString(em.default.tbvgaB, { name: s })
            : eh.intl.formatToPlainString(em.default["b+Wa7A"], { name: s });
    return (0, u.jsxs)("div", {
        ref: m,
        className: d()(lm.GX, { [lm.vq]: i }),
        onContextMenu: I,
        "data-testid": "conjure-inline-video",
        children: [
            null != x
                ? (0, u.jsx)("div", {
                      ref: h,
                      tabIndex: -1,
                      className: d()(lm.Lz, { [lm.Cd]: i }),
                      children: (0, u.jsx)(lg.A, {
                          attachmentLayout: "single",
                          crossOrigin: null,
                          alt: s,
                          src: x,
                          fileSizeBytes: c,
                          mimeType: n.content_type,
                          initialActive: !0,
                          preload: "metadata",
                          autoplay: g,
                          initialVolume: (0, ll.v1)(),
                          initialMuted: (0, ll.uj)(),
                          getInitialVolume: ll.v1,
                          getInitialMuted: ll.uj,
                          orientation: "landscape",
                          parentTransitionState: null,
                          onVolumeChange: ll.ls,
                          onMutedChange: ll.y5,
                          onError: S,
                      }),
                  })
                : f
                  ? (0, u.jsx)("div", {
                        className: d()(lm.ZS, { [lm.cc]: i }),
                        role: "status",
                        "aria-label": eh.intl.formatToPlainString(em.default.tbvgaB, { name: s }),
                        children: (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE }),
                    })
                  : (0, u.jsxs)(tr.D, {
                        className: d()(lm.ps, { [lm.cc]: i }),
                        onClick: A,
                        onFocus: y,
                        onBlur: w,
                        "aria-label": N,
                        "aria-busy": v,
                        children: [
                            (0, u.jsx)("span", {
                                className: lm.qe,
                                "aria-hidden": "true",
                                children: v
                                    ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE })
                                    : (0, u.jsx)(le.PlayIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                className: lm.e0,
                                children: s,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, n9.id)(c),
                            }),
                        ],
                    }),
            (0, u.jsx)("div", {
                className: lm.Lv,
                children: (0, u.jsx)(n8.Ay, {
                    children: (0, u.jsx)(n8.qv, {
                        label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: s }),
                        tooltipText: eh.intl.string(em.default.jg2MqY),
                        icon: n5.DownloadIcon,
                        onClick: C,
                    }),
                }),
            }),
        ],
    });
}
var lv = n(253400);
function lb(e) {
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
        } = (0, n9.TG)(n, (e) => !r.has(e) && !a.has(e)),
        x = 1 === m.length,
        v = m.length >= 3 && 4 !== m.length;
    return (0, u.jsxs)("div", {
        className: lm.kL,
        children: [
            m.length > 0
                ? (0, u.jsx)("div", {
                      className: x ? d()(lm.aX, { [lm.FH]: l }) : d()(lm.Qc, { [lm.cE]: v, [lm.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: m.map((e, n) =>
                          (0, u.jsx)(
                              lk,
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
                      className: lm.R_,
                      "data-testid": "conjure-inline-videos",
                      children: h.map((e) =>
                          (0, u.jsx)(
                              lx,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            g.length > 0
                ? (0, u.jsx)("div", {
                      className: lm.R_,
                      "data-testid": "conjure-inline-audios",
                      children: g.map((e) =>
                          (0, u.jsx)(
                              lh,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, u.jsx)("div", {
                      className: lm.Bv,
                      children: p.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(lj, { name: e.name }, n)
                              : r.has(e.id)
                                ? (0, u.jsx)(lj, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(ly, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function lj(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eh.intl.formatToPlainString(em.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(n3.p, { name: l, compact: !0 });
}
function ly(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(() => i(!0), []),
        s = (0, lo.BI)(t, n, a);
    return r
        ? (0, u.jsx)(lj, { name: l, unavailable: !0 })
        : (0, u.jsx)(n3.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: l }),
              onClick: s,
          });
}
function lw(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = n7.Z_, onSelect: i } = e;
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
                          icon: n4.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(ta.Dr, {
                    id: "download-image",
                    label: eh.intl.string(em.default.jg2MqY),
                    icon: n5.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function lk(e) {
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
            ? lv.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, t3.PK)(t, f);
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
                        url: await (0, t3.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, lo.B0)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, n2.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        C = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (S.isPlatformEmbedded) {
                        let l = await (0, t3.PK)(e, t);
                        if (lv.Ay.canCopyImage(l)) return void (await lv.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, t3.PK)(e, t),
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
        I = (0, lo.BI)(t, f, i),
        N = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, n7.jA)(e, (e) => (0, u.jsx)(lw, { ...e, canCopy: k, onCopy: C, onDownload: I })));
            },
            [k, C, I],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, t3.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(lm.Qb, { [lm.qI]: !s }),
        onContextMenu: N,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(tr.D, {
                className: lm.QY,
                onClick: A,
                "aria-label": eh.intl.formatToPlainString(em.default.GtNukg, { name: m }),
                children:
                    null != p
                        ? (0, u.jsx)("img", {
                              src: p,
                              alt: m,
                              className: s ? d()(lm.H3, { [lm.u3]: c }) : lm.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(lm.h2, { [lm.Ik]: c }) : lm.XD }),
            }),
            null != p
                ? (0, u.jsx)("div", {
                      className: lm.Lv,
                      children: (0, u.jsxs)(n8.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(n8.qv, {
                                        label: eh.intl.string(j ? em.default["4x3Dkr"] : em.default.oHX1gh),
                                        icon: j ? n6.CheckmarkSmallIcon : n4.CopyIcon,
                                        onClick: C,
                                    })
                                  : null,
                              (0, u.jsx)(n8.qv, {
                                  label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: m }),
                                  tooltipText: eh.intl.string(em.default.jg2MqY),
                                  icon: n5.DownloadIcon,
                                  onClick: I,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var lA = n(463660),
    lC = n(778712),
    lI = n(730134),
    lS = n(287809),
    lN = n(427262);
function lE(e) {
    let { userId: t } = e,
        n = (0, h.bG)([lS.default], () => lS.default.getUser(t), [t]),
        l = (0, lN.tx)(n);
    if (null == n || null == l) return null;
    let r = eh.intl.formatToPlainString(em.default["664n2O"], { name: l });
    return (0, u.jsx)(tu.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: nQ.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(lI.A, { user: n, size: lC._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let l_ = /^(.*?)\s*\(([^()]+)\)$/,
    lP = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lM = /[[\]{}<>`\xab\xbb;$\\=]/,
    lR = /'[^']*'|"[^"]*"/,
    lT = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lL(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: nQ.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: lT[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lD(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lP : l_).exec(t);
    return null == r || lM.test(r[2]) || lR.test(r[2])
        ? lL(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  lL(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? nQ.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? nQ.eh
                                  : nQ.zH),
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
        c = (0, nB.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        p = d()(nQ.iq, { [lO.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: nQ.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: g,
                selectable: !0,
                className: p,
                children: (0, u.jsx)(lD, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? nY.ChevronSmallDownIcon : nZ.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: nQ.Dx,
        children: [
            (0, u.jsxs)(tr.D, {
                tag: "div",
                className: nQ.kG,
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
                        children: (0, u.jsx)(lD, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: nQ.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: nQ.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: nQ.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [lO.Hz]: l && h }),
                                        children: (0, u.jsx)(lD, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(lE, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(tu.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: nQ.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(n1.WarningIcon, {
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
                              className: nQ.y8,
                              children: b.map((e) => (0, u.jsx)(lG, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(lb, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function lF() {}
function lG(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, lA.aF)(t, n).then(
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
            (0, lA.aF)(t, n).then((e) => {
                (0, n2.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lF);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(n3.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var l$ = n(895253);
function lU(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: l$.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: l$.tE, className: d()(nQ.Z$, nQ.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: l$.tW, className: d()(nQ.Z$, nQ.Q_) }),
        ],
    });
}
function lz(e) {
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
        c = (0, nB.SY)(n),
        d = (0, nV.Q7)(eh.intl.string(em.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, nX.nY)(f) : null != c ? (0, nB.WQ)(c) : (l ?? eh.intl.string(em.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(n0, {
        glyph: (0, u.jsx)(nH.u, {
            asset: (0, u.jsx)(lU, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: nQ.nC, children: (0, u.jsx)(lU, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: nQ.dO,
                  children: n.map((e) => (0, u.jsx)(lq, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lB = n(643278),
    lW = n(138212);
function lK(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(lW.wx, null != n && lW.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(lW.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(tr.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var lH = n(148590);
function lV(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lX(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, g] = o.useState(l);
    h !== l && (g(l), m(!l));
    let p = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(lK, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: lH.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(nZ.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(lH.vg, f && lH.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && lH.y6, !f && lH.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && lH.PH, !f && lH.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: lH.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
var lY = n(883646);
let lZ = [];
function lJ(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(lY.xL, {
            [lY.Vb]: "in_progress" === t,
            [lY.cT]: "completed" === t,
            [lY.GZ]: "unfinished" === t,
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
                className: lY.Qd,
                itemClassName: lY.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: lY.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: lY.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lQ(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : lZ), [n, t]),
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
        className: lY.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    nH.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: lY.MA,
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
                      className: lY.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function l0(e) {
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
            ((t = (r ?? lZ).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lZ),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: lY.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(lY.AS, { [lY.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(lJ, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lY.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: lY.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(lQ, { agents: s.get(e.id) ?? lZ, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: lY.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(lJ, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lY.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: lY.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function l1(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eh.intl.formatToPlainString(em.default["P/I+JW"], { completed: s, total: o }),
        d = eh.intl.formatToPlainString(em.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(lX, {
        title: eh.intl.string(em.default.RtzECX),
        meta: (0, u.jsx)(lV, { children: c }),
        superseded: a,
        className: lY.Nr,
        bodyClassName: lY.rf,
        beforeBody: r && !a ? (0, u.jsx)(te.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(l0, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var l2 = n(903847);
function l3(e) {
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
        [A, C] = o.useState(!1),
        [I, S] = o.useState(v);
    (I !== v && (S(v), v ? k(!0) : C(!1)),
        o.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        o.useEffect(() => {
            if (!w || !v) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => C(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [w, v]));
    let N = null != l && l.length > 0,
        E = o.useCallback(() => b((e) => !e), []);
    return h
        ? (0, u.jsxs)("div", {
              className: l2.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(l2.vK, { [l2.ho]: p && c, [l2.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(l2.Rk, nQ.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(n0, {
                                        glyph: (0, u.jsx)(lU, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(tr.D, {
                                    className: l2.pZ,
                                    onClick: s,
                                    "aria-label": eh.intl.string(em.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(l2.Rk, nQ.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(n0, {
                                            glyph: (0, u.jsx)(lU, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(tu.m, {
                                    text: eh.intl.string(em.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(tr.D, {
                                        className: l2.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eh.intl.string(em.default.RtzECX),
                                        children: (0, u.jsx)(lB.ClipboardListIcon, {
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
                            className: d()(l2.vB, { [l2.pg]: v && A, [l2.ui]: !v }),
                            children: (0, u.jsx)(l1, {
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
let l4 = new Map(),
    l5 = (0, N.D)(() => ({ byMessageKey: {} }));
function l6(e, t) {
    let { [e]: n, ...l } = l5.getState().byMessageKey;
    l5.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var l7 = n(195880),
    l8 = n(287111),
    l9 = n(16619);
function re(e) {
    let t = (0, l9.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var rt = n(337232),
    rn = n(73153);
let rl = new Map(),
    rr = new Set(),
    ri = !1;
function ra() {
    for (let e of rr) e();
}
function rs(e) {
    let t = rl.get(e);
    null != t && (clearTimeout(t.timer), rl.delete(e), ra());
}
function ru(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...rl.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? rs(e.callerProjectId)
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
                                              ? rs(t.callerProjectId)
                                              : ((t.phase = "connecting"), ra()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => rs(t.callerProjectId), 36e4)),
                                          ra());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, rt.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (rl.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), ra());
                                          return;
                                      }
                                      if (rl.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void ra());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), ra());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? rs(t.callerProjectId)
                                          : ((t.phase = "connecting"), ra());
                                  })(e)
                                : ((e.phase = "connecting"), ra())));
                })(e, t));
    }
}
function ro(e) {
    let t = rl.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var rc = n(515883);
function rd(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => ro(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(ro(e));
                    }
                    return (
                        t(),
                        rr.add(t),
                        () => {
                            rr.delete(t);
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
              className: rc.lm,
              children: (0, u.jsx)(nG.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: rc.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: rc.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: rc.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(to.K, {
                      icon: n$.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eh.intl.string(em.default.KQUuAZ),
                      onClick: () => {
                          rs(t);
                      },
                  }),
              ],
          });
}
var rf = n(890497),
    rm = n(103557),
    rh = n(331322),
    rg = n(150934),
    rp = n(123292),
    rx = n(845079),
    rv = n(29073),
    rb = n(590077);
function rj(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: m, onSent: g } = e,
        p = (function (e, t, n, l, r) {
            let i = re(e),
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
                C = o.useMemo(() => {
                    let e = a ?? A;
                    return k.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [a, A, k]),
                I = o.useMemo(() => k.filter((e) => C.includes(e.projectId)), [k, C]),
                S = (0, h.cf)(
                    [eX.Ay],
                    () => Object.fromEntries(I.map((e) => [e.projectId, eX.Ay.getProject(e.projectId) ?? null])),
                    [I],
                ),
                N = (0, h.cf)(
                    [tO.A],
                    () => Object.fromEntries(I.map((e) => [e.projectId, tO.A.getPublishStatus(e.projectId)])),
                    [I],
                ),
                E = o.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = o.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                P = o.useMemo(
                    () =>
                        null != r
                            ? []
                            : I.filter((e) => {
                                  let t = S[e.projectId];
                                  if (null == t || !(0, eX.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, S, N, I],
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
                D = n && !p && (I.length > 0 ? "" !== L : u.length > 0),
                O = o.useCallback(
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
                                    (ri ||
                                        ((ri = !0),
                                        rn.h.subscribe("CONJURE_TURN_SETTLED", ru),
                                        rn.h.subscribe("CONJURE_TURN_NOTIFICATION", ru),
                                        rn.h.subscribe("CONJURE_CHAT_TURN_FINISHED", ru)),
                                        rs(e));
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
                                        timer: setTimeout(() => rs(e), 6e5),
                                    };
                                    (rl.set(e, i), ra());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, l8.RQ)(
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
                q = o.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === I.length) return void O(u);
                    (x(!0), b(!1));
                    let l =
                        ((t = eX.Ay.getProject(e)?.name ?? e),
                        (n = eh.intl.formatToPlainString(em.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        I.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, l7.m)() }), j.current.set(e.projectId, t)),
                                (0, rt.so)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = I.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...u, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === I.length || y.current) {
                            n.length > 0 && O(n);
                            return;
                        }
                        (c(n), s(I.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, O, u, e, I, L]),
                F = o.useCallback(() => {
                    ((y.current = !0), u.length > 0 && !p && O(u), l());
                }, [O, u, l, p]);
            return {
                projects: k,
                targets: I,
                targetProjects: S,
                targetIds: C,
                setTargetIds: T,
                prompt: d,
                setPrompt: f,
                canPublishTargets: R,
                driftTargets: M,
                publishAfterUpdate: m,
                setPublishAfterUpdate: g,
                sending: p,
                failed: v,
                canSubmit: D,
                submit: q,
                dismiss: F,
            };
        })(s, c, f, m, g),
        x = p.targets.length > 0 && "" !== p.prompt.trim() && null == g,
        [v, j] = o.useState(!x),
        y = v || !x || p.failed,
        w = p.driftTargets.length > 0,
        A = p.canPublishTargets && p.publishAfterUpdate,
        C = o.useMemo(
            () =>
                p.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [p.projects],
        ),
        I = `${c.id}-heading`,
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
        className: d()(rv.nd, rv.jx),
        "aria-labelledby": I,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: rv.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: I,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rv.TK,
                        children: S,
                    }),
                    (0, u.jsx)(to.K, {
                        icon: n$.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: p.dismiss,
                        "aria-label": eh.intl.string(em.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rb.rf,
                children: [
                    y
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  0 === C.length
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: eh.intl.string(em.default.TbbzW5),
                                        })
                                      : (0, u.jsx)(rf.Z, {
                                            label: eh.intl.string(em.default["29gr8j"]),
                                            placeholder: eh.intl.string(em.default.twlOb6),
                                            options: C,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...p.targetIds],
                                            onSelectionChange: p.setTargetIds,
                                            disabled: p.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, u.jsx)(rm.f, {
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
                        : (0, u.jsxs)(rh.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: rb.zV,
                                      children: p.targets.map((e) => {
                                          let t = p.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: rb.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(rx.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: rb.Pz,
                                                                children: (0, u.jsx)(td.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: no.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                        ? (0, u.jsxs)(rh.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(rg.S, {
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
                className: rv.qr,
                children: [
                    x
                        ? (0, u.jsx)(rp.Q, {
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
                        className: rv.zt,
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
var ry = n(47167),
    rw = n(734057),
    rk = n(994500),
    rA = n(360047);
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
function rI(e) {
    return 0 === e.options.length && null == e.input;
}
function rS(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rN(e, t, n) {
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
function rE(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function r_(e, t, n, l) {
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
function rM(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = rw.A.getChannel(t)?.type) ? void 0 : rP[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = lS.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rR = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rT = {
        channel: [em.default["9+dfPT"], em.default.pGSJqE],
        role: [em.default["2VkCoD"], em.default.c8YlX8],
        user: [em.default.GZIAxl, em.default["4bptbQ"]],
        project: [em.default.twlOb6, em.default.twlOb6],
        server: [em.default.ZWXDeI, em.default.ZWXDeI],
    };
function rL(e, t, n) {
    return "channel" === e && "category" === n
        ? eh.intl.string(t ? em.default.PGwenO : em.default["8sgO6Y"])
        : eh.intl.string(rT[e][+!!t]);
}
var rD = n(658675),
    rO = n(22231),
    rq = n(900797),
    rF = n(762026),
    rG = n(921853),
    r$ = n(377626);
function rU(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: r$.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: r$.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: r$.xk,
                      children: (0, u.jsx)(rG.ChevronSmallLeftIcon, { size: "xxs", color: no.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: r$.WO,
                      children: (0, u.jsx)(nZ.ChevronSmallRightIcon, { size: "xxs", color: no.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: r$.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rz = n(900276);
function rB(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: rz.yA,
        children: [
            null != n
                ? (0, u.jsx)(rx.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: rz.Pz,
                      children: (0, u.jsx)(td.AppsIcon, { size: "xxs", color: no.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rW(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: rz.wx,
        role: "img",
        "aria-label": (0, rF.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(rB, { name: t, project: l }),
            (0, u.jsx)(rU, { flow: i, play: a }),
            (0, u.jsx)(rB, { name: n, project: r }),
        ],
    });
}
var rK = n(985965),
    rH = n(831819);
function rV(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: rH.N,
        children: (0, u.jsxs)(rh.B, {
            gap: 4,
            children: [
                (0, u.jsx)(rW, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(rK.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rX = n(155078);
function rY(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rZ = [];
function rJ(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eh.intl.string(em.default.ZZ641e)
          : eh.intl.string(1 === e.options.length ? em.default["2g3gk9"] : em.default.dkzChE);
}
let rQ = {};
function r0(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function r1(e, t) {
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
var r2 = n(682163),
    r3 = n(300344),
    r4 = n(614733),
    r5 = n(904363),
    r6 = n(950902),
    r7 = n(136722),
    r8 = n(778858),
    r9 = n(808728),
    ie = n(696451),
    it = n(488926),
    il = n(426035),
    ir = n(246338);
let ii = r7.kg(eQ.xBc.VIEW_CHANNEL, eQ.xBc.SEND_MESSAGES);
var ia = n(384017);
function is(e) {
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
        return rM(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: ia.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(rf.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(g(e), t),
              })
            : (0, u.jsx)(rf.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : g([e]), t),
              }),
    });
}
function iu(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, r3.A)(n, r.question.channel_filter);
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
                        return null == e ? null : (0, il.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || ie.Ay.isMember(r, n) || r8.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, h.bG)(
                    [r9.A, ie.Ay, eH.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eH.A.getGuild(r)?.safetyAlertsChannelId,
                            l = r9.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, ir.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && ie.Ay.isMember(r, n))
                            return it.$3({ permission: ii, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? r7.BY;
                        return r7.X8(s, ii) ? null : a;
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
                            u(((e = []), rM("channel", [c.id], () => (0, ry.m1)(c, lS.default, rk.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(is, {
              ...r,
              guildId: n,
              options: i,
              placeholder: rL("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function io(e) {
    let { guildId: t, ...n } = e,
        l = (0, r5.A)(t);
    return (0, u.jsx)(is, { ...n, guildId: t, options: l, placeholder: rL("role", !0 === n.question.multi_select) });
}
function ic(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, r4.A)(t);
    return (0, u.jsx)(is, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rL("user", !0 === n.question.multi_select),
    });
}
function id(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = re(t),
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
    return 0 === i.length ? n : (0, u.jsx)(is, { ...l, options: i, placeholder: rL("project", !1) });
}
function im(e) {
    let t = e.target;
    (0, tQ.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function ih(e) {
    let { fallback: t, ...n } = e,
        l = (0, l9.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(r2.Ay, { guild: e, size: r2.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: im,
              onMouseUp: im,
              children: (0, u.jsx)(is, { ...n, options: r, placeholder: rL("server", !1) }),
          });
}
function ig(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, r6.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(id, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(ih, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(iu, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(io, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(ic, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var ip = n(87221),
    ix = n(771871),
    iv = n(26430),
    ib = n(750943),
    ij = n(173936),
    iy = n(95477),
    iw = n(490707),
    ik = n(907702);
function iA(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, iw._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(ik.Gt, ik.b6),
              children: [
                  (0, u.jsx)(ip.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eh.intl.string(em.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(ik.Gt, { [ik.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: ik.Sl,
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
        className: d()(ik.Vs, { [ik.Q9]: a, [ik.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(tr.D, {
                className: d()(ik.Up, { [ik.XF]: null != r.image }),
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
                        className: ik.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(iA, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, u.jsx)("span", { className: ik.Gt }),
                            (0, u.jsx)("span", {
                                className: ik.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(rD.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(ix.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: ik.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rX.E)(t) : "")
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
                      className: ik.B4,
                      children: (0, u.jsx)(tu.m, {
                          text: eh.intl.string(em.default.HQEXJM),
                          children: (0, u.jsx)(to.K, {
                              icon: ns.TrashIcon,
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
                        className: ik.B4,
                        children: (0, u.jsx)(tu.m, {
                            text: eh.intl.string(em.default["4/eeDD"]),
                            children: (0, u.jsx)(to.K, {
                                icon: iv.MaximizeIcon,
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
function iI(e) {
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
                    Promise.all(n.map((e) => (0, t3.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, n2.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, lo.B0)(t, n[l].image.attachment_id),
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
        className: ik.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(ik.fF, "gallery" === m ? ik.nV : ik.nM, { [ik.m3]: c }),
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
            (0, u.jsx)(iS, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eh.intl.string(/\bicons?\b/i.test(n.question) ? em.default.qU4WN6 : em.default.cbMDDB),
            }),
        ],
    });
}
function iS(e) {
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
        className: ik.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: ik.QJ,
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: ib.ImagePlusIcon,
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
                              icon: ij.LinkIcon,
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
                        className: ik.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, l8.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: ik.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: ik.Hs,
                              children: (0, u.jsx)(iy.k, {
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
                              className: ik.gd,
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
                                  (0, u.jsx)(rp.Q, {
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
function iN(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(tr.D, {
        className: d()(ia.uK, { [ia.ue]: l, [ia.h4]: !0 === a }),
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
                ? (0, u.jsx)("span", { className: ia.dy, children: (0, u.jsx)(rD.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: ia.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: ia.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: ia.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: ia.ed,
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
                      className: ia.rM,
                      children: eh.intl.string(em.default.zku6r1),
                  })
                : null,
        ],
    });
}
function iE(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return rY(n)
        ? (0, u.jsx)(iI, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      iN,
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
let i_ = [],
    iP = [];
function iM(e) {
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
        f = !0 === n.multi_select ? eh.intl.string(em.default.tE8qbz) : rJ(n);
    return (0, u.jsxs)("div", {
        className: d()(ia.Ge, ia.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: ia.aK,
                      children: f,
                  }),
            (0, u.jsx)(iE, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: r1(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rY(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: ia.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: ia.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rO.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(ia.Pu, ia.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: ia.$0,
                      children: (0, u.jsx)(rp.Q, {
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
function iR(e) {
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
                                let l = await (0, rA.LW)(e, t);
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
                builds: rQ,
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
                            purpose: (0, rF.xP)(h?.link_purpose ?? u.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, p),
        [A, C] = o.useState(!1),
        [I, S] = o.useState(0),
        [N, E] = o.useState(null),
        [_, P] = o.useState(null),
        [M, R] = o.useState(null),
        [T, L] = o.useState(!1),
        D = o.useRef(null),
        [O, q] = o.useState(null),
        F = o.useRef(null),
        G = o.useRef(0),
        $ = null == r,
        U = l.questions.length,
        z = Math.min(I, U - 1),
        B = l.questions[z],
        [W, K] = o.useState({ id: B.id, expanded: !1 }),
        H = W.id === B.id && W.expanded,
        [V, X] = o.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        J = rY(B),
        Q = Z ? eh.intl.string(em.default.tE8qbz) : rJ(B),
        ee = Z
            ? (m[B.id] ?? i_)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rZ),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eh.intl.string(em.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : r0(t[e.id])),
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
                        if (o) return r1(h, f(s));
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
                                    null != l && (0, t3.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t3.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !r0(e[d])) return e;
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
                                (0, t3.gm)(e, t).then(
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
        { text: er, phase: ei } = nJ(B.question),
        ea = er === B.question,
        es = ea && V?.id === B.id && V.truncated;
    o.useLayoutEffect(() => {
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
    let eu = eh.intl.string(H ? eh.t.iTcuma : eh.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = rE(t, n);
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
                                              return (0, rA.Ol)(t, n, l);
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
    let eg = o.useCallback(
            (e) => {
                let t = rN(l, e, z);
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
        ew = o.useMemo(() => (Z ? r_(B, ee, Y, ey(B)) : null), [Y, Z, ey, B, ee]),
        ek = p[B.id] ?? iP,
        eA = w(B.id),
        eC = o.useMemo(() => {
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
                              let n = "channel" === e && "category" === t.channel_type ? "" : rR[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, ek, B.id, B.input]),
        eI = o.useCallback(
            (e, t) => {
                (x((t) => ({ ...t, [B.id]: e })), j((e) => ({ ...e, [B.id]: t })));
            },
            [B.id],
        ),
        eS = o.useCallback(() => C(!0), []),
        eN = o.useCallback(() => C(!1), []),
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
                        ? r_(B, [t.optionId], Y)
                        : r_(B, [], Y, t)
            );
        }, [a, Y, B]),
        eP = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eC, ew ?? e_, Y),
            [Y, ew, e_, eC],
        ),
        eM = o.useCallback(() => {
            null != eP && ep(eP);
        }, [eP, ep]),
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
    let eq = o.useCallback(() => {
            null != i && (eD(!0), setTimeout(i, 150));
        }, [i]),
        eF = eP ?? (null == eC && null == ew ? (a[B.id] ?? null) : null),
        eG = o.useMemo(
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
                          return null == rN(e, r, n) && "" === rE(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eF],
        ),
        e$ = null != eG,
        eU = (null != eF || e$) && !$,
        ez = z === U - 1,
        eB = o.useCallback(() => {
            $ || (null != eF ? ep(eF) : null != eG && (s(eG), eg(eG)));
        }, [eg, $, eF, ep, eG]),
        eW = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, tQ.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tQ.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tQ.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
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
                      className: ia.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: ia.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rO.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(t5.y, {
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
                              placeholder: eh.intl.string(rI(B) ? em.default.yLN1x6 : em.default["tOC+tn"]),
                              "aria-label": eh.intl.formatToPlainString(em.default["4JeYPB"], { question: B.question }),
                              disabled: $,
                              rows: 1,
                              className: ia.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(ia.$O, { [ia.fI]: eR && !eL, [ia.Oh]: eL }),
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
                className: ia.rf,
                style: null == M ? void 0 : { height: M.heading + M.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: ia.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: q,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(rv.TK, ia.R_, { [ia.TB]: "exit" === ei, [ia.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: rv.Q7,
                                      children: (0, u.jsx)(tu.m, {
                                          text: eu,
                                          children: (0, u.jsx)(to.K, {
                                              icon: H ? rq.ChevronSmallUpIcon : nY.ChevronSmallDownIcon,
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
                                : (0, u.jsx)(tr.D, {
                                      className: d()(rv.gb, rv.Q7),
                                      onClick: eq,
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
                        className: ia.Cg,
                        style: null == M ? void 0 : { insetBlockStart: M.heading },
                        children: (0, u.jsxs)("div", {
                            className: ia.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: F,
                                    className: ia.Ge,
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
                                                  className: ia.aK,
                                                  children: Q,
                                              }),
                                        (0, u.jsx)(iE, {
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
                                                                  ((n = t[B.id] ?? i_),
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
                                            ? (0, u.jsx)(ig, {
                                                  projectId: n,
                                                  question: B,
                                                  value: ek,
                                                  disabled: $,
                                                  onChange: eI,
                                                  onFocus: eS,
                                                  onBlur: eN,
                                                  fallback: rS(B) ? null : eK,
                                              })
                                            : null,
                                        null != eA ? (0, u.jsx)(rV, { link: eA, disabled: $ }) : null,
                                        null != B.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: ia.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        rS(B) ? eK : null,
                                        !0 === B.upload
                                            ? (0, u.jsx)("div", {
                                                  className: ia.$0,
                                                  children: (0, u.jsx)(rp.Q, {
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
                                          iM,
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
            U > 1 || Z || J || null != B.input || !0 === B.optional || rI(B)
                ? (0, u.jsxs)("div", {
                      className: rv.qr,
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
                              className: rv.zt,
                              children: [
                                  ev
                                      ? (0, u.jsx)(rp.Q, {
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
function iT(e) {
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
var iL = n(782068),
    iD = n(821759),
    iO = n(60498),
    iq = n(346396);
function iF(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = t.action;
    return "warning" === t.tone || "critical" === t.tone
        ? (0, u.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: iq.lm,
              children: (0, u.jsx)(nG.w, {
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
                          color: no.A.colors.ICON_SUBTLE,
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
let iG = !1;
var i$ = n(557744),
    iU = n(223347),
    iz = n(611599);
n(205816);
var iB = n(155718),
    iW = n(886094);
function iK(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iH = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function iV(e) {
    let t = Object.hasOwn(iH, e) ? iH[e] : e;
    return Object.hasOwn(eQ.xBc, t) ? eQ.xBc[t] : null;
}
function iX(e) {
    return e.type === iB.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iB.kc.USER || e.type === iB.kc.MESSAGE
          ? ""
          : "/";
}
let iY = new iz.Vy("allowConjurePlanPermissions"),
    iZ = new Map();
async function iJ(e, t) {
    if (iZ.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = eX.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, eY.Qq)(eX.Ay.getIntegrationStatus(e)))
            try {
                await (0, t_.U1)(e);
            } catch (e) {
                iY.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eX.Ay.getProject(e),
                r = l?.guild_id == null ? null : eH.A.getGuild(l.guild_id),
                i = eX.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, eY.Qq)(i)) return null;
            let a = r7.WQ(r7.iu(i?.approved_bot_permissions ?? "0"), r7.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = iV(t);
                    return null == n || r7.aI(n, eQ.xBc.ADMINISTRATOR) || r7.X8(a, n) ? e : r7.WQ(e, n);
                }, r7.BY);
            return r7.aI(s, r7.BY) ? null : (0, il.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, t_.rj)(e, l);
            } catch (e) {
                iY.warn("Could not allow the plan permissions", e);
            }
    })();
    iZ.set(e, n);
    try {
        return (await n, !0);
    } finally {
        iZ.get(e) === n && iZ.delete(e);
    }
}
function iQ(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nW.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var i0 = n(624048),
    i1 = n(890698),
    i2 = n(27232),
    i3 = n(505930);
let i4 = [1, 2, 3, 4, 5];
n(786986);
var i5 = n(693654);
function i6(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: i5.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, i1.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: i5.uf,
                children: i4.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? i2.StarIcon : i3.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: i5.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: i5.hF,
                                    "aria-label": (0, i1.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(i5.d4, { [i5.cO]: i }),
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
        n = (0, i1.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: i5.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: i5.X8,
                children: (0, u.jsx)(tu.m, {
                    text: eh.intl.string(eh.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(to.K, {
                        "aria-label": eh.intl.string(eh.t.WAI6xu),
                        icon: n$.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(rh.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(rh.B, {
                        gap: 4,
                        className: i5.wx,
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
                    (0, u.jsxs)(rh.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    i6,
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
                    (0, u.jsx)(rm.f, {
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
                    (0, u.jsx)(rh.B, {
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
var i8 = n(894443),
    i9 = n(525530),
    ae = n(688954);
function at(e, t) {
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
        if (0 === u.length || !(0, nW.BL)(s)) continue;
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
function an(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var al = n(442331),
    ar = n(245179);
function ai(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eh.intl.string(em.default.F2yVHg) };
}
var aa = n(512976),
    as = n(661095);
let au = new Set(),
    ao = new Set();
function ac(e) {
    return (
        ao.add(e),
        () => {
            ao.delete(e);
        }
    );
}
function ad(e) {
    if (!au.has(e)) for (let t of ((au = new Set([...au, e])), ao)) t();
}
function af() {
    return o.useSyncExternalStore(ac, () => au);
}
function am(e) {
    if ("assistant" !== e.role) return null;
    let t = ai(e.projectEvent);
    return null != t ? t : (0, nW.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ah(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? am(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ag(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eh.intl.string(em.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != am(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let ap = [];
function ax(e, t, n) {
    let l = af(),
        r = (0, h.bG)([ar.A], () => null != n && ag(n, ar.A.getMessages(e), l), [e, n, l]),
        i = (0, h.bG)(
            [ar.A],
            () => null != n && ar.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, h.bG)([ar.A], () => null != n && ah(ar.A.getMessages(e)).has(n), [e, n]),
        summary: (0, h.yK)(
            [al.A, rw.A],
            () => {
                var n;
                let l = al.A.getSettings(e);
                return null == t || null == l
                    ? ap
                    : ((n = (e) => rw.A.getChannel(e)?.name ?? null),
                      (0, aa.f8)(t, l).flatMap((e) => {
                          let t = (0, aa.Fk)(e, l);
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
                                                      })(t.def, (0, as.MQ)(l, t.def), n),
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
var av = n(519325);
function ab(e, t) {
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
            let l = (0, aa.f8)(e, t);
            return l.length > 0 && 0 === (0, aa.C3)({ keys: l }, t, !0);
        })(n, t, r),
        s = e.canceled ? "canceled" : a ? "saved" : i ? "superseded" : "open";
    return {
        status: s,
        presentation: (0, aa.xn)(n, t),
        needed: "open" === s ? (0, aa.C3)(n, t, r) : 0,
        form: { kind: "settings", request: n, askId: l },
    };
}
let aj = new Set();
function ay(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, t0.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tW.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => ad(i) : void 0,
    });
}
var aw = n(694264);
function ak(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => ay(t, n.form), [n, t]),
        i = eh.intl.string(em.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: aw.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: aw.P,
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
            (0, u.jsx)(tu.m, {
                text: eh.intl.string(em.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(to.K, {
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
var aA = n(975571),
    aC = n(427123);
let aI = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
function aS(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var aN = n(874421),
    aE = n(932111),
    a_ = n(765178),
    aP = n(940874);
function aM(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aP.tp)(e, t.id, n);
}
var aR = n(404373),
    aT = n(89222);
function aL(e) {
    return "" !== aT.A.getDraft(e).trim();
}
var aD = n(29080);
function aO(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nB.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nB.Lf)(r) }),
    };
}
var aq = n(62617);
function aF(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aG(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function a$(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aU(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function az(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aB(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aW(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aK(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aH(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aV(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aq.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, aq.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((aF.asset = { kind: "illocon", width: 64, height: 64 }),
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
        snail: { Illocon: aF, tint: "var(--illo-yellow-40)" },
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
    let t = (0, nB.SY)(e.steps);
    return null != t ? (0, nB.WQ)(t) : a2(e.task);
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
        c = (0, nB.SY)(n.steps),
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
                                  duration: (0, nX.MB)(e.durationMs),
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
                                    className: nQ.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(lq, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: nQ.iq,
                                      children: (0, u.jsx)(lD, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(n0, {
        glyph: (0, u.jsx)(nH.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: a2(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: nQ.nC,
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
    a7 = n(643210),
    a8 = n(648127),
    a9 = n(372795),
    se = n(163897);
let st = "conjure-browser-viewer";
function sn(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, h.yK)(
            [a7.A],
            () =>
                n.flatMap((e) => {
                    let n = a7.A.getTab(t, e);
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
        s = (0, t0.Ry)(st),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, a8.i)(l.session);
    return (0, u.jsxs)(tr.D, {
        innerRef: i,
        className: d()(se.Nr, h && se.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, t0.mM)(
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
            [ar.A],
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
                })(ar.A.getMessages(t));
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
                    [ar.A],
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
                        })(ar.A.getMessages(e), t, i),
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
                            await (0, t_.r)(e);
                        } catch {
                            ((d.current = !1), m(!1));
                            let e = eh.intl.string(em.default["xSbZZ/"]);
                            (p(e), a_.O.announce(e, "assertive"));
                            return;
                        }
                        (m(!1),
                            u("allowed"),
                            a_.O.announce(eh.intl.string(em.default["3uwqln"]), "polite"),
                            l(eh.intl.string(em.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        a_.O.announce(eh.intl.string(em.default["7xEld5"]), "polite"),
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
        (0, u.jsx)(lK, {
            title: eh.intl.string(em.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: su.r,
                children: (0, u.jsxs)(rh.B, {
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
                            ? (0, u.jsxs)(rh.B, {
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
    return (0, u.jsx)(lK, {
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
                                r = await (0, lA.Mg)(e, l);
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
    sw = new Set([iB.kc.CHAT, iB.kc.USER, iB.kc.MESSAGE]);
function sk(e) {
    return e.type ?? iB.kc.CHAT;
}
function sA(e) {
    return sw.has(sk(e));
}
function sC(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function sI(e, t) {
    let n = sy.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !sC(e)), ...n.filter(sC)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || sC(r) || l.push(r);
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
                    case iB.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iB.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(sC),
        o = i.length > 0 ? sI([...i, ...u], !0) : sI("both" === t ? [...s, a] : s, !1);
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
    sP = [eO.q7.ACTIVITY, eO.q7.APP_CHANNEL, eO.q7.VOICE_CHANNEL, eO.q7.OVERLAY];
function sM(e) {
    return sP.find((t) => sj(e, t)) ?? null;
}
let sR = 1920 / 1018;
function sT(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let sL = sT(24, 1018),
    sD = sT(24, 1920);
function sO(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var sq = n(90947),
    sF = (((a = {}).IMAGE = "image"), a),
    sG = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    s$ = n(142288),
    sU = n(773669);
let sz = [],
    sB = {},
    sW = {};
function sK(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sH(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sF.IMAGE,
        visibility: sG.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var sV = n(127258),
    sX = n(803306),
    sY = n(587895),
    sZ = n(432005),
    sJ = n(963852),
    sQ = n(95701),
    s0 = n(619019);
let s1 = new sQ.nA({ id: "1337", guild_id: "1337", type: eQ.rbe.GUILD_TEXT, name: "preview" });
function s2(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, h.bG)([lS.default], () => lS.default.getUser(e), [e]);
    return (
        o.useEffect(() => {
            r && i?.username !== t && (0, sX.nj)(new s0.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let s3 = /^@\S+/,
    s4 = /\s*\(Preview\)$/i,
    s5 = /^[\p{L}\p{N}\p{M}_-]/u;
var s6 = n(775602);
let s7 = [em.default["3eTjcV"], em.default.l3j5nS];
var s8 = n(97808),
    s9 = n(486020),
    ue = n(46054),
    ut = n(200700);
let un = {
        alert: { label: () => eh.intl.string(em.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eh.intl.string(em.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eh.intl.string(em.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eh.intl.string(em.default.RGzFNK), blockedStyle: !1 },
    },
    ul = {
        blocked: { label: () => eh.intl.string(em.default.YdnZ8q), tone: "red" },
        alert: { label: () => eh.intl.string(em.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eh.intl.string(em.default.RGzFNK), tone: "green" },
    },
    ur = ["blocked", "alert", "allowed"],
    ui = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function ua(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eh.intl.formatToPlainString(eh.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, ut.getFriendlyDurationString)(n))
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
var us = n(984097),
    uu = n(13673);
let uo = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function uc(e) {
    let { example: t } = e,
        n = ua(t);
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
let ud = ["glazedgamer", "sprinkles", "donutking"];
function uf(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = un[n.outcome];
    return (0, u.jsxs)("li", {
        className: d()(us.nM, { [d()(us.HV, uu.DX)]: a }),
        children: [
            (0, u.jsx)(te.A, { children: `${i()}: ` }),
            (0, u.jsx)("span", {
                className: us.my,
                children: (0, u.jsx)(s8.eu, {
                    src: (0, s9.AE)(void 0, void 0),
                    size: lC._3.SIZE_24,
                    "aria-label": eh.intl.string(em.default["1yI0xV"]),
                }),
            }),
            (0, u.jsxs)("div", {
                className: us.fw,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), ue.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, u.jsx)(uc, { example: n }) : null,
                ],
            }),
        ],
    });
}
function um(e) {
    let { group: t, firstIndex: n } = e,
        l = o.useId(),
        r = ul[t.section],
        i = new Set(t.examples.map(ua)),
        a = 1 === i.size ? t.examples.map(ua)[0] : null;
    return (0, u.jsxs)("div", {
        className: us.UO,
        children: [
            (0, u.jsxs)("div", {
                className: us.RZ,
                children: [
                    (0, u.jsx)(k.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: uo[r.tone],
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
                                      className: us.IQ,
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
                className: us.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, u.jsx)(uf, { example: e, username: ud[(n + t) % ud.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function uh(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            ur
                .map((e) => ({ section: e, examples: t.filter((t) => ui[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, u.jsxs)("div", {
        className: us.Nr,
        children: [
            "" !== r
                ? (0, u.jsx)("div", {
                      className: us.hk,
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
                    um,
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
var ug = n(276293),
    up = n(460905),
    ux = n(110384),
    uv = n(365199),
    ub = n(633018),
    uj = n(763754),
    uy = n(267508),
    uw = n(20851),
    uk = n(692508),
    uA = n(798819);
function uC(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, u.jsxs)("div", {
        className: d()(uA.item, uA.labelContainer, uA.colorDefault, {
            [uA.focused]: !0 === t.highlighted,
            [uA.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, u.jsx)("div", {
                      className: uA.iconContainerLeft,
                      children: (0, u.jsx)(n, { color: "currentColor", className: uA.icon }),
                  })
                : null,
            (0, u.jsx)("div", { className: d()(uA.label, uk.Gy), children: t.label }),
            null != l
                ? (0, u.jsx)("div", {
                      className: uA.iconContainer,
                      children: (0, u.jsx)(l, { color: "currentColor", className: uA.icon }),
                  })
                : null,
        ],
    });
}
function uI(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = o.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, u.jsx)("img", { src: l, alt: "", className: d()(t, uk.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eh.intl.string(eh.t["5IEsGx"]), icon: ux.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eh.intl.string(eh.t.LYju5J), muted: !0 };
    return (0, u.jsx)("div", {
        className: d()(uA.menu, uk.MK),
        "aria-hidden": !0,
        children: (0, u.jsxs)("div", {
            className: uA.scroller,
            children: [
                (0, u.jsx)(uC, { item: i }),
                (0, u.jsx)("div", { className: uA.separator }),
                (0, u.jsx)(uC, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function uS() {}
function uN(e) {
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
        } = ((t = (0, h.bG)([lS.default], () => lS.default.getCurrentUser())),
        (n = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, h.bG)([sY.A], () => sY.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eh.intl.string(em.default.JEYq8M)),
        (a = (0, h.bG)([lS.default], () => (null != l ? lS.default.getUser(l) : void 0), [l])),
        (c = s2("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (m = s2("31338", eh.intl.string(em.default["9iAOsw"]), { discriminator: "0003" })),
        (g = s2("31339", (0, lN.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, sZ.rh)({
                                          ...(0, sJ.Ay)({
                                              channelId: s1.id,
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
                                                        type: sV.G.APPLICATION_COMMAND,
                                                        user: (0, sJ.Vi)(s),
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
                                                  for (let e of [t.username, t.username.replace(s4, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!s5.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(s3, `<@${t.id}>`);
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
    let y = s1.name;
    return (0, u.jsxs)("div", {
        className: uk.Ix,
        children: [
            (0, u.jsxs)("div", {
                className: uk.ZO,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(ug.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, u.jsx)("ol", {
                className: d()(uk.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, u.jsxs)(
                        "li",
                        {
                            className: null != r ? uk.Rz : void 0,
                            children: [
                                (0, u.jsx)(uw.A, {
                                    message: n,
                                    channel: s1,
                                    author: (0, uj.FT)(n.author, s1),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, u.jsx)(uy.A, { message: n, channel: s1 }) : void 0,
                                    usernameClassName: r?.target === "user" ? uk.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, u.jsx)("div", {
                                          className: uk.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, u.jsxs)(n8.Ay, {
                                              children: [
                                                  (0, u.jsx)(n8.qv, {
                                                      label: eh.intl.string(eh.t.lfIHs4),
                                                      icon: up.ReactionIcon,
                                                      onClick: uS,
                                                  }),
                                                  (0, u.jsx)(n8.qv, {
                                                      label: eh.intl.string(eh.t["5IEsGx"]),
                                                      icon: ux.ArrowAngleLeftUpIcon,
                                                      onClick: uS,
                                                  }),
                                                  (0, u.jsx)(n8.qv, {
                                                      label: eh.intl.string(eh.t["UKOtz+"]),
                                                      icon: uv.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: uS,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, u.jsx)("div", {
                                          className: "user" === r.target ? uk.ET : uk.je,
                                          inert: !0,
                                          children: (0, u.jsx)(uI, {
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
                className: uk.DA,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(ub.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var uE = n(332173);
function u_(e) {
    let { name: t } = e;
    return (0, u.jsxs)(uE.A, { children: ["/", t] });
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
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(u_, { name: e.name }, e.start) : e.text));
}
n(827669);
var uM = n(757789),
    uR = n(26137),
    uT = n(231483),
    uL = n(558393);
let uD = { frame: em.default.Z2bt4u, bot: em.default.EbvC13, commands: em.default.EbvC13, automod: em.default.tiMvei },
    uO = {
        user_widget: { server: em.default.VlI3et, personal: em.default.njJ4YL },
        overlay_widget: { server: em.default.nUcjJ1, personal: em.default.RDpKqP },
    };
function uq(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var uF = n(573634);
let uG = {
    frame: tg.GameControllerIcon,
    overlay_widget: uM.WindowTopIcon,
    user_widget: uR.UserCircleIcon,
    bot: tp.RobotIcon,
    commands: tp.RobotIcon,
    automod: uT.ShieldIcon,
};
function u$(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(uF.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uU(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: uF.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: uF.jw,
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
function uz(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: uF.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(uF.Vo, uF.G),
                children: (0, u.jsx)(td.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: uF.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function uB(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: uF.wZ,
        children: t.map((e, t) => {
            let n = iX(e),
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
                                ? (0, u.jsx)(u_, { name: e.name })
                                : (0, u.jsx)(uE.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function uW(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: uF.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: uF.Aw,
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
function uK(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uq(t) ? td.AppsIcon : uG[t.kind],
        o = (function (e, t) {
            if (uq(e)) return eh.intl.string(em.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = uO[e.kind];
                return eh.intl.string(t ? n.server : n.personal);
            }
            return eh.intl.string(uD[e.kind]);
        })(t, n),
        c = n && t.kind in uO ? eh.intl.string(em.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: uF.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: uF.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: uF.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: uF.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(uP, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(uW, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: uF.PG, children: i }) : null,
        ],
    });
}
function uH(e) {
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
        className: uF.aN,
        children: [
            (0, u.jsxs)("div", {
                className: uF.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: uF.yF, role: "separator" }),
                            (0, u.jsx)(uK, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? uL.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: em.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = iV(e)) ? (0, iW.A)(t, r) : iK(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: em.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iK,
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
                                                      u$,
                                                      { caption: n, children: (0, u.jsx)(uU, { labels: l }) },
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
                                                                      : [{ name: eB(t.name) }]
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
                                                                u$,
                                                                {
                                                                    className: uF.Iw,
                                                                    caption: eh.intl.formatToPlainString(
                                                                        em.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: uF.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                uz,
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
                                                                    u$,
                                                                    {
                                                                        caption: eh.intl.string(em.default.MY6UGJ),
                                                                        children: (0, u.jsx)(uU, { labels: r }),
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
                                                              u$,
                                                              {
                                                                  caption: eh.intl.string(eh.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(uB, { commands: e.commands }),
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
var uV = n(633075),
    uX = n(268925),
    uY = n(27399);
function uZ(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()),
        r = o.useMemo(() => new uV.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: uY.H,
              children: (0, u.jsx)(uX.A, {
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
var uJ = n(443863);
function uQ(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: sT(i.width * t, 1920), height: sT(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(sb, { projectId: n }),
            (0, u.jsx)("div", {
                className: uJ.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": sL,
                    "--custom-conjure-plan-overlay-widget-end": sD,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: uJ.M7, onError: a }),
            }),
        ],
    });
}
function u0(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t3.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, n2.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, lo.B0)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function u1(e) {
    return new Promise((t) => setTimeout(t, e));
}
function u2(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await u1(50);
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
            className: d()(uJ.nj, uJ.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(sR) },
            children: (0, u.jsx)(uQ, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function u3(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, iw._)(t, r);
    return a
        ? null
        : (0, u.jsx)(tr.D, {
              className: uJ.xX,
              onClick: () => u0(t, [{ id: r, alt: l }], 0),
              "aria-label": eh.intl.string(em.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: uJ.sN, onError: s }),
          });
}
function u4(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, iw._)(t, r),
        [c, f] = o.useState(!1),
        [m, g] = o.useState(!1),
        {
            slide: p,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, h.bG)([s6.Ay], () => s6.Ay.useReducedMotion),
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
                null == i ? null : (0, u.jsx)(u2, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: uJ.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, u.jsx)(tr.D, {
                      className: d()(uJ.xX, uJ.nj, { [uJ.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(sR) },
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
                                  t = await (0, t3.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), u1(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, n2.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, lo.B0)(n, l) },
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
                                ? (0, u.jsx)("img", { src: i, alt: b, className: uJ.Ac, onError: s })
                                : (0, u.jsx)(uQ, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: uJ._4,
                      role: "group",
                      "aria-label": eh.intl.string(em.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              tr.D,
                              {
                                  className: d()(uJ.c, { [uJ.Cw]: p === t }),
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
function u5(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, iw._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(tr.D, {
                  className: uJ.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: uJ.rA, onError: s }),
              }),
          });
}
function u6(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eh.intl.formatToPlainString(em.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: uJ.Op,
              children: (0, u.jsxs)("div", {
                  className: uJ.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eh.intl.string(em.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: uJ.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(u5, { projectId: t, id: r, alt: i, onOpen: () => u0(t, l, n) }, r);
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
        C = o.useRef(!0);
    o.useEffect(
        () => (
            (C.current = !0),
            () => {
                C.current = !1;
            }
        ),
        [],
    );
    let I = null != v;
    (o.useEffect(() => {
        I || ((A.current = !1), (w.current = !1), y(!1));
    }, [I]),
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
            let { widget_config: n, widget_preview: l = sW } = t,
                r = (0, h.bG)([sU.default], () => sU.default.locale),
                i = (0, h.bG)([eX.Ay], () => {
                    let t = eX.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(sB);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t3.PK)(e, l.id).then(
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
                                                          ...sK(n),
                                                          ...(null != n.fallback ? { fallback: sK(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = sq.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  if (!(0, s$.n7)(a)) return null;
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
                                          applicationAssets: Object.keys(n).map(sH),
                                          getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                          localizedStrings: sz,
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
    let P = p.what_changed?.trim() ?? "",
        M =
            ((t = p.commands),
            o.useMemo(
                () =>
                    t
                        .filter((e) => "/" === iX(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = sM(p))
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
                    null != d && null != m ? { experienceId: m, design: d, size: eF(p.overlay_widget ?? null) } : null,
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
        O = (0, h.bG)(
            [eX.Ay, eH.A],
            () => {
                let e = eX.Ay.getProject(g)?.guild_id;
                return null != e ? (eH.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        q =
            E && null != x
                ? eh.intl.formatToPlainString(em.default.YZ3qJs, { version: x.version })
                : eh.intl.string(em.default["3b6e7o"]),
        F = E ? (0, u.jsx)(lV, { children: eh.intl.string(em.default.hF2c41) }) : null;
    return (0, u.jsxs)(lX, {
        title: q,
        meta: F,
        superseded: E,
        bodyClassName: uJ.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: uJ.Qs,
                children: (0, u.jsx)(uH, {
                    appName: L ?? p.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: O,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(uP, { text: p.summary, commandNames: M }),
                            }),
                            (0, u.jsx)(u6, { projectId: g, proposal: p }),
                            "" !== P
                                ? (0, u.jsxs)("section", {
                                      className: uJ.uW,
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
                                              children: (0, u.jsx)(uP, { text: P, commandNames: M }),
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
                                            ? (0, u.jsx)(u3, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eh.intl.string(
                                                      null == (t = sM(p)) ? em.default["3/aHX6"] : s_[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, u.jsx)(u4, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, u.jsx)(uZ, { ...N }) : null;
                            case "automod":
                                return null != p.automod && p.automod.examples.length > 0
                                    ? (0, u.jsx)(uh, { automod: p.automod })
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
                                        (r = l.some((e) => "command" === e.kind || sC(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, u.jsx)(uN, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: M,
                }),
            }),
            null == v || E
                ? null
                : (0, u.jsxs)("div", {
                      className: uJ.qr,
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
                                          let e = await iJ(g, p),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !C.current ||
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
                                              ((w.current = !1), C.current && !A.current && y(!1));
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
function u8(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function u9(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && u8(t, e.status);
}
let oe = new WeakMap();
var ot = n(585412);
function on(e) {
    let { projectId: t, publish: n } = e,
        l = (0, ot.A)(t, n);
    return (0, u.jsx)(b.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function ol(e) {
    let { projectId: t, cta: n } = e,
        l = (0, eZ.Ay)(t);
    return null != l && u9(l, n)
        ? (0, u.jsxs)(rh.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(on, { projectId: t, publish: l }),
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
var or = n(303345),
    oi = n(416473),
    oa = n(289830);
function os(e) {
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
                        (await (0, oi.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof or.A ? e.message : eh.intl.string(em.default.EXceox)), i("error"));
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
    return (0, u.jsx)(lK, {
        title: eh.intl.string(em.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: oa.r,
            children: [
                (0, u.jsxs)("div", {
                    className: oa.z,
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
var ou = n(989271);
function oo(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(tr.D, {
        className: d()(ou.nM, { [ou.f1]: i, [ou.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eh.intl.formatToPlainString(em.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: ou.jo,
                children: [
                    n
                        ? (0, u.jsx)(n6.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: ou.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: ou.G9,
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
function oc(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(lK, {
        title: eh.intl.string(em.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                oo,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var od = n(313537),
    of = n(125372);
let om = {
        add_to_server: em.default["7SD3ul"],
        remove_from_server: em.default.ErhKil,
        change_server: em.default["1E5/ay"],
    },
    oh = {
        add_to_server: em.default["Wy+mGW"],
        remove_from_server: em.default.vUWHZe,
        change_server: em.default.MfnSEe,
    };
var og = n(404938),
    op = n(905399),
    ox = n(733791),
    ov = n(680032),
    ob = n(141227),
    oj = n(127062),
    oy = n(280645),
    ow = n(177953),
    ok = n(950305),
    oA = n(152367),
    oC = n(664121),
    oI = n(32924);
let oS = {
    bots: tp.RobotIcon,
    channels: td.AppsIcon,
    test_app: oj.BeakerIcon,
    profile_widget: oy.IdCardIcon,
    overlay: tg.GameControllerIcon,
    automod: uT.ShieldIcon,
    collaboration: ow.GroupIcon,
    only_you: ok.UserIcon,
    location: oA.MagicWandIcon,
    server: oC.ServerIcon,
    settings: v.SettingsIcon,
};
function oN(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(rh.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eh.intl.string(em.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: oI.aP,
                children: t.map((e) => {
                    let t = oS[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: oI.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: oI.Kk,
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
function oE(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, t_.GO)(e.id), [e.id]);
            let i = (0, ox.Bs)(e.id),
                a = (0, h.bG)(
                    [eX.Ay, tO.A],
                    () => {
                        let t = tO.A.getPublishStatus(e.id)?.publishState;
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
                g = o.useMemo(() => (0, ov.wJ)(e, c, d), [e, c, d]),
                p = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, i0.u6)(e.id));
                    try {
                        await (0, t_.kY)(e.id);
                    } catch {
                        return ((0, i0.MX)(e.id), r(eh.intl.string(em.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, ob.Ay)(e, "removed"));
                    let t = eX.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eh.intl.formatToPlainString(t ? em.default.tOu7uv : em.default.TWYUzf, { app: m });
                }, [m, a, i, e]);
            return {
                appName: m,
                rows: g,
                destructive: f,
                keptChannels: null == c ? null : (0, ox.Mi)(c),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(og.a, {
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
                    null != e && ((0, g.P0)({ text: e, variant: "success" }), (0, t0.s7)(), (0, op.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(rh.B, {
            gap: 12,
            children: [
                (0, u.jsx)(oN, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var o_ = n(691885);
function oP(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, of.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        h = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(r2.Ay, { guild: e, size: r2.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(og.a, {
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
                    ((0, g.P0)({ text: e, variant: "success" }), (0, t0.s7)(), null != n && (0, op.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(rh.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(o_.l, {
                          label: eh.intl.string(em.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(oN, { rows: d }) : null,
            ],
        }),
    });
}
function oM(e) {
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
            latest: C,
            done: I,
            note: S,
        } = ((n = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(x), [x])),
        (l = (0, od.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, h.bG)([eH.A], () => eH.A.getGuild(t)?.name, [t]) ?? eh.intl.string(em.default["6bhivN"])),
        (a = (0, of.Y3)(x).length > 0),
        (s = (0, h.bG)(
            [ar.A],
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
                })(ar.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, h.bG)(
                [ar.A],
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
                    })(ar.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, eX.PV)(n)),
        (m = "remove_from_server" !== v.action),
        (g = d && f ? { kind: v.action, label: eh.intl.string(om[v.action]), disabled: m && !a } : null),
        (p = null),
        d && !f
            ? (p = eh.intl.string(em.default.Kt9exT))
            : g?.disabled === !0 && (p = eh.intl.string(em.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: s,
            done: o ? eh.intl.formatToPlainString(oh[v.action], { server: i }) : null,
            note: p,
        }),
        N = v.keep_label,
        E = j || C,
        _ = E && null != A,
        P = j && _ && null != N && null != y,
        M = I ?? (E ? S : null);
    return null != M || _
        ? (0, u.jsxs)(rh.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(rh.B, {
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
                                                  (0, t0.qf)((t) => (0, u.jsx)(oE, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, t0.qf)((e) => (0, u.jsx)(oP, { ...e, ...t }))));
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
var oR = n(431527),
    oT = n(530557),
    oL = n(628284),
    oD = n(811359),
    oO = n(383668),
    oq = n(782973),
    oF = n(971824),
    oG = n(114339);
function o$(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, h.bG)([al.A], () => al.A.getSettings(e), [e]),
                i = ax(e, l?.request ?? null, l?.askId),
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
                s = ab(a.ask, r),
                u = (function (e, t) {
                    let [n, l] = o.useState(() => an(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(an(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && ad(c);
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
        c = d()(oG.Nr, lO.XR, { [oF.O]: l.awaiting }),
        f = d()(c, { [oG.rO]: l.entering }),
        m =
            l.tags.length > 0
                ? (0, u.jsx)(oR.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: oT.KeyIcon })),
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
                        className: oG.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: oG.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(oL.CircleCheckIcon, {
                                    size: "xs",
                                    color: no.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: oG.o1,
                        children: (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(eh.t.bt75uw),
                            onClick: () => ay(t, l.editForm),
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
                      className: oG.o1,
                      children: (0, u.jsx)(b.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => ay(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(oD.A, {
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
                              className: oG.o1,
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
var oU = n(505932),
    oz = n(165648);
function oB(e) {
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
        x = o.useMemo(() => (0, nB.Jf)(n, l), [n, l]),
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
            className: nQ.pj,
            "data-live": !1,
            children: (0, u.jsx)(n0, {
                glyph: (0, u.jsx)(aD.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eh.intl.string(em.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, nB.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = a1(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = a4(w);
    return (0, u.jsxs)("ol", {
        className: nQ.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(lz, {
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
                      className: nQ.YO,
                      children: (0, u.jsx)(l1, { todos: j, provisional: d, agents: C, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function oW(e) {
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
            hoistedProse: C = !1,
            hoistedAttachmentsHost: I,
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
            () => aO({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: O, lastStreamedMessage: q, showsClosingMessage: F, closingContent: G } = D,
        $ = (0, h.bG)([al.A], () => null != al.A.getSettings(t), [t]),
        U = (C ? I : void 0) ?? D.attachmentsHost,
        z = F && !C,
        B = null == s ? null : (0, u.jsx)(lb, { projectId: t, attachments: s }),
        W = null == B ? null : (0, u.jsx)("div", { className: nQ.MT, children: B }),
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
        className: nQ.ue,
        children: [
            O.length > 0 && !C
                ? (0, u.jsx)("ol", {
                      className: nQ.dO,
                      children: O.filter((e) => "todos" !== e.type).map((e) =>
                          (0, u.jsxs)(
                              "li",
                              {
                                  className: nQ.DV,
                                  children: [
                                      (0, u.jsx)("div", {
                                          className: oz.PT,
                                          children: (0, oU.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === U && e === q ? W : null,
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
                        className: d()(nQ.ky, lO.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(oz.PT, nQ.cW),
                                children: (0, oU.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? W : null,
                            K,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(o$, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: g,
                      awaiting: "open" === g ? m : void 0,
                  })
                : null,
            null != p && $ ? (0, u.jsx)(o$, { projectId: t, kind: "settings", request: p, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || z) ? null : B,
            null != v ? (0, u.jsx)(ol, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(oc, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != S ? (0, u.jsx)(sd, { proposal: S, onRestore: N }) : null,
            null != P ? (0, u.jsx)(oM, { projectId: t, change: P, current: M, onReply: L }) : null,
            null != R ? (0, u.jsx)(so, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(os, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : K,
        ],
    });
}
var oK = n(235599),
    oH = n(408634),
    oV = n(783977),
    oX = n(140177),
    oY = n(339200),
    oZ = n(234320),
    oJ = n(191023),
    oQ = n(285796),
    o0 = n(153171);
function o1(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(n3.p, {
        name: eh.intl.string(em.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: ng.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(oJ.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: ng.OY,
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
            className: o0.o1,
            onClick: () => {
                Q(t)?.active === !1 ? er(t) : ee(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eh.intl.string(em.default.N852dj),
            children: (0, u.jsx)(oQ.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function o2(e) {
    let { send: t } = e,
        n = eh.intl.string(em.default.xhFsEP),
        l = o.useCallback(() => {
            null != t.thumbUrl &&
                (0, n2.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, u.jsxs)(n3.p, {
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
            "uploading" === t.status ? (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: o0.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(rp.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eh.intl.string(em.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var o3 = n(831544),
    o4 = n(933832),
    o5 = n(490454),
    o6 = n(434899),
    o7 = n(681531);
function o8(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eh.intl.string(em.default.tnTX4N);
    return (0, u.jsx)(tu.m, {
        text: r,
        keyboardShortcut: o5.tc.binds["0"],
        ariaHidden: !0,
        children: (0, u.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            "aria-keyshortcuts": o5.wC,
            children: (0, u.jsx)(o3.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function o9(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, h.bG)([s6.Ay], () => s6.Ay.useReducedMotion),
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
            (0, u.jsx)(tu.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(to.K, {
                    icon: nu.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, u.jsx)(o6.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, u.jsx)(tu.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(to.K, {
                    buttonRef: a,
                    icon: o4.CheckmarkLargeIcon,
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
var ce = n(674966),
    ct = n(719442),
    cn = n(355622),
    cl = n(408018),
    cr = n(186306),
    ci = n(323350),
    ca = n(35277),
    cs = n(306749),
    cu = n(267102),
    co = n(259691);
let cc = (0, sQ.createChannelRecord)({ id: "1", type: eQ.rbe.DM });
function cd(e) {
    let t = oY.VW.end(e, []);
    return { anchor: t, focus: t };
}
function cf(e) {
    return (0, ci.WO)(oY.VW.richValue(e), { mode: "raw" });
}
function cm(e, t) {
    ((e.children = (0, cl.x7)(t)), (e.selection = cd(e)), e.onChange());
}
function ch(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(aE.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(co.A, { attachmentId: r }), n] });
}
var cg = n(382541);
class cp {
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
        let { ticket: e, baseUrl: t } = await (0, cg.dv)(this.options.projectId);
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
var cx = n(24898);
let cv = n.p + "worklet.bc3f3052e4ffcd05.js";
async function cb() {
    let e = cx.Ay.getInputDeviceId(),
        t = cx.Ay.getInputDevices()[e]?.name,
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
function cj(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function cy(e) {
    for (let t of e.getTracks()) t.stop();
}
var cw = n(765682),
    ck = n(839998),
    cA = n(950189),
    cC = n(347111),
    cI = n(417461),
    cS = n(120234),
    cN = n(901173),
    cE = n(161431),
    c_ = n(695184),
    cP = n(661191),
    cM = n(503275);
function cR(e, t) {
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
                [ar.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  ar.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                (null != l && (0, cM.Y_)(l), null != r && (0, cM.Y_)(r), i.forEach(cM.Y_));
            }, [l, r, i]),
            (a = (0, h.bG)([lS.default], () => (null == l ? null : lS.default.getUser(l)), [l])),
            (s = (0, h.bG)([lS.default], () => (null == r ? null : lS.default.getUser(r)), [r])),
            (u = (0, h.yK)([lS.default], () => i.map((e) => lS.default.getUser(e)).filter((e) => null != e), [i])),
            o.useMemo(() => ({ creator: a ?? null, originalCreator: s ?? null, collaborators: u }), [a, s, u])),
        g = (0, h.bG)([e4.default], () => e4.default.getId()),
        p = null != d && (0, eO.pL)(d) ? d.guild_id : void 0,
        x = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            c && null != p && null != x && c_.A.requestMembers(p, x, 100);
        }, [c, p, x]),
        (0, h.yK)(
            [ie.Ay, eH.A, lS.default],
            () => {
                if (null == x) return [];
                let e = null != p ? eH.A.getGuild(p) : null,
                    t = (t) => (0, cN.mO)(t, x, null != e ? ie.Ay.getNick(e.id, t.id) : null),
                    n = new Set(d?.collaborator_role_ids ?? []),
                    l = null != e && n.has(cP.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : ie.Ay.getMemberIds(e.id)
                                  .map((e) => lS.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (ie.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              it.$3({ permission: eQ.xBc.MANAGE_GUILD, user: r, context: e })),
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
var cT = n(143129),
    cL = n(573435),
    cD = n(570597),
    cO = n(723678),
    cq = n(537538);
let cF = lC._3.SIZE_16,
    cG = (0, lC.FT)(cF);
function c$(e) {
    let { projectId: t, disabled: n = !1, attachedBelow: l = !1 } = e,
        r = (0, cO.Ay)(t),
        i = (0, h.bG)([eX.Ay], () => eX.Ay.getProject(t)?.guild_id ?? void 0, [t]),
        a = (0, cI.Us)(t),
        s = (0, cI.zT)(),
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
        C = (0, cD.X)(
            y.map((e) => (0, lN.mG)(e)),
            y.length,
        ),
        I = eh.intl.string(eh.t.WAI6xu);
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
                            users: C,
                            avatarsHook: (e, t) =>
                                (0, u.jsxs)(
                                    "span",
                                    {
                                        className: cq.HD,
                                        children: [
                                            (0, u.jsx)(te.A, { children: C }),
                                            w.map((e, t) => {
                                                let n = t < w.length - 1;
                                                return (0, u.jsx)(
                                                    cL.Ay,
                                                    {
                                                        className: d()(cq.h$, { [cq.Ah]: n }),
                                                        width: cG,
                                                        height: cG,
                                                        mask: n ? cL.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                                                        children: (0, u.jsx)(s8.eu, {
                                                            src: e.getAvatarURL(i, cG),
                                                            size: cF,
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
                            (0, u.jsx)(cT.d, {
                                label: eh.intl.string(em.default["GXR2+3"]),
                                hideLabel: !0,
                                checked: a,
                                disabled: n,
                                onChange: (e) => (0, cI.h0)(t, e),
                            }),
                            (0, u.jsx)(tu.m, {
                                text: I,
                                ariaHidden: !0,
                                children: (0, u.jsx)(tr.D, {
                                    className: cq.b,
                                    onClick: cI.l7,
                                    "aria-label": I,
                                    "data-testid": "conjure-collaborator-chat-bar-dismiss",
                                    children: (0, u.jsx)(n$.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var cU = n(957071),
    cz = n(927659),
    cB = n(351906),
    cW = n(407653),
    cK = n(322915);
function cH(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, h.bG)([cB.A], () => cB.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      cz.Ay.User,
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
                      cz.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(cW.A, { projectId: n, file: e.file, className: cK.Vk }),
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
    return (0, u.jsx)(cz.Ay, {
        id: t,
        className: cK.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eh.intl.string(em.default.Vb3sUg),
            children: [
                m.length > 0
                    ? (0, u.jsx)(cV, { titleId: o, title: eh.intl.string(em.default.Vb3sUg), children: m })
                    : null,
                g.length > 0
                    ? (0, u.jsx)(cV, { titleId: c, title: eh.intl.string(em.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function cV(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: cK.Gf, children: n }),
            l,
        ],
    });
}
var cX = n(514042),
    cY = n(50311);
function cZ(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()?.id),
        i = (0, h.bG)([ar.A], () => !ar.A.isSaving(n), [n]);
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
                ) && a_.O.announce(eh.intl.formatToPlainString(em.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, u.jsx)("div", {
            className: cY.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: cY.p_,
                children: (0, u.jsx)(cQ, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: aM(n, e, r),
                }),
            }),
        });
    }
    return (0, u.jsx)(cJ, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function cJ(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eh.intl.formatToPlainString(em.default.FcsvKd, { count: n.length }),
        d = eh.intl.string(em.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: cY.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(tr.D, {
                className: cY.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: cY.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: cY.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: cY.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: cY.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(ux.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: cY.Qs,
                                children: "" !== s.content ? s.content : eh.intl.string(em.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: cY.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(cX.FileIcon, { size: "xxs", color: "currentColor" }),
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
                    (0, u.jsx)(rq.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: cY.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: cY.NY,
        role: "region",
        "aria-label": eh.intl.string(em.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(tr.D, {
                className: cY.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: cY.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: cY.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: cY.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: cY.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(nY.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: cY.ai }),
                ],
            }),
            (0, u.jsx)(nF.Ch, {
                className: cY.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: cY.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(cQ, { message: e, steerable: r, onAction: aM(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function cQ(e) {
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
        C = eh.intl.string(em.default.CXtLD2),
        I = eh.intl.string(em.default.DOb1HM),
        S = y > 0 ? eh.intl.formatToPlainString(em.default.JYmH0X, { count: y }) : null;
    return (0, u.jsxs)("li", {
        className: d()(cY.nM, { [cY.n6]: r, [cY.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => p(!0) : void 0,
        onMouseLeave: b ? () => p(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(cY.cQ, { [cY.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(tu.m, {
                                      text: eh.intl.string(em.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: cY.Pl,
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
                                      className: cY.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(tu.m, {
                              text: eh.intl.string(em.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(cY.t8, { [cY.c$]: w }),
                                  children: (0, u.jsx)(ux.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: cY.Qs,
                              children: eh.intl.string(em.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: cY.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(cY.Qs, { [cY.Rh]: w }),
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
                        ? (0, u.jsx)(tu.m, {
                              text: S,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: cY.be,
                                  "aria-label": S,
                                  children: [
                                      (0, u.jsx)(cX.FileIcon, { size: "xxs", color: "currentColor" }),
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
                      className: cY.o1,
                      children: [
                          n
                              ? (0, u.jsx)(tu.m, {
                                    text: I,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(tr.D, {
                                        className: cY.xy,
                                        "aria-describedby": f,
                                        "data-testid": "conjure-queued-row-steer",
                                        onClick: () => i("steer"),
                                        children: (0, u.jsx)(k.E, {
                                            tag: "span",
                                            variant: "body-xs/medium",
                                            color: "none",
                                            children: C,
                                        }),
                                    }),
                                })
                              : null,
                          (0, u.jsx)(tu.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(tr.D, {
                                  className: cY.DT,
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
let c0 = Object.freeze({ x: 0.5, y: 0.5 });
function c1(e) {
    return "" !== e.trim();
}
function c2(e) {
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
let c3 = "[conjure:selected] ",
    c4 = " \u2014 ";
function c5(e) {
    if (!e.startsWith(c3)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(c3.length),
        i = r.indexOf(c4),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var c6 = n(300024);
function c7(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, cM.vm)("user" === t.role ? t.userId : void 0),
        a = (0, lN.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eh.intl.string(eh.t.KD6OJJ)),
        c = o.useMemo(() => c5(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, cN.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(c6.eU, { [c6.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(tr.D, {
                className: c6.aC,
                onClick: l,
                "aria-label": eh.intl.formatToPlainString(eh.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: c6.Pf,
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
                                      className: c6.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: c6.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(tu.m, {
                text: eh.intl.string(eh.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(tr.D, {
                    className: c6.b,
                    onClick: n,
                    "aria-label": eh.intl.string(eh.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(oQ.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var c8 = n(50583),
    c9 = n(719818),
    de = n(465410);
let dt = null;
function dn(e) {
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
        (0, u.jsx)(oH.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(c9.xM, { [c9.s2]: n }),
        })
    );
}
let dl = o.memo(function (e) {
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
                secretPending: C = !1,
                onDraftHasTextChange: I,
                modelSettings: S,
                onModelSettingsChange: N,
                queued: E = [],
                visible: _ = !0,
            } = e,
            P = n && !r,
            M = (0, cI.Us)(t),
            [R, T] = o.useState(!1),
            L = o.useRef(null),
            D = o.useRef(null),
            O = (function (e) {
                let t = o.useContext(cu.Ay),
                    [n] = o.useState(() => {
                        let n = (0, ct.ie)();
                        return (
                            (n.children = (0, cl.x7)(e)),
                            (n.selection = cd(n)),
                            (0, cs.a)({
                                editor: n,
                                chatInputType: cn.oU.GENERIC_RICH_TEXTAREA,
                                channel: cc,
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
                                    for (let [t, l] of oY.VW.nodes(e, { at: [], match: oY.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(aE.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        cr.o.withMergedEntry(e, () =>
                                            oY.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    ca.b.textToVoid(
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
            [F, G] = o.useState(() => cf(O));
        (0, cS.N$)(F);
        let $ = o.useRef(F),
            [U, z] = o.useState(null),
            B = o.useCallback(() => {
                let e = cf(O);
                (e !== $.current && (($.current = e), (0, cC.I)(t, e), G(e)),
                    z(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !oY.ZF.isCollapsed(t)) return null;
                            let [n] = oY.VW.node(e, t.anchor.path);
                            return oY.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(O),
                    ));
            }, [O, t]),
            W = o.useCallback((e) => cm(O, e), [O]),
            K = "" !== F.trim(),
            V = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()?.isStaff() === !0),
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
                                    n = oY.VW.end(e, []),
                                    l = e.selection?.focus ?? n,
                                    { path: r, offset: i } = null == oY.VW.void(e, { at: l }) ? l : n,
                                    [a] = oY.VW.node(e, r),
                                    s = oY.l5.isText(a) ? a.text : "",
                                    u = (0 === i && r[r.length - 1] > 0) || /\S/.test(s.charAt(i - 1)) ? " " : "",
                                    o = /[^\s.,!?;:)]/.test(s.charAt(i)) ? " " : "",
                                    c = null;
                                function d(n) {
                                    oY.VW.withoutNormalizing(e, () => {
                                        if (null != c) {
                                            for (let t of [...e.children])
                                                e.apply({ type: "remove_node", path: [0], node: t });
                                            t.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                        }
                                        "" !== n && e.apply({ type: "insert_text", path: r, offset: i, text: n });
                                        let l = { path: r, offset: i + Math.max(0, n.length - o.length) };
                                        ca.b.select(e, { anchor: l, focus: l });
                                    });
                                }
                                return (t) => {
                                    let n = "" === t ? "" : `${u}${t}${o}`;
                                    n !== (c ?? "") &&
                                        (null == c
                                            ? cr.o.withSingleEntry(e, () => d(n))
                                            : cr.o.withMergedEntry(e, () => d(n)),
                                        (c = n));
                                };
                            })(t),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new cp({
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
                                        if (!(await ce.A.requestPermission(cw.iL.AUDIO))) return void s(null);
                                        if (i.current !== l) return;
                                        let e = await (async function (e) {
                                            let t = (0, la.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await cb(),
                                                        t = await cj(e);
                                                    if (null != e) return t;
                                                    let n = await cb();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (cy(t), cj(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function u() {
                                                return (cy(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(cv),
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
            })({ editor: O, projectId: t }),
            Y = "idle" !== X.phase,
            J = X.confirm;
        o.useEffect(() => {
            _ || J();
        }, [_, J]);
        let et = o.useRef(!1);
        o.useEffect(() => {
            (et.current && !Y && du(ti.current) && oY.VW.focus(O), (et.current = Y));
        }, [Y, O]);
        let ei = Y
                ? X.confirm
                : P
                  ? function () {
                        (oK.rL.blur(O), X.start());
                    }
                  : null,
            ea = o.useRef(null);
        o.useEffect(() => I?.(K), [K, I]);
        let es = o.useRef(t);
        o.useLayoutEffect(() => {
            es.current !== t && ((es.current = t), T(!1), cm(O, aT.A.getDraft(t)));
        }, [O, t]);
        let eu = (0, h.bG)([s6.Ay], () => s6.Ay.isSubmitButtonEnabled),
            [eo, ec] = o.useState(!1),
            [ed, ef] = o.useState(!1);
        (o.useEffect(() => {
            i ? ef(!1) : (eo && ef(!0), ec(!1));
        }, [i, eo]),
            o.useEffect(() => {
                if (!ed) return;
                let e = setTimeout(() => ef(!1), di);
                return () => clearTimeout(e);
            }, [ed]));
        let {
                drafts: eg,
                addFiles: ev,
                pasteFiles: eb,
                removeDraft: ej,
                settled: ey,
                takeRefs: ew,
            } = (0, t6.FM)({ projectId: t, surface: "chat", onUploadFile: b }),
            ek = Z.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && H(n);
            }),
            eA = Z.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eC = o.useRef(eA);
        (o.useEffect(() => {
            let e = eC.current;
            ((eC.current = eA), P && null != e && null != eA && eA !== e && oY.VW.focus(O));
        }, [eA, P, O]),
            o.useEffect(() => {
                P && p > 0 && oY.VW.focus(O);
            }, [p, P, O]));
        let eI = o.useRef(0),
            [eS, eN] = o.useState(0),
            eE = o.useRef(0),
            e_ = o.useCallback(() => {
                ((eE.current += 1), eN(eE.current));
            }, []),
            eP = o.useCallback(() => eN(0), []),
            eM = (0, t0.Rv)();
        ((0, ep.mL)(t, _ && !eM && !Y, (e) => {
            (W((0, ep.hC)($.current, e)), P)
                ? (cancelAnimationFrame(eI.current),
                  (eI.current = requestAnimationFrame(() => {
                      (oY.VW.focus(O), (O.selection = cd(O)), O.onChange(), e_());
                  })))
                : e_();
        }),
            o.useEffect(() => () => cancelAnimationFrame(eI.current), []));
        let eR = o.useRef(!1);
        o.useEffect(() => {
            if (!_) {
                eR.current = !1;
                return;
            }
            if (eM) {
                eR.current = !0;
                return;
            }
            if (eR.current || !P) return;
            let e = requestAnimationFrame(() => {
                ((eR.current = !0), du(ti.current) && oY.VW.focus(O));
            });
            return () => cancelAnimationFrame(e);
        }, [_, P, eM, O]);
        let eT = "" !== F.trim() || eg.length > 0 || ek,
            eL = P && eT && ey && !Y,
            [eD, eO] = o.useState(null),
            eq = o.useCallback(() => eO(null), []);
        o.useEffect(() => {
            if (null == eD) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eO(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eD]);
        let eF = (0, cE.rU)(t),
            [eG, e$] = o.useState(null),
            [eU, ez] = o.useState(0),
            eB = o.useMemo(() => (null != U && P ? (0, cN.OG)(U, U.length) : null), [U, P]),
            eW = eB?.start ?? null;
        o.useEffect(() => {
            null == eW ? e$(null) : (0, cE.IP)(t);
        }, [eW, t]);
        let eK = eW === eG ? null : eB,
            eH = cR(t, eK?.text ?? null),
            eV = cR(t, F.includes("@") ? "" : null, !1),
            eX = o.useMemo(() => (null == eK ? [] : (0, cN.l$)(eH, eF, eK.text)), [eK, eH, eF]),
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
                            (ca.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                ca.b.insertText(e, `${n} `));
                        })(O, eK.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eX, eK, O],
            ),
            e2 = o.useCallback(() => {
                if (!eL) return;
                let e = (0, cN.wl)(F, eV),
                    n = M ? (0, cI.kn)(e) : e;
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
                                          : ee(e, (e) => ({ ...e, history: q, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              i = arguments.length > 2 ? arguments[2] : void 0,
                                              { nonce: a, messageKey: s } = (0, ex.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (l4.set(s, u),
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
                                                                  l = nM(e),
                                                                  r = nM(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  nP(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, t3.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, t3.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, ex.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          l6(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (l4.delete(s),
                                                              window.setTimeout(() => {
                                                                  (l6(s, null),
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
                        null == dt && (dt = document.createElement("canvas").getContext("2d"));
                        let u = dt;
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
                    })(ds(ti.current), tg.current, (0, cN.Lj)(F));
                    ("" !== a && eO(a), W(""), e$(null));
                }
                null == x || (0, cI.bc)(n) ? l() : x(l);
            }, [eL, ek, t, F, eV, M, s, c, f, x, ew, W]),
            e3 = o.useCallback(
                (e) => {
                    (e.preventDefault(), e2());
                },
                [e2],
            ),
            e4 = o.useCallback(() => {
                null != v && !eo && (ec(!0), v(), P && oY.VW.focus(O));
            }, [v, eo, P, O]),
            e5 = (i && null != v) || ed,
            e6 = Y || e5,
            e7 = null != S && null != N;
        !(e7 && (!e6 || M)) && R && T(!1);
        let e8 = o.useCallback(
                (e) => {
                    ((0, cI.h0)(t, e), e6 && !e && (T(!1), P && !Y && oY.VW.focus(O)));
                },
                [t, e6, P, Y, O],
            ),
            e9 = o.useCallback(() => {
                D.current = R;
            }, [R]),
            tt = o.useCallback(
                (e) => {
                    let n = D.current;
                    ((D.current = null), e7) ? T(!(0 !== e.detail && null != n ? n : R)) : (0, cI.h0)(t, !1);
                },
                [e7, t, R],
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
                    P && eb(e);
                },
                [P, eb],
            );
        (0, oZ.Vo)({
            event: eQ.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return tl(t);
            },
        });
        let ti = o.useRef(null),
            ta = o.useCallback(() => {
                let e = $.current;
                w?.((0, cN.Lj)(e), () => {
                    $.current !== e || et.current || W("");
                });
            }, [w, W]),
            [ts, to] = o.useState(0),
            [tc, td] = o.useState(!1);
        o.useEffect(() => {
            if (0 === F.length) return void td(!1);
            let e = ds(ti.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && to(t);
            }
            td(!0);
            let t = setTimeout(() => td(!1), dr);
            return () => clearTimeout(t);
        }, [F]);
        let tf = o.useMemo(() => ({ "--custom-glow-x": `${ts}px` }), [ts]),
            tm = tc ? ` ${c9.EB}` : "",
            th = a
                ? eh.intl.string(em.default.qqlUiW)
                : r
                  ? eh.intl.string(em.default.Z0hyNL)
                  : P || l
                    ? ek
                        ? eh.intl.string(em.default["6rXxwa"])
                        : C
                          ? eh.intl.string(em.default.VxH5vv)
                          : M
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
            ty = "" === F && "" !== tj;
        return (0, u.jsxs)("form", {
            onSubmit: e3,
            onFocus: () => ea.current?.bumpDispatchPriority(),
            className: c9.DA,
            children: [
                (0, u.jsx)(oZ.Ah, {
                    ref: ea,
                    children: (0, u.jsx)(oZ.EG, { event: eQ.jej.RECORD_VOICE_MESSAGE, handler: V && _ ? ei : null }),
                }),
                eZ
                    ? (0, u.jsx)(cH, {
                          id: e0,
                          projectId: t,
                          suggestions: eX,
                          selectedIndex: eJ,
                          onHover: ez,
                          onSelect: e1,
                      })
                    : null,
                E.length > 0 ? (0, u.jsx)(cZ, { projectId: t, queued: E }) : null,
                null != c && null != f
                    ? (0, u.jsx)(c7, { replyingTo: c, onCancel: f, onJumpTo: m, attachedBelow: E.length > 0 })
                    : null,
                (0, u.jsx)(c$, { projectId: t, disabled: !P, attachedBelow: E.length > 0 || (null != c && null != f) }),
                eg.length > 0 || ek
                    ? (0, u.jsxs)("div", {
                          className: c9.lN,
                          children: [
                              eg.map((e) => (0, u.jsx)(t6.Nl, { draft: e, drafts: eg, onRemove: ej }, e.localId)),
                              ek ? (0, u.jsx)(o1, { projectId: t }) : null,
                          ],
                      })
                    : null,
                eS > 0
                    ? (0, u.jsx)("span", {
                          className: c9.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(ck.A, { onDone: eP }, eS),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${c9.wg} ${c9.LP}${tm}`, style: tf, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${c9.wg} ${c9.L3}${tm}`, style: tf, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: c9.VA,
                    ref: ti,
                    children: [
                        (0, u.jsx)(cU.A, {
                            navId: "conjure-composer-attach",
                            disabled: !P || Y,
                            buttonClassName: `${c9.Y0} ${c9.nu}`,
                            iconClassName: c9.Qu,
                            onAddFiles: ev,
                            onImport: y,
                            onSendToOtherProjects: null != w ? ta : void 0,
                        }),
                        M
                            ? (0, u.jsx)(tu.m, {
                                  text: eh.intl.string(em.default["5GI2Z0"]),
                                  shouldShow: !R,
                                  ariaHidden: !0,
                                  children: (0, u.jsx)(tr.D, {
                                      innerRef: L,
                                      className: c9.SC,
                                      onMouseDown: e9,
                                      onClick: tt,
                                      "aria-label": eh.intl.string(em.default["Qcs+fU"]),
                                      "aria-haspopup": e7 ? "dialog" : void 0,
                                      "aria-expanded": e7 ? R : void 0,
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
                            className: c9.$b,
                            children: [
                                ty
                                    ? (0, u.jsx)("div", {
                                          ref: tx,
                                          className: c9.ar,
                                          "aria-hidden": "true",
                                          children: (0, u.jsx)(
                                              dn,
                                              { text: tj, typed: null != eD, onBlur: eq },
                                              _ ? "visible" : "hidden",
                                          ),
                                      })
                                    : null,
                                (0, u.jsx)(te.A, { id: tb, children: eh.intl.string(em.default.ldNl9x) }),
                                (0, u.jsx)(aE.Fu.Provider, {
                                    value: t,
                                    children: (0, u.jsx)(oX.A, {
                                        editor: O,
                                        containerClassName: d()(c9.sq, de.dv),
                                        className: c9.jp,
                                        readOnly: !P || Y,
                                        canFocus: P && !Y,
                                        onChange: B,
                                        onBlur: () => z(null),
                                        onKeyDown: tn,
                                        onPaste: tl,
                                        renderExtraElement: ch,
                                        "aria-labelledby": tb,
                                        "aria-describedby": ty ? tv : void 0,
                                        "aria-autocomplete": "list",
                                        "aria-haspopup": "listbox",
                                        "aria-expanded": eZ,
                                        "aria-controls": eZ ? e0 : void 0,
                                        "aria-activedescendant": eZ ? ((0, cz.aI)(eJ) ?? void 0) : void 0,
                                    }),
                                }),
                                ty ? (0, u.jsx)(te.A, { id: tv, children: th }) : null,
                            ],
                        }),
                        (0, u.jsxs)("div", {
                            className: c9.Sz,
                            onMouseDown: e5 ? da : void 0,
                            children: [
                                V && !Y ? (0, u.jsx)(o8, { className: c9.Y0, disabled: !P, onClick: X.start }) : null,
                                Y
                                    ? (0, u.jsx)(o9, { dictation: X })
                                    : e5
                                      ? (0, u.jsx)(tu.m, {
                                            text: eh.intl.string(em.default.wiguT0),
                                            ariaHidden: !0,
                                            children: (0, u.jsx)("button", {
                                                type: "button",
                                                className: `${c9.Y0} ${c9.$E} ${c9.PG}`,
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
                                      : e7
                                        ? (0, u.jsx)(cA.A, {
                                              settings: S.tierSettings,
                                              tiers: S.tiers,
                                              choices: S.choices,
                                              disabled: !P,
                                              onChange: N,
                                              collaboratorChatEnabled: M,
                                              onCollaboratorChatChange: e8,
                                              open: R,
                                              onOpenChange: T,
                                              className: `${c9.Y0} ${c9.$E}`,
                                              icon: (0, u.jsx)(oV.FiltersHorizontalIcon, {
                                                  size: "custom",
                                                  width: 20,
                                                  height: 20,
                                                  color: "currentColor",
                                              }),
                                          })
                                        : null,
                                e6 && e7 && M
                                    ? (0, u.jsx)(cA.A, {
                                          settings: S.tierSettings,
                                          tiers: S.tiers,
                                          choices: S.choices,
                                          disabled: !P,
                                          onChange: N,
                                          collaboratorChatEnabled: M,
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
                        eu
                            ? (0, u.jsx)("div", {
                                  className: c9.fF,
                                  children: (0, u.jsx)(c8.A, { type: "submit", shape: "square", disabled: !eL }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    dr = 1500,
    di = 1e3;
function da(e) {
    e.preventDefault();
}
function ds(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
function du(e) {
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
var dc = n(560652),
    dd = n(772461),
    df = n(825484);
function dm(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(rh.B, {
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
            (0, u.jsxs)(df.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "primary",
                        onClick: () => (0, dd.kA)(t, l, "once"),
                        text: eh.intl.string(em.default.B05C3K),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, dd.kA)(t, l, "always"),
                        text: eh.intl.string(em.default["rGv+om"]),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, dd.kA)(t, l, "deny"),
                        text: eh.intl.string(em.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var dh = n(986109);
let dg = o.createContext(null);
function dp(e) {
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
        f = o.useContext(dg),
        [m, h] = o.useState(() => s6.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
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
        className: d()(dh.xk, { [dh.g5]: m, [dh.Qo]: i, [dh.jL]: a, [dh.q3]: s }),
        children: n,
    });
}
function dx(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function dv(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != dx(e) || r);
}
var db = n(506774);
let dj = "conjureTipDismissals",
    dy = new Set(),
    dw = new Set(),
    dk = 0;
function dA() {
    let e = db.w.get(dj);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function dC(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return dy.has(((n = e.id), `${t}:${n}`));
        case "app":
            return dA().app[t]?.includes(e.id) === !0;
        case "forever":
            return dA().forever.includes(e.id);
    }
}
function dI(e, t) {
    if (null == e.dismissal || dC(e, t)) return;
    let n = dA();
    switch (e.dismissal) {
        case "session":
            var l;
            dy.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            db.w.set(dj, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            db.w.set(dj, { ...n, forever: [...n.forever, e.id] });
    }
    (dk++, dw.forEach((e) => e()));
}
function dS(e) {
    return (dw.add(e), () => dw.delete(e));
}
let dN = {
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
            if (!t || n || r || i || a || dv(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    dE = new Map(),
    d_ = "live_behind";
var dP = n(880084),
    dM = n(722268);
function dR(e, t, n) {
    let l = o.useMemo(() => ai(t), [t]),
        { saved: r, canceled: i, superseded: a } = ax(e, l, n),
        s = (0, h.bG)(
            [al.A],
            () => {
                let t = al.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : ab({ kind: "settings", request: l, askId: n, saved: r, canceled: i, superseded: a }, t).status;
            },
            [l, n, e, r, i, a],
        );
    return o.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var dT = n(985751);
function dL(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function dD(e) {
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
    return dD(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let dq = [6e4, 9e4, 12e4];
var dF = n(292771);
function dG(e) {
    let { presentation: t, render: n } = e,
        l = (0, h.bG)([s6.Ay], () => s6.Ay.useReducedMotion),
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
            className: dF.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(dF.qd, e.leaving ? dF.dv : dF.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var d$ = n(247171);
function dU(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(d$.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(d$.gutter, d$[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: d$.content, children: i }),
        ],
    });
}
var dz = n(830205);
function dB(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dU, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: dz.aK,
        children: (0, u.jsxs)("div", {
            className: dz.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: dz.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)("div", {
                          className: dz.X8,
                          children: (0, u.jsx)(tu.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(to.K, {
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
function dW(e) {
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
                        let n = (0, eY.Zu)(await (0, t_.rj)(e, t)),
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
    return (0, u.jsx)(dB, {
        icon: uT.ShieldIcon,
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
var dK = n(443865),
    dH = n(716502);
function dV(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(dU, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: dH.Nr,
        children: (0, u.jsxs)("section", {
            className: dH.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: dH.X8,
                          children: (0, u.jsx)(tu.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(to.K, {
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
function dX(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: dH.DD,
        children: t,
    });
}
function dY(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: dH.rf,
        children: t,
    });
}
function dZ(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: dH.o1, children: t });
}
let dJ = {
    ...dN,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(dV, {
            icon: dK.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(dX, { children: eh.intl.string(em.default.OJlbhX) }),
                (0, u.jsx)(dY, { children: eh.intl.string(em.default["3vJBni"]) }),
                (0, u.jsx)(dZ, {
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
var dQ = n(95635);
function d0(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, ot.A)(t, n);
    return (0, u.jsx)(dB, {
        icon: dQ.UploadIcon,
        onDismiss: l,
        children: eh.intl.format(em.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let d1 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && dv(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(dW, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: dx(n),
                copy: (function (e) {
                    if (!dv(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = dx(e);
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
        id: d_,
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
                (null != n.publishCta && u9(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(d_)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(d0, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    dJ,
];
var d2 = n(817921);
function d3(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, eZ.Ay)(e),
                        s = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()?.id),
                        u = t.at(-1),
                        c = null != u ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null,
                        d = (0, dM.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        m = Math.max((0, dT.r)(c, r), (0, dT.r)(f, r)),
                        g = null != (0, i1.pL)(e),
                        p = (0, dM.$p)(e),
                        x = (0, h.bG)(
                            [tO.A],
                            () => tO.A.isProjectPublishing(e) || tO.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, h.bG)(
                            [tO.A],
                            () => {
                                let t = tO.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tq.lE)(t);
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
                                        if ("assistant" !== l.role || dL(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nW.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!dL(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nW.BL)(n)) return n;
                                    if (!(0, nW.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != iQ(t),
                        A = null == w || dO(w) ? null : w,
                        C = null == w || dD(w) || k ? null : w,
                        I = u?.projectEvent?.type === "remixed" ? u.projectEvent : null,
                        S = dR(e, I, u?.id),
                        N = I?.settings_keys?.length ?? 0,
                        E = (0, h.bG)([al.A], () => N > 0 && null == al.A.getSettings(e), [N, e]),
                        _ = (0, dd.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: C,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nW.Ji)(t)) || !!(0, nW.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !dO(w)) &&
                            !k &&
                            S?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != c ? Math.max(0, m - c) : 0,
                        quietMs: null != f ? Math.max(0, m - f) : 0,
                        justRemixed: null != I,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = dE.get(`${e}:${n}`);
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
            (o.useSyncExternalStore(dS, () => dk),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && dI(dN, t);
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
                                dE.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => dI(e.tip, t) : void 0 },
                }))
            );
        })(d1, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(dp, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: d2.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(dG, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let d4 = /^m\d+$/;
function d5(e) {
    return !d4.test(e) && !e.startsWith("optimistic:");
}
function d6(e) {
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
function d8(e, t) {
    if (d6(e) || !d5(d7(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, nW.BL)(e) &&
              ("" !== n ||
                  null != e.proposal ||
                  (null != e.attachments && e.attachments.length > 0) ||
                  (e.projectEvent?.type === "upstream_update_notice" && !0 !== e.projectEvent.auto_applied));
}
function d9(e, t) {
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
var fe = n(52133),
    ft = n(899434);
function fn(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eh.intl.format(n ? em.default.esEGL5 : em.default["XrN+Bg"], {
                onOpen: () => (0, ft.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var fl = n(521277);
function fr(e) {
    return (0, h.bG)([eX.Ay, sY.A], () => {
        let t = eX.Ay.getProject(e);
        return null == t ? "" : (sY.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var fi = n(951465),
    fa = n(369455);
function fs(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = fr(a),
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
        d = (0, h.cf)([eX.Ay, tO.A, eH.A, eV.A], () => {
            let e = eX.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eO.q7.AUTOMOD) === !0 ||
                    tO.A.getPublishStatus(a)?.surface === "automod",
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
                        null != c && (0, ft.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(fn, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(fu, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function fu(e) {
    let { projectId: t, notice: n } = e,
        l = (0, fl.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eh.intl.format(em.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    tr.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: fa.Z,
                                        onClick: () => (0, fl.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eh.intl.format(em.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, fl.tA)(t, l);
                                null != e && (0, fi.A)(e);
                            },
                        }),
              ],
          });
}
var fo = n(505527),
    fc = n(367790),
    fd = n(354777),
    ff = n(491182),
    fm = n(74096),
    fh = n(549587),
    fg = n(448368),
    fp = n(21299),
    fx = n(538355),
    fv = n(715628),
    fb = n(752636),
    fj = n(9842),
    fy = n(589022),
    fw = n(967198),
    fk = n(531685),
    fA = n(863071),
    fC = n(943444);
let fI = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    fS =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function fN(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function fE(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function f_(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = fE(e, t),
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
    if (fN(r) && fN(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && fN(fE(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function fP(e, t) {
    let { streaming: n } = t,
        l = (0, h.bG)([s6.Ay], () => s6.Ay.useReducedMotion),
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
                      for (; i > 0 && f_(t, i);) i--;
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
                                        for (; l > t + 1 && n - l < 12 && fI.has(e.charAt(l - 1));) l--;
                                        return fI.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var u = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    fS.lastIndex = 0;
                                    let a = fS.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = fS.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let o = u;
                                for (; o < t.length && o - u < 32 && f_(t, o);) o++;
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
var fM = n(890377),
    fR = n(92446),
    fT = n(957565),
    fL = n(180227);
function fD(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(fL.QE, { [fL.Rn]: t }),
              children: (0, u.jsx)(n8.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          n8.qv,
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
        : [{ id: "reply", label: eh.intl.string(eh.t["5IEsGx"]), icon: ux.ArrowAngleLeftUpIcon, onClick: e }];
}
function fq(e) {
    return fT.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eh.intl.string(eh.t.JrGD7E),
                  icon: n4.CopyIcon,
                  onClick: () => (0, fT.C)((0, fA.ON)(e)),
              },
          ]
        : [];
}
function fF(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eh.intl.string(em.default.CXtLD2),
                          tooltip: eh.intl.string(em.default.DOb1HM),
                          icon: fM.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eh.intl.string(em.default.urZwpN),
                          icon: n$.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(fD, { groupStart: n, actions: [...i, ...fO(r), ...fq(t)] });
}
function fG(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eh.intl.string(em.default.H8Jfhu), icon: ni.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: fR.BugIcon, onClick: i }];
    return (0, u.jsx)(fD, { groupStart: n, actions: [...fO(l), ...a, ...fq(t), ...s] });
}
var f$ = n(767059);
let fU = (0, sQ.createChannelRecord)({ id: "conjure-builder", type: eQ.rbe.DM }),
    fz = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    fB = { ...fz, id: "0" };
function fW(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(fL.Yq, { [fL.x1]: t }), children: e });
}
function fK(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let fH = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function fV(e, t, n) {
    let l = o.useMemo(() => (0, aE.aW)(e.content) || (0, fA.mU)(e.content) || (0, fC.qG)(e.content), [e.content]),
        { content: r } = (0, fx.A)(l ? null : e, fH),
        i = o.useMemo(() => (l ? (0, fd.z2)(oU.U, e, fH).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: fU, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(fm.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, fv.A)(a, i);
}
function fX(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, fp.m)(e, null, t.usernameProfile, l),
        a = (0, fp.Jo)(t.avatarProfile, l),
        s = (0, h.bG)([fw.A], () => fw.A.getGuildId()),
        c = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = lS.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(fy.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let fY = { formatInline: !0, allowGameMentions: !0 };
function fZ(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = o.useMemo(() => "" !== n.content && ((0, aE.aW)(n.content) || (0, fA.mU)(n.content)), [n.content]),
        { content: s } = (0, fx.A)(a ? null : n, fY),
        c = o.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, fd.z2)(oU.U, n, fY).content : s;
            return null == r
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: fL.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fL.Rj,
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
            [rk.A],
            () => ({
                isReplyAuthorBlocked: !l && rk.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && rk.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        m = o.useMemo(() => (0, uj.FT)(null, null), []),
        g = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        p = (0, uj.X4)(l ? null : n),
        x = (0, uj.X4)(t),
        v = fX(n),
        b = (0, u.jsx)(fg.A, {
            repliedAuthor: l ? g : p,
            baseAuthor: x,
            baseMessage: t,
            channel: fU,
            referencedMessage: { state: fj.a.LOADED, message: n },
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
              className: fL.UP,
              children: [b, (0, u.jsx)("img", { className: fL._E, src: f$, alt: "" })],
          })
        : b;
}
function fJ(e) {
    let t = e?.role === "assistant",
        n = (0, cM.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : c5(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, sJ.Ay)({ channelId: fU.id, content: i, author: t ? fB : n });
            return (0, sZ.rh)({ ...a, id: e.id, timestamp: fK(e.createdAt, a.timestamp), state: eQ.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function fQ(e) {
    let { message: t, author: n } = e,
        l = fX(t);
    return (0, u.jsx)(fh.Ay, {
        message: t,
        channel: fU,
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
function f0(e) {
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
        f = (0, cM.vm)(l),
        m = o.useMemo(() => (0, uj.FT)(f, null), [f]),
        { referenced: h, selected: g, isAssistantTarget: p } = fJ(a),
        x = o.useMemo(() => c5(t), [t]),
        v = x?.body ?? t,
        b = (0, cN.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: fU.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, sJ.Ay)({ channelId: fU.id, content: v, author: f });
            return (0, sZ.rh)({
                ...e,
                timestamp: fK(n, e.timestamp),
                state: eQ.cmJ.SENT,
                ...(null != j ? { type: eQ.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, u.jsx)(
              f1,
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
function f1(e) {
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
        h = fV(t, l);
    return (0, u.jsx)(ff.A, {
        className: fL.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, u.jsx)(fZ, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: o,
                  }),
        childrenHeader: d || null != i ? (0, u.jsx)(fQ, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, u.jsxs)("div", {
                      className: fL.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: fL.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: fL.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: fL.WO, children: h }),
                      ],
                  }),
        childrenAccessories: fW(c, "" !== l),
        childrenButtons: (0, u.jsx)(fF, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function f2(e) {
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
        { text: d, revealing: f } = fP(t, { streaming: (0, h.bG)([fk.A], () => s && fk.A.isFocused(), [s]) }),
        m = o.useMemo(() => (0, uj.FT)(null, null), []),
        g = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        { referenced: p, selected: x, isAssistantTarget: v } = fJ(r),
        b = o.useMemo(() => (null == r ? void 0 : { channel_id: fU.id, message_id: r.id }), [r]),
        [j] = o.useState(() => (0, sJ.Ay)({ channelId: fU.id, content: "", author: fz })),
        y = o.useMemo(
            () =>
                (0, sZ.rh)({
                    ...j,
                    timestamp: fK(n, j.timestamp),
                    state: eQ.cmJ.SENT,
                    ...(null != b ? { type: eQ.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = o.useMemo(() => y.set("content", d), [y, d]),
        k = o.useMemo(
            () => (0, fb.A)({ message: y, channel: fU, author: g, guildId: void 0, isGroupStart: a }),
            [y, g, a],
        ),
        A = fV(w, d, fL.OS);
    return (0, u.jsxs)("div", {
        className: fL.$4,
        "data-replying": null != p ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(ff.A, {
                className: fL.yE,
                author: g,
                childrenRepliedMessage:
                    null == p
                        ? null
                        : (0, u.jsx)(fZ, {
                              baseMessage: y,
                              referenced: p,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: fW(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: fL.st, src: f$, alt: "" }) : null,
        ],
    });
}
var f3 = n(981879);
function f4(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, sZ.rh)(
                    { ...(0, sJ.Ay)({ channelId: fU.id, content: "" }), id: `conjure:${t}`, state: eQ.cmJ.SENT },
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
                (rn.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: fU.id,
                    messageId: l.id,
                    users: [fz],
                    emoji: e,
                    reactionType: fo.v6.NORMAL,
                }),
                    rn.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: fU.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: fo.v6.NORMAL,
                    }));
            }
            return (
                t(),
                rn.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    rn.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: f3.H,
            children: (0, u.jsx)(fc.A, {
                message: l,
                channel: fU,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var f5 = n(990779),
    f6 = n(155899);
function f7(e) {
    let { onSelect: t, onClose: n = n7.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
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
                          icon: ux.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(ta.Dr, {
                          id: "restore-version",
                          label: eh.intl.string(em.default.H8Jfhu),
                          icon: ni.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(ta.Dr, { id: "view-trace", label: "View Trace", icon: fR.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function f8(e) {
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
        w = null != y && null != v ? () => f9(y, v) : void 0,
        k =
            ((t =
                ek() && "assistant" === j.role && (0, nW.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, h.bG)(
                [f5.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : f5.A.getTimingTraces(l).findLast((e) => {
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
        C = null != o && d8(j, n.content) ? () => o(d9(j, "" !== n.content ? n.content : void 0)) : void 0,
        I = d7(j),
        S = a?.id ?? j.in_reply_to,
        N = j.restoreProposal;
    return (0, u.jsx)(dp, {
        rowKey: n.key,
        role: "assistant",
        anchorId: I,
        highlighted: r,
        replying: i,
        continuation: !n.groupStart,
        onContextMenu:
            null != C || null != w || null != A
                ? (e) => {
                      var t, n, l, r;
                      return (
                          (t = e),
                          (n = C),
                          (l = w),
                          (r = A),
                          void (0, n7.jA)(t, (e) =>
                              (0, u.jsx)(f7, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, u.jsx)(f2, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(fG, {
                groupStart: n.groupStart,
                content: n.content,
                onReply: C,
                onRestoreVersion: w,
                onViewTrace: A,
            }),
            content: n.content,
            createdAt: j.created_at,
            replyTo: a,
            onJumpToReplied: null != S && null != s ? () => s(S) : void 0,
            accessories: (0, u.jsx)(oW, {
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
                              f9(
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
function f9(e, t) {
    (0, f6.F)({ onConfirm: () => t(e) });
}
var me = n(288539),
    mt = n(677683),
    mn = n(677690),
    ml = n(159711);
function mr(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, h.bG)([mt.A], () => mt.A.getOutcome(l))),
            (n = (0, h.bG)(
                [rw.A, lS.default, rk.A],
                () => {
                    let e = t?.status === "pinned" ? rw.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, ry.m1)(e, lS.default, rk.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eh.intl.string(em.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(lK, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: ml.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eh.intl.formatToPlainString(em.default.gKe6Lw, { channelName: i ?? "" })
                          : eh.intl.string(em.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(lK, { title: a, children: (0, u.jsx)(mi, { projectId: l }) });
}
function mi(e) {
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
                        [r9.A, eV.A],
                        () =>
                            null == t
                                ? []
                                : r9.A.getChannels(t)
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
                    let t = await (0, mn.pk)(d.id, f);
                    (s(!1), t ? (0, mn.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                g = o.useCallback(() => (0, mn.tg)(e, { status: "skipped" }), [e]);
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
        f = (0, r3.A)(n, "voice"),
        m = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: ml.r,
        children: (0, u.jsxs)(rh.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eh.intl.string(em.default["1vVBAw"]),
                }),
                m.length > 0
                    ? (0, u.jsx)(rf.Z, {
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
                    className: ml.o,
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
var ma = n(504972);
function ms(e, t, n) {
    return (0, u.jsx)(me.A, { userId: e, content: `@${t}` }, n);
}
function mu(e) {
    let { items: t } = e;
    return (0, u.jsx)("ul", {
        className: ma.e,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: ma.y,
                    children: (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: e }),
                },
                t,
            ),
        ),
    });
}
function mo(e) {
    var t;
    let { projectId: n, askId: l, event: r, canSend: i = !1 } = e,
        a = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, cM.Y_)(l);
            }, [l]);
            let r = (0, h.bG)([lS.default], () => (null == l ? null : lS.default.getUser(l)), [l]),
                i = (0, lN.tx)(r),
                a = fr(e),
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
        })(n, r, ms),
        s = dR(n, r, l),
        c = (0, h.bG)([iL.A], () => null != iL.A.getCopy(n), [n]),
        d = o.useCallback(() => {
            (0, ex.dv)(n, eh.intl.string(em.default.IzTY5k), void 0, { inReplyTo: l });
        }, [l, n]);
    if ("voice_channel_pin" === r.type) return (0, u.jsx)(mr, { projectId: n });
    if ("upstream_update_notice" === r.type)
        return (0, u.jsxs)(rh.B, {
            gap: 8,
            align: "start",
            children: [
                (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                (0, u.jsx)(mu, { items: r.summary }),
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
                ? (0, u.jsxs)(rh.B, {
                      gap: 8,
                      children: [
                          (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                          (0, u.jsx)(mu, { items: f }),
                      ],
                  })
                : (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a });
    return null == s
        ? m
        : (0, u.jsxs)(rh.B, {
              gap: 8,
              children: [m, (0, u.jsx)(o$, { projectId: n, kind: "settings", request: s.request, askId: l })],
          });
}
let mc = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                o = n.message,
                c =
                    ((t = "user" === n.kind ? o.id : null),
                    l5.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, aE.DW)(o.attachments, o.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = o.in_reply_to,
                        f = null != s.onReply && d8(o) ? () => s.onReply?.(d9(o)) : void 0;
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: o.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f0, {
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
                                              null != t ? (0, u.jsx)(lb, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, u.jsx)(o2, { send: c }) : null,
                                              null != o.agentReaction
                                                  ? (0, u.jsx)(f4, { messageId: o.id, reaction: o.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: aM(l, o, a),
                        }),
                    });
                }
                case "prose": {
                    let { replyTo: e, onJumpTo: t } = s;
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f2, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            replyTo: e,
                            onJumpToReplied: null != e && null != t ? () => t(e.id) : void 0,
                            createdAt: o.created_at,
                            accessories:
                                n.hostsAttachments && null != o.attachments
                                    ? (0, u.jsx)(lb, { projectId: l, attachments: o.attachments })
                                    : void 0,
                        }),
                    });
                }
                case "activity":
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oB, {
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
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f2, {
                            groupStart: n.groupStart,
                            content: null == o.publishNotice ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(fs, { projectId: l, notice: o.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        anchorId: o.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(f2, {
                            groupStart: n.groupStart,
                            content: null == o.projectEvent ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(mo, {
                                          projectId: l,
                                          askId: o.id,
                                          event: o.projectEvent,
                                          canSend: null != s.onCardReply,
                                      }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oB, { projectId: l, interrupted: !0, steps: o.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(dp, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oB, {
                            projectId: l,
                            steps: md,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(f8, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, fe.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, fe.A)(e.row, t.row, ["message"]) &&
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
                (0, fe.A)(e.replyTo, t.replyTo) &&
                (0, fe.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    md = [],
    mf = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    mm = new WeakMap();
function mh(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function mg(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let mp = ["wheel", "touchstart", "pointerdown", "keydown"];
function mx(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, tQ.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let mv = o.memo(function (e) {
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
            onShowsLatestChange: C,
        } = e,
        I = o.useRef(null),
        [S, N] = o.useState(null),
        E = o.useCallback((e) => {
            ((I.current = e), N(e));
        }, []),
        [_, P] = o.useState(null),
        M = o.useRef(0);
    o.useEffect(() => () => window.clearTimeout(M.current), []);
    let R = o.useCallback((e) => {
            (P(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => P(null), 1600)));
        }, []),
        T = (0, h.bG)([tO.A], () => tO.A.getPublishStatus(t)),
        L = (0, h.bG)([lS.default], () => lS.default.getCurrentUser()?.id),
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
                                        let t = (0, nB.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = mm.get(r);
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
                                (0, nW.ST)(e) ||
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
                        let i = !(0, nW.BL)(e),
                            a = aO({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nB.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nB.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && mf.test(n.prose.content)) f = !0;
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
                        let m = mf.test(e.content ?? "");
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
                    (mm.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return u8(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = oe.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), oe.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        O = o.useMemo(() => D.map((e) => e.key), [D]),
        [q, F] = o.useState(null),
        G = (function (e, t, n) {
            if (null == t) return mh(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : mg(e, t.endKey, t.end - 1) + 1,
                i = mg(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), mh(e, i, r));
        })(O, q, b),
        $ = o.useRef(G),
        U = o.useRef(O),
        z = o.useRef(D),
        B = o.useRef(null),
        W = o.useRef(null),
        [K] = o.useState(() => (0, dc.eg)(t)),
        H = o.useRef(new Set(K ? O : [])),
        V = o.useRef(null),
        X = o.useRef(!1),
        Y = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = X.current ? mx(I.current) : null;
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
        for (let n of mp) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of mp) e.removeEventListener(n, t);
        };
    }, [x, S]);
    let Z = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = I.current;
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
                    return ((n = Math.min(e.length, t.end + 30)), mh(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), mh(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? mh(e, a, t.end) : null;
            })(U.current, $.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, ex.P6)(t) : null != n && F(n);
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
                    a = I.current?.querySelector(i);
                if (null != a) {
                    (j(), F($.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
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
                        (I.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    F(((n = U.current), mh(n, (l = Math.max(0, s - 30)), l + 60))));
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
                        F((e) => {
                            let t = $.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        J());
                },
                recordAnchor: Z,
                showLatest(e) {
                    if (((X.current = !1), null == $.current.endKey)) {
                        ((W.current = null), F(null), e?.());
                        return;
                    }
                    ((W.current = e ?? null), F(null));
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
                            t = I.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                        null != e &&
                            null != t &&
                            (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                    } else F(t);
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
    (o.useLayoutEffect(() => C?.(en), [en, C]),
        o.useLayoutEffect(() => {
            (($.current = G), (U.current = O), (z.current = D));
        }),
        o.useLayoutEffect(() => {
            let e = x.current?.getScrollerNode(),
                l = I.current,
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
                if (r && v.current && null != mx(l)) (j(), F($.current), (X.current = !0), Y());
                else if (a || s) ((X.current = !1), y?.(), F(null), et());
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
            H.current = new Set(O);
        }, [t, n, D, O, G.start, G.end, L, x, et, v, j, y, Y, Z, J]));
    let el = o.useMemo(() => iQ(n), [n]),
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
        ei = (0, h.bG)([ar.A], () => ar.A.getQueuedMessages(t), [t]),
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
                                if (d6(n)) continue;
                                let e = d9(n);
                                d5(e.id) && (t.set(e.id, e), n.id !== e.id && d5(n.id) && t.set(n.id, e));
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
                        if ((0, nW.ST)(n)) continue;
                        let s = a(n.in_reply_to, "user" === n.role || "queued" === n.acknowledges);
                        if ((null != s && l.set(n.render_id, { direct: s }), "user" === n.role)) {
                            (null != n.user_id && r.add(n.user_id), (t = n.id), i++);
                            continue;
                        }
                        for (let l of (0, nB.B4)(n.steps)) {
                            if ("message" !== l.type) continue;
                            let n = a(l.inReplyTo);
                            (null != n && (e ??= new Map()).set(l.key, n), (t = void 0), (i = 0));
                        }
                        null != e && l.set(n.render_id, { direct: s, prose: e });
                        let u = !(0, nW.B5)(n) && !0 !== n.continued && (0, nW.BL)(n);
                        (("" !== n.content ||
                            (0, nW.B5)(n) ||
                            u ||
                            n.steps.some(nB.Gs) ||
                            null != (0, nB.lt)(n.steps)) &&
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
                : !eu.setupRequestCanceled && (0, nW.BL)(eu)
                  ? eu.awaitingUser
                  : null) ?? void 0,
        ec = (0, h.bG)([al.A], () => al.A.getSettings(t)?.secrets, [t]),
        ed = (0, dd.WT)(t),
        ef = o.useMemo(() => at(n, ec), [n, ec]);
    if (!(0, nW.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(dh.x7, dh.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: dh.Ub, children: (0, u.jsx)(e9.y, {}) }),
            });
        let e = "unavailable" === l ? em.default.Td4Sf4 : em.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: dh.x7,
            children: (0, u.jsx)(dp, { role: "assistant", children: (0, u.jsx)(f2, { content: eh.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(dg.Provider, {
        value: H,
        children: (0, u.jsxs)("ol", {
            ref: E,
            className: dh.x7,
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
                            mc,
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
                        mc,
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
                              dp,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(f2, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(dm, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eo && en
                    ? (0, u.jsx)(dp, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(f2, {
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
                en ? (0, u.jsx)(d3, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var mb = n(731084),
    mj = n(336288),
    my = n(966507),
    mw = n(187447);
function mk(e) {
    let { activity: t, id: n } = e,
        l = (0, nz.j)(),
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
            className: mw.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(nF.Ch, {
                ref: a,
                onScroll: f,
                className: mw.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(oz.PT, mw.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, oU.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var mA = n(53659);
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
        y = (0, mb.xu)({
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
        w = (0, my.A)(l),
        A = (0, mb.e5)(y, l, w),
        C = y === mb.kx["0"],
        I = y === em.default.rOmyii,
        [S, N] = o.useState(g ?? A),
        [E, _] = o.useState(I);
    E !== I && _(I);
    let P = (0, nz.j)();
    (r || I || E || (0, mb.E4)(A, S) || (!P && !C)) && S !== A && N(A);
    let M = o.useRef(A);
    (o.useEffect(() => {
        M.current = A;
    }, [A]),
        o.useEffect(() => {
            E || p?.(S);
        }, [S, E, p]));
    let R = o.useRef(null),
        T = o.useRef(S);
    o.useEffect(() => {
        T.current = S;
    }, [S]);
    let L = o.useRef(C),
        D = o.useRef(0);
    (o.useEffect(() => {
        ((L.current = C), !C && (0, mb.E8)(T.current) && N(M.current));
    }, [C]),
        o.useEffect(() => {
            if (!P) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, mb.E8)(T.current) ? D.current + 1 : 0), N((0, mb.Ov)(D.current)))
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
    let O = null != t && "" !== t.text,
        q = t?.session ?? null,
        F = O && null != q && b === q,
        G = o.useCallback(() => {
            O && null != q && j((e) => (e === q ? null : q));
        }, [O, q]),
        $ = o.useCallback(() => j(null), []);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: F,
        onRequestClose: $,
        renderPopout: () => (0, u.jsx)(mk, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(tr.D, {
                innerRef: x,
                className: d()(mA.hF, O && mA.Xd),
                "aria-label": eh.intl.string(
                    i
                        ? em.default.qqlUiW
                        : y === em.default.j8tmjK
                          ? em.default.j8tmjK
                          : C
                            ? mb.kx["0"]
                            : em.default["Uuj/gh"],
                ),
                "aria-expanded": F,
                "aria-describedby": F ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: G,
                children: [
                    (0, u.jsx)("span", {
                        className: mA.bl,
                        children: (0, u.jsx)(mj.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: mA.xu,
                        "aria-hidden": !!c || !!C || !!I || void 0,
                        children:
                            P && !I
                                ? (0, u.jsx)(oH.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: mA.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: mA.yE,
                                      children: S,
                                  }),
                    }),
                    I && null != l ? (0, u.jsx)(te.A, { children: (0, mb.FC)(l) }) : null,
                ],
            }),
    });
}
let mI = { second: 1e3, minute: 6e4 };
function mS(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = mI[t];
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
var mN = n(719374);
function mE(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = mS(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: mN.$,
        "data-conjure-turn-timer": !0,
        children: (0, nX.C7)(l),
    });
}
function m_(e) {
    let { startedAt: t } = e,
        n = mS(t, "minute");
    return (0, u.jsx)(te.A, { role: "timer", children: (0, nX.Us)(n) });
}
var mP = n(885574),
    mM = n(242779),
    mR = n(436804);
function mT(e) {
    return e.toLocaleString();
}
function mL(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: mR.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: mR.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [mT((0, mM.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    mT(n.input_tokens),
                    " in \xb7 ",
                    mT(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${mT(n.cache_creation_input_tokens)} cache write \xb7 ${mT(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function mD(e) {
    let { project: t } = e,
        n = (0, mM.wU)(t.compaction),
        l = (0, mM.wU)(t.classifier),
        r = (0, mM.wU)(t.image),
        i = (0, mM.wV)(t.orchestrator, t.codegen),
        a = (0, mM.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: mR.si,
        role: "dialog",
        "aria-label": eh.intl.string(em.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: mR.Q$,
                children: (0, u.jsxs)("div", {
                    className: mR.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eh.intl.formatToPlainString(em.default.gMuw5d, {
                                mp: mT((0, mM.a7)(t.cost_usd)),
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
            (0, u.jsx)(mL, { label: eh.intl.string(em.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(mL, { label: eh.intl.string(em.default.ANCEo3), usage: n }),
            (0, u.jsx)(mL, { label: eh.intl.string(em.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(mL, { label: eh.intl.string(em.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: mR.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eh.intl.string(em.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, mM.sj)(a) ? "\u2014" : `${Math.round(100 * (0, mM.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function mO(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(mD, { project: t }),
        children: (e) =>
            (0, u.jsx)(tr.D, {
                innerRef: n,
                className: mR.Y$,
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
function mF(e) {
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
        x = (0, h.bG)([tO.A], () => tO.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, h.bG)([tO.A], () => (0, tq.fc)(tO.A.getPublishStatus(t), tO.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, mb.E8)(e) || e === eh.intl.string(em.default.mKK6wB) || e === eh.intl.string(em.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == m ? null : (0, mb.uc)(m),
        A = null != i,
        C = i ?? (n ? l : void 0),
        I = n || r || A || !0 === f,
        S = iT(g);
    return (0, u.jsxs)("div", {
        className: mq.jf,
        children: [
            (0, u.jsxs)("div", {
                className: mq.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    I || a || p || x
                        ? (0, u.jsx)(mC, {
                              activity: s,
                              compacting: c,
                              retry: d,
                              saving: f,
                              restoring: r,
                              remixing: A,
                              recalling: a,
                              controlling: p,
                              publishPending: x && I,
                              publishing: x,
                              publishAdds: v,
                              spoken: b,
                              onSpokenChange: y,
                          })
                        : null,
                    null != C ? (0, u.jsx)(mE, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, u.jsx)(m_, { startedAt: C }) : null,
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
                      "aria-label": eh.intl.formatToPlainString(em.default["tCo+ZM"], { status: (0, mb.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: mq.XF,
                      children: (0, mb.Db)(g),
                  })
                : null,
        ],
    });
}
var mG = n(698638),
    m$ = n(608711);
function mU(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        { projectId: d, restoreState: f, onRestoreVersion: m, onImportProject: p, visible: x = !0 } = e,
        v = (0, h.bG)([ar.A], () => ar.A.getMessages(d), [d]),
        b = (0, h.bG)([ex.Ay], () => ex.Ay.getConnState(d), [d]),
        j = (0, h.bG)([ar.A], () => ar.A.getProjectUsage(d), [d]),
        y = (0, h.bG)([ar.A], () => ar.A.getThinkingActivity(d), [d]),
        w = (0, h.bG)([ar.A], () => ar.A.isCompacting(d), [d]),
        k = (0, h.bG)([ar.A], () => ar.A.getModelRetry(d), [d]),
        A = (0, h.bG)([ar.A], () => ar.A.isSaving(d), [d]),
        C = (0, h.bG)([i$.A], () => i$.A.getModelSettings(d), [d]),
        I = o.useRef(null),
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
            showsLatest: O,
            showsLatestRef: q,
            handleShowsLatestChange: F,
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
                    for (let e of mp) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of mp) t.removeEventListener(e, f);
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
                let e = I.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (D(), q.current ? e() : N.current?.showLatest(e));
        }, [D, q]),
        z = o.useCallback(() => {
            (G(), N.current?.handleScroll());
            let e = E.current;
            null != e && (e.position = _.current ? null : (N.current?.snapshot() ?? null));
        }, [G, _]),
        B = o.useContext(eM.A) === d;
    o.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eT.A.getProjectView(d).chatScroll };
        return ((E.current = e), () => (0, eR.g7)(d, { chatScroll: e.position }));
    }, [B, d]);
    let W = o.useRef(!B);
    (o.useLayoutEffect(() => {
        if (W.current || !(0, nW.i_)(v)) return;
        W.current = !0;
        let e = eT.A.getProjectView(d).chatScroll;
        null != e && N.current?.restore(e) !== !0 && null != E.current && (E.current.position = null);
    }, [v, d]),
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
                    r && (_.current ? L() : N.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [L, _]),
        o.useEffect(() => {
            (0, ex.ensureConnection)(d);
        }, [d]),
        (0, aR.E1)(d, (0, nz.j)()));
    let K = (function (e) {
            let t = (0, i0.ss)(e),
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
            let n = null == t.limitUsd ? null : aI.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = aA.A.getSubmitRequestURL();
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
            ((t = (0, h.bG)([i8.A], () => i8.A.getFailure(d))),
            (n = o.useCallback(() => (0, i9.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eh.intl.format(em.default.Up6Ssw, { reason: t }),
                      retry: { text: eh.intl.string(em.default["ywA+ET"]), onClick: n },
                  }),
        X = (0, h.bG)([i8.A], () => i8.A.getSetupStartedAt(d), [d]),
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
                let t = iL.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !iG &&
                        ((iG = !0),
                        (0, eo.A)({
                            title: eh.intl.string(em.default["5+rrdk"]),
                            subtitle: eh.intl.string(em.default.vroUpo),
                            confirmText: eh.intl.string(em.default.m6iDSK),
                            cancelText: eh.intl.string(eh.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                iG = !1;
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
                for (let [n, l] of l4)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, ex.re)(e, l.nonce),
                        (function (e) {
                            let t = l4.get(e);
                            (l4.delete(e), l6(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                ar.A.isThinking(d)) &&
                (0, ex.fu)(d);
        }, [d]),
        eu = o.useCallback(
            (e) => {
                ($(), (0, l8.RQ)(d, e.implementation_prompt));
            },
            [$, d],
        ),
        ec = o.useCallback(
            (e) => {
                ($(), (0, l8.RQ)(d, e));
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
            let t = (0, h.bG)([iL.A], () => iL.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, iO.cg)(e),
                [a, s] = o.useState(() => Date.now()),
                u = n?.status === "updating";
            o.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = o.useCallback(() => {
                (0, iD.PO)(e);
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
                ($(), (0, l8.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [$, d],
        ),
        eb = o.useCallback((e) => (0, iU.X)(d, e), [d]),
        ej = o.useCallback((e) => (0, t3.vX)(d, e), [d]),
        ey = o.useCallback((e) => (0, t6.gn)(d, "chat", Array.from(e), ej), [d, ej]),
        ew = iT(b),
        ek = f?.status === "restoring",
        eA = "open" === b && !ek,
        eC = v[v.length - 1],
        eI = eC?.render_id ?? null,
        eS = null != eC && "assistant" === eC.role && null != eC.proposal,
        eN = eC?.role === "assistant" ? (eC.proposal ?? null) : null,
        eE = null != eN ? eC.id : null,
        e_ = o.useMemo(() => iQ(v), [v]),
        eP = o.useRef(!1),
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
    let eO = o.useRef({
        canSend: eA,
        pendingProposalMessageId: eE,
        pendingPlanId: e_,
        lastMessageKey: eI,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eO.current = { canSend: eA, pendingProposalMessageId: eE, pendingPlanId: e_, lastMessageKey: eI, projectId: d };
    }, [eA, eE, e_, eI, d]);
    let eq = o.useCallback(async () => {
            let e = e_ ?? eE,
                t = null != e && eL.current?.key === e && eL.current.lastMessageKey === eI;
            if (!eP.current && eA && !t) {
                eP.current = !0;
                try {
                    if (($(), null != eN && !(await iJ(d, eN)))) return;
                    let e = eO.current;
                    if (!eD.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eE) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eL.current?.key === t && eL.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eL.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, l8.RQ)(d, eh.intl.string(em.default.Zc7gML)));
                } finally {
                    eP.current = !1;
                }
            }
        }, [eA, $, d, eN, eE, e_, eI]),
        [eF, eG] = o.useState(null),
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
                                    !(0, nW.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nW.BL)(t) ||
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
        eU = null != e$ && e$.id !== eF ? e$ : null,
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
        eV = eC?.appBuildRequest != null && (0, nW.BL)(eC) && eC.appBuildRequest.id !== eB ? eC.appBuildRequest : null,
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
            ((l = (0, h.bG)([al.A], () => al.A.getSettings(d), [d])),
            (r = af()),
            (i = o.useMemo(
                () =>
                    (function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aj;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            if (null == r || "assistant" !== r.role) continue;
                            let i = (function (e, t, n, l) {
                                let r = (0, nW.BL)(e) ? e.secretRequest : void 0;
                                if (null != r && r.fields.length > 0)
                                    return {
                                        kind: "keys",
                                        request: r,
                                        status: at(t, n?.secrets).get(e.render_id) ?? "open",
                                    };
                                let i = am(e);
                                return null == i
                                    ? null
                                    : {
                                          kind: "settings",
                                          request: i,
                                          askId: e.id,
                                          canceled: e.setupRequestCanceled,
                                          saved: ag(e.id, t, l),
                                          superseded: ah(t).has(e.id),
                                      };
                            })(r, e, t, n);
                            if (null == i) continue;
                            if (null != r.turn_id && null == r.settled_at && !e[(0, nW.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = ab(i, t);
                            return a > 0 ? { id: (0, nW.MI)(r), needed: a, form: s } : null;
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
                            let e = await (0, ae.h)(d, "/agent/cancel-setup-request", {
                                method: "POST",
                                query: { id: a },
                            });
                            if (!e.ok) throw Error(`Cancel setup request failed (${e.status})`);
                            (rn.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                av.A.showToast({ text: eh.intl.string(em.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            av.A.showToast({ text: eh.intl.string(em.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e5, e6] = o.useState(null),
        e7 = eY?.id ?? eX?.id,
        e8 = null != eU || null != eX;
    o.useLayoutEffect(() => {
        let e = S.current?.getScrollerNode(),
            t = e5?.firstElementChild;
        if (null == e5 || null == e || !(0, tQ.vq)(t, HTMLElement) || null == e7) return;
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
    let e9 = aS({
            historyLoaded: (0, h.bG)([ar.A], () => ar.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, h.bG)([ar.A], () => ar.A.isHistoryUnavailable(d), [d]),
            connState: b,
        }),
        te = !(0, nW.i_)(v),
        tt = "loading" === e9 && te,
        tn = o.useMemo(() => {
            for (let e = v.length - 1; e >= 0; e--) {
                let t = v[e];
                if ("assistant" === t.role && !(0, nW.BL)(t)) return t;
            }
        }, [v]),
        tl = null != tn,
        tr = (0, i1.XY)(d, x, tl, ed),
        ti =
            ((s = (0, h.bG)([ar.A], () => ar.A.getMessages(d), [d])),
            (c = (0, h.bG)([ar.A], () => ar.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        ta = null != tn ? (0, aN.S)(tn) : void 0,
        ts = eS && eA ? eq : void 0,
        tc = o.useCallback(() => {
            let e = eO.current;
            eD.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eL.current?.key !== e.pendingPlanId || eL.current.lastMessageKey !== e.lastMessageKey) &&
                ((eL.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                $(),
                (0, l8.RQ)(d, eh.intl.string(em.default.EMgIuY)));
        }, [$, d]),
        [td, tf] = o.useState(null),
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
        }, [tl, tn?.steps, O]));
    let tg = O ? td : "bottom",
        tp = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), (0, nB.w)(e) ?? eh.intl.string(em.default.t8skVB)) : "";
        }, [tn]),
        tx = o.useMemo(() => (null != tn ? ((0, nB.lt)(tn.steps) ?? tn.todos) : void 0), [tn]),
        tv = tn?.provisionalTodo,
        tb = null != tn && nK(tn),
        tj = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), a4((0, nB.Jf)(e, !0).tasks)) : void 0;
        }, [tn]);
    return (0, u.jsxs)("section", {
        ref: I,
        "data-conjure-chat": !0,
        className: m$.TE,
        children: [
            eA
                ? (0, u.jsx)(nU.A, {
                      title: eh.intl.string(em.default.gy7byi),
                      description: eh.intl.string(em.default["dkv/WO"]),
                      icons: mG.ir,
                      onDrop: ey,
                  })
                : null,
            (0, u.jsx)(l3, {
                onJumpToActivity: U,
                line: tp,
                placement: tl && "top" === tg ? "top" : null,
                todos: tx,
                todosLive: tb,
                provisionalTodo: tv,
                agents: tj,
            }),
            (0, u.jsxs)("div", {
                className: m$.JX,
                children: [
                    (0, u.jsx)(nF.Ch, {
                        ref: S,
                        onScroll: z,
                        scrollbarGutter: tt ? "both-edges" : "stable",
                        className: M ? m$.N$ : `${m$.N$} ${m$.hB}`,
                        children: (0, u.jsx)(aE.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(mv, {
                                projectId: d,
                                messages: v,
                                emptyState: e9,
                                liveClarificationId: eY?.id,
                                onPickIdea: eA ? eu : void 0,
                                onAskForIdeas: eA ? ep : void 0,
                                draftHasText: ed,
                                onApprovePlan: eA ? tc : void 0,
                                onRestoreVersion: ek || tl ? void 0 : m,
                                onCardReply: eA ? ec : void 0,
                                replyingToId: J?.id ?? null,
                                onReply: eA ? et : void 0,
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
                        className: m$.NJ,
                        children: (0, u.jsx)(mF, {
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
                              className: m$.B5,
                              children: (0, u.jsx)(
                                  iR,
                                  { projectId: d, clarification: eY, onSubmit: eA ? ev : void 0, onDismiss: ez },
                                  eY.id,
                              ),
                          }),
                    null == eX
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e6,
                              className: m$.B5,
                              children: (0, u.jsx)(
                                  rj,
                                  { projectId: d, request: eX, canSend: eA, onDismiss: e2, onSent: eJ ? e3 : void 0 },
                                  eX.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: m$.Jx,
                children: [
                    (0, u.jsx)(l3, {
                        onJumpToActivity: U,
                        line: tp,
                        placement: tl && "bottom" === tg ? "bottom" : null,
                        todos: tx,
                        todosLive: tb,
                        provisionalTodo: tv,
                        agents: tj,
                    }),
                    (0, u.jsx)(rd, { projectId: d }),
                    null == tr ? null : (0, u.jsx)(i7, { pending: tr }, tr.publishTurnId),
                    null == V
                        ? null
                        : (0, u.jsx)("div", {
                              className: m$.qB,
                              children: (0, u.jsx)(nG.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: V.message,
                                  action: V.retry,
                              }),
                          }),
                    null == K
                        ? null
                        : (0, u.jsxs)("div", {
                              className: m$.Db,
                              children: [
                                  (0, u.jsx)(nG.w, { type: "warning", role: "status", message: K.message }),
                                  (0, u.jsx)("div", {
                                      className: m$.jU,
                                      children: (0, u.jsx)(tu.m, {
                                          text: eh.intl.string(eh.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(to.K, {
                                              "aria-label": eh.intl.string(eh.t.WAI6xu),
                                              icon: n$.XSmallIcon,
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
                              className: m$.qB,
                              children: (0, u.jsx)(nG.w, {
                                  type: H.blocked ? "critical" : "warning",
                                  role: H.blocked ? "alert" : "status",
                                  message: H.message,
                              }),
                          }),
                    null == e4.ask ? null : (0, u.jsx)(ak, { projectId: d, ask: e4.ask, onDismiss: e4.dismiss }),
                    null == eg || e8 ? null : (0, u.jsx)(iF, { bar: eg, canSend: eA && !tl, onSendPrompt: er }),
                    (0, u.jsx)(dl, {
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
                        onSendToOtherProjects: e8 ? void 0 : eK.open,
                        onApprove: ts,
                        questionOpen: e8,
                        secretPending: e4.ask?.form.kind === "keys",
                        modelSettings: C,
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
let mz = new Set();
var mB = n(142397);
function mW(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let t = (0, h.bG)(
                    [eX.Ay, eH.A],
                    () => {
                        let t = eX.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eH.A.getGuild(t);
                        return null != n && (0, of.Kt)(n);
                    },
                    [e],
                ),
                [n, l] = o.useState(() => mz.has(e));
            o.useEffect(() => {
                l(mz.has(e));
            }, [e]);
            let r = o.useCallback(() => {
                (mz.add(e), l(!0));
            }, [e]);
            return !t || n ? null : { message: eh.intl.string(em.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eh.intl.string(eh.t.WAI6xu);
    return (0, u.jsxs)("div", {
        role: "status",
        className: mB.M0,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-sm/normal",
                color: "none",
                className: mB.Kk,
                children: (0, u.jsx)(mP.CircleInformationIcon, {
                    size: "xs",
                    color: no.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-strong", className: mB.iU, children: n.message }),
            (0, u.jsx)("div", {
                className: mB.VN,
                children: (0, u.jsx)(tu.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, u.jsx)(to.K, {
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
var mK = n(649361),
    mH = n(283973);
function mV(e) {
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
    return (0, u.jsx)(ts.Q, {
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
            return (0, u.jsx)(tY.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: mH.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var mX = n(761508),
    mY = n(209695);
function mZ(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function mJ(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function mQ(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function m0(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function m1(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function m2(e) {
    return eh.intl.string("preview" === e ? em.default["2yLYlG"] : em.default.eiAi57);
}
let m3 = ["all", "preview", "stable", "web"];
function m4(e) {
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
function m5(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eh.intl.formatToPlainString(em.default["XO/bN4"], {
              p50: mZ(e.memory_p50_bytes ?? 0),
              p999: mZ(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let m6 = {
    logs: () => em.default.KtPwZU,
    db: () => em.default["7l+DFG"],
    db_preview: () => em.default.FAuffi,
    runtime: () => em.default["Gkl+ab"],
    runtime_preview: () => em.default.ynpJzv,
    bot: () => em.default["5/i0cj"],
    bot_preview: () => em.default.m2jsnw,
};
var m7 = n(911608),
    m8 = n(177427),
    m9 = n(400154);
function he(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: m9.Mf, children: t });
}
function ht(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: m8.KE,
        children: [
            (0, u.jsx)("div", {
                className: m8.IQ,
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
                                  children: eh.intl.formatToPlainString(em.default.INVO50, { time: m0(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(b.$, { variant: "secondary", size: "sm", text: eh.intl.string(em.default.oKEgiu), onClick: l }),
        ],
    });
}
function hn(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function hl(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: m8.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: m8.Gf, children: t }),
            n,
        ],
    });
}
function hr(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: m8.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m8.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: m8.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: m8.kS,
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
function hi(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: m8.N8,
        children: [
            (0, u.jsxs)("div", {
                className: m8.x7,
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
                className: a ? m8.dh : void 0,
            }),
        ],
    });
}
function ha(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(hr, {
            label: eh.intl.string(em.default.SXP7pD),
            value: eh.intl.string(em.default.E5hKVi),
            hint: m4(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(hr, {
            label: eh.intl.string(em.default.SXP7pD),
            value: "\u2014",
            hint: eh.intl.string(em.default.AGvoMJ),
        });
    let l = m5(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hr, { label: eh.intl.string(em.default["H/X+FI"]), value: mJ(n.cpu_ms) }),
            null != l ? (0, u.jsx)(hr, { label: eh.intl.string(em.default.lmFmMO), value: l }) : null,
        ],
    });
}
function hs(e) {
    let { analytics: t } = e,
        n = eh.intl.string(em.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(hl, { title: n, children: (0, u.jsx)(hn, { children: m4(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? m6[t] : null) ? eh.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(hl, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(hn, { children: eh.intl.string(em.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          hr,
                          {
                              label: n,
                              value: eh.intl.formatToPlainString(em.default["w/2voO"], { cpu: mJ(t.cpu_ms) }),
                              hint: m5(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function hu(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(hl, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(hn, { children: eh.intl.string(em.default.umcjif) }),
        })
    );
}
function ho(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(hr, {
                      label: eh.intl.formatToPlainString(em.default["01ZMS4"], { env: m2(n) }),
                      value: ((t = l.connected), eh.intl.string(t ? em.default.Wv025I : em.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(hr, {
                      label: eh.intl.string(em.default["z1dh+F"]),
                      value: mQ(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${m0(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(hr, { label: eh.intl.string(em.default.Iz5GnJ), value: mQ(l.guild_count) }),
                  (0, u.jsx)(hr, {
                      label: eh.intl.string(em.default["7UqtNv"]),
                      value: mQ(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eh.intl.formatToPlainString(em.default.MasSly, {
                                    code: l.last_close_code,
                                    time: m0(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default["x3+JXJ"]),
                            value: mQ(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(hr, { label: m2(n), value: eh.intl.string(em.default.lTHQss) });
}
function hc(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(hr, {
        label: m2(t),
        value: eh.intl.formatToPlainString(em.default["Xq+wHT"], {
            requests: mQ(n.requests),
            failures: mQ(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eh.intl.formatToPlainString(em.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: m0(n.last_failure.at),
                  })
                : eh.intl.formatToPlainString(em.default["7KlGT6"], { time: m0(n.since) }),
    });
}
function hd(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hr, {
                label: eh.intl.formatToPlainString(em.default["92gVTm"], { env: m2(t) }),
                value: mQ(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    hr,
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
                                  ? eh.intl.formatToPlainString(em.default.wxAWNv, { time: m0(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function hf(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(hr, {
        label: m2(t),
        value: eh.intl.formatToPlainString(em.default.suAOj9, { calls: mQ(n.calls), errors: mQ(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function hm(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(hl, {
            title: t,
            children: (0, u.jsx)(hn, { children: eh.intl.string(em.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(hl, {
        title: t,
        children: [
            (0, u.jsx)(hr, {
                label: eh.intl.string(em.default.xtD4Zp),
                value: mQ(n.requests),
                hint: eh.intl.formatToPlainString(em.default["7KlGT6"], { time: m0(n.since) }),
            }),
            (0, u.jsx)(hr, { label: eh.intl.string(em.default.gfRhR3), value: mQ(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hi, {
                              label: eh.intl.string(em.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: mJ,
                          }),
                          (0, u.jsx)(hr, {
                              label: eh.intl.string(em.default.mSKImM),
                              value: mJ(n.cpu_ms_total / n.requests),
                              hint: eh.intl.formatToPlainString(em.default.JqMU05, {
                                  total: mJ(n.cpu_ms_total),
                                  wall: mJ(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(hr, {
                      label: eh.intl.string(em.default.LEJ5r3),
                      value: eh.intl.string(em.default["2Ekb2b"]),
                      hint: eh.intl.string(em.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(hr, { label: eh.intl.string(em.default.xvmL1D), value: mJ(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(hr, {
                      label: eh.intl.string(em.default["4sQYwH"]),
                      value: mQ(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(hr, {
                label: eh.intl.string(em.default.bQenOy),
                value: mQ(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eh.intl.formatToPlainString(em.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(hr, { label: eh.intl.string(em.default.xgpn4Y), value: m1(n.build) }) : null,
        ],
    });
}
function hh(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eh.intl.string(em.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: m2("preview"), metrics: l },
                  { key: "stable", label: m2("stable"), metrics: n },
              ];
    return (0, u.jsx)(hl, {
        title: eh.intl.string(em.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(hr, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(hr, {
                                  label: eh.intl.formatToPlainString(em.default.u7kJJ4, { env: n }),
                                  value: mZ(l.r2_bytes),
                                  hint: eh.intl.formatToPlainString(
                                      l.r2_truncated ? em.default.lH0oQw : em.default.m9h02S,
                                      { count: mQ(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(hi, {
                                        label: eh.intl.formatToPlainString(em.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: mZ,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function hg(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(he, {
        children: [
            (0, u.jsx)(ht, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hm, {
                              title: eh.intl.string(em.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hm, {
                              title: eh.intl.string(em.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hh, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(hu, {
                                    title: eh.intl.string(em.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(ho, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(hu, {
                                    title: eh.intl.string(em.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hc, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(hu, {
                                    title: eh.intl.string(em.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hd, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(hu, {
                                    title: eh.intl.string(em.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hf, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(hs, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(hl, {
                              title: eh.intl.string(em.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(hr, {
                                      label: m2("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? m1(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(hr, {
                                      label: m2("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? m1(t.deployments.stable_build)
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
var hp = n(207438),
    hx = n(683438),
    hv = n(564218),
    hb = n(488412),
    hj = n(667931);
function hy(e, t) {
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
var hw = n(36986),
    hk = n(311540),
    hA = n(747653),
    hC = n(880449);
function hI(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var hS = n(575759),
    hN = n(296032),
    hE = n(872892);
let h_ = { running: hE.Vf, ok: hE.mo, error: hE.Sr };
function hP(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${hE.Om} ${h_[t]}`, role: "img", "aria-label": hb.Pv[t] });
}
function hM(e, t) {
    (0, t0.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function hR(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(tr.D, {
        className: hE.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: hE.sU,
                children: [
                    (0, u.jsx)(hP, { status: (0, hj.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: hE._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, hb.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, hb.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function hT(e) {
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
            (0, hv.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: ts.Y.Animation.NONE,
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
            return (0, u.jsx)(to.K, {
                ...e,
                buttonRef: l,
                icon: uv.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function hL(e) {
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
            ((t = (0, h.yK)([f5.A], () => f5.A.getTimingTraces(f), [f])),
            (l = (0, h.yK)(
                [eX.Ay],
                () => {
                    let e = eX.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, h.bG)([hA.A], () => hA.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, hC.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => hy(t, m), [t, m])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        hy(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(hI(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(hI(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, hk.J)(hw.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return p.isEmpty
        ? (0, u.jsxs)("div", {
              className: hE.Ie,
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
                  (0, u.jsx)(hS.y, {}),
              ],
          })
        : (0, u.jsxs)("div", {
              className: hE.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: hE.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: hE.fH,
                              children: (0, u.jsx)(hx.I, {
                                  query: m,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: eh.intl.string(em.default.zNEBix),
                                  "aria-label": eh.intl.string(em.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(hS.y, {}),
                          (0, u.jsx)(hT, { projectId: f, traces: p.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(nF.Ch, {
                      className: hE.XG,
                      children: [
                          (0, u.jsx)(hN.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eh.intl.string(em.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: hE.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(hR, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, t0.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            hM(e, t.trace.id);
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
var hD = n(678708),
    hO = n(414499),
    hq = n(714800),
    hF = n(81466),
    hG = n(424383),
    h$ = n(816943),
    hU = n(268791),
    hz = n(872351),
    hB = n(708988),
    hW = n(417270);
let hK = "Restart Agent",
    hH = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function hV(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function hX(e, t) {
    return { label: e, value: null != t && "" !== t ? m0(t) : "Unknown", icon: "calendar" };
}
function hY(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function hZ(e, t, n, l) {
    let [r, i] = hH[n.status];
    return { label: e, value: `${hY(n.bytes)} of ${hY(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function hJ(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = m0(e.at);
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
let hQ = { main: "Main vs Remote", wip: "WIP vs Remote" };
function h0(e) {
    let t = `container ${hV(e.local)} \xb7 remote ${hV(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: hQ[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${mQ(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${mQ(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${mQ(n)} Ahead, ${mQ(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let h1 = ["main", "wip"],
    h2 = {
        checkout: hD.FolderIcon,
        edit: rO.PencilIcon,
        remote: hO.CloudIcon,
        commits: hq.ListNumberedIcon,
        calendar: hF.CalendarIcon,
        save: hG.SaveIcon,
        objects: oC.ServerIcon,
        download: h$.CloudDownloadIcon,
        size: hU.SpeedometerIcon,
        file: cX.FileIcon,
    },
    h3 = {
        ok: [oL.CircleCheckIcon, no.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n1.WarningIcon, no.A.colors.ICON_FEEDBACK_WARNING],
        error: [oQ.CircleXIcon, no.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [hz.ArrowSmallUpIcon, no.A.colors.ICON_MUTED],
        behind: [hB.ArrowSmallDownIcon, no.A.colors.ICON_MUTED],
    };
function h4(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, h.bG)([f5.A], () => f5.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, hp.DK)(t), [t]),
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
                    `Updated ${m0(r)}`,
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
    return (0, u.jsxs)(hl, {
        title: eh.intl.string(em.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: m9.Lj,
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
                    if (!e.running || null != e.localError) return [hJ(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            hJ(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : mQ(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = h1.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(h0))
                        : l.push(
                              { label: "Main", value: hV(e.heads.main), icon: "remote" },
                              { label: "WIP", value: hV(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? mQ(e.commits) : "Unknown", icon: "commits" },
                            hX("Oldest Commit", e.oldest),
                            hX("Newest Commit", e.newest),
                            hJ(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${mQ(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${mQ(t.loose)} loose (${mZ(t.looseBytes)}) \xb7 ${mQ(t.packed)} packed in ${n} (${mZ(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${mQ(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${mQ(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                hZ(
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
                                  hZ("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = h2[r],
                        [s, o] = null != i ? h3[i] : [null, void 0];
                    return (0, u.jsx)(
                        hr,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: no.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function h5(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, h.bG)([f5.A], () => f5.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, hp.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = f5.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, hp.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                rn.h.dispatch({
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
            let s = o.useCallback(() => (0, hp.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: hK,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, eo.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: m9.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: m9.nM,
                children: [
                    (0, u.jsx)(rg.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: hW.RetryIcon,
                        text: hK,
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
                            return `Restarted \xb7 new instance since ${m0(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${m0(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function h6(e, t) {
    return (0, u.jsx)(hr, {
        label: e,
        value: eh.intl.formatToPlainString(em.default.yHJxuP, { count: mQ((0, mM.aM)(t)) }),
        hint: eh.intl.formatToPlainString(em.default.yxj1Va, {
            input: mQ(t.input_tokens),
            output: mQ(t.output_tokens),
            cacheRead: mQ(t.cache_read_input_tokens),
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
            turnRunning: C,
            handleForceCompaction: I,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: P,
            contextCeiling: M,
        } = ((t = (0, h.bG)([f5.A], () => f5.A.getLastTurnUsage(m), [m])),
        (n = (0, h.bG)([f5.A], () => f5.A.getLastCompaction(m), [m])),
        (l = (0, h.bG)([f5.A], () => f5.A.getLastCompactionDecline(m), [m])),
        (r = (0, h.bG)([f5.A], () => f5.A.getForceCompactionState(m), [m])),
        (i = (0, h.bG)([f5.A], () => f5.A.getSandboxRestartState(m), [m])),
        (a = (0, h.bG)([ar.A], () => ar.A.isThinking(m), [m])),
        (s = o.useCallback(() => (0, hp.Lj)(m), [m])),
        (c = o.useCallback(() => (0, hp.Lj)(m, !0), [m])),
        (d = o.useCallback(() => (0, hp.bq)(m), [m])),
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
        className: m9.Mf,
        children: [
            (0, u.jsx)(ht, { generatedAt: g?.generated_at ?? null, fetchState: p, onRefresh: x }),
            (0, u.jsx)(hl, {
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
                                  (0, u.jsx)(hr, {
                                      label: eh.intl.string(em.default["9nqym2"]),
                                      value: mQ((0, mM.a7)(E.cost_usd)),
                                      hint: eh.intl.formatToPlainString(em.default.NCdUIh, { count: mQ(E.turns) }),
                                  }),
                                  h6(eh.intl.string(em.default.xtxP0e), E.orchestrator),
                                  h6(eh.intl.string(em.default["9Sj3SX"]), E.codegen),
                                  h6(eh.intl.string(em.default.ANCEo3), (0, mM.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(hr, {
                                          label: eh.intl.string(em.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${mQ(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(hl, {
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
                                  h6(eh.intl.string(em.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(hr, {
                                      label: eh.intl.string(em.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, mM.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(hl, {
                title: eh.intl.string(em.default.NbRk9a),
                children: [
                    null != j && null != M
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hi, {
                                      label: eh.intl.string(em.default.Kw5wiQ),
                                      used: j.tokensAfter,
                                      max: M,
                                      formatValue: mQ,
                                  }),
                                  (0, u.jsx)(hr, {
                                      label: eh.intl.string(em.default.mRbSns),
                                      value: `${mQ(j.tokensBefore)} \u{2192} ${mQ(j.tokensAfter)}`,
                                      hint: eh.intl.formatToPlainString(em.default.Vq3skS, {
                                          count: mQ(j.retainedMessages),
                                          time: m0(j.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != M
                                      ? eh.intl.formatToPlainString(em.default.GMLCNv, { ceiling: mQ(M) })
                                      : eh.intl.string(em.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default["4BX5KK"]),
                            value: `${mQ(y.projected)} / ${mQ(y.threshold)}`,
                            critical: !0,
                            hint: eh.intl.formatToPlainString(em.default["6ngCax"], { time: m0(y.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: m9.Lj,
                        children: [
                            (0, u.jsx)(b.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eh.intl.string(em.default["1EiJeb"]),
                                disabled: "pending" === w,
                                onClick: I,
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
                                    let t = m0(e.observedAt);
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
                        className: m9.Lj,
                        children: [
                            (0, u.jsx)(b.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eh.intl.string(em.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || C,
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
                                    let t = m0(e.observedAt);
                                    return eh.intl.formatToPlainString(
                                        "restarted" === e.outcome ? em.default["76mfqO"] : em.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, u.jsx)(h5, { projectId: m }),
                ],
            }),
            (0, u.jsx)(h4, { projectId: m }),
            (null != P || g?.analytics != null) &&
                (0, u.jsxs)(hl, {
                    title: eh.intl.string(em.default.EsSzCS),
                    children: [
                        null != P &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(hr, {
                                        label: eh.intl.string(em.default.CLXHAs),
                                        value: m0(P.instance_since),
                                        hint: eh.intl.string(em.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(hr, {
                                        label: eh.intl.string(em.default["8V8e1Z"]),
                                        value: mQ(P.sockets),
                                    }),
                                    (0, u.jsx)(hr, {
                                        label: eh.intl.string(em.default["4pBzYW"]),
                                        value: P.turn_inflight
                                            ? eh.intl.string(em.default.Wv025I)
                                            : eh.intl.string(em.default["7/lsFY"]),
                                    }),
                                    P.queued_messages > 0 &&
                                        (0, u.jsx)(hr, {
                                            label: eh.intl.string(em.default["3oUYnv"]),
                                            value: mQ(P.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, u.jsx)(ha, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(hl, {
                    title: eh.intl.string(em.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default.IlDBN3),
                            value: mQ(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default["ZdzKR+"]),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mQ(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default.cIhN2W),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mQ(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(hr, {
                            label: eh.intl.string(em.default["+fOn/q"]),
                            value: mQ(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(hr, { label: eh.intl.string(em.default.kIHga0), value: mQ(_.max_build_attempts) }),
                        (0, u.jsx)(hr, { label: eh.intl.string(em.default.Iw03yW), value: mQ(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var h8 = n(237528),
    h9 = n(629584),
    ge = n(697361),
    gt = n(531893);
function gn(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: gt.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eh.intl.string(em.default.h1SE6R),
              }),
          });
}
function gl(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: gt.qf,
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
              className: gt.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function gr(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: gt.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eh.intl.string(em.default.V7Ri8H),
              }),
          })
        : null;
}
var gi = n(109079);
let ga = o.memo(function (e) {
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
        className: gi.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: gi.Mt,
                selectable: !0,
                children: (0, ge.R)(n.ts) ?? n.ts,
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
                className: gi.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: gi.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: gi.Cq, children: (0, u.jsx)(h8.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: gi.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(h8.v, {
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
                                  (0, u.jsxs)(tr.D, {
                                      className: gi.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eh.intl.string(em.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(nY.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(nZ.ChevronSmallRightIcon, {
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
                                          className: gi.dF,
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
function gs(e) {
    let { projectId: t } = e,
        n = (0, h.bG)([mY.A], () => mY.A.getLogs(t), [t]),
        l = (0, h.bG)([mY.A], () => mY.A.getHistoryState(t, "logs")),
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
                m3.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return m2(e);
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
        className: gi.$F,
        children: [
            (0, u.jsxs)("div", {
                className: gi.y4,
                children: [
                    (0, u.jsx)(h9.I, {
                        look: "pill",
                        "aria-label": eh.intl.string(em.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: gi.KT,
                        children: (0, u.jsx)(hx.I, {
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
            n.length > 0 && (0, u.jsx)(gn, { state: l }),
            (0, u.jsxs)(nF.Ch, {
                ref: d,
                onScroll: m,
                overflow: "auto",
                className: gi.sx,
                children: [
                    (0, u.jsx)(gr, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(gl, {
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
                          : c.map((e) => (0, u.jsx)(ga, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var gu = n(592465);
function go(e) {
    let { projectId: t, onClose: n } = e,
        l = ek(),
        [r, i] = o.useState(() => (l && ej?.projectId === t ? "trace" : "logs")),
        a = (0, h.bG)([f5.A], () => f5.A.getStatus(t), [t]),
        s = (0, h.bG)([f5.A], () => f5.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, hp.R7)(t), (0, hp.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, ex.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ej || ej.projectId !== e) return null;
            let { traceId: t } = ej;
            return ((ej = null), t);
        })(t);
        return null != e && (hM(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        ey(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, fT.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: f5.A.getStatus(t),
                        last_turn_usage: f5.A.getLastTurnUsage(t),
                        last_compaction: f5.A.getLastCompaction(t),
                        last_compaction_decline: f5.A.getLastCompactionDecline(t),
                        timing_traces: f5.A.getTimingTraces(t),
                        logs: mY.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, g.P0)({ text: eh.intl.string(em.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        m = eh.intl.string(em.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: gu.nd,
        "aria-label": m,
        children: [
            (0, u.jsxs)(tY.Ay, {
                "aria-label": m,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(tY.Ay.Icon, {
                            icon: n4.CopyIcon,
                            tooltip: eh.intl.string(em.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(tY.Ay.Icon, {
                            icon: n$.XSmallIcon,
                            tooltip: eh.intl.string(eh.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(tY.Ay.ChannelIcon, { icon: fR.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(tY.Ay.Title, { children: m }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: gu.rf,
                children: [
                    (0, u.jsxs)(mX.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eh.intl.string(em.default.RvvWIh),
                        className: gu.vR,
                        children: [
                            (0, u.jsx)(mX.V.Item, { id: "logs", children: eh.intl.string(em.default["+VRYCm"]) }),
                            (0, u.jsx)(mX.V.Item, { id: "worker", children: eh.intl.string(em.default["50D0FZ"]) }),
                            (0, u.jsx)(mX.V.Item, { id: "agent", children: eh.intl.string(em.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(mX.V.Item, { id: "trace", children: eh.intl.string(em.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(gs, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(hg, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(hL, { projectId: t })
                            : (0, u.jsx)(h7, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var gc = n(365912),
    gd = n(873715);
n(884868);
let gf = Object.freeze({ x: -1, y: -1 });
function gm(e) {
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
var gh = n(192888);
function gg(e, t) {
    return (0, gh.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(gm, () => ({ status: "failed" }));
}
var gp = n(108308);
function gx(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function gv(e) {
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
function gb(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = O(a),
        c = (0, eA.Zv)(a),
        d = (0, t0.Rv)(),
        f = (0, t0.Ry)(n2.K),
        [m, g] = o.useState(null),
        [p, x] = o.useState(!1),
        [v, b] = o.useState(!1),
        [j, y] = o.useState(null),
        [w, A] = o.useState(!1),
        C = o.useRef(null),
        I = o.useRef(null),
        S = o.useRef(null),
        [N, E] = o.useState(null),
        [_, P] = o.useState(!1),
        [M, R] = o.useState(null),
        [T, D] = o.useState(null),
        q = o.useRef(!1),
        [F, G] = o.useState(!1),
        $ = (0, h.bG)([t2.A], () => t2.A.hasLayers()),
        U = s && !c && !d && !$,
        z = f && s && !c && !$;
    null == M || ((U || z) && M.projectId === a) || R(null);
    let B = M?.projectId ?? null;
    o.useEffect(() => {
        if (null != B) return () => (0, l8.xJ)(B, "design");
    }, [B]);
    let W = nt(r, U || z);
    o.useEffect(() => {
        if (!U || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void b(!0);
        (x(!0), b(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, gd.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    x(!1);
                    let n = "completed" === t.status ? gv(t.response) : null;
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
        if (ne(K.current, W)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((K.current = W),
                (0, gd.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !Z.current) return;
                    let t = gv(e.response);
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
                    gg(n, t).then((t) => {
                        if (((Y.current = !1), Z.current)) {
                            if ("picked" !== t.status || gk(t.target, ei.current.rect, ei.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && P(!0);
                            else {
                                let e = c2(t.target);
                                (E((t) => (gw(t, e) ? t : e)),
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
            let e = !q.current;
            (D({ at: M.at, label: M.label, draft: M.draft, instant: e }), G(e), R(null));
        }, [M]);
    (o.useEffect(() => {
        if (!F) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => G(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [F]),
        o.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => D(null), gj);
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
                    ((0, l8.xJ)(a, "design"),
                    (q.current = !1),
                    R({ projectId: a, target: e, anchor: t, draft: "", at: n, label: c2(e) }));
            },
            [a],
        ),
        es = o.useCallback((e, t) => ({ x: (e.clientX - t.left) / et, y: (e.clientY - t.top) / et }), [et]),
        eu = o.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = C.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = I.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    o.useLayoutEffect(eu);
    let eo = o.useCallback(
            (e) => {
                if (null == W) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), eu(), A(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > gy || Math.abs(e.clientY - M.at.y) > gy) && (q.current = !0);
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
                        n = null != e && gk(e, W, et) ? null : e;
                    if (null != n) {
                        let e = c2(n);
                        E((t) => (gw(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = X.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((X.current = n), (V.current = n), J());
            },
            [W, et, en, es, _, er, M, eu, J],
        ),
        ec = U && (w || M?.target.marker != null);
    o.useEffect(() => {
        if (ec)
            return () => {
                let e = r();
                null != e && gg(e, gf);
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
                if (null == j || null == W) return;
                let t = es(e, W);
                ea(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? c0
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, W, es, M, ea, ee],
        ),
        eg = o.useCallback(() => {
            null != a && (y(null), Q(a)?.active === !0 ? el(a) : L(a));
        }, [a]),
        ep = o.useCallback(() => {
            null != a && (null != M ? ee() : eg());
        }, [a, M, ee, eg]),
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
                t1.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t1.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ev.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tQ.vq)(t) ||
                ey.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, gc.J$)(e), !0);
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
                    ea(j, c0, { x: (W?.left ?? 0) + j.rect.x * et, y: (W?.top ?? 0) + j.rect.y * et }));
            },
            [a, M, er, j, ea, ep, W, et],
        ),
        ek = o.useCallback(
            (e) => {
                null == a ||
                    null == M ||
                    ((c1(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, ex.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = c2(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${c3}${a}${c4}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        ee(),
                        y(null)));
            },
            [a, M, ee],
        ),
        eC = o.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, t3.vX)(a, e)), [a]),
        eI = s
            ? p
                ? eh.intl.string(em.default["Eb/YV9"])
                : v
                  ? eh.intl.string(em.default.FD30bh)
                  : eh.intl.string(em.default.dTSqLF)
            : "",
        eS = U && null != W,
        eN = M?.target ?? null,
        eE = M ?? T,
        e_ = M ?? (T?.instant === !0 ? null : T);
    return (0, tJ.createPortal)(
        (0, u.jsxs)("div", {
            ref: ey,
            className: gp.Li,
            children: [
                (0, u.jsx)(te.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eI,
                }),
                eS
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gp.MT,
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
                              null != j && null == j.marker && null == M ? (0, u.jsx)(gA, { box: gx(j, W, et) }) : null,
                              (0, u.jsx)("div", {
                                  ref: C,
                                  className: gp.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: gp.xz,
                                      "data-shown": null != j && null == M ? "" : void 0,
                                      "data-instant": F ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: gp.Ux,
                                          children: [
                                              null == N
                                                  ? null
                                                  : (0, u.jsx)("span", { className: gp.Tl, children: N.kind }),
                                              null == N || "" === N.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: gp.kh, children: [" ", N.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: I,
                                  className: gp.Y,
                                  children: w ? (0, u.jsx)("div", { className: gp.u }) : null,
                              }),
                              null == e_
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: gp.aZ,
                                        style: { transform: `translate3d(${e_.at.x + 20}px, ${e_.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: gp.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: gp.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: gp.Tl, children: e_.label.kind }),
                                                    "" === e_.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: gp.kh,
                                                              children: [" ", e_.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != eN && null == eN.marker
                                  ? (0, u.jsx)("div", { className: gp.D0, style: gx(eN, W, et), "aria-hidden": !0 })
                                  : null,
                          ],
                      })
                    : null,
                (eS || (z && null != W)) && null != eE && null != a
                    ? (0, u.jsx)("div", {
                          hidden: !eS,
                          inert: !eS || void 0,
                          children: (0, u.jsx)(t8, {
                              projectId: a,
                              at: { x: eE.at.x + 20, y: eE.at.y + 20 },
                              bounds: W,
                              kind: eE.label.kind,
                              value: eE.draft,
                              canSubmit: null != M && c1(eE.draft),
                              onChange: (e) => {
                                  null != M && R({ ...M, draft: e });
                              },
                              onSubmit: ek,
                              onDismiss: ee,
                              onUploadFile: eC,
                              closing: null == M,
                          }),
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let gj = 300,
    gy = 2;
function gw(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function gk(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function gA(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: gp.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var gC = n(318774),
    gI = n(91242),
    gS = n(251363),
    gN = n(697744),
    gE = n(944142),
    g_ = n(532247),
    gP = n(501628);
function gM(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, gN.c)(),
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
            let l = (0, nz.j)();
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
function gR(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, h.bG)([gE.A], () => (i ? gE.A.getLiveReload(t) : null), [i, t]),
        s = (0, tR.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, g_.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, g_.QP)(e, a)));
            let d = (0, h.bG)(
                    [gI.A],
                    () => {
                        let e = gI.A.getFrame(n);
                        return (0, tL.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, gS.ow)(null, n) && e();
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
        m = d ? null : (0, g_.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(te.A, { tag: "div", role: "status", "aria-live": "polite", children: m?.title ?? "" }),
            null != m
                ? (0, u.jsx)("div", {
                      className: gP.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(gM, { progress: m }),
                  })
                : null,
        ],
    });
}
let gT = 0;
var gL = n(878014),
    gD = n(357858),
    gO = n(429582),
    gq = n(343030),
    gF = n(759829),
    gG = n(11411),
    g$ = n(206600),
    gU = n(771293),
    gz = n(306788),
    gB = n(798556);
let gW = [
        [em.default["3eDPxr"], em.default["9roTln"]],
        [em.default.swzUJ3, em.default.h9rT1n],
        [em.default["UNrBO+"], em.default["S/2dV7"]],
        [em.default["5BJABd"], em.default.jJEtPS],
        [em.default.UIr83d, em.default["3MFXfs"]],
    ],
    gK =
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
function gH(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, nz.j)(),
        a = (0, h.bG)([s6.Ay], () => s6.Ay.useReducedMotion),
        s = (0, h.bG)(
            [ar.A, ex.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = ar.A.getMessages(r);
                return e.length > 0
                    ? null != iQ(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        aS({
                            historyLoaded: ar.A.hasLoadedHistory(r),
                            historyUnavailable: ar.A.isHistoryUnavailable(r),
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
            let [t] = o.useState(gK.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * gW.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => gK.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), gK.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), gK.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % gW.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, i]),
                { rotation: n, continued: null != t }
            );
        })(y),
        [C, I] = o.useState(A);
    c && (C || x || b) && (I(!1), v(!1), j(!1));
    let S = o.useCallback((e) => {
        e.target.matches(":focus-visible") && j(!0);
    }, []);
    return (0, u.jsxs)("div", {
        className: d()(t, gB.zr, { [tt.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(gB.Qs, { [gB.Gc]: p }),
                      onAnimationEnd: () => g(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: gB.L0,
                              children: (0, u.jsx)(gz.TopicsIcon, {
                                  size: "md",
                                  color: no.A.colors.ICON_SUBTLE,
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
                      className: d()(gB.Qs, gB.Xq, { [gB.Hu]: !C && !c, [gB.dv]: p }),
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
                              className: gB.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eh.intl.string(em.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: gB.t$,
                              children: gW.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: gB.uN,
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
function gV(e) {
    return { width: e ? 844 : 390, height: e ? 390 : 844 };
}
var gX = n(685364),
    gY = n(944100);
function gZ(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let gJ = { opacity: "", visibility: "", clipPath: "" };
var gQ = n(924464);
function g0(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function g1(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1, scalable: a = !0 } = e,
        { mobile: s, landscape: c } = (0, h.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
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
            r = gJ;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, gJ), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = gY.A.getFrameEntry(n)?.container ?? null,
                        u = gY.A.getWinningTarget(n),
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
                                        null != l && ((n *= gZ(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                        ((Math.max(0, gZ(n.borderTopLeftRadius, 0) - e.clientLeft) *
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
        let u = gY.A.subscribe(s);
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
                l = g0(n.paddingLeft) + g0(n.paddingRight),
                r = g0(n.paddingTop) + g0(n.paddingBottom),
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
                    i || (x.current = (0, gX.Tr)(e)),
                    () => {
                        e.classList.contains(tt.I0) || (0, gX.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, gX.eh)(e) });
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
            null != e && null != t && null != v && ((x.current = null), (0, gX.JR)(e, t, !1));
        }, [j, v]));
    let C = null != v && v.width > 0 && v.height > 0 ? v : null,
        I = null == C ? void 0 : { width: C.width - C.borderWidth, height: C.height - C.borderHeight },
        S = j.mobile
            ? (function (e, t) {
                  let n = gV(e);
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
              })(j.landscape, a ? I : void 0)
            : null,
        N =
            null == S || a || null == I
                ? null
                : { width: Math.min(S.viewport.width, I.width), height: Math.min(S.viewport.height, I.height) },
        E =
            null == S
                ? void 0
                : {
                      "--custom-conjure-phone-lens-width": `${(N?.width ?? S.width) + (C?.borderWidth ?? 0)}px`,
                      "--custom-conjure-phone-lens-height": `${(N?.height ?? S.height) + (C?.borderHeight ?? 0)}px`,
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
        className: d()(gQ.dw, { [gQ.PQ]: j.mobile }),
        children: (0, u.jsx)("div", {
            ref: m,
            className: d()(gQ.hq, { [gQ.FP]: null != S, [tt.Gt]: l, [tt.kH]: !i, [tt.I0]: r, [tt.Zy]: k }),
            "data-conjure-preview-full-bleed": A ? "" : void 0,
            "data-conjure-preview-phone": l && j.mobile ? "" : void 0,
            style: E,
            children: (0, u.jsx)("div", {
                ref: p,
                className: d()(gQ.R9, tt.hv, { [gQ.Vg]: null != S && a }),
                children: t,
            }),
        }),
    });
}
var g2 = n(347927);
function g3(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(g2.Bf, l && g2.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: g2.Ux,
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
var g4 = n(332383),
    g5 = n(957272);
let g6 = d()(g5.qs, tt.Gt);
function g7(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(g8, { ...e, onRetry: l }, i) : (0, u.jsx)(g9, { ...e, onRetry: l }, i);
}
function g8(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tL.VA)(t, n),
        c = null != (0, gF.A)(s),
        { data: d, isLoading: f } = (0, e1.YY)(t),
        m = null != d && !(0, gL.D)(d),
        h = m || (null == d && f),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, t_.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != gI.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tM.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, u.jsx)(g9, { ...e })
        : m
          ? (0, u.jsx)(pt, { state: g$.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(pt, { state: g ? g$.n.Error : g$.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function g9(e) {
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
        { frame: m, state: h } = (0, g$.A)({ applicationId: t, surface: n, launch: l }),
        [g, p] = o.useState(!1),
        x = o.useCallback(async () => {
            p(!0);
            let e = !1;
            try {
                (await (0, t_.$N)(t), (e = !0));
            } catch {}
            (p(!1), e && f());
        }, [t, f]);
    if (((0, gU.A)(t, n), h === g$.n.Launched)) {
        let e = (0, u.jsx)(gG.A, { frameId: m.id, level: gq.A.WithinAppContent, className: g5.Z7, overlay: r });
        return (0, e6.Q5)(n) || (0, e6.UT)(m)
            ? (0, u.jsx)(pe, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === g$.n.DoesNotSupportSurface
        ? (0, u.jsx)(pt, { state: g$.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: g })
        : (0, u.jsx)(pt, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function pe(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, g4.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tE.Sl, {}) : null, r] });
    return (0, e6.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: g5.bX, children: (0, u.jsx)(tn, { plain: l || !n }) }),
                  (0, u.jsx)(g1, {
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
function pt(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? g6 : g5.qs;
    switch (t) {
        case g$.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(g3, {
                    title: eh.intl.string(em.default["9kpdo7"]),
                    body: eh.intl.string(em.default.iIA8Nj),
                }),
            });
        case g$.n.NoApplication:
            return (0, u.jsx)(gH, { className: g5.qs, framed: n, projectId: l ? null : i });
        case g$.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tE.Sl, {}) : null,
                    (0, u.jsx)(g3, {
                        wide: r,
                        title: eh.intl.string(r ? em.default.JZvIcM : em.default["7k4GyN"]),
                        body: eh.intl.string(r ? em.default.VXcQmF : em.default.zdIy3R),
                    }),
                ],
            });
        case g$.n.Error:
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
                        className: g5.tj,
                        children: eh.intl.string(em.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: g5.pb,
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
        case g$.n.AwaitingLaunch:
        case g$.n.Loading:
            return (0, u.jsx)(tn, { plain: l || !n });
    }
}
var pn = n(308528),
    pl = n(334738),
    pr = n(5206),
    pi = n(365971);
let pa = null,
    ps = new Map();
var pu = n(703462);
function po(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(pu.fB, tt.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(td.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function pc(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, gX.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(pu.gK, tt.Gt, tt.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(pu.$w, tt.hv),
                children: [
                    (0, u.jsx)(tE.Sl, {}),
                    (0, u.jsx)(pr.A, { channel: t, guild: null, chatInputType: cn.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function pd(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eI("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, h.bG)(
            [rw.A, e4.default],
            () =>
                null != c
                    ? rw.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== pa) return null;
                            let l = ps.get(`${t}:${n}`),
                                r = null != l ? rw.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e4.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && pn.default.preload(eQ.ME, t);
        }, [t]),
        (n = (0, h.bG)([fk.A], () => fk.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, pi.Xg)();
            return (
                (0, pl.yl)(t, e),
                () => {
                    (0, pl.dm)(t, e);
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
                      pa !== n && (ps.clear(), (pa = n));
                      let r = `${e}:${t}`;
                      (ps.delete(r), ps.set(r, l));
                      let i = ps.keys().next();
                      return (ps.size > 8 && !0 !== i.done && ps.delete(i.value), l);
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
        ? (0, u.jsx)(po, { message: eh.intl.string(em.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(pu.fB, tt.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(e9.y, {}),
            })
          : (0, u.jsx)(pc, { channel: f });
}
var pf = n(765671),
    pm = n(596977),
    ph = n(582063);
function pg(e) {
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
        className: ph.aF,
        children: [
            (0, u.jsx)(tu.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(to.K, {
                    icon: rG.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: ph.Dn,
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
            (0, u.jsx)(tu.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(to.K, {
                    icon: nZ.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
let pp = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function px() {
    (0, g.P0)({ text: eh.intl.string(em.default.jj3abP), variant: "critical" });
}
function pv(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eh.intl.string(em.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(ts.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(pb, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: ph.m2,
                        children: (0, u.jsx)(tu.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(to.K, {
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
                accept: pp.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (pp.includes(n.type)
                                ? n.size > n9.aI
                                    ? (0, g.P0)({ text: eh.intl.string(em.default.T8Spiu), variant: "critical" })
                                    : (0, lA.M$)(t, n).catch(px)
                                : (0, g.P0)({ text: eh.intl.string(em.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function pb(e) {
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
                        icon: ib.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(ta.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eh.intl.string(em.default.AiAz8J),
                        icon: hW.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, lA.Og)(t).catch(px));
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
                        (0, lA.Y1)(t, !i) || px();
                    },
                }),
            }),
        ],
    });
}
function pj(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, pf.Ay)(),
        { captures: c, selected: f } = sp(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eG({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eG({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, gX.Tf)(h),
        o.useEffect(() => (0, pm.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(ph.JH, tt.Gt),
            children: [
                (0, u.jsx)(sb, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: ph.dw,
                    children: (0, u.jsx)("div", {
                        className: ph.HL,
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
                null != n ? (0, u.jsx)(pv, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(pg, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var py = n(869146),
    pw = n(187645);
let pk = [],
    pA = d()(pw.t, pw.L);
function pC(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = pk } = e;
    !(function (e, t, n) {
        let l = (0, h.yK)([gI.A], () => (0, e6.Mm)(e, gI.A.getAllFrames()), [e]),
            r = (0, g4.Fh)(l, t),
            i = (0, h.bG)([py.A], () => py.A.getWindowOpen(eQ.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tL.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            u = null == s ? null : (0, tL.VA)(e, s),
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
                        await tM.A.launchFrame({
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
        [gI.A],
        () =>
            (0, e6.Mm)(t, gI.A.getAllFrames())
                .filter((e) => (0, tL.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tJ.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(gG.A, { frameId: e, level: gq.A.Backstage, className: pA }, e)),
        }),
        document.body,
    );
}
function pI(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(g3, {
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
var pS = n(187097),
    pN = n(388664),
    pE = n(384739);
function p_(e) {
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
                        await (0, t_.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, pN.A)(await (0, pE.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(g3, {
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
let pM = d()(pP.qs, tt.Gt);
function pR(e) {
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
        y = (0, h.bG)([i8.A], () => null != p && null != i8.A.getSetupStartedAt(p), [p]),
        w = (0, h.bG)([i8.A], () => null != p && i8.A.isStarting(p), [p]),
        A = c.modes.includes("frame"),
        C = (function (e, t, n) {
            let { data: l, error: r } = (0, e1.YY)(n ? t : null),
                i = null != l && (0, gL.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && rn.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            rn.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => rn.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, t_.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(p, t, (y || w) && "frame" === f && A),
        I = (0, h.bG)(
            [eX.Ay, tO.A],
            () => {
                if (null == p) return !1;
                let e = tO.A.getPublishStatus(p)?.surface;
                return null != e
                    ? "automod" === e
                    : eX.Ay.getProject(p)?.preview_supported_surfaces?.includes(eO.q7.AUTOMOD) === !0;
            },
            [p],
        ),
        S = (0, i0.ss)(p),
        N = "settling" === S;
    if (s?.type === "checking") return (0, u.jsx)(tn, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: pM,
            children: (0, u.jsx)(pI, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tn, { plain: !0 })
            : (0, u.jsx)(gH, { className: pP.qs, framed: !0, loading: y, projectId: p });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(pM, pP.Lk),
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
    if (C && !v) return (0, u.jsx)(tn, { plain: j });
    let E = (0, ez.yf)(c, f);
    return (0, u.jsxs)(pT, {
        children: [
            (0, e6.Q5)(l) && !v
                ? (0, u.jsx)(pC, {
                      applicationId: t,
                      shownFrameId: E ? (0, tL.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(pL, { projectId: p, onResume: b })
                    : (0, u.jsx)(g7, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: A,
                          moved: "settled" === S && A,
                          isAutomod: I,
                          projectId: p,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != m
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, u.jsx)("div", {
                          className: pM,
                          children: (0, u.jsx)(g3, {
                              wide: !0,
                              title: eh.intl.string(em.default["08U+YO"]),
                              body: eh.intl.string(em.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != p
                      ? (0, u.jsx)("div", {
                            className: pP.qs,
                            children: (0, u.jsx)(p_, { projectId: p, applicationId: m }),
                        })
                      : (0, u.jsx)(pS.A, { applicationId: m })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, u.jsx)(pj, { applicationId: t, projectId: p, size: g, frameOverlay: x?.(e6.p$) })
                : null,
            "bot" === f && null != n && null != p ? (0, u.jsx)(pd, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function pT(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == gK.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(pP.RG, { [pP.Lj]: n }), children: t });
}
function pL(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, gD.Pu)(t),
        (0, u.jsx)("div", {
            className: pM,
            children: (0, u.jsx)(g3, {
                wide: !0,
                title: eh.intl.string(em.default.MMWEH2),
                body: eh.intl.string(em.default.iKSu55),
                children:
                    null != n
                        ? (0, u.jsx)(b.$, {
                              size: "sm",
                              variant: "primary",
                              icon: le.PlayIcon,
                              text: eh.intl.string(em.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var pD = n(175841),
    pO = n(156548),
    pq = n(750506),
    pF = n(867193),
    pG = n(539197),
    p$ = n(977020);
function pU(e) {
    let { projectId: t } = e,
        n = (0, pG.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, pG.Ie)(e);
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
        className: p$.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [pG.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(p$.hN, p$.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(p$.hN, p$.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(p$.UE, { [p$.SP]: n.shown, [p$.Vq]: n.pressed, [p$.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var pz = n(417760);
function pB(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, h.bG)([ar.A], () => null != e && ar.A.isThinking(e)),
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
              className: d()(pz.M0, pz.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(mj.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(pD.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: pz.ID, children: c }),
                  s ? (0, u.jsx)(te.A, { children: eh.intl.string(em.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: pz.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: pz.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: pz.sp,
                      children: [
                          (0, u.jsx)(pD.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(mj.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: pz.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: pz.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: pz.Rb,
                                            children: eh.intl.string(em.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: pz.lC, children: f }) : null,
              ],
          });
}
function pW(e) {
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
        c = (0, t0.Rv)(),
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
            let e = t9(r());
            m((t) => (ne(t, e) ? t : e));
            let t = null == h ? null : t9(h);
            (x((e) => (ne(e, t) ? e : t)), null != h && (0, pF.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, pF.C)(0));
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
                      className: pz.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: pz.QF,
                          children: (0, u.jsx)(pB, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tJ.createPortal)(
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
                ? (0, tJ.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: pz.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(ck.A, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: pz.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(pU, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var pK = n(621884),
    pH = n(853555),
    pV = n(11678);
let pX = new Map(),
    pY = !1;
function pZ() {
    let e = new Map();
    for (let t of new Set([...ar.A.getActivityOrderedProjectIds(), ...(0, eA.T7)()])) {
        if (!(0, pV.h)(t) || eD.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eX.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e6.Rc)(t), (0, e6.Th)(t)].find(tL.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...pX]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            pX.delete(t),
            n.unregisterLookup(),
            gY.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove());
    }
    for (let [t, n] of e)
        pX.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = pw.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    pJ(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (pX.set(e, l),
                    (l.unregisterLookup = (0, pH.Ng)(e, () => (0, gS.n5)(n, t))),
                    gY.A.registerFrameTarget(t, n, gq.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of pX) pJ(t.element, e, t.frameId);
}
function pJ(e, t, n) {
    if (gI.A.getFrame(n)?.surface.type === m.U.OVERLAY) {
        let n = e$(eX.Ay.getProject(t));
        (e.classList.remove(pw.L), (e.style.width = `${n.width}px`), (e.style.height = `${n.height}px`));
        return;
    }
    let l = tT.A.isBuilderPreviewMobile();
    e.classList.toggle(pw.L, !l);
    let r = l ? gV(tT.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""), (e.style.height = null != r ? `${r.height}px` : ""));
}
var pQ = n(860658),
    p0 = n(47671),
    p1 = n(418842),
    p2 = n(413599);
let p3 = 0;
var p4 = n(487887);
let p5 = null;
var p6 = n(780338),
    p7 = n(782603),
    p8 = n(189714);
function p9(e) {
    let { projectId: t } = e,
        n = (0, p8.iI)(t),
        l = o.useRef(null),
        r = eh.intl.string(eh.t.h850Ss);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: l,
        animation: ts.Y.Animation.NONE,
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
                        action: () => (0, p8.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(tY.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? p6.BellSlashIcon : p7.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var xe = n(541940);
function xt(e) {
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
        [A, C] = o.useState(null),
        I = (0, tR.A)(l, i),
        S = I?.id ?? null;
    (!(function (e, t) {
        let n = (0, h.bG)([p2.A], () => (0, pQ.x4)(p2.A.theme)),
            l = (0, h.bG)([p0.A], () => p0.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, h.cf)([s6.Ay], () => ({
                reducedMotion: s6.Ay.useReducedMotion,
                fontScale: (0, pQ.U0)(),
                highContrast: s6.Ay.isHighContrastModeEnabled,
                forcedColors: s6.Ay.useForcedColors,
                underlineLinks: s6.Ay.alwaysShowLinkDecorations,
            })),
            c = ew.hH.useSetting(),
            d = (0, h.bG)([cB.A], () => cB.A.hidePersonalInformation),
            f = (0, p1.C)(),
            g = (0, h.bG)(
                [gI.A, tT.A],
                () => {
                    let e = gI.A.getFrame(t);
                    return tT.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== m.U.OVERLAY &&
                        e.applicationId === tT.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop";
                },
                [t],
            ),
            p = o.useRef(!1),
            x = o.useRef(!1),
            v = o.useRef(null),
            b = o.useCallback(() => {
                let l = (0, gS.n5)(e, t);
                if (null == l) return;
                v.current = l;
                let o = {
                    revision: ++p3,
                    baseTheme: n,
                    customTheme: (0, pQ.Lq)(),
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
                (0, gh.W)(l, "set-env", o, {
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
                let n = (0, gS.n5)(e, t);
                null != n && n !== v.current && y();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, gS.n5)(e, t) && ((v.current = null), y());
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
            if (null != t && p) return (0, pH.Ng)(t, () => (0, gS.n5)(A, S));
        }, [t, p, A, S]));
    let N = o.useCallback(() => (0, gS.ow)(A, S), [A, S]),
        E = o.useCallback(() => (y ? (0, gS.ow)(A, S) : A), [y, A, S]),
        _ = f || g,
        P = null == c ? null : (0, u.jsx)("div", { className: xe.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(xe.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: xe.dw,
                        children: [
                            f ? P : null,
                            (0, u.jsxs)("div", {
                                className: d()(xe.Ji, { [xe.g3]: _ }),
                                "data-conjure-full-bleed-canvas": _ ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: xe.qj }),
                                    g
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: xe.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: xe.q3,
                                                      children: (0, u.jsx)("div", { className: xe.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : P,
                                    (0, u.jsxs)("div", {
                                        className: xe.jN,
                                        children: [
                                            w || !p
                                                ? null
                                                : (0, u.jsx)(pW, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: E,
                                                      frameId: S,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: C,
                                                id: x,
                                                role: null == x ? void 0 : "tabpanel",
                                                "aria-labelledby": v,
                                                "data-conjure-entrance": k ? "" : void 0,
                                                className: d()(xe.fm, { [xe.u]: k }),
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
                          (0, u.jsx)(gb, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: N,
                              toggleRef: n,
                          }),
                          (0, u.jsx)(nD, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: N }),
                      ],
                  }),
        ],
    });
}
function xn(e) {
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
            previewPanelLabelledBy: C,
            chatOpen: I,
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
            widgetApplicationId: O,
            overlayWidgetSize: q,
            previewPaused: F = !1,
            onResumePreview: G,
        } = e;
    (0, pK.k)(k ? a : null, k ? O : null);
    let $ = p.type === m.U.MAIN || (0, e6.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, h.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? p4.aX.LANDSCAPE : p4.aX.PORTRAIT), (p5 = e));
                else {
                    if (p5 !== e) return;
                    ((l = p4.aX.UNHANDLED), (p5 = null));
                }
                rn.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? f : null);
    let U = o.useRef(null),
        [z, B] = o.useState(0),
        [W] = o.useState(() => null != a && (0, dc.eg)(a));
    ((t = k ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, nq.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nq.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let K = (0, ez.yf)(L, D),
        H = "overlay" === D && L.modes.includes("overlay") ? e6.p$ : p,
        V = null != f && (0, e6.Q5)(p);
    ((n = V ? f : null),
        (l = V && K ? (0, tL.VA)(f, p) : null),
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
            $ && ((i.current = ++gT), (0, eL.HV)(f));
        }, [f, $]),
        o.useEffect(() => {
            if (!$) return;
            let e = i.current;
            return () => {
                e === gT && (0, eL.HV)(null);
            };
        }, [f, $]),
        o.useEffect(() => {
            if (null != a && k)
                return (
                    pY ||
                        ((pY = !0),
                        ar.A.addChangeListener(pZ),
                        eX.Ay.addChangeListener(pZ),
                        gI.A.addChangeListener(pZ),
                        tT.A.addChangeListener(pZ),
                        eD.A.addChangeListener(pZ),
                        (0, eA.W3)(pZ),
                        pZ()),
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
        Y = (0, tZ.P)({ maxWidth: X, minWidth: 450 }),
        Z = k && (I || $);
    return (0, u.jsx)("div", {
        className: xe.cL,
        children: (0, u.jsx)("div", {
            ref: U,
            className: xe.LB,
            children: (0, u.jsx)(xt, {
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
                previewPanelLabelledBy: C,
                showsFrame: K,
                paused: F,
                animateLaunchEntrance: W,
                mainClassName: null == b ? void 0 : d()(xe.ez, { [xe.zt]: I }),
                content: (0, u.jsx)(pR, {
                    applicationId: f,
                    previewApplicationId: g,
                    surface: p,
                    frameLaunchParams: x,
                    backgroundPreviewSurfaces: v,
                    previewReady: R,
                    previewGate: T,
                    availability: L,
                    activeMode: D,
                    widgetApplicationId: O,
                    overlayWidgetSize: q,
                    projectId: a,
                    paused: F,
                    onResume: G,
                    plainLoading: w,
                    renderFrameOverlay: k
                        ? (e) => (0, u.jsx)(gR, { projectId: a, applicationId: f, previewApplicationId: g, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != a && Z
                        ? (0, u.jsx)("div", {
                              "data-conjure-entrance": W ? "" : void 0,
                              className: I ? d()(xe.v7, { [xe.z4]: Y, [xe.iu]: Y && null != j, [xe.QW]: W }) : xe.LL,
                              children: (0, u.jsx)(tX.A, {
                                  sidebarType: tX.X.CallChatSidebar,
                                  maxWidth: X,
                                  capturePointer: !0,
                                  children: (0, u.jsx)("div", {
                                      className: xe.cO,
                                      children: _
                                          ? (0, u.jsx)(go, { projectId: a, onClose: P ?? (() => {}) }, a)
                                          : (0, u.jsxs)(u.Fragment, {
                                                children: [
                                                    (0, u.jsx)(gC.Ay, { projectId: a }),
                                                    (0, u.jsx)(xl, { projectId: a, guildId: s, onClose: S }),
                                                    (0, u.jsx)(mW, { projectId: a }),
                                                    (0, u.jsx)("div", {
                                                        className: xe.cb,
                                                        children: (0, u.jsx)(
                                                            mU,
                                                            {
                                                                projectId: a,
                                                                restoreState: M,
                                                                onRestoreVersion: N,
                                                                onImportProject: E,
                                                                visible: I,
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
function xl(e) {
    let { projectId: t, guildId: n, onClose: l } = e,
        r = eh.intl.string(em.default.vLoFRs),
        i = eh.intl.string(em.default.JD6Oit);
    return (0, u.jsx)(tY.Ay, {
        "aria-label": r,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(mK.A, { projectId: t, guildId: n }),
                (0, u.jsx)(mV, { projectId: t }),
                (0, u.jsx)(p9, { projectId: t }),
                (0, u.jsx)(tY.Ay.Icon, { icon: tV.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, u.jsx)(tY.Ay.Title, { children: r }),
    });
}
var xr = n(609731),
    xi = n(788120),
    xa = n(473935);
let xs = new Set([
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
var xu = n(421682);
let xo = new Set();
var xc = n(530165),
    xd = n(127139),
    xf = n(167483),
    xm = n(256616),
    xh = n(719588),
    xg = n(273569);
function xp(e) {
    (0, g.P0)({ text: e, variant: "critical" });
}
function xx(e) {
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
        v = (0, xh.A)(t, n),
        b = (0, ox.CU)(t),
        j = (0, ox.nO)(t),
        y = (0, xc.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = o.useState(xo),
                r = o.useRef(xo),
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
                                        n = await (0, ae.h)(e, "/agent/external-auth/authorize-url", {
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
                                                (e = "string" == typeof r && xs.has(r) ? r : null));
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
                                    ? (0, xu.h)({ href: l.url, trusted: !1 })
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
        })(t, xp),
        A = (0, h.bG)([al.A], () => al.A.getDeclaredConnections(t), [t]),
        C = (function (e) {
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
        I = o.useMemo(() => new Map(A.map((e) => [e.type, e])), [A]);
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
                                    icon: xr.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: xr.PinUprightSlashIcon },
                                    action: p,
                                })
                              : m || null == g
                                ? null
                                : (0, u.jsx)(ta.Dr, {
                                      id: "pin-to-rail",
                                      label: eh.intl.string(em.default.ACVCM1),
                                      icon: xi.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: xi.PinUprightIcon },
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
                              action: () => (0, xg.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(ta.Dr, { id: "export", label: eh.intl.string(em.default.WsEEP7), action: i }),
                    (0, u.jsx)(ta.Dr, { id: "history", label: eh.intl.string(em.default["3hIVou"]), action: a }),
                ],
            }),
            fT.p5 || null != s
                ? (0, u.jsxs)(ta.rX, {
                      children: [
                          fT.p5
                              ? (0, u.jsx)(ta.Dr, {
                                    id: "copy-project-id",
                                    label: eh.intl.string(em.default["nm/zuU"]),
                                    icon: xa.IdIcon,
                                    leadingAccessory: { type: "icon", icon: xa.IdIcon },
                                    action: () => (0, xd.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(ta.sL, {
                                    id: "debug",
                                    label: eh.intl.string(em.default.Mt5k9d),
                                    leftIcon: fR.BugIcon,
                                    leadingAccessory: { type: "icon", icon: fR.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
            C.length > 0
                ? (0, u.jsx)(ta.rX, {
                      children: C.map((e) =>
                          (0, u.jsx)(
                              ta.Dr,
                              {
                                  id: e.id,
                                  label: e.label,
                                  disabled: e.disabled,
                                  dontCloseOnAction: !0,
                                  action: () => {
                                      let t = null == e.connectionType ? null : I.get(e.connectionType);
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
                                        null != e && (0, xm.A)({ project: e });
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
                                        null != e && (0, xm.A)({ project: e });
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
                              null != e && (0, xf.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function xv(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ts.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xx, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(I.A.Icon, {
                ref: t,
                icon: uv.MoreHorizontalIcon,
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
var xb = n(31300),
    xj = n(646270),
    xy = n(831453),
    xw = n(358618),
    xk = n(80291),
    xA = n(152916),
    xC = n(770689),
    xI = n(342296),
    xS = n(29630),
    xN = n(372423),
    xE = n(560094),
    x_ = n(437093),
    xP = n(870857);
let xM = lC._3.SIZE_20;
function xR(e) {
    var t;
    let n,
        l,
        r,
        { project: i, previewApplicationId: a, previewFrameId: s, solid: c = !1 } = e;
    ((t = i.id),
        (n = (0, h.bG)([ex.Ay], () => (null != t ? ex.Ay.getConnState(t) : "closed"), [t])),
        (l = (0, h.bG)([xN.A], () => xN.A.getLocalActivity(a), [a])),
        (r = o.useRef(null)),
        o.useEffect(() => {
            if (null == t || "open" !== n) {
                r.current = null;
                return;
            }
            if (null != l) {
                (0, xE.I)(t, l) && (r.current = { projectId: t, activity: l });
                return;
            }
            r.current?.projectId === t && ((0, xE.I)(t, null), (r.current = null));
        }, [n, l, t]),
        o.useEffect(
            () => () => {
                let e = r.current;
                null != e && ((0, xE.I)(e.projectId, null), (r.current = null));
            },
            [t],
        ));
    let { currentUser: f, localActivity: m, localUpdatedAt: g, collaborators: p } = (0, xS.OP)(i.id, a),
        x = o.useRef(null),
        v = null != m && null != f,
        b = v ? f : p[0]?.user,
        j = v ? m : (p[0]?.activity ?? null);
    if (null == b || null == j) return null;
    let y = (0, xC.A)(j).text,
        w = (0, xS.oF)(j),
        A = v ? `${null != y && "" !== y ? `${y} ` : ""}${w}` : `${(0, lN.mG)(b)}: ${w}`,
        C = eh.intl.formatToPlainString(em.default.kVsMwh, { summary: A });
    return (0, u.jsx)(xI.A, {
        targetElementRef: x,
        user: b,
        guildId: i.guild_id,
        position: "bottom",
        align: "right",
        clickTrap: !0,
        renderPreviewActivity: (e) =>
            (0, u.jsx)(x_.A, {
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
            return (0, u.jsx)(tu.m, {
                text: n ? null : A,
                position: "bottom",
                ariaHidden: !0,
                children: (0, u.jsxs)(tr.D, {
                    ...e,
                    innerRef: x,
                    className: d()(xP.x6, { [xP.Co]: n, [xP.k5]: c }),
                    "aria-label": C,
                    "aria-haspopup": "dialog",
                    "aria-expanded": n,
                    children: [
                        (0, u.jsxs)("span", {
                            className: xP.Yf,
                            "aria-hidden": !0,
                            children: [
                                (0, u.jsx)(s8.eu, {
                                    src: b.getAvatarURL(i.guild_id, (0, lC.FT)(xM)),
                                    size: xM,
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
                                          name: (0, lN.mG)(b),
                                      }),
                                  }),
                        }),
                    ],
                }),
            });
        },
    });
}
var xT = n(533835),
    xL = n(65051),
    xD = n(51906),
    xO = n(851767),
    xq = n(555755),
    xF = n(150981),
    xG = n(113494),
    x$ = n(86147),
    xU = n(729475),
    xz = n(12470),
    xB = n(811893),
    xW = n(387758),
    xK = n(715482),
    xH = n(475815);
function xV(e) {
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
                    [py.A, gI.A],
                    () => null != e && py.A.getWindowOpen(eQ.MLl.ACTIVITY_POPOUT) && gI.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tL.x1)(e) || r || l) return null;
            let i = (0, pO.fl)(e.id);
            return null != i && (0, xH.Ub)(i) ? { active: n, toggle: () => (0, pO.U8)(e.id) } : null;
        })(a, t),
        f = n ? le.PlayIcon : xG.PauseIcon,
        m = d?.active === !0 ? x$.FullscreenExitIcon : xU.FullscreenEnterIcon,
        g = o ? xz.WindowReturnIcon : xB.WindowLaunchIcon,
        p = eh.intl.string(em.default.WjdaFw),
        x = (0, pH.UJ)(t),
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
                          icon: xW.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: xW.AngleBracketsIcon },
                          label: eh.intl.string(em.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function xX(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ts.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ts.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xV, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, u.jsx)(tY.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nY.ChevronSmallDownIcon : xK.ChevronLargeDownIcon,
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
var xY = n(705609);
function xZ(e) {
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
function xJ(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(tY.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function xQ(e) {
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
        C,
        I,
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
            onTogglePopout: O,
            poppedOut: q,
            agentDrivingPreview: F,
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
        { pending: es, refresh: eo } = (0, xk.A)(T),
        ec = eu(N.id) && !L,
        ed =
            ((n = (0, xT.A)(N)),
            (l = (0, od.fL)(N)),
            (r = N?.application_id ?? null),
            (i = N?.id ?? null),
            (s = null != (a = P?.mode === "frame" && P.surface === m.U.APP_CHANNEL ? P : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (g = (0, h.bG)(
                [rw.A, eV.A, lS.default, rk.A, tO.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tO.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(rw.A.getMutableGuildChannelsForGuild(l))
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
                                    return e.id === n || (0, ry.m1)(e, lS.default, rk.A) === (0, xL.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, xL.A)(f);
                        return t.find((t) => (0, ry.m1)(t, lS.default, rk.A) === e)?.id ?? null;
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
                            : null != l && null != g
                              ? { type: "app_channel", guildId: l, channelId: g }
                              : null
                        : null,
                [n, v, l, g],
            )),
        ef =
            ((t = P?.mode === "widget"),
            (j = (0, xT.A)(N)),
            (y = (0, h.bG)([e4.default], () => e4.default.getId())),
            (w = t && ("guild" === N.install_scope || N.owner_user_id === y)),
            (k = j && N.supported_surfaces?.includes(eO.q7.PROFILE_WIDGET) === !0),
            (C = (0, h.bG)(
                [eX.Ay, tP.A],
                () =>
                    "user" === N.install_scope &&
                    (eX.Ay.getIntegrationStatus(N.id) ?? tP.A.getIntegrationStatus(N.id))
                        ?.owner_authorization_revoked === !0,
                [N.id, N.install_scope],
            )),
            (I = w && k && !C),
            o.useEffect(() => {
                I && (0, xD.yO)((0, sX.eO)(y));
            }, [I, y]),
            (S = (0, h.bG)(
                [xO.A],
                () => {
                    if (!I) return !1;
                    let e = xO.A.getUserProfile(y);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, uV.E)(e, N.application_id));
                },
                [I, y, N.application_id],
            )),
            t ? (w && !I ? "publish_first" : j && null != S ? (S ? "add" : "open") : null) : null),
        eg = o.useCallback(
            () =>
                (0, ft.D5)({
                    type: "profile_widget",
                    guildId: "guild" === N.install_scope ? (N.guild_id ?? void 0) : void 0,
                    applicationId: N.application_id,
                }),
            [N.application_id, N.guild_id, N.install_scope],
        ),
        ep = (0, xq.A)(N, eg, xF.A),
        ex = ei ? (0, xA.A)(X) : null,
        ev = (0, h.bG)([tG.A], () => tG.A.isPinned(N.id), [N.id]),
        eb = ei && (0, tU._)(N, !0),
        ej = eh.intl.string(em.default.B6hJQC),
        ey = null;
    if ("publish_first" === ef) {
        let e = eh.intl.string(em.default.kDnsfQ);
        ey = (0, u.jsx)(tu.m, {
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
                  loading: ep.adding,
                  disabled: ep.disabled,
                  onClick: ep.add,
              }))
            : "open" === ef
              ? (ey = (0, u.jsx)(b.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eh.intl.string(em.default["+W6q0F"]),
                    onClick: eg,
                }))
              : ed?.type === "app_channel"
                ? (ey = (0, u.jsx)(b.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eh.intl.string(em.default.BNaTA3),
                      onClick: () => (0, ft.D5)(ed),
                  }))
                : eb &&
                  (ev
                      ? W ||
                        (ey = (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.g9lhyb),
                            onClick: () => (0, tz.gD)(N.id),
                        }))
                      : (ey = (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            icon: xi.PinUprightIcon,
                            text: eh.intl.string(em.default.srLfk0),
                            onClick: () => (0, tz.x9)(N.id, N.name),
                        })));
    let ew = null;
    "widget" === _
        ? null != T &&
          (ew = (0, u.jsx)(xJ, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default["/nOi5n"]),
              disabled: es,
              onClick: eo,
          }))
        : (0, tL.x1)(Y) &&
          (ew = (0, u.jsx)(xJ, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default.FZIHQN),
              disabled: Z,
              onClick: J,
          }));
    let ek = $(ee),
        eA = $(el),
        eC =
            null != z || null != ew || ei || ea
                ? (0, u.jsxs)("div", {
                      className: B ? xY.RL : xY.Io,
                      children: [
                          z,
                          ei
                              ? (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(xJ, {
                                            icon: Q ? xb.ScreenIcon : xj.MobilePhoneIcon,
                                            label: ek,
                                            disabled: G,
                                            onClick: et,
                                        }),
                                        Q
                                            ? (0, u.jsx)(tY.Ay.Icon, {
                                                  icon: xy.RotateIcon,
                                                  tooltip: eA,
                                                  "aria-label": eA,
                                                  role: "switch",
                                                  "aria-checked": en,
                                                  selected: en,
                                                  disabled: G,
                                                  onClick: er,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          ew,
                          null != ex
                              ? (0, u.jsx)(xJ, {
                                    icon: ex.muted ? xw.VoiceXIcon : tf.VoiceNormalIcon,
                                    label: ex.label,
                                    onClick: ex.toggle,
                                })
                              : null,
                          ea
                              ? (0, u.jsx)(xJ, {
                                    icon: x.DoorExitIcon,
                                    label: eh.intl.string(em.default["/TlGcK"]),
                                    onClick: M,
                                })
                              : null,
                          ei
                              ? (0, u.jsx)(xX, {
                                    projectId: N.id,
                                    previewPaused: L,
                                    pauseDisabled: !L && F,
                                    onTogglePreviewPaused: D,
                                    drawing: ec,
                                    fullscreenFrame: L ? null : X,
                                    onTogglePopout: O,
                                    poppedOut: q,
                                    smallChevron: B,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": K ? "" : void 0,
        className: d()(xY.M0, { [xY.fR]: B, [tK.CI]: K }),
        onFocus: B ? xZ : void 0,
        children: [
            (0, u.jsx)(tS, {
                targets: H,
                activeTarget: P,
                projectName: N.name,
                onSelect: V,
                onAdd: R,
                panelId: U,
                solid: B,
            }),
            (0, u.jsxs)("div", {
                className: xY.o1,
                children: [
                    (0, u.jsx)(xR, {
                        project: N,
                        previewApplicationId: N.preview_application_id ?? N.application_id,
                        previewFrameId: (0, tL.x1)(X) ? X.id : null,
                        previewPaused: L,
                        solid: B,
                    }),
                    B ? null : ey,
                    eC,
                    B ? ey : null,
                ],
            }),
        ],
    });
}
function x0(e) {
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
        h = c ? xz.WindowReturnIcon : xB.WindowLaunchIcon;
    return (0, u.jsx)(ts.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: ts.Y.Animation.NONE,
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
                                            icon: oA.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: oA.MagicWandIcon },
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
                                  icon: xr.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: xr.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(ta.Dr, {
                                  id: "pin",
                                  label: eh.intl.string(em.default.ACVCM1),
                                  icon: xi.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: xi.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(I.A.Icon, {
                ref: f,
                icon: uv.MoreHorizontalIcon,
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
var x1 = n(134431),
    x2 = n(962998),
    x3 = n(984782),
    x4 = n(204857),
    x5 = n(550048),
    x6 = n(278416),
    x7 = n(456106),
    x8 = n(995273),
    x9 = n(47031),
    ve = n(78921),
    vt = n(98329);
let vn = {
        ...ve.P,
        name: x6.TagIcon,
        description: mP.CircleInformationIcon,
        icon: oJ.ImageIcon,
        cover: x7.ImageTextIcon,
        permission: uT.ShieldIcon,
    },
    vl = [
        { group: "added", label: () => eh.intl.string(em.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eh.intl.string(em.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eh.intl.string(em.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eh.intl.string(em.default.TK2mQq), color: "text-feedback-warning" },
    ];
function vr(e) {
    let { change: t } = e,
        n = vn[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: vt.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vt.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: vt.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: vt.qn,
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
        className: vt.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: vt.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? vt.Ep : vt.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: vt.qn,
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
function vi(e) {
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
        } = (0, x1._k)(d),
        y = (0, x5.Ay)(d, m?.status ?? null, v, j),
        A = g.length > 0 || p,
        C = y.changed || g.length > 0 || h.some((e) => "cant_add" !== e.group),
        I = o.useId(),
        S = `${I}-summary`,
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
            (0, x4.rJ)(t, {
                pendingBotPermissions: x,
                viewPlacement: y.viewPlacement,
                removedAppChannelIds: j,
                renames: y.renames,
            }));
    }
    return (0, u.jsxs)("div", {
        ref: c,
        className: vt.SW,
        role: "region",
        "aria-labelledby": I,
        onMouseEnter: l,
        onMouseLeave: r,
        onFocusCapture: i,
        onBlurCapture: a,
        onKeyDown: s,
        children: [
            (0, u.jsxs)("div", {
                className: vt.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: vt.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: I,
                                variant: "heading-md/semibold",
                                children: eh.intl.string(em.default.XhR1Pu),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eh.intl.string(C ? em.default.VkrhaO : em.default.zujdWF),
                            }),
                        ],
                    }),
                    A || h.length > 0
                        ? (0, u.jsxs)("div", {
                              className: vt.TN,
                              children: [
                                  A
                                      ? (0, u.jsxs)("section", {
                                            className: vt.Os,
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
                                                          className: vt.QW,
                                                          children: g.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: vt.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: vt.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: vt.g5,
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
                                                          className: vt.rD,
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
                                  vl.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = h.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${I}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: vt.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: vt.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? y.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: vt.nM,
                                                                        onKeyDown: _,
                                                                        children: (0, u.jsx)(x9.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(vr, { change: e }, e.key);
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
                              className: vt.Os,
                              "aria-labelledby": `${I}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${I}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eh.intl.string(em.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: vt.Ge,
                                      children: y.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: vt.nM,
                                                  onKeyDown: _,
                                                  children: [
                                                      (0, u.jsx)(x9.A, { ...n }),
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
                      className: vt.qr,
                      children: (0, u.jsx)("div", {
                          className: vt.Ub,
                          children: (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: eh.intl.formatToPlainString(em.default.NuKw7I, { time: (0, x8.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let va = (0, n(196765).v)(() => ({ request: null })),
    vs = new Map();
function vu(e) {
    va.setState({ request: e });
}
function vo(e) {
    va.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function vc(e) {
    return va.getState().request?.projectId === e;
}
function vd(e) {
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
                    vs.set(t, (vs.get(t) ?? 0) + 1),
                    () => {
                        let e = (vs.get(t) ?? 1) - 1;
                        e > 0 ? vs.set(t, e) : (vs.delete(t), vc(t) && vo(t));
                    }
                ),
                [t],
            ),
            va((e) => (e.request?.projectId === t ? e.request : null))),
        h = o.useCallback(() => {
            vo(t);
        }, [t]);
    return (0, u.jsx)(ts.Y, {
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
                : ((0, tQ.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || h();
        },
        renderPopout: () =>
            null == m
                ? null
                : (0, u.jsx)(vi, {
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
var vf = n(323140);
let vm = "input:not([disabled]), textarea:not([disabled])";
function vh() {
    return (0, u.jsx)(e9.y, { type: e9.t.SPINNING_CIRCLE_SIMPLE, className: vf.Hv, itemClassName: vf.C5 });
}
function vg(e) {
    var t;
    let { project: n, button: l } = e,
        { publishOptions: r, publish: i, state: a, variant: s, text: c, hint: f } = l,
        m = (0, ot.A)(n.id, i, r),
        g = i?.status?.safetyHold === !0,
        p = i?.isUpdate === !0 && !g,
        x = (function (e, t, n) {
            let { changes: l, listed: r, summaryItems: i } = (0, x1._k)(e),
                { changed: a } = (0, x5.Bl)(e);
            return r && (a || i.length > 0 || l.some((e) => "cant_add" !== e.group))
                ? "primary"
                : n && !(0, eZ.t8)(e)
                  ? "secondary"
                  : t;
        })(n.id, s, p),
        v = (0, x5.Bl)(n.id),
        j = (0, x4.r0)(n.id),
        y = ((t = n.id), va((e) => e.request?.projectId === t)),
        w = (0, xc.UC)(n.id),
        k = i?.guildId ?? null,
        A = (0, h.bG)([sY.A, xO.A], () => (0, il.AS)(n, k), [n, k]),
        C = o.useRef(null),
        I = o.useRef(null),
        S = o.useRef(!1),
        N = o.useRef(!1),
        E = o.useRef(!1),
        _ = o.useRef(null),
        P = o.useRef(null),
        M = j || "publishing" === a,
        R = null != i && !i.disabled && !M && !g && (0, x1.SB)(i.status) && !(0, x3.Qg)(n.install_scope, i.status, A),
        T = f ?? ("up_to_date" !== a || R ? null : eh.intl.string(em.default.fkonYz)),
        L = null != i && ("guild" === n.install_scope || "primary" === s || "primary" === x || M || y || g),
        [D] = o.useState(L),
        O = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                null != P.current && (clearTimeout(P.current), (P.current = null)));
        }, []),
        q = o.useCallback(() => {
            (null != _.current && (clearTimeout(_.current), (_.current = null)),
                !vc(n.id) ||
                    S.current ||
                    N.current ||
                    I.current?.contains(document.activeElement) === !0 ||
                    (null != P.current && clearTimeout(P.current),
                    (P.current = setTimeout(() => {
                        ((P.current = null),
                            S.current || N.current || I.current?.contains(document.activeElement) === !0 || vo(n.id));
                    }, 150))));
        }, [n.id]),
        F = o.useCallback(() => {
            null != P.current && (clearTimeout(P.current), (P.current = null));
        }, []),
        G = o.useCallback(() => {
            ((N.current = !0), F());
        }, [F]),
        $ = o.useCallback(() => {
            ((N.current = !1), q());
        }, [q]),
        U = o.useCallback(
            (e) => {
                let t = e.relatedTarget;
                ((0, tQ.vq)(t, Node) && (I.current?.contains(t) === !0 || C.current?.contains(t))) ||
                    S.current ||
                    N.current ||
                    q();
            },
            [q],
        ),
        z = o.useCallback(() => {
            let e = I.current?.contains(document.activeElement) === !0;
            (O(), (N.current = !1), vo(n.id), e && ((E.current = !0), C.current?.focus(), (E.current = !1)));
        }, [O, n.id]),
        B = o.useCallback(
            (e) => {
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), z());
                    return;
                }
                if ("Tab" !== e.key) return;
                let t = I.current?.querySelectorAll(
                    'input:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                );
                if (null == t || 0 === t.length) return;
                let n = e.shiftKey ? t[0] : t[t.length - 1];
                document.activeElement === n &&
                    (e.preventDefault(), (E.current = !0), C.current?.focus(), (E.current = !1));
            },
            [z],
        );
    if (
        (o.useEffect(() => {
            R || (O(), (N.current = !1), vo(n.id));
        }, [R, O, n.id]),
        o.useEffect(() => {
            !y && ((N.current = !1), v.blocked && (0, x5.KP)(n.id));
        }, [y, v.blocked, n.id]),
        o.useEffect(() => O, [O]),
        !L)
    )
        return null;
    function W() {
        null == i || i.disabled || M || g || ((0, x2.dx)(n.id), R && (0, x1.ms)(n.id));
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
            (W(), F(), vc(n.id) || vu({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
    }
    function H(e) {
        if (!vc(n.id)) return;
        let t = e.relatedTarget;
        ((0, tQ.vq)(t, Node) && I.current?.contains(t) === !0) || S.current || N.current || vo(n.id);
    }
    function V(e) {
        if (vc(n.id)) {
            if ("Escape" === e.key) {
                (e.preventDefault(), O(), vo(n.id));
                return;
            }
            if ("ArrowDown" === e.key) {
                let t = I.current?.querySelector(vm);
                null != t && (e.preventDefault(), F(), t.focus());
            }
        }
    }
    function X() {
        if (v.blocked) {
            if (R && y) {
                let e =
                    I.current?.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]') ??
                    I.current?.querySelector(vm);
                e?.focus();
                return;
            }
            (0, x5.KP)(n.id);
        }
        (O(), (N.current = !1), vo(n.id), m("header"));
    }
    return (0, u.jsx)("div", {
        "data-conjure-entrance": !0,
        className: d()(vf.As, { [tK.CI]: !D }),
        onMouseEnter: function () {
            ((S.current = !0),
                W(),
                !R ||
                    (F(),
                    vc(n.id) ||
                        (null != _.current && clearTimeout(_.current),
                        (_.current = setTimeout(() => {
                            ((_.current = null),
                                vc(n.id) || vu({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
                        }, 250)))));
        },
        onMouseLeave: function () {
            ((S.current = !1), q());
        },
        onContextMenu:
            null == w
                ? void 0
                : (e) => {
                      (0, n7.jA)(e, () =>
                          (0, u.jsx)(ti.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eh.intl.string(eh.t.ogxXGq),
                              onClose: n7.Z_,
                              onSelect: n7.Z_,
                              children: (0, u.jsx)(ta.Dr, {
                                  id: "unpublish-from-server",
                                  label: eh.intl.string(em.default.mS61Dm),
                                  color: "danger",
                                  action: () => (0, xf.A)({ project: n, target: w, action: "remove" }),
                              }),
                          }),
                      );
                  },
        children: (0, u.jsx)(vd, {
            projectId: n.id,
            buttonRef: C,
            popoutRef: I,
            onPopoutMouseEnter: G,
            onPopoutMouseLeave: $,
            onPopoutFocusCapture: F,
            onPopoutBlurCapture: U,
            onPopoutKeyDown: B,
            onPopoutEscape: z,
            children: (e) =>
                (0, u.jsx)(tu.m, {
                    text: e ? null : T,
                    targetElementRef: C,
                    children: (0, u.jsx)(b.$, {
                        buttonRef: C,
                        size: "sm",
                        variant: M ? "primary" : x,
                        icon: M ? vh : void 0,
                        text:
                            j && "publishing" !== a
                                ? eh.intl.string(em.default.Rhx0rn)
                                : "secondary" !== s || g
                                  ? c
                                  : eh.intl.string(em.default["120EFN"]),
                        "aria-expanded": !!e || void 0,
                        "aria-busy": !!M || void 0,
                        "aria-disabled": !!M || void 0,
                        onFocus: K,
                        onBlur: H,
                        onKeyDown: V,
                        onClick: M ? void 0 : X,
                    }),
                }),
        }),
    });
}
var vp = n(631417);
function vx(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: a = !1 } = e,
        s = eh.intl.string(em.default.FzfmQ8);
    return (0, u.jsx)(I.A, {
        hideSearch: !0,
        toolbar: n,
        className: vp.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: vp.QF,
            children: [
                null == r
                    ? (0, u.jsx)(oA.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: no.A.colors.ICON_STRONG,
                          className: vp.Kk,
                      })
                    : null,
                null != l
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)(I.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, u.jsx)(I.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r
                    ? null != i
                        ? (0, u.jsx)(tu.m, {
                              asContainer: !0,
                              text: s,
                              position: "bottom",
                              children: (0, u.jsx)(tr.D, {
                                  className: vp.FF,
                                  onClick: i,
                                  "aria-label": s,
                                  children: (0, u.jsx)(rx.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(rx.A, { project: r, size: "title", className: vp.VJ })
                    : null,
                (0, u.jsx)(I.A.Title, { className: vp.Qw, wrapperClassName: vp.DD, children: t }),
                a
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: vp.qY,
                          children: [
                              (0, u.jsx)(rO.PencilIcon, {
                                  size: "xxs",
                                  color: no.A.colors.ICON_SUBTLE,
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
function vv(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        N = "pinned" === c,
        [E, _] = o.useState(!1),
        P = N && !E,
        M = o.useContext(eM.A),
        [R] = o.useState(() => (null != M ? eT.A.getProjectView(M) : null)),
        [D, q] = o.useState(!N && (R?.chatOpen ?? !0)),
        [F, G] = o.useState(!N && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != M && (0, eR.g7)(M, { chatOpen: D, debugOpen: F });
    }, [M, D, F]);
    let $ = o.useCallback(
            (e) => {
                null != M && (0, eR.g7)(M, { previewSelection: e });
            },
            [M],
        ),
        U = ek(),
        z = eI("ConjureSelectedProjectScreen"),
        B = o.useCallback(() => q(!0), []),
        W = o.useCallback(() => {
            (G(!1), q(!0));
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
                                                let e = await (0, eP.c)(o, r);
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
                    [eX.Ay, tP.A],
                    () => (null == l ? null : (eX.Ay.getIntegrationStatus(l) ?? tP.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, e1.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                m = a?.bot_permissions_changed === !0,
                g = (0, ez.Qg)({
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
                    await ((0, t_.CG)(l)?.catch(() => (0, t_.U1)(l, e.signal)) ?? (0, t_.U1)(l, e.signal));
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
        es = (0, h.bG)([tO.A], () => (null == V ? null : tO.A.getPublishStatus(V)), [V]),
        eb = (0, h.bG)([tD.A], () => (null == V ? null : tD.A.getPublishStatus(V)), [V]),
        ej = (0, tq.YF)(es, eb, r, X),
        { showControls: ew, onPreviewShown: eC } = (0, tE.Sr)(r, X, ej),
        eq = es?.previewAppChannels ?? X?.preview_app_channels ?? eb?.previewAppChannels,
        eF = ej?.views?.views,
        eG = ej?.publishState ?? null,
        eB = (0, f.zy)().state?.conjureEntryPoint,
        eW = (0, h.bG)(
            [ex.Ay],
            () => {
                if (null == V) return !1;
                let e = ex.Ay.getConnState(V);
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
                [tO.A],
                () => {
                    let t = null == e ? null : tO.A.getPublishStatus(e);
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
        e9 = (0, ev.A)(V),
        {
            availability: te,
            activeMode: tt,
            setMode: tn,
            frameSurface: tl,
            frameSurfaceOptions: tr,
            setFrameSurface: ti,
            appChannel: ta,
            setAppChannel: ts,
            view: tu,
            setView: to,
            frameLaunchParams: tc,
            widgetApplicationId: td,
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
                    previewAppChannels: d = e7,
                    previewViews: f = e8,
                    initialSelection: g,
                    onSelectionChange: p,
                } = e,
                [x, v] = o.useState(g?.mode ?? null),
                [b, j] = o.useState(g?.frameSurface ?? null),
                [y, w] = o.useState(g?.appChannel ?? null),
                [k, A] = o.useState(g?.view ?? null),
                [C, I] = o.useState(t);
            C !== t &&
                (I(t),
                null != C &&
                    (v(g?.mode ?? null), j(g?.frameSurface ?? null), w(g?.appChannel ?? null), A(g?.view ?? null)));
            let S = o.useRef(p);
            (o.useLayoutEffect(() => {
                S.current = p;
            }),
                o.useEffect(() => {
                    S.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, h.bG)([e4.default], () => e4.default.getId()),
                { applicationWidgetConfig: _ } = (0, e0.A)(E, N ?? void 0),
                P = _?.surfaces,
                M = (0, ez.yZ)(P),
                R = null != N && (u ? M.hasMainCard : M.hasAny),
                { data: T } = (0, e1.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: O } = (0, e1.YY)(t ?? void 0),
                q = l || (0, e3.X)(D),
                F = null != t && O && null == D,
                G = (0, ez.P5)(r, {
                    legacy: { hasFrame: q, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                $ = f.length > 0,
                U = (0, ez.Xm)({
                    installScope: i,
                    ...G,
                    hasFrame: G.hasFrame || $,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                z = o.useMemo(() => (0, e5.ku)(r, f), [r, f]),
                {
                    frameSurface: B,
                    view: W,
                    appChannel: K,
                } = (0, e5.hv)({ frameSurface: b, appChannel: y, view: k }, z, d, f),
                H = W?.id ?? K,
                V = o.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                o.useEffect(() => {
                    null != t && (0, e6.sY)(t, B, H);
                }, [t, B, H]),
                o.useEffect(() => {
                    if (null == t) return;
                    let e = $
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = z.map(e5.BR),
                        l = !$ && (0 === e.length || z.includes(m.U.MAIN));
                    for (let r of (0, e6.Mm)(t)) {
                        let t = (0, e6._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === m.U.APP_CHANNEL ? l : !$) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e2.r)(r.id);
                    }
                }, [t, $, f, d, z]),
                {
                    availability: U,
                    isResolving: F,
                    activeMode: F ? null : (0, ez.Qs)(x, U),
                    setMode: v,
                    frameSurface: B,
                    frameSurfaceOptions: z,
                    setFrameSurface: j,
                    appChannel: K,
                    setAppChannel: w,
                    view: W,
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
            supportsOverlay: r?.preview_supported_surfaces?.includes(eO.q7.OVERLAY) === !0,
            previewAppChannels: eq,
            previewViews: eF,
            initialSelection: R?.previewSelection,
            onSelectionChange: $,
        }),
        tf = e$(r);
    ((0, eU.x)(V, (e) => {
        te.modes.includes(e) && tn(e);
    }),
        ey(V, () => {
            (q(!0), G(!0));
        }));
    let tm = te.modes.includes("frame"),
        th = (0, h.bG)([eD.A], () => eD.A.isPaused(V), [V]),
        tg = (function (e) {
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
                    setView: g,
                } = e,
                p = o.useMemo(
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
                            (d(e.surface), null != e.appChannel && f?.(e.appChannel), null != e.view && g?.(e.view.id)),
                            c(e.mode));
                    },
                    [f, d, c, g],
                ),
                v = (0, h.bG)([tT.A], () => tT.A.isBuilderPreviewMobile()),
                b = eh.intl.string(v ? em.default.tKGF0Q : em.default.peqEOY),
                j = o.useCallback(() => (0, eL.GG)(!v), [v]),
                y = (0, h.bG)([tT.A], () => tT.A.isBuilderPreviewLandscape()),
                w = eh.intl.string(y ? em.default.tunI2l : em.default.DoNdjA),
                k = o.useCallback(() => (0, eL.Lw)(!y), [y]),
                A = (0, e6.jS)(t),
                C = u?.customId,
                I = o.useMemo(() => (0, e6.Op)(A, r, C), [A, r, C]),
                S = o.useMemo(
                    () =>
                        p.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === C ? [] : [(0, e6.Op)(A, e.surface, t)];
                        }),
                    [p, A, C],
                ),
                N = (0, tR.A)(t?.preview_application_id ?? null, I),
                E = (0, tR.A)(t?.preview_application_id ?? null, e6.p$),
                _ = "overlay" === l ? E : N,
                P = (0, tL.x1)(_) && _.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != _ && !P)
                        for (let e of "overlay" === l ? [_] : (0, e6.Mm)(_.applicationId))
                            (0, tL.x1)(e) && !e.data.proxyTicketRefreshing && tM.A.refreshProxyTicket(e.id);
                }, [l, _, P]);
            return {
                previewTargetOptions: p,
                handleSelectPreviewTarget: x,
                mobilePreview: v,
                mobilePreviewLabel: b,
                handleToggleMobilePreview: j,
                landscapePreview: y,
                rotatePreviewLabel: w,
                handleRotatePreview: k,
                previewSurface: I,
                backgroundPreviewSurfaces: S,
                previewFrame: N,
                refreshFrame: _,
                isRefreshing: P,
                handleRefresh: M,
            };
        })({
            project: r,
            modes: te.modes,
            activeMode: tt,
            frameSurface: tl,
            frameSurfaceOptions: tr,
            previewAppChannels: eq,
            previewViews: eF,
            frameLaunchParams: tc,
            setMode: tn,
            setFrameSurface: ti,
            setAppChannel: ts,
            setView: to,
        }),
        { previewSurface: tp, backgroundPreviewSurfaces: tx, previewFrame: tv } = tg,
        tb = r?.preview_application_id ?? null;
    o.useEffect(() => {
        null != tb &&
            (P && null != V && null != tv ? (0, eg.EQ)(tb, { frameId: tv.id, projectId: V }) : (0, eg.lw)(tb));
    }, [P, tb, tv, V]);
    let tj = (0, A.A)(tv?.id),
        ty = (0, C.A)(tv),
        tw = tm && !th,
        tk = eu(V),
        tA = ty.isPoppedOut ? em.default.pmkK8i : th ? em.default.Yet11p : null,
        tI = null != tA;
    function tS(e) {
        return null == tA ? e : eh.intl.formatToPlainString(tA, { label: e });
    }
    let tV = o.useCallback(() => q(!1), []),
        tX = o.useCallback(() => {
            (_(!0), q(!0));
        }, []);
    o.useEffect(() => {
        if (N) return (0, t$._9)(V, tX);
    }, [N, V, tX]);
    let tY = o.useCallback(() => {
            (null != V && er(V),
                tg.mobilePreview && tg.handleToggleMobilePreview(),
                te.modes.includes("frame") &&
                    (tn("frame"), tl !== m.U.APP_CHANNEL && tr.includes(m.U.APP_CHANNEL) && ti(m.U.APP_CHANNEL)),
                _(!1),
                q(!1),
                G(!1));
        }, [V, tg, te.modes, tn, tl, tr, ti]),
        tZ = (0, h.bG)([tG.A], () => tG.A.isPinned(V), [V]),
        tJ = (0, tU._)(r, tm),
        tQ = o.useCallback(() => {
            null != r && (0, tz.x9)(r.id, r.name);
        }, [r]),
        t0 = o.useCallback(() => {
            null != r && (0, tz.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t1,
            designFeedbackToggleRef: t2,
            agentDrivingPreview: t3,
            designFeedbackLabel: t4,
            handleToggleDesignFeedback: t5,
        } = (function (e, t, n) {
            let { active: l } = O(e);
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
        })(V, tw && (!ty.isPoppedOut || tk), W),
        [t6] = o.useState(() => S.isPlatformEmbedded && (0, tN.qM)());
    o.useEffect(() => {
        null != V && tk && !tw && er(V);
    }, [V, tk, tw]);
    let t7 = o.useCallback(() => {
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
        t8 = o.useCallback(
            (e) => {
                null != V && (W(), (0, ep.MP)(V, e));
            },
            [V, W],
        ),
        t9 = o.useCallback(() => {
            null != V && el(V);
        }, [V]),
        ne =
            tI && !tk
                ? tS(eh.intl.string(em.default["XWU+XF"]))
                : eh.intl.string(tk ? em.default.tuQ5f3 : t3 ? em.default.agwlrD : em.default["XWU+XF"]),
        nt = tI ? tS(eh.intl.string(em.default["cl/Jyl"])) : t4,
        nn = o.useCallback(() => {
            G((e) => !e && (q(!0), !0));
        }, []),
        nl = o.useCallback(() => G(!1), []),
        nr = o.useCallback(() => {
            null != V && (0, eL._j)(V);
        }, [V]),
        ni = o.useCallback(() => {
            null != V && (th ? (0, eL._j)(V) : (0, eL.di)(V, tv?.id));
        }, [V, th, tv?.id]),
        na = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tv?.id), (0, ex.Bn)(e), (0, e2.r)(t), (0, eL.rO)(e)), a());
        }, [r, tv?.id, a]),
        ns =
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
        nu = o.useCallback(async () => {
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
        no = !(function (e, t, n) {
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
        })(r, X, tt)
            ? (0, ez.aN)(tt, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: nu, loading: Y }
                : et && null == X && !(null != eG ? "nothing_built" === eG : "create" === eB || "remix" === eB)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nc = (0, h.bG)([eX.Ay], () => null != V && eX.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || nc) && a();
    }, [r, i, nc, a]);
    let nd = (0, tF.A)(V, s, et || Y),
        { publishOptions: nf, pendingChanges: nm } = nd,
        nh = o.useCallback(() => {
            null != r && (0, tB.A)(r, s);
        }, [r, s]),
        ng = "frame" === tt && !th && (0, tL.x1)(tv) && (ty.isPoppedOut || ty.canPopout),
        np = o.useCallback(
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
    (0, eS.z)(V, np);
    let nx =
            null == r || e9
                ? void 0
                : () =>
                      (0, tW.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => np("database"),
                      }),
        nv = te.modes.includes("widget") && "available" === te.profileState ? td : null,
        nb = null != eK,
        nj = eh.intl.string(em.default.FzfmQ8),
        ny = eh.intl.string(em.default.xjJAQm),
        nw = eh.intl.string(em.default.FZIHQN),
        nk = eh.intl.string(em.default["/TlGcK"]),
        nA = (0, u.jsx)(vx, {
            title: r?.name ?? eh.intl.string(em.default.G1WwgK),
            project: r,
            onOpenProjectSettings: P ? void 0 : nx,
            draft: !P && nm && !nb,
            actions:
                null == r
                    ? null
                    : P
                      ? (0, u.jsxs)("div", {
                            className: vf.FO,
                            children: [
                                (0, tL.x1)(tg.refreshFrame)
                                    ? (0, u.jsx)(I.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: nw,
                                          "aria-label": nw,
                                          disabled: tg.isRefreshing,
                                          onClick: tg.handleRefresh,
                                      })
                                    : null,
                                tj
                                    ? (0, u.jsx)(I.A.Icon, {
                                          icon: x.DoorExitIcon,
                                          tooltip: nk,
                                          "aria-label": nk,
                                          onClick: na,
                                      })
                                    : null,
                                (0, u.jsx)(x0, {
                                    projectId: r.id,
                                    pinned: tZ,
                                    onPin: tQ,
                                    onUnpin: t0,
                                    onEdit: e9 ? void 0 : tX,
                                    onOpenSettings: nx,
                                    onTogglePopout: ng ? (ty.isPoppedOut ? ty.popIn : ty.popOut) : void 0,
                                    poppedOut: ty.isPoppedOut,
                                    onCloseApp: (0, tL.x1)(tv) ? na : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: vf.FO,
                            children: [
                                null != nx
                                    ? (0, u.jsx)(I.A.Icon, {
                                          icon: v.SettingsIcon,
                                          tooltip: nj,
                                          "aria-label": nj,
                                          onClick: nx,
                                      })
                                    : null,
                                (0, u.jsx)(xv, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eX.PV)(r),
                                    onExport: ns.onExport,
                                    onHistory: () => np(),
                                    onToggleDebug: U ? nn : void 0,
                                    debugOpen: F,
                                    onRemix: (0, eX.H_)(r) ? nh : void 0,
                                    canPinToRail: tJ,
                                    pinnedToRail: tZ,
                                    onPinToRail: tQ,
                                    onUnpinFromRail: t0,
                                }),
                                (0, u.jsxs)("div", {
                                    className: vf.Cl,
                                    children: [
                                        ew
                                            ? (0, u.jsxs)(
                                                  o.Fragment,
                                                  {
                                                      children: [
                                                          (0, u.jsx)(tH, { projectId: r.id }),
                                                          nb ? null : (0, u.jsx)(vg, { project: r, button: nd }),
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
                                                  onClick: tY,
                                              })
                                            : null,
                                    ],
                                }),
                                D || e9
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: vf.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(I.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: ny,
                                                  "aria-label": ny,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nC = o.useId(),
        nI = (function (e, t) {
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
        })(tt, tl, ta, tu),
        nS = tm
            ? t6
                ? (0, u.jsx)(I.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: ne,
                      "aria-label": ne,
                      role: "switch",
                      "aria-checked": tk,
                      selected: tk,
                      disabled: (tI || t3) && !tk,
                      onClick: tk ? t9 : t7,
                  })
                : (0, u.jsx)(I.A.Icon, {
                      ref: t2,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: nt,
                      "aria-label": nt,
                      role: "switch",
                      "aria-checked": t1,
                      selected: t1,
                      disabled: tI || t3,
                      onClick: t5,
                  })
            : null,
        nN = ew && !P && null != r && ((null == es && !!eW) || (null != eG && "nothing_built" !== eG)),
        [nE, n_] = o.useState(() => ({ projectId: V, shown: nN }));
    nE.projectId !== V && n_({ projectId: V, shown: nN });
    let nP = nE.projectId === V ? nE.shown : nN,
        nM = nN
            ? (0, u.jsx)(xQ, {
                  solid: z,
                  editToggle: nS,
                  project: r,
                  toolbar: tg,
                  activeMode: tt,
                  activeTarget: nI,
                  onCloseApp: na,
                  onAdd: t8,
                  widgetRefreshApplicationId: nv,
                  previewPaused: th,
                  onTogglePreviewPaused: ni,
                  onTogglePopout: ng ? (ty.isPoppedOut ? ty.popIn : ty.popOut) : void 0,
                  poppedOut: ty.isPoppedOut,
                  agentDrivingPreview: t3,
                  previewControlsBlocked: tI,
                  blockedPreviewControlLabel: tS,
                  previewPanelId: nC,
                  hidePinnedAppOpen: N,
                  animateEntrance: !nP,
              })
            : null,
        nR = (0, u.jsxs)("div", {
            className: d()(vf.nj, tK.TU),
            children: [
                ns.importInput,
                (0, u.jsx)("main", {
                    className: vf.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: vf.j5,
                                  children: [
                                      nA,
                                      (0, u.jsxs)("div", {
                                          className: vf.sD,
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
                                                  onClick: () => (0, t_.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : e9
                              ? (0, u.jsxs)("div", {
                                    className: vf.j5,
                                    children: [
                                        nA,
                                        (0, u.jsx)("div", {
                                            className: vf.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eh.intl.string(em.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != eK
                                ? (0, u.jsx)(eZ.bI.Provider, {
                                      value: nf,
                                      children: (0, u.jsxs)("div", {
                                          className: vf.j5,
                                          children: [
                                              nA,
                                              (0, u.jsxs)("div", {
                                                  className: vf.$b,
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
                                : (0, u.jsx)(eZ.bI.Provider, {
                                      value: nf,
                                      children: (0, u.jsx)(
                                          xn,
                                          {
                                              projectId: r.id,
                                              guildId: s,
                                              designFeedbackToggleRef: t2,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tp,
                                              frameLaunchParams: tc,
                                              backgroundPreviewSurfaces: tx,
                                              header: nA,
                                              controlBar: nM,
                                              solidToolbar: z,
                                              fullBleedApp: P,
                                              connectBuilder: !P,
                                              previewPanelId: null == nM ? void 0 : nC,
                                              previewPanelLabelledBy: null == nM || null == nI ? void 0 : tC(nC, nI),
                                              chatOpen: !P && D,
                                              onCloseChat: tV,
                                              debugOpen: U && F,
                                              onCloseDebug: nl,
                                              onRestoreVersion: H,
                                              onImportProject: (0, eX.PV)(r) ? ns.onImport : void 0,
                                              restoreState: K,
                                              previewReady: en,
                                              previewGate: no,
                                              availability: te,
                                              activeMode: tt,
                                              widgetApplicationId: td,
                                              overlayWidgetSize: tf,
                                              previewPaused: th,
                                              onResumePreview: nr,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tE.gH.Provider, { value: eC, children: nR });
}
