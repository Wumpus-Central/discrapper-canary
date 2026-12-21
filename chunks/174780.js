let l, r, i;
n.d(t, { A: () => xR });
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
function W(e) {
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
        if (!W(t)) return void er(e);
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
    ep = n(536608),
    eg = n(778712),
    ex = n(866665),
    ev = n(939249),
    eb = n(97808),
    ej = n(573435),
    ey = n(342296),
    ew = n(427262),
    ek = n(287809),
    eA = n(503275),
    eI = n(315780),
    eC = n(497147);
let eS = eg._3.SIZE_24,
    eN = (0, eg.FT)(eS);
function eE(e) {
    let t,
        n,
        { projectId: l, guildId: r } = e,
        i =
            ((t = (0, h.bG)([eI.A], () => eI.A.getActiveUserIds(l), [l])),
            (n = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id)),
            o.useEffect(() => {
                for (let e of t) e !== n && (0, eA.Y_)(e);
            }, [t, n]),
            (0, h.yK)(
                [ek.default],
                () =>
                    t
                        .filter((e) => e !== n)
                        .map((e) => ek.default.getUser(e))
                        .filter((e) => null != e),
                [t, n],
            ));
    if (0 === i.length) return null;
    let a = i.length > 4 ? i.slice(0, 3) : i,
        s = i.length - a.length;
    return (0, u.jsxs)("div", {
        className: eC.WM,
        role: "group",
        "aria-label": eh.intl.string(em.default.pQZqMA),
        children: [
            a.map((e, t) => {
                let n = t < a.length - 1 || s > 0;
                return (0, u.jsx)(
                    ej.Ay,
                    {
                        className: n ? eC.RO : void 0,
                        width: eN,
                        height: eN,
                        mask: n ? ej.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, u.jsx)(e_, { user: e, guildId: r }),
                    },
                    e.id,
                );
            }),
            s > 0
                ? (0, u.jsxs)(k.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: eC.OS,
                      children: ["+", s],
                  })
                : null,
        ],
    });
}
function e_(e) {
    let { user: t, guildId: n } = e,
        l = o.useRef(null);
    return (0, u.jsx)(ey.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: i } = r;
            return (0, u.jsx)(eP, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: i });
        },
    });
}
function eP(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i } = e,
        a = (0, ew.mG)(t);
    return (0, u.jsx)(ex.m, {
        text: i ? null : a,
        position: "bottom",
        ariaHidden: !0,
        children: (0, u.jsx)(ev.D, {
            ...r,
            innerRef: l,
            className: eC.KI,
            "aria-label": a,
            "aria-haspopup": "dialog",
            children: (0, u.jsx)(eb.eu, { src: t.getAvatarURL(n, (0, eg.FT)(eS)), size: eS, "aria-hidden": !0 }),
        }),
    });
}
var eM = n(596556),
    eR = n(2177);
let eT = new Set(),
    eL = null;
function eD(e, t) {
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
                eT.add(t),
                () => {
                    eT.delete(t);
                }
            );
        }, [e]));
}
var eq = n(253932);
function eO() {
    return eq.Q_.useSetting() || !1;
}
var eF = n(573083);
let eG = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function e$(e) {
    return eG.useConfig({ location: e }).enabled;
}
var eU = n(686507),
    ez = n(380682),
    eB = n(128761),
    eK = n(517222),
    eH = n(967008),
    eW = n(227007),
    eV = n(398773),
    eX = n(735769),
    eY = n(513845),
    eZ = n(802905),
    eJ = n(951178);
let eQ = { width: 320, height: 240 };
function e0(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eQ;
}
function e1(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e2(e) {
    return e0(e?.preview_overlay_widget ?? null);
}
var e4 = n(855859),
    e3 = n(238490);
function e5(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e7 = n(696645);
function e8(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e6 = n(71393),
    e9 = n(576705),
    te = n(260498),
    tt = n(814662),
    tn = n(738604),
    tl = n(378749),
    tr = n(652215),
    ti = n(294323),
    ta = n(627363),
    ts = n(457827),
    tu = n(25451),
    to = n(46653),
    tc = n(373677),
    td = n(754027);
let tf = [],
    tm = [];
var th = n(289873),
    tp = n(140735),
    tg = n(178630);
function tx(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: tg.u1, role: "status", children: (0, u.jsx)(th.y, {}) })
        : (0, u.jsx)(tp.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eh.intl.string(eh.t.ZTNur7),
          });
}
var tv = n(52724),
    tb = n(165862),
    tj = n(477782),
    ty = n(265872),
    tw = n(408278),
    tk = n(499373),
    tA = n(323384),
    tI = n(983851),
    tC = n(794083),
    tS = n(861004),
    tN = n(687966),
    tE = n(430392);
let t_ = { [m.U.APP_CHANNEL]: tA.AppsIcon, [m.U.VOICE_CHANNEL]: tI.VoiceNormalIcon, [m.U.MAIN]: tC.ActivitiesIcon };
function tP(e) {
    switch (e.mode) {
        case "frame":
            return t_[e.surface];
        case "widget":
            return tS.UserSquareIcon;
        case "overlay":
            return tN.GameControllerIcon;
        case "bot":
            return tE.RobotIcon;
    }
}
var tM = n(989171);
let tR = [
    {
        id: "app-channel",
        icon: tP({ mode: "frame", surface: m.U.APP_CHANNEL }),
        label: em.default.giV2I7,
        prompt: em.default.cmSEup,
    },
    { id: "bot", icon: tP({ mode: "bot" }), label: em.default.hPEQqZ, prompt: em.default.we48he },
    { id: "profile-widget", icon: tP({ mode: "widget" }), label: em.default.UZRBAV, prompt: em.default.fQjSfg },
    { id: "overlay-widget", icon: tP({ mode: "overlay" }), label: em.default.SvQFfA, prompt: em.default["2mTz98"] },
];
function tT(e) {
    return eh.intl.string(!0 === e ? em.default.SWSZlt : em.default.h2z6Lc);
}
function tL(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, u.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tT(l),
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(tj.rX, {
            children: tR.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, u.jsx)(
                    tj.Dr,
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
function tD(e) {
    let t = o.useRef(null),
        n = tT(e.solid);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(tL, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: tM.W,
                children: (0, u.jsx)(ex.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(tw.K, {
                        icon: tk.PlusMediumIcon,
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
var tq = n(388155);
function tO(e, t) {
    return `${e}-tab-${e8(t).replace(/\s+/g, "-")}`;
}
function tF(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tG(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: i, panelId: a, solid: s = !1 } = e,
        c = null == n ? null : e8(n),
        f = t.some((e) => e8(e) === c) ? c : t.length > 0 ? e8(t[0]) : null,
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tq.Mf}`))) a.observe(e);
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
        let l = (0, tv.C)({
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
            n = e.currentTarget.closest(`.${tq.Mf}`);
        null != t && null != n && tF(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = h.current,
                t = g.current;
            null != e && null != t && tF(e, t);
        }, [c]),
        (0, u.jsxs)("div", {
            className: d()(tq.Os, { [tq.F$]: s }),
            children: [
                (0, u.jsx)("div", {
                    ref: h,
                    className: d()(tq.vR, { [tq.e$]: x.left, [tq.Rh]: x.right }),
                    children: (0, u.jsx)("div", {
                        ref: p,
                        className: tq.gj,
                        role: "tablist",
                        "aria-label": eh.intl.string(em.default.I2ucou),
                        children: t.map((e) => {
                            let t = e8(e),
                                n = t === c,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return eh.intl.string(em.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === m.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e5(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e7.X)(e.surface)
                                                : eh.intl.formatToPlainString(em.default["6xVl+N"], {
                                                      surface: (0, e7.X)(e.surface),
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
                                o = tP(e);
                            return (0, u.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: d()(tq.Mf, { [tq.yR]: n, [tq.Vh]: s }),
                                    children: (0, u.jsxs)(ev.D, {
                                        id: tO(a, e),
                                        className: tq.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? a : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, u.jsx)(o, { size: "xs", color: "currentColor", className: tq.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tq.Gn,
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
                (0, u.jsx)(tD, { onAdd: i, panelId: a, solid: s }),
            ],
        })
    );
}
var t$ = n(27184),
    tU = n(9039),
    tz = n(233470),
    tB = n(153207),
    tK = n(625180),
    tH = n(672929),
    tW = n(111534),
    tV = n(165610),
    tX = n(401549),
    tY = n(722701),
    tZ = n(811587),
    tJ = n(557175),
    tQ = n(827813),
    t0 = n(331779),
    t1 = n(697712),
    t2 = n(137801),
    t4 = n(95264),
    t3 = n(616334),
    t5 = n(606128);
function t7(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, h.cf)(
            [te.Ay, tB.A, tY.A, tX.A],
            () => {
                let e = te.Ay.getProject(t),
                    n = te.Ay.getIntegrationStatus(t) ?? tB.A.getIntegrationStatus(t),
                    l = (0, tZ.YF)(tY.A.getPublishStatus(t), tX.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, te.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tZ.lE)(l)) };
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
              className: r ? void 0 : t5.CI,
              children: (0, u.jsx)(ty.Q, {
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
var t8 = n(450030),
    t6 = n(812771),
    t9 = n(58736),
    ne = n(743898),
    nt = n(333007),
    nn = n(621466),
    nl = n(192308),
    nr = n(775121),
    ni = n(186111),
    na = n(989145),
    ns = n(81369),
    nu = n(826745),
    no = n(34595),
    nc = n(470779);
function nd(e) {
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
        } = (0, no.FM)({ projectId: t, surface: "design", onUploadFile: h }),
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
        className: d()(nc.M0, { [nc.ho]: N && !m, [nc.ET]: m }),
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
                              className: nc.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(ex.m, {
                              position: "bottom",
                              text: eh.intl.string(em.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: nc.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eh.intl.string(em.default.lgvqSB),
                                  children: (0, u.jsx)(ns.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: nc.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(nu.y, {
                autoFocus: !0,
                rows: 1,
                className: nc.hF,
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
                      className: nc.ZO,
                      children: b.map((e) => (0, u.jsx)(no.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function nf(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nm(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function nh(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? nf(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nf(e());
                l((e) => (nm(e, t) ? e : t));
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
var np = n(876798),
    ng = n(48507),
    nx = n(193885),
    nv = n(744898),
    nb = n(803656),
    nj = n(241326),
    ny = n(972213),
    nw = n(646514);
function nk(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nA(e, t, n) {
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
let nI = nA("red", nk(nw.A.unsafe_rawColors.RED_400), () => eh.intl.string(em.default.tvXfjt)),
    nC = [
        nI,
        nA("yellow", nk(nw.A.unsafe_rawColors.YELLOW_300), () => eh.intl.string(em.default.FYuaJ1)),
        nA("green", nk(nw.A.unsafe_rawColors.GREEN_360), () => eh.intl.string(em.default["Vv+paS"])),
        nA("blue", nk(nw.A.unsafe_rawColors.BLUE_345), () => eh.intl.string(em.default.k9b1QJ)),
        nA("white", nk(nw.A.unsafe_rawColors.WHITE), () => eh.intl.string(em.default["1sOXwH"])),
    ];
function nS(e) {
    return nC.find((t) => t.id === e) ?? nI;
}
var nN = n(39416);
function nE(e) {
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
function n_(e) {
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
function nP(e) {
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
function nM(e) {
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
let nR = V.map((e) => nM(Math.min(16, e + 3))),
    nT = X.map((e) => nM(Math.min(16, e / 2.5))),
    nL = [em.default.jZtZUr, em.default.cTQdD0, em.default.J3ucEg],
    nD = {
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
function nq(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(ex.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: nN.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(np.k, {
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
function nO(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(ex.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(tw.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nF(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: nN.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: nN.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function nG(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nS(n.colorId),
        h = nD[o],
        p = eh.intl.string(em.default.hUm825),
        g = eh.intl.string(em.default.n5IA3a),
        x = eh.intl.string(em.default.r5dX6t),
        v = eh.intl.string(em.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: nN.t$,
        children: [
            (0, u.jsx)("div", {
                className: nN.NT,
                children: (0, u.jsx)(nq, {
                    icon: n_,
                    label: eh.intl.string(em.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ei(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: nN.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eh.intl.string(em.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(nq, {
                        icon: nE,
                        label: eh.intl.string(em.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ei(t, "move"),
                    }),
                    (0, u.jsx)(nq, {
                        icon: ng.LettersIcon,
                        label: eh.intl.string(em.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ei(t, "text"),
                    }),
                    (0, u.jsx)(nF, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nq, {
                                icon: nx.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ei(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nR.map((n, l) =>
                                (0, u.jsx)(
                                    nq,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nL[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nF, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(nq, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ei(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nD).map((n) =>
                                (0, u.jsx)(
                                    nq,
                                    {
                                        icon: nD[n].icon,
                                        label: nD[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ei(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nF, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(nq, {
                                icon: nP,
                                label: g,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ei(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nT.map((n, l) =>
                                (0, u.jsx)(
                                    nq,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nL[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nF, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(nO, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nC.map((n) =>
                                (0, u.jsx)(
                                    nq,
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
                    (0, u.jsx)("div", { className: nN.Gz, role: "separator" }),
                    (0, u.jsx)(nO, {
                        icon: nv.UndoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default["j/XmBQ"] : em.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(nO, {
                        icon: nb.RedoIcon,
                        label: eh.intl.string((0, S.cX)() ? em.default.C7jhpn : em.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(nO, {
                        icon: nj.TrashIcon,
                        label: eh.intl.string(em.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: nN.Gz, role: "separator" }),
                    (0, u.jsx)(nO, { icon: ny.XLargeIcon, label: eh.intl.string(em.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let n$ = nw.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nU = nw.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nz = nw.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nB(e, t, n) {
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
                    (e.strokeStyle = nz),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nK(e) {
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
let nH = { dx: 0, dy: 0 },
    nW = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nV = 1;
function nX(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Z.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = q(i),
        c = (0, nl.Rv)(),
        d = (0, h.bG)([ni.A], () => ni.A.hasLayers()),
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
        let t = await (0, t$.wn)(e);
        if (null != t) return t;
        function n() {
            m(!1);
        }
        (0, nt.flushSync)(() => m(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, t$.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (et(i, g), () => et(i, null));
    }, [i, g]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(nY, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function nY(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = nh(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, p] = o.useState(nH),
        g = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = nS(n.colorId),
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
                                  i(n, `fill="none" stroke="${nU}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${n$}" stroke-width="2"`),
                                  i(3, `fill="${t ?? n$}" stroke="${nU}" stroke-width="1"`),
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
            s = null == a ? w.present : w.present.map((e) => (e.id === a.id ? $(e, h.dx, h.dy) : e)),
            u = v.current;
        nB(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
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
                id: `mark-${nV++}`,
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
                        if (!U(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nV++}`,
                                kind: "erase",
                                width: X[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nV++}`,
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
                                id: `mark-${nV++}`,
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
                ((b.current = null), p(nH), ea(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (ea(t, { type: "commit", shape: n }), es(t)) : _());
        }, [t, i, h, _]),
        q = o.useCallback(() => el(t), [t]),
        O = o.useCallback(() => ea(t, { type: "undo" }), [t]),
        F = o.useCallback(() => ea(t, { type: "redo" }), [t]),
        G = o.useCallback(() => ea(t, { type: "clear" }), [t]),
        W = o.useRef({ tool: y, selected: N, exit: q, undo: O, redo: F });
    if (
        (o.useLayoutEffect(() => {
            W.current = { tool: y, selected: N, exit: q, undo: O, redo: F };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, nn.Cw)((0, nn.vq)(e.target, HTMLElement) ? e.target : null) ||
                    null != j.current
                )
                    return;
                let { tool: n, selected: l, exit: r, undo: i, redo: a } = W.current,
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
                let u = nW[s];
                null != u && (e.preventDefault(), ei(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (nr.A.disable(), () => nr.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : H(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, nt.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: nN.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: nN.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: g,
                            className: nN.Ji,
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
                                  className: nN.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: nN.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: nN.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: nN.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: nN.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(nd, {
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
                          onUploadFile: (e) => (0, na.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: nN.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(nG, { projectId: t, state: n, onExit: q, onUndo: O, onRedo: F, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var nZ = n(308081),
    nJ = n(516521),
    nQ = n(683071),
    n0 = n(789645),
    n1 = n(65593),
    n2 = n(218394),
    n4 = n(115982),
    n3 = n(886540);
function n5(e) {
    return !(0, n3.BL)(e) && !0 !== e.stopRequested;
}
var n7 = n(683063),
    n8 = n(56681),
    n6 = n(615839),
    n9 = n(847374),
    le = n(320448),
    lt = n(344587),
    ln = n(59678);
function ll(e) {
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
        { text: v, phase: b } = (0, lt.Q)(n),
        j = m ? n9.ChevronSmallDownIcon : le.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: ln.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(ln.qo, { [ln._q]: "exit" === b, [ln.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: ln.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: ln.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: ln.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(ln.$m, ln.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: p,
        className: ln.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(ev.D, {
                      tag: "div",
                      className: d()(ln.ep, ln.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": eh.intl.formatToPlainString(em.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: ln.ep, children: A }),
            (0, u.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: ln.BA, children: a }),
        ],
    });
}
var lr = n(738188),
    li = n(256905),
    la = n(922329),
    ls = n(624479),
    lu = n(32880),
    lo = n(478016),
    lc = n(442433),
    ld = n(194085),
    lf = n(666476),
    lm = n(253400),
    lh = n(800284),
    lp = n(182330);
function lg(e) {
    let { projectId: t, attachments: n, compact: l = !1 } = e,
        r = n.filter(lf.X9),
        [i, a] = o.useState(() => new Set()),
        [s, c] = o.useState(() => new Set()),
        f = o.useCallback((e) => {
            a((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        m = o.useCallback((e) => {
            c((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        h = r.filter((e) => !i.has(e.id) && !s.has(e.id)),
        p = n.filter((e) => !(0, lf.X9)(e) || i.has(e.id) || s.has(e.id)),
        g = 1 === h.length,
        x = h.length >= 3 && 4 !== h.length;
    return (0, u.jsxs)("div", {
        className: lp.kL,
        children: [
            h.length > 0
                ? (0, u.jsx)("div", {
                      className: g ? d()(lp.aX, { [lp.FH]: l }) : d()(lp.Qc, { [lp.cE]: x, [lp.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: h.map((e, n) =>
                          (0, u.jsx)(
                              lj,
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
                      className: lp.Bv,
                      children: p.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(lx, { name: e.name }, n)
                              : i.has(e.id)
                                ? (0, u.jsx)(lx, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(lv, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function lx(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eh.intl.formatToPlainString(em.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(la.p, { name: l, compact: !0 });
}
function lv(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(async () => {
            try {
                (await (0, lh.c)(t, n)) || i(!0);
            } catch {}
        }, [t, n]);
    return r
        ? (0, u.jsx)(lx, { name: l, unavailable: !0 })
        : (0, u.jsx)(la.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: l }),
              onClick: a,
          });
}
function lb(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = lc.Z_, onSelect: i } = e;
    return (0, u.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        children: (0, u.jsxs)(tj.rX, {
            children: [
                t
                    ? (0, u.jsx)(tj.Dr, {
                          id: "copy-image",
                          label: eh.intl.string(em.default.oHX1gh),
                          icon: ls.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(tj.Dr, {
                    id: "download-image",
                    label: eh.intl.string(em.default.jg2MqY),
                    icon: lu.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function lj(e) {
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
            ? lm.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, na.PK)(t, f);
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
                        url: await (0, na.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, lh.B)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, li.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (S.isPlatformEmbedded) {
                        let l = await (0, na.PK)(e, t);
                        if (lm.Ay.canCopyImage(l)) return void (await lm.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, na.PK)(e, t),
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
                (await (0, lh.c)(t, f)) || i(f);
            } catch {}
        }, [t, f, i]),
        N = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, lc.jA)(e, (e) => (0, u.jsx)(lb, { ...e, canCopy: k, onCopy: I, onDownload: C })));
            },
            [k, I, C],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, na.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(lp.Qb, { [lp.qI]: !s }),
        onContextMenu: N,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(ev.D, {
                className: lp.QY,
                onClick: A,
                "aria-label": eh.intl.formatToPlainString(em.default.GtNukg, { name: m }),
                children:
                    null != g
                        ? (0, u.jsx)("img", {
                              src: g,
                              alt: m,
                              className: s ? d()(lp.H3, { [lp.u3]: c }) : lp.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(lp.h2, { [lp.Ik]: c }) : lp.XD }),
            }),
            null != g
                ? (0, u.jsx)("div", {
                      className: lp.Lv,
                      children: (0, u.jsxs)(ld.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(ld.qv, {
                                        label: eh.intl.string(j ? em.default["4x3Dkr"] : em.default.oHX1gh),
                                        icon: j ? lo.CheckmarkSmallIcon : ls.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, u.jsx)(ld.qv, {
                                  label: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: m }),
                                  tooltipText: eh.intl.string(em.default.jg2MqY),
                                  icon: lu.DownloadIcon,
                                  onClick: C,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var ly = n(463660),
    lw = n(730134);
function lk(e) {
    let { userId: t } = e,
        n = (0, h.bG)([ek.default], () => ek.default.getUser(t), [t]),
        l = (0, ew.tx)(n);
    if (null == n || null == l) return null;
    let r = eh.intl.formatToPlainString(em.default["664n2O"], { name: l });
    return (0, u.jsx)(ex.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: ln.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(lw.A, { user: n, size: eg._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let lA = /^(.*?)\s*\(([^()]+)\)$/,
    lI = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lC = /[[\]{}<>`\xab\xbb;$\\=]/,
    lS = /'[^']*'|"[^"]*"/,
    lN = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lE(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: ln.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: lN[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function l_(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lI : lA).exec(t);
    return null == r || lC.test(r[2]) || lS.test(r[2])
        ? lE(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  lE(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? ln.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? ln.eh
                                  : ln.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lP = n(162052);
function lM(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, n4.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = d()(ln.iq, { [lP.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: ln.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, u.jsx)(l_, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? n9.ChevronSmallDownIcon : le.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: ln.Dx,
        children: [
            (0, u.jsxs)(ev.D, {
                tag: "div",
                className: ln.kG,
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
                        children: (0, u.jsx)(l_, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: ln.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: ln.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: ln.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [lP.Hz]: l && h }),
                                        children: (0, u.jsx)(l_, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(lk, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(ex.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: ln.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(lr.WarningIcon, {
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
                              className: ln.y8,
                              children: b.map((e) => (0, u.jsx)(lT, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(lg, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function lR() {}
function lT(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, ly.aF)(t, n).then(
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
            (0, ly.aF)(t, n).then((e) => {
                (0, li.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lR);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(la.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var lL = n(895253);
function lD(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: lL.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: lL.tE, className: d()(ln.Z$, ln.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: lL.tW, className: d()(ln.Z$, ln.Q_) }),
        ],
    });
}
function lq(e) {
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
        c = (0, n4.SY)(n),
        d = (0, n8.Q7)(eh.intl.string(em.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, n6.nY)(f) : null != c ? (0, n4.WQ)(c) : (l ?? eh.intl.string(em.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(ll, {
        glyph: (0, u.jsx)(n7.u, {
            asset: (0, u.jsx)(lD, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: ln.nC, children: (0, u.jsx)(lD, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: ln.dO,
                  children: n.map((e) => (0, u.jsx)(lM, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lO = n(643278),
    lF = n(138212);
function lG(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(lF.wx, null != n && lF.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(lF.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(ev.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var l$ = n(148590);
function lU(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lz(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, p] = o.useState(l);
    h !== l && (p(l), m(!l));
    let g = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(lG, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: l$.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(le.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(l$.vg, f && l$.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && l$.y6, !f && l$.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && l$.PH, !f && l$.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: l$.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
n(321073);
var lB = n(883646);
let lK = [];
function lH(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(lB.xL, {
            [lB.Vb]: "in_progress" === t,
            [lB.cT]: "completed" === t,
            [lB.GZ]: "unfinished" === t,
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
            (0, u.jsx)(th.y, {
                type: th.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lB.Qd,
                itemClassName: lB.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: lB.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: lB.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lW(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : lK), [n, t]),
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
        className: lB.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    n7.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: lB.MA,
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
                      className: lB.qA,
                      children: `+${g}`,
                  })
                : null,
        ],
    });
}
function lV(e) {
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
            ((t = (r ?? lK).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lK),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: lB.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(lB.AS, { [lB.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(lH, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lB.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: lB.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(lW, { agents: s.get(e.id) ?? lK, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: lB.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(lH, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lB.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: lB.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lX(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eh.intl.formatToPlainString(em.default["P/I+JW"], { completed: s, total: o }),
        d = eh.intl.formatToPlainString(em.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(lz, {
        title: eh.intl.string(em.default.RtzECX),
        meta: (0, u.jsx)(lU, { children: c }),
        superseded: a,
        className: lB.Nr,
        bodyClassName: lB.rf,
        beforeBody: r && !a ? (0, u.jsx)(tp.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(lV, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lY = n(903847);
function lZ(e) {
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
              className: lY.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(lY.vK, { [lY.ho]: g && c, [lY.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(lY.Rk, ln.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(ll, {
                                        glyph: (0, u.jsx)(lD, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(ev.D, {
                                    className: lY.pZ,
                                    onClick: s,
                                    "aria-label": eh.intl.string(em.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(lY.Rk, ln.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(ll, {
                                            glyph: (0, u.jsx)(lD, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(ex.m, {
                                    text: eh.intl.string(em.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(ev.D, {
                                        className: lY.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eh.intl.string(em.default.RtzECX),
                                        children: (0, u.jsx)(lO.ClipboardListIcon, {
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
                            className: d()(lY.vB, { [lY.pg]: v && A, [lY.ui]: !v }),
                            children: (0, u.jsx)(lX, {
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
let lJ = new Map(),
    lQ = (0, N.D)(() => ({ byMessageKey: {} }));
function l0(e, t) {
    let { [e]: n, ...l } = lQ.getState().byMessageKey;
    lQ.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var l1 = n(195880),
    l2 = n(287111),
    l4 = n(16619);
function l3(e) {
    let t = (0, l4.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var l5 = n(337232),
    l7 = n(73153);
let l8 = new Map(),
    l6 = new Set(),
    l9 = !1;
function re() {
    for (let e of l6) e();
}
function rt(e) {
    let t = l8.get(e);
    null != t && (clearTimeout(t.timer), l8.delete(e), re());
}
function rn(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...l8.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? rt(e.callerProjectId)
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
                                              ? rt(t.callerProjectId)
                                              : ((t.phase = "connecting"), re()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => rt(t.callerProjectId), 36e4)),
                                          re());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, l5.p)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (l8.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), re());
                                          return;
                                      }
                                      if (l8.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void re());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), re());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? rt(t.callerProjectId)
                                          : ((t.phase = "connecting"), re());
                                  })(e)
                                : ((e.phase = "connecting"), re())));
                })(e, t));
    }
}
function rl(e) {
    let t = l8.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var rr = n(515883);
function ri(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => rl(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(rl(e));
                    }
                    return (
                        t(),
                        l6.add(t),
                        () => {
                            l6.delete(t);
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
              className: rr.lm,
              children: (0, u.jsx)(nQ.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: rr.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(th.y, { type: th.t.SPINNING_CIRCLE_SIMPLE, className: rr.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: rr.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(tw.K, {
                      icon: n0.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eh.intl.string(em.default.KQUuAZ),
                      onClick: () => {
                          rt(t);
                      },
                  }),
              ],
          });
}
var ra = n(890497),
    rs = n(103557),
    ru = n(331322),
    ro = n(150934),
    rc = n(123292),
    rd = n(845079),
    rf = n(29073),
    rm = n(590077);
function rh(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: m, onSent: p } = e,
        g = (function (e, t, n, l, r) {
            let i = l3(e),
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
                    [te.Ay],
                    () => Object.fromEntries(C.map((e) => [e.projectId, te.Ay.getProject(e.projectId) ?? null])),
                    [C],
                ),
                N = (0, h.cf)(
                    [tY.A],
                    () => Object.fromEntries(C.map((e) => [e.projectId, tY.A.getPublishStatus(e.projectId)])),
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
                                  if (null == t || !(0, te.jf)(t)) return !1;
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
                                    (l9 ||
                                        ((l9 = !0),
                                        l7.h.subscribe("CONJURE_TURN_SETTLED", rn),
                                        l7.h.subscribe("CONJURE_TURN_NOTIFICATION", rn),
                                        l7.h.subscribe("CONJURE_CHAT_TURN_FINISHED", rn)),
                                        rt(e));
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
                                        timer: setTimeout(() => rt(e), 6e5),
                                    };
                                    (l8.set(e, i), re());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, l2.RQ)(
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
                        ((t = te.Ay.getProject(e)?.name ?? e),
                        (n = eh.intl.formatToPlainString(em.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        C.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, l1.m)() }), j.current.set(e.projectId, t)),
                                (0, l5.s)(e.projectId, l, t.nonce)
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
        className: d()(rf.nd, rf.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: rf.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rf.TK,
                        children: S,
                    }),
                    (0, u.jsx)(tw.K, {
                        icon: n0.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: g.dismiss,
                        "aria-label": eh.intl.string(em.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: rm.rf,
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
                                      : (0, u.jsx)(ra.Z, {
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
                                  (0, u.jsx)(rs.f, {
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
                        : (0, u.jsxs)(ru.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: rm.zV,
                                      children: g.targets.map((e) => {
                                          let t = g.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: rm.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(rd.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: rm.Pz,
                                                                children: (0, u.jsx)(tA.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: nw.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                        ? (0, u.jsxs)(ru.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(ro.S, {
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
                className: rf.qr,
                children: [
                    x
                        ? (0, u.jsx)(rc.Q, {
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
                        className: rf.zt,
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
var rp = n(47167),
    rg = n(734057),
    rx = n(994500),
    rv = n(360047);
function rb(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function rj(e) {
    return 0 === e.options.length && null == e.input;
}
function ry(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rw(e, t, n) {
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
function rk(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function rA(e, t, n, l) {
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
let rI = {
    [tr.rbe.GUILD_TEXT]: "text",
    [tr.rbe.GUILD_VOICE]: "voice",
    [tr.rbe.GUILD_CATEGORY]: "category",
    [tr.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [tr.rbe.GUILD_STAGE_VOICE]: "stage",
    [tr.rbe.GUILD_FORUM]: "forum",
    [tr.rbe.GUILD_MEDIA]: "media",
};
function rC(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = rg.A.getChannel(t)?.type) ? void 0 : rI[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = ek.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rS = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rN = {
        channel: [em.default["9+dfPT"], em.default.pGSJqE],
        role: [em.default["2VkCoD"], em.default.c8YlX8],
        user: [em.default.GZIAxl, em.default["4bptbQ"]],
        project: [em.default.twlOb6, em.default.twlOb6],
        server: [em.default.ZWXDeI, em.default.ZWXDeI],
    };
function rE(e, t, n) {
    return "channel" === e && "category" === n
        ? eh.intl.string(t ? em.default.PGwenO : em.default["8sgO6Y"])
        : eh.intl.string(rN[e][+!!t]);
}
var r_ = n(658675),
    rP = n(22231),
    rM = n(900797),
    rR = n(762026),
    rT = n(921853),
    rL = n(377626);
function rD(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: rL.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: rL.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rL.xk,
                      children: (0, u.jsx)(rT.ChevronSmallLeftIcon, { size: "xxs", color: nw.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: rL.WO,
                      children: (0, u.jsx)(le.ChevronSmallRightIcon, { size: "xxs", color: nw.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: rL.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rq = n(900276);
function rO(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: rq.yA,
        children: [
            null != n
                ? (0, u.jsx)(rd.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: rq.Pz,
                      children: (0, u.jsx)(tA.AppsIcon, { size: "xxs", color: nw.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rF(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: rq.wx,
        role: "img",
        "aria-label": (0, rR.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(rO, { name: t, project: l }),
            (0, u.jsx)(rD, { flow: i, play: a }),
            (0, u.jsx)(rO, { name: n, project: r }),
        ],
    });
}
var rG = n(985965),
    r$ = n(831819);
function rU(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: r$.N,
        children: (0, u.jsxs)(ru.B, {
            gap: 4,
            children: [
                (0, u.jsx)(rF, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(rG.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rz = n(155078);
function rB(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rK = [];
function rH(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eh.intl.string(em.default.ZZ641e)
          : eh.intl.string(1 === e.options.length ? em.default["2g3gk9"] : em.default.dkzChE);
}
let rW = {};
function rV(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rX(e, t) {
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
var rY = n(682163),
    rZ = n(300344),
    rJ = n(614733),
    rQ = n(904363),
    r0 = n(950902),
    r1 = n(136722),
    r2 = n(778858),
    r4 = n(808728),
    r3 = n(696451),
    r5 = n(488926),
    r7 = n(426035),
    r8 = n(246338);
let r6 = r1.kg(tr.xBc.VIEW_CHANNEL, tr.xBc.SEND_MESSAGES);
var r9 = n(384017);
function ie(e) {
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
        return rC(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: r9.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(ra.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, u.jsx)(ra.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function it(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, rZ.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: u } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, h.bG)(
                    [te.Ay],
                    () => {
                        let e = t ? te.Ay.getProject(l) : null;
                        return null == e ? null : (0, r7.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || r3.Ay.isMember(r, n) || r2.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, h.bG)(
                    [r4.A, r3.Ay, e6.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = e6.A.getGuild(r)?.safetyAlertsChannelId,
                            l = r4.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, r8.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && r3.Ay.isMember(r, n))
                            return r5.$3({ permission: r6, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? r1.BY;
                        return r1.X8(s, r6) ? null : a;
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
                            u(((e = []), rC("channel", [c.id], () => (0, rp.m1)(c, ek.default, rx.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(ie, {
              ...r,
              guildId: n,
              options: i,
              placeholder: rE("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function il(e) {
    let { guildId: t, ...n } = e,
        l = (0, rQ.A)(t);
    return (0, u.jsx)(ie, { ...n, guildId: t, options: l, placeholder: rE("role", !0 === n.question.multi_select) });
}
function ir(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rJ.A)(t);
    return (0, u.jsx)(ie, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rE("user", !0 === n.question.multi_select),
    });
}
function ii(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = l3(t),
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
    return 0 === i.length ? n : (0, u.jsx)(ie, { ...l, options: i, placeholder: rE("project", !1) });
}
function ia(e) {
    let t = e.target;
    (0, nn.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function is(e) {
    let { fallback: t, ...n } = e,
        l = (0, l4.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rY.Ay, { guild: e, size: rY.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: ia,
              onMouseUp: ia,
              children: (0, u.jsx)(ie, { ...n, options: r, placeholder: rE("server", !1) }),
          });
}
function iu(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, r0.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(ii, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(is, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(it, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(il, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(ir, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var io = n(87221),
    ic = n(771871),
    id = n(26430),
    im = n(750943),
    ih = n(173936),
    ip = n(95477),
    ig = n(490707),
    ix = n(907702);
function iv(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, ig._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(ix.Gt, ix.b6),
              children: [
                  (0, u.jsx)(io.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eh.intl.string(em.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(ix.Gt, { [ix.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: ix.Sl,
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
function ib(e) {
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
        className: d()(ix.Vs, { [ix.Q9]: a, [ix.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(ev.D, {
                className: d()(ix.Up, { [ix.XF]: null != r.image }),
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
                        className: ix.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(iv, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, u.jsx)("span", { className: ix.Gt }),
                            (0, u.jsx)("span", {
                                className: ix.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(r_.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(ic.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: ix.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rz.E)(t) : "")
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
                      className: ix.B4,
                      children: (0, u.jsx)(ex.m, {
                          text: eh.intl.string(em.default.HQEXJM),
                          children: (0, u.jsx)(tw.K, {
                              icon: nj.TrashIcon,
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
                        className: ix.B4,
                        children: (0, u.jsx)(ex.m, {
                            text: eh.intl.string(em.default["4/eeDD"]),
                            children: (0, u.jsx)(tw.K, {
                                icon: id.MaximizeIcon,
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
function ij(e) {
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
                    Promise.all(n.map((e) => (0, na.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, li.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, lh.B)(t, n[l].image.attachment_id),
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
        className: ix.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(ix.fF, "gallery" === m ? ix.nV : ix.nM, { [ix.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  ib,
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
                                    ib,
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
            (0, u.jsx)(iy, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eh.intl.string(/\bicons?\b/i.test(n.question) ? em.default.qU4WN6 : em.default.cbMDDB),
            }),
        ],
    });
}
function iy(e) {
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
        className: ix.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: ix.QJ,
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: im.ImagePlusIcon,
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
                              icon: ih.LinkIcon,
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
                        className: ix.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, l2.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: ix.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: ix.Hs,
                              children: (0, u.jsx)(ip.k, {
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
                              className: ix.gd,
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
                                  (0, u.jsx)(rc.Q, {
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
function iw(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(ev.D, {
        className: d()(r9.uK, { [r9.ue]: l, [r9.h4]: !0 === a }),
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
                ? (0, u.jsx)("span", { className: r9.dy, children: (0, u.jsx)(r_.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: r9.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: r9.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: r9.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: r9.ed,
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
                      className: r9.rM,
                      children: eh.intl.string(em.default.zku6r1),
                  })
                : null,
        ],
    });
}
function ik(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return rB(n)
        ? (0, u.jsx)(ij, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      iw,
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
let iA = [],
    iI = [];
function iC(e) {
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
        f = !0 === n.multi_select ? eh.intl.string(em.default.tE8qbz) : rH(n);
    return (0, u.jsxs)("div", {
        className: d()(r9.Ge, r9.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: r9.aK,
                      children: f,
                  }),
            (0, u.jsx)(ik, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: rX(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rB(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: r9.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: r9.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rP.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(r9.Pu, r9.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: r9.$0,
                      children: (0, u.jsx)(rc.Q, {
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
function iS(e) {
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
                                let l = rb(e, t, n[t.id] ?? []);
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
                                let l = await (0, rv.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let s = (0, h.cf)(
                [te.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, te.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: rW,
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
                                callerHasPreview: null == f || (0, eJ._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, rR.xP)(h?.link_purpose ?? u.purpose),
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
        G = o.useRef(0),
        $ = null == r,
        U = l.questions.length,
        z = Math.min(C, U - 1),
        B = l.questions[z],
        [K, H] = o.useState({ id: B.id, expanded: !1 }),
        W = K.id === B.id && K.expanded,
        [V, X] = o.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        J = rB(B),
        Q = Z ? eh.intl.string(em.default.tE8qbz) : rH(B),
        ee = Z
            ? (m[B.id] ?? iA)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rK),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eh.intl.string(em.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : rV(t[e.id])),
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
                        if (o) return rX(h, f(s));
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
                                    null != l && (0, na.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, na.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rV(e[d])) return e;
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
                                (0, na.gm)(e, t).then(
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
        { text: er, phase: ei } = (0, lt.Q)(B.question),
        ea = er === B.question,
        es = ea && V?.id === B.id && V.truncated;
    o.useLayoutEffect(() => {
        if (null == q || W || !ea) return;
        function e() {
            if (null == q) return;
            let e = q.scrollHeight > q.clientHeight + 1;
            X((t) => (t?.id === B.id && t.truncated === e ? t : { id: B.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(q), () => t.disconnect());
    }, [ea, q, B.id, W]);
    let eu = eh.intl.string(W ? eh.t.iTcuma : eh.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = rk(t, n);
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
                                              let r = rb(e, t, [n]);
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
                                              return (0, rv.Ol)(t, n, l);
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
    let ep = o.useCallback(
            (e) => {
                let t = rw(l, e, z);
                null == t ? eo(e) : ec(t, t < z ? "back" : "forward");
            },
            [l, z, eo, ec],
        ),
        eg = o.useCallback(
            (e) => {
                if ($) return;
                let t = { ...a, [B.id]: e };
                (s(t), ep(t));
            },
            [ep, a, $, B.id],
        ),
        eb = o.useCallback(() => {
            $ || 0 === z || ec(z - 1, "back");
        }, [$, z, ec]),
        ej = z > 0 && !$,
        ey = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [B.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                J ? $ || s((e) => ({ ...e, [B.id]: t })) : eg(t);
            },
            [$, J, B.id, eg],
        ),
        ew = o.useCallback(() => {
            (f((e) => ({ ...e, [B.id]: "" })), eg({ kind: "custom", text: eh.intl.string(em.default.zxSq2q) }));
        }, [B.id, eg]),
        { multiPartFor: ek } = et,
        eA = o.useMemo(() => (Z ? rA(B, ee, Y, ek(B)) : null), [Y, Z, ek, B, ee]),
        eI = g[B.id] ?? iI,
        eC = w(B.id),
        eS = o.useMemo(() => {
            var e, t;
            let n;
            return null != B.input
                ? ((e = B.input),
                  (t = v[B.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: eI,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...eI.map((t) => {
                              let n = "channel" === e && "category" === t.channel_type ? "" : rS[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, eI, B.id, B.input]),
        eN = o.useCallback(
            (e, t) => {
                (x((t) => ({ ...t, [B.id]: e })), j((e) => ({ ...e, [B.id]: t })));
            },
            [B.id],
        ),
        eE = o.useCallback(() => I(!0), []),
        e_ = o.useCallback(() => I(!1), []),
        eP = et.controlsFor(B, $),
        eM = o.useMemo(() => {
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
                        ? rA(B, [t.optionId], Y)
                        : rA(B, [], Y, t)
            );
        }, [a, Y, B]),
        eR = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eS, eA ?? eM, Y),
            [Y, eA, eM, eS],
        ),
        eT = o.useCallback(() => {
            null != eR && eg(eR);
        }, [eR, eg]),
        [eL, eD] = o.useState(!1),
        [eq, eO] = o.useState(!1);
    o.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eD(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eF = o.useCallback(() => {
            null != i && (eO(!0), setTimeout(i, 150));
        }, [i]),
        eG = eR ?? (null == eS && null == eA ? (a[B.id] ?? null) : null),
        e$ = o.useMemo(
            () =>
                null == eG
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == rw(e, r, n) && "" === rk(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eG],
        ),
        eU = null != e$,
        ez = (null != eG || eU) && !$,
        eB = z === U - 1,
        eK = o.useCallback(() => {
            $ || (null != eG ? eg(eG) : null != e$ && (s(e$), ep(e$)));
        }, [ep, $, eG, eg, e$]),
        eH = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, nn.vq)(e.target, HTMLTextAreaElement) ||
                    (0, nn.vq)(e.target, HTMLInputElement) ||
                    ((!(0, nn.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && ez && (e.preventDefault(), eK())));
            },
            [ej, ez, eb, eK],
        ),
        eW =
            J && !0 !== B.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: r9.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: r9.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rP.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(nu.y, {
                              value: Y,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  f((e) => ({ ...e, [B.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eT());
                              },
                              placeholder: eh.intl.string(rj(B) ? em.default.yLN1x6 : em.default["tOC+tn"]),
                              "aria-label": eh.intl.formatToPlainString(em.default["4JeYPB"], { question: B.question }),
                              disabled: $,
                              rows: 1,
                              className: r9.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(r9.$O, { [r9.fI]: eL && !eq, [r9.Oh]: eq }),
        role: "dialog",
        "aria-label": B.question,
        "data-conjure-clarification": l.id,
        "data-state": $ ? "inert" : "open",
        "data-question-expanded": W ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": z,
        tabIndex: -1,
        onKeyDown: eH,
        children: [
            (0, u.jsxs)("div", {
                className: r9.rf,
                style: null == M ? void 0 : { height: M.heading + M.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: r9.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: O,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: W ? void 0 : 5,
                                className: d()(rf.TK, r9.R_, { [r9.TB]: "exit" === ei, [r9.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || W
                                ? (0, u.jsx)("div", {
                                      className: rf.Q7,
                                      children: (0, u.jsx)(ex.m, {
                                          text: eu,
                                          children: (0, u.jsx)(tw.K, {
                                              icon: W ? rM.ChevronSmallUpIcon : n9.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => H({ id: B.id, expanded: !W }),
                                              "aria-label": eu,
                                              "aria-controls": `${B.id}-label`,
                                              "aria-expanded": W,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, u.jsx)(ev.D, {
                                      className: d()(rf.gb, rf.Q7),
                                      onClick: eF,
                                      "aria-label": eh.intl.string(em.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(n0.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: r9.Cg,
                        style: null == M ? void 0 : { insetBlockStart: M.heading },
                        children: (0, u.jsxs)("div", {
                            className: r9.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: F,
                                    className: r9.Ge,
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
                                                  className: r9.aK,
                                                  children: Q,
                                              }),
                                        (0, u.jsx)(ik, {
                                            projectId: n,
                                            question: B,
                                            selected: ee,
                                            disabled: $,
                                            onPick: (e) =>
                                                Z
                                                    ? p((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [B.id]:
                                                                  ((n = t[B.id] ?? iA),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  B.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : ey(e),
                                            own: eP,
                                        }),
                                        null != B.input
                                            ? (0, u.jsx)(iu, {
                                                  projectId: n,
                                                  question: B,
                                                  value: eI,
                                                  disabled: $,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: ry(B) ? null : eW,
                                              })
                                            : null,
                                        null != eC ? (0, u.jsx)(rU, { link: eC, disabled: $ }) : null,
                                        null != B.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: r9.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        ry(B) ? eW : null,
                                        !0 === B.upload
                                            ? (0, u.jsx)("div", {
                                                  className: r9.$0,
                                                  children: (0, u.jsx)(rc.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eh.intl.string(em.default.zxSq2q),
                                                      disabled: $,
                                                      onClick: ew,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == _
                                    ? null
                                    : (0, u.jsx)(
                                          iC,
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
            U > 1 || Z || J || null != B.input || !0 === B.optional || rj(B)
                ? (0, u.jsxs)("div", {
                      className: rf.qr,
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
                              className: rf.zt,
                              children: [
                                  ej
                                      ? (0, u.jsx)(rc.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eh.intl.string(em.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, u.jsx)(b.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eB
                                          ? eh.intl.string(eh.t.geKm7t)
                                          : eh.intl.string(eU ? em.default.ZcrbKz : em.default.w1nRmT),
                                      disabled: !ez,
                                      onClick: eK,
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
var iN = n(782068),
    iE = n(60498);
function i_(e) {
    return new Date(e).toLocaleString(eh.intl.currentLocale, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
var iP = n(346396);
function iM(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = eh.intl.string(eh.t.WAI6xu),
        i = t.action;
    if ("warning" === t.tone || "critical" === t.tone)
        return (0, u.jsx)("div", {
            "data-conjure-copy-bar": t.tone,
            className: iP.lm,
            children: (0, u.jsx)(nQ.w, {
                type: t.tone,
                role: "critical" === t.tone ? "alert" : "status",
                message: t.title,
                action: null != i && n ? { text: i.label, onClick: () => l(i.prompt) } : void 0,
            }),
        });
    let a = null != i || null != t.onDismiss;
    return (0, u.jsxs)("section", {
        "data-conjure-copy-bar": t.tone,
        role: "status",
        "aria-label": t.title,
        className: d()(iP.M0, { [iP.J2]: a }),
        children: [
            (0, u.jsx)("span", {
                className: iP.Kk,
                children: (function (e) {
                    switch (e) {
                        case "positive":
                            return (0, u.jsx)(g.RefreshIcon, {
                                size: "md",
                                color: nw.A.colors.ICON_FEEDBACK_POSITIVE,
                                "aria-hidden": !0,
                            });
                        case "info":
                            return (0, u.jsx)(g.RefreshIcon, {
                                size: "md",
                                color: nw.A.colors.ICON_FEEDBACK_INFO,
                                "aria-hidden": !0,
                            });
                        default:
                            return (0, u.jsx)(g.RefreshIcon, {
                                size: "md",
                                color: nw.A.colors.ICON_SUBTLE,
                                "aria-hidden": !0,
                            });
                    }
                })(t.tone),
            }),
            (0, u.jsxs)("div", {
                className: iP.Pf,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "positive" === t.tone ? "text-feedback-positive" : "text-default",
                        children: t.title,
                    }),
                    null == t.subtitle
                        ? null
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: t.subtitle,
                          }),
                ],
            }),
            a
                ? (0, u.jsxs)("div", {
                      className: iP.o1,
                      children: [
                          null == i
                              ? null
                              : (0, u.jsx)(b.$, {
                                    variant: i.emphasis,
                                    size: "sm",
                                    text: i.label,
                                    disabled: !n,
                                    onClick: () => l(i.prompt),
                                }),
                          null == t.onDismiss
                              ? null
                              : (0, u.jsx)(ex.m, {
                                    text: r,
                                    asContainer: !0,
                                    children: (0, u.jsx)(tw.K, {
                                        "aria-label": r,
                                        icon: n0.XSmallIcon,
                                        variant: "icon-only",
                                        size: "sm",
                                        onClick: t.onDismiss,
                                    }),
                                }),
                      ],
                  })
                : null,
        ],
    });
}
let iR = !1;
var iT = n(557744),
    iL = n(223347),
    iD = n(611599);
n(205816);
var iq = n(155718),
    iO = n(886094);
function iF(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iG = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function i$(e) {
    let t = Object.hasOwn(iG, e) ? iG[e] : e;
    return Object.hasOwn(tr.xBc, t) ? tr.xBc[t] : null;
}
function iU(e) {
    return e.type === iq.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iq.kc.USER || e.type === iq.kc.MESSAGE
          ? ""
          : "/";
}
let iz = new iD.Vy("allowConjurePlanPermissions"),
    iB = new Map();
async function iK(e, t) {
    if (iB.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = te.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, tt.Qq)(te.Ay.getIntegrationStatus(e)))
            try {
                await (0, tz.U1)(e);
            } catch (e) {
                iz.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = te.Ay.getProject(e),
                r = l?.guild_id == null ? null : e6.A.getGuild(l.guild_id),
                i = te.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, tt.Qq)(i)) return null;
            let a = r1.WQ(r1.iu(i?.approved_bot_permissions ?? "0"), r1.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = i$(t);
                    return null == n || r1.aI(n, tr.xBc.ADMINISTRATOR) || r1.X8(a, n) ? e : r1.WQ(e, n);
                }, r1.BY);
            return r1.aI(s, r1.BY) ? null : (0, r7.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tz.rj)(e, l);
            } catch (e) {
                iz.warn("Could not allow the plan permissions", e);
            }
    })();
    iB.set(e, n);
    try {
        return (await n, !0);
    } finally {
        iB.get(e) === n && iB.delete(e);
    }
}
function iH(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, n3.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var iW = n(890698),
    iV = n(27232),
    iX = n(505930);
let iY = [1, 2, 3, 4, 5];
n(786986);
var iZ = n(693654);
function iJ(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: iZ.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, iW.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: iZ.uf,
                children: iY.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? iV.StarIcon : iX.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: iZ.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: iZ.hF,
                                    "aria-label": (0, iW.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(iZ.d4, { [iZ.cO]: i }),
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
function iQ(e) {
    let { pending: t } = e,
        n = (0, iW.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: iZ.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: iZ.X8,
                children: (0, u.jsx)(ex.m, {
                    text: eh.intl.string(eh.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(tw.K, {
                        "aria-label": eh.intl.string(eh.t.WAI6xu),
                        icon: n0.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(ru.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(ru.B, {
                        gap: 4,
                        className: iZ.wx,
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
                    (0, u.jsxs)(ru.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    iJ,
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
                    (0, u.jsx)(rs.f, {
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
                    (0, u.jsx)(ru.B, {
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
var i0 = n(894443),
    i1 = n(525530);
function i2(e, t) {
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
        if (0 === u.length || !(0, n3.BL)(s)) continue;
        let o = a;
        for (let e of (o && null == n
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
function i4(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var i3 = n(442331),
    i5 = n(513425);
function i7(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eh.intl.string(em.default.F2yVHg) };
}
var i8 = n(512976),
    i6 = n(661095);
let i9 = new Set(),
    ae = new Set();
function at(e) {
    return (
        ae.add(e),
        () => {
            ae.delete(e);
        }
    );
}
function an(e) {
    if (!i9.has(e)) for (let t of ((i9 = new Set([...i9, e])), ae)) t();
}
function al() {
    return o.useSyncExternalStore(at, () => i9);
}
function ar(e) {
    if ("assistant" !== e.role) return null;
    let t = i7(e.projectEvent);
    return null != t ? t : (0, n3.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ai(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? ar(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function aa(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eh.intl.string(em.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != ar(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let as = [];
function au(e, t, n) {
    let l = al(),
        r = (0, h.bG)([i5.A], () => null != n && aa(n, i5.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, h.bG)([i5.A], () => null != n && ai(i5.A.getMessages(e)).has(n), [e, n]),
        summary: (0, h.yK)(
            [i3.A, rg.A],
            () => {
                var n;
                let l = i3.A.getSettings(e);
                return null == t || null == l
                    ? as
                    : ((n = (e) => rg.A.getChannel(e)?.name ?? null),
                      (0, i8.f8)(t, l).flatMap((e) => {
                          let t = (0, i8.Fk)(e, l);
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
                                                      })(t.def, (0, i6.MQ)(l, t.def), n),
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
function ao(e, t) {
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
    let { request: n, askId: l, saved: r, superseded: i } = e;
    return {
        status: !(function (e, t, n) {
            if (!n || null == t) return !1;
            let l = (0, i8.f8)(e, t);
            return l.length > 0 && 0 === (0, i8.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, i8.xn)(n, t),
        needed: (0, i8.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let ac = new Set();
function ad(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, nl.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, t3.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => an(i) : void 0,
    });
}
var af = n(694264);
function am(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => ad(t, n.form), [n, t]),
        i = eh.intl.string(em.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: af.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: af.P,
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
            (0, u.jsx)(ex.m, {
                text: eh.intl.string(em.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(tw.K, {
                    "aria-label": eh.intl.string(em.default["920tul"]),
                    icon: n0.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var ah = n(975571),
    ap = n(427123);
let ag = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
function ax(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var av = n(874421),
    ab = n(932111),
    aj = n(940874);
function ay(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aj.tp)(e, t.id, n);
}
var aw = n(404373),
    ak = n(89222);
function aA(e) {
    return "" !== ak.A.getDraft(e).trim();
}
var aI = n(29080);
function aC(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, n4.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, n4.Lf)(r) }),
    };
}
var aS = n(62617);
function aN(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aE(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function a_(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aP(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aM(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aR(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aT(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aL(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aD(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function aq(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, aS.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, aS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((aN.asset = { kind: "illocon", width: 64, height: 64 }),
    (aE.asset = { kind: "illocon", width: 64, height: 64 }),
    (a_.asset = { kind: "illocon", width: 64, height: 64 }),
    (aP.asset = { kind: "illocon", width: 64, height: 64 }),
    (aM.asset = { kind: "illocon", width: 64, height: 64 }),
    (aR.asset = { kind: "illocon", width: 64, height: 64 }),
    (aT.asset = { kind: "illocon", width: 64, height: 64 }),
    (aL.asset = { kind: "illocon", width: 64, height: 64 }),
    (aD.asset = { kind: "illocon", width: 64, height: 64 }),
    (aq.asset = { kind: "illocon", width: 64, height: 64 }));
var aO = n(182368);
let aF = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aG = {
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
    a$ = {
        snail: { Illocon: aN, tint: "var(--illo-yellow-40)" },
        goat: { Illocon: aE, tint: "var(--illo-orange-40)" },
        frog: { Illocon: a_, tint: "var(--illo-green-40)" },
        bunny: { Illocon: aP, tint: "var(--illo-pink-40)" },
        cat: { Illocon: aM, tint: "var(--illo-pink-40)" },
        caterpillar: { Illocon: aR, tint: "var(--illo-green-40)" },
        butterfly: { Illocon: aT, tint: "var(--illo-purple-40)" },
        dog: { Illocon: aL, tint: "var(--illo-yellow-40)" },
        spider: { Illocon: aD, tint: "var(--illo-orange-40)" },
        bee: { Illocon: aq, tint: "var(--illo-yellow-40)" },
        bot: { Illocon: aO.u, tint: "var(--illo-purple-40)" },
    };
function aU(e) {
    return { ...a$[e], name: eh.intl.string(aG[e]()) };
}
function az(e) {
    return aF.includes(e) ? aU(e) : void 0;
}
function aB(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aF.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aF[(t + n) % aF.length]);
            }),
            l
        );
    })(e))
        t.set(n, aU(l));
    return t;
}
function aK(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eh.intl.string(em.default.KcFvbo);
}
function aH(e) {
    let t = (0, n4.SY)(e.steps);
    return null != t ? (0, n4.WQ)(t) : aK(e.task);
}
function aW(e) {
    let t = aB(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? az(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aK(e.task),
                      todoId: e.task.todoId,
                      line: aH(e),
                  },
              ];
    });
}
function aV(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        o = "running" === s.status,
        c = (0, n4.SY)(n.steps),
        d = o
            ? aH(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aK(e));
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
                                  duration: (0, n6.MB)(e.durationMs),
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
                                    className: ln.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(lM, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: ln.iq,
                                      children: (0, u.jsx)(l_, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(ll, {
        glyph: (0, u.jsx)(n7.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: aK(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: ln.nC,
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
var aX = n(998445),
    aY = n(643210),
    aZ = n(648127),
    aJ = n(372795),
    aQ = n(163897);
let a0 = "conjure-browser-viewer";
function a1(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, h.yK)(
            [aY.A],
            () =>
                n.flatMap((e) => {
                    let n = aY.A.getTab(t, e);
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
        className: aQ.kR,
        "aria-label": eh.intl.string(em.default.Uvkr1G),
        children: l.map((e) =>
            (0, u.jsx)("li", { children: (0, u.jsx)(a2, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function a2(e) {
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
        s = (0, nl.Ry)(a0),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, aZ.i)(l.session);
    return (0, u.jsxs)(ev.D, {
        innerRef: i,
        className: d()(aQ.Nr, h && aQ.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, nl.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, u.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: a0 },
                )
            );
        },
        "aria-label": eh.intl.formatToPlainString(em.default.G3a822, { title: p }),
        children: [
            (0, u.jsxs)("div", {
                className: aQ.Gt,
                children: [
                    (0, u.jsx)(aJ.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: aQ.Ji,
                        "aria-label": eh.intl.formatToPlainString(em.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, u.jsx)("div", {
                              className: aQ.qf,
                              children: (0, u.jsx)(aX.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, u.jsx)("div", {
                              className: aQ.HS,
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
                className: aQ.pG,
                children: [
                    (0, u.jsx)("span", { className: d()(aQ.W9, h && aQ.oM) }),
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
var a4 = n(268409);
let a3 = new WeakMap(),
    a5 = new WeakMap();
function a7(e) {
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
            [i5.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = a3.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = a5.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), a5.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (a3.set(e, n), n);
                })(i5.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, u.jsx)("li", { className: a4.h, children: (0, u.jsx)(a1, { projectId: t, sessionIds: a }) });
}
var a8 = n(765178),
    a6 = n(413334);
function a9(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: i,
            actions: a,
            ownerOnly: s,
            error: c,
        } = (function (e, t, n, l) {
            let r = (0, h.bG)(
                    [te.Ay],
                    () => {
                        let t = te.Ay.getProject(e);
                        return null != t && (0, te.PV)(t);
                    },
                    [e],
                ),
                i = (0, h.bG)([te.Ay], () => te.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, h.bG)(
                    [i5.A],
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
                        })(i5.A.getMessages(e), t, i),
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
                            await (0, tz.r)(e);
                        } catch {
                            ((d.current = !1), m(!1));
                            let e = eh.intl.string(em.default["xSbZZ/"]);
                            (g(e), a8.O.announce(e, "assertive"));
                            return;
                        }
                        (m(!1),
                            u("allowed"),
                            a8.O.announce(eh.intl.string(em.default["3uwqln"]), "polite"),
                            l(eh.intl.string(em.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        a8.O.announce(eh.intl.string(em.default["7xEld5"]), "polite"),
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
        (0, u.jsx)(lG, {
            title: eh.intl.string(em.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: a6.r,
                children: (0, u.jsxs)(ru.B, {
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
                            ? (0, u.jsxs)(ru.B, {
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
var se = n(469393);
function st(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eB.lG)(t.authored_at);
    return (0, u.jsx)(lG, {
        title: eh.intl.string(em.default["t+b0rz"]),
        children: (0, u.jsxs)("div", {
            className: se.r,
            children: [
                (0, u.jsxs)("div", {
                    className: se.z,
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
var sn = n(288610),
    sl = n(493490),
    sr = n(17742);
let si = [];
function sa(e) {
    let t = (0, h.bG)([sl.A], () => (null != e ? sl.A.getCaptures(e) : si)),
        n = (0, h.bG)([sl.A], () => (null != e ? sl.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, sr._F)(e, n);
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
var ss = n(714917),
    su = n(970211);
function so(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, h.bG)([ss.A], () => (null != e ? ss.A.getBackground(e) : null)),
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
                                r = await (0, ly.Mg)(e, l);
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
        a = sa(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: su.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(su.LO, { [su.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
function sc(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let sd = ["command", "user_command", "message_command", "message"],
    sf = new Set([iq.kc.CHAT, iq.kc.USER, iq.kc.MESSAGE]);
function sm(e) {
    return e.type ?? iq.kc.CHAT;
}
function sh(e) {
    return sf.has(sm(e));
}
function sp(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function sg(e, t) {
    let n = sd.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !sp(e)), ...n.filter(sp)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || sp(r) || l.push(r);
    }
    return sd.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function sx(e, t, n) {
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
    let s = e.commands.filter(sh).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (sm(e)) {
                    case iq.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iq.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(sp),
        o = i.length > 0 ? sg([...i, ...u], !0) : sg("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var sv = n(595198),
    sb = n.n(sv);
let sj = {
        [eJ.q7.APP_CHANNEL]: em.default["3/aHX6"],
        [eJ.q7.VOICE_CHANNEL]: em.default["3/aHX6"],
        [eJ.q7.ACTIVITY]: em.default["3/aHX6"],
        [eJ.q7.OVERLAY]: em.default["rPpf5/"],
        [eJ.q7.PROFILE_WIDGET]: null,
        [eJ.q7.AUTOMOD]: null,
        [eJ.q7.BOT]: null,
        [eJ.q7.APPLICATION_COMMANDS]: null,
    },
    sy = [eJ.q7.ACTIVITY, eJ.q7.APP_CHANNEL, eJ.q7.VOICE_CHANNEL, eJ.q7.OVERLAY];
function sw(e) {
    return sy.find((t) => sc(e, t)) ?? null;
}
let sk = 1920 / 1018;
function sA(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let sI = sA(24, 1018),
    sC = sA(24, 1920);
function sS(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var sN = n(90947),
    sE = (((a = {}).IMAGE = "image"), a),
    s_ = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    sP = n(142288),
    sM = n(773669);
let sR = [],
    sT = {},
    sL = {};
function sD(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sq(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sE.IMAGE,
        visibility: s_.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var sO = n(127258),
    sF = n(803306),
    sG = n(587895),
    s$ = n(432005),
    sU = n(963852),
    sz = n(95701),
    sB = n(619019);
let sK = new sz.nA({ id: "1337", guild_id: "1337", type: tr.rbe.GUILD_TEXT, name: "preview" });
function sH(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, h.bG)([ek.default], () => ek.default.getUser(e), [e]);
    return (
        o.useEffect(() => {
            r && i?.username !== t && (0, sF.nj)(new sB.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let sW = /^@\S+/,
    sV = /\s*\(Preview\)$/i,
    sX = /^[\p{L}\p{N}\p{M}_-]/u;
var sY = n(775602);
let sZ = [em.default["3eTjcV"], em.default.l3j5nS];
var sJ = n(486020),
    sQ = n(46054),
    s0 = n(200700);
let s1 = {
        alert: { label: () => eh.intl.string(em.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eh.intl.string(em.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eh.intl.string(em.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eh.intl.string(em.default.RGzFNK), blockedStyle: !1 },
    },
    s2 = {
        blocked: { label: () => eh.intl.string(em.default.YdnZ8q), tone: "red" },
        alert: { label: () => eh.intl.string(em.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eh.intl.string(em.default.RGzFNK), tone: "green" },
    },
    s4 = ["blocked", "alert", "allowed"],
    s3 = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function s5(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eh.intl.formatToPlainString(eh.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, s0.getFriendlyDurationString)(n))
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
var s7 = n(984097),
    s8 = n(13673);
let s6 = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function s9(e) {
    let { example: t } = e,
        n = s5(t);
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
let ue = ["glazedgamer", "sprinkles", "donutking"];
function ut(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = s1[n.outcome];
    return (0, u.jsxs)("li", {
        className: d()(s7.nM, { [d()(s7.HV, s8.DX)]: a }),
        children: [
            (0, u.jsx)(tp.A, { children: `${i()}: ` }),
            (0, u.jsx)("span", {
                className: s7.my,
                children: (0, u.jsx)(eb.eu, {
                    src: (0, sJ.AE)(void 0, void 0),
                    size: eg._3.SIZE_24,
                    "aria-label": eh.intl.string(em.default["1yI0xV"]),
                }),
            }),
            (0, u.jsxs)("div", {
                className: s7.fw,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), sQ.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, u.jsx)(s9, { example: n }) : null,
                ],
            }),
        ],
    });
}
function un(e) {
    let { group: t, firstIndex: n } = e,
        l = o.useId(),
        r = s2[t.section],
        i = new Set(t.examples.map(s5)),
        a = 1 === i.size ? t.examples.map(s5)[0] : null;
    return (0, u.jsxs)("div", {
        className: s7.UO,
        children: [
            (0, u.jsxs)("div", {
                className: s7.RZ,
                children: [
                    (0, u.jsx)(k.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: s6[r.tone],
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
                                      className: s7.IQ,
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
                className: s7.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, u.jsx)(ut, { example: e, username: ue[(n + t) % ue.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function ul(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            s4
                .map((e) => ({ section: e, examples: t.filter((t) => s3[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, u.jsxs)("div", {
        className: s7.Nr,
        children: [
            "" !== r
                ? (0, u.jsx)("div", {
                      className: s7.hk,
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
                    un,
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
var ur = n(276293),
    ui = n(460905),
    ua = n(110384),
    us = n(365199),
    uu = n(633018),
    uo = n(763754),
    uc = n(267508),
    ud = n(20851),
    uf = n(692508),
    um = n(798819);
function uh(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, u.jsxs)("div", {
        className: d()(um.item, um.labelContainer, um.colorDefault, {
            [um.focused]: !0 === t.highlighted,
            [um.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, u.jsx)("div", {
                      className: um.iconContainerLeft,
                      children: (0, u.jsx)(n, { color: "currentColor", className: um.icon }),
                  })
                : null,
            (0, u.jsx)("div", { className: d()(um.label, uf.Gy), children: t.label }),
            null != l
                ? (0, u.jsx)("div", {
                      className: um.iconContainer,
                      children: (0, u.jsx)(l, { color: "currentColor", className: um.icon }),
                  })
                : null,
        ],
    });
}
function up(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = o.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, u.jsx)("img", { src: l, alt: "", className: d()(t, uf.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eh.intl.string(eh.t["5IEsGx"]), icon: ua.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eh.intl.string(eh.t.LYju5J), muted: !0 };
    return (0, u.jsx)("div", {
        className: d()(um.menu, uf.MK),
        "aria-hidden": !0,
        children: (0, u.jsxs)("div", {
            className: um.scroller,
            children: [
                (0, u.jsx)(uh, { item: i }),
                (0, u.jsx)("div", { className: um.separator }),
                (0, u.jsx)(uh, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function ug() {}
function ux(e) {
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
        } = ((t = (0, h.bG)([ek.default], () => ek.default.getCurrentUser())),
        (n = (0, h.bG)([te.Ay], () => te.Ay.getProject(g))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, h.bG)([sG.A], () => sG.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eh.intl.string(em.default.JEYq8M)),
        (a = (0, h.bG)([ek.default], () => (null != l ? ek.default.getUser(l) : void 0), [l])),
        (c = sH("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (m = sH("31338", eh.intl.string(em.default["9iAOsw"]), { discriminator: "0003" })),
        (p = sH("31339", (0, ew.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, s$.rh)({
                                          ...(0, sU.Ay)({
                                              channelId: sK.id,
                                              content: e,
                                              author: t,
                                              type: l ?? tr.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: tr.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: sO.G.APPLICATION_COMMAND,
                                                        user: (0, sU.Vi)(s),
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
                                              messageType: tr.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: tr.lAJ.CONTEXT_MENU_COMMAND,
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
                                                  for (let e of [t.username, t.username.replace(sV, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!sX.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(sW, `<@${t.id}>`);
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
    let y = sK.name;
    return (0, u.jsxs)("div", {
        className: uf.Ix,
        children: [
            (0, u.jsxs)("div", {
                className: uf.ZO,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(ur.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, u.jsx)("ol", {
                className: d()(uf.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, u.jsxs)(
                        "li",
                        {
                            className: null != r ? uf.Rz : void 0,
                            children: [
                                (0, u.jsx)(ud.A, {
                                    message: n,
                                    channel: sK,
                                    author: (0, uo.FT)(n.author, sK),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, u.jsx)(uc.A, { message: n, channel: sK }) : void 0,
                                    usernameClassName: r?.target === "user" ? uf.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, u.jsx)("div", {
                                          className: uf.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, u.jsxs)(ld.Ay, {
                                              children: [
                                                  (0, u.jsx)(ld.qv, {
                                                      label: eh.intl.string(eh.t.lfIHs4),
                                                      icon: ui.ReactionIcon,
                                                      onClick: ug,
                                                  }),
                                                  (0, u.jsx)(ld.qv, {
                                                      label: eh.intl.string(eh.t["5IEsGx"]),
                                                      icon: ua.ArrowAngleLeftUpIcon,
                                                      onClick: ug,
                                                  }),
                                                  (0, u.jsx)(ld.qv, {
                                                      label: eh.intl.string(eh.t["UKOtz+"]),
                                                      icon: us.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: ug,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, u.jsx)("div", {
                                          className: "user" === r.target ? uf.ET : uf.je,
                                          inert: !0,
                                          children: (0, u.jsx)(up, {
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
                className: uf.DA,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(uu.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var uv = n(332173);
function ub(e) {
    let { name: t } = e;
    return (0, u.jsxs)(uv.A, { children: ["/", t] });
}
function uj(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(sb());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(ub, { name: e.name }, e.start) : e.text));
}
n(827669);
var uy = n(757789),
    uw = n(26137),
    uk = n(231483),
    uA = n(558393);
let uI = { frame: em.default.Z2bt4u, bot: em.default.EbvC13, commands: em.default.EbvC13, automod: em.default.tiMvei },
    uC = {
        user_widget: { server: em.default.VlI3et, personal: em.default.njJ4YL },
        overlay_widget: { server: em.default.nUcjJ1, personal: em.default.RDpKqP },
    };
function uS(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var uN = n(573634);
let uE = {
    frame: tN.GameControllerIcon,
    overlay_widget: uy.WindowTopIcon,
    user_widget: uw.UserCircleIcon,
    bot: tE.RobotIcon,
    commands: tE.RobotIcon,
    automod: uk.ShieldIcon,
};
function u_(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(uN.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uP(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: uN.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: uN.jw,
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
function uM(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: uN.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(uN.Vo, uN.G),
                children: (0, u.jsx)(tA.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: uN.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function uR(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: uN.wZ,
        children: t.map((e, t) => {
            let n = iU(e),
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
                                ? (0, u.jsx)(ub, { name: e.name })
                                : (0, u.jsx)(uv.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function uT(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: uN.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: uN.Aw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, u.jsx)(uj, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function uL(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uS(t) ? tA.AppsIcon : uE[t.kind],
        o = (function (e, t) {
            if (uS(e)) return eh.intl.string(em.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = uC[e.kind];
                return eh.intl.string(t ? n.server : n.personal);
            }
            return eh.intl.string(uI[e.kind]);
        })(t, n),
        c = n && t.kind in uC ? eh.intl.string(em.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: uN.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: uN.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: uN.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: uN.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(uj, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(uT, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: uN.PG, children: i }) : null,
        ],
    });
}
function uD(e) {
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
                                let n = t.map(sb()).join("|");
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
        className: uN.aN,
        children: [
            (0, u.jsxs)("div", {
                className: uN.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: uN.yF, role: "separator" }),
                            (0, u.jsx)(uL, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? uA.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: em.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = i$(e)) ? (0, iO.A)(t, r) : iF(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: em.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iF,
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
                                                      u_,
                                                      { caption: n, children: (0, u.jsx)(uP, { labels: l }) },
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
                                                        if (t.surfaces.includes(eJ.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: e5(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eJ.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eJ.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, u.jsx)(
                                                                u_,
                                                                {
                                                                    className: uN.Iw,
                                                                    caption: eh.intl.formatToPlainString(
                                                                        em.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: uN.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                uM,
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
                                                                    u_,
                                                                    {
                                                                        caption: eh.intl.string(em.default.MY6UGJ),
                                                                        children: (0, u.jsx)(uP, { labels: r }),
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
                                                              u_,
                                                              {
                                                                  caption: eh.intl.string(eh.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(uR, { commands: e.commands }),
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
var uq = n(633075),
    uO = n(268925),
    uF = n(27399);
function uG(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()),
        r = o.useMemo(() => new uq.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: uF.H,
              children: (0, u.jsx)(uO.A, {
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
var u$ = n(443863);
function uU(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: sA(i.width * t, 1920), height: sA(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(so, { projectId: n }),
            (0, u.jsx)("div", {
                className: u$.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": sI,
                    "--custom-conjure-plan-overlay-widget-end": sC,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: u$.M7, onError: a }),
            }),
        ],
    });
}
function uz(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, na.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, li.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, lh.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function uB(e) {
    return new Promise((t) => setTimeout(t, e));
}
function uK(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await uB(50);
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
            className: d()(u$.nj, u$.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(sk) },
            children: (0, u.jsx)(uU, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function uH(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ig._)(t, r);
    return a
        ? null
        : (0, u.jsx)(ev.D, {
              className: u$.xX,
              onClick: () => uz(t, [{ id: r, alt: l }], 0),
              "aria-label": eh.intl.string(em.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: u$.sN, onError: s }),
          });
}
function uW(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ig._)(t, r),
        [c, f] = o.useState(!1),
        [m, p] = o.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, h.bG)([sY.Ay], () => sY.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % sZ.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: sZ.map((e) => eh.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || m }),
        b = eh.intl.string(em.default.mjryK4),
        j = eh.intl.string(em.default["rPpf5/"]),
        { generateImage: y } = (0, sn.R)({
            renderComponent: (e) =>
                null == i ? null : (0, u.jsx)(uK, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: u$.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, u.jsx)(ev.D, {
                      className: d()(u$.xX, u$.nj, { [u$.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(sk) },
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
                                  t = await (0, na.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), uB(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, li.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, lh.B)(n, l) },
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
                                ? (0, u.jsx)("img", { src: i, alt: b, className: u$.Ac, onError: s })
                                : (0, u.jsx)(uU, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: u$._4,
                      role: "group",
                      "aria-label": eh.intl.string(em.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              ev.D,
                              {
                                  className: d()(u$.c, { [u$.Cw]: g === t }),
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
function uV(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, ig._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(ev.D, {
                  className: u$.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: u$.rA, onError: s }),
              }),
          });
}
function uX(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eh.intl.formatToPlainString(em.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: u$.Op,
              children: (0, u.jsxs)("div", {
                  className: u$.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eh.intl.string(em.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: u$.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(uV, { projectId: t, id: r, alt: i, onOpen: () => uz(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function uY(e) {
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
            ((n = sc(g, eJ.q7.APPLICATION_COMMANDS)),
            (l =
                sc(g, eJ.q7.BOT) || n
                    ? null != g.bot
                        ? g.bot.interaction
                        : n && g.commands.some(sh)
                          ? "commands"
                          : null
                    : null),
            (r = o.useMemo(
                () =>
                    null == l
                        ? []
                        : sx(g, l, {
                              message: eh.intl.string(em.default.J7qggf),
                              reply: eh.intl.string(em.default.nqYtiy),
                              event: eh.intl.string(em.default["05lU9W"]),
                          }),
                [g, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sL } = t,
                r = (0, h.bG)([sM.default], () => sM.default.locale),
                i = (0, h.bG)([te.Ay], () => {
                    let t = te.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(sT);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, na.PK)(e, l.id).then(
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
                                                          ...sD(n),
                                                          ...(null != n.fallback ? { fallback: sD(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = sN.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return (0, sP.n7)(a)
                                      ? {
                                            locale: l,
                                            surfaceConfigs: a,
                                            isLoading: !1,
                                            hasIdentity: !0,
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
                                                                    type: sN.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: sN.oG.NUMBER, value: i })
                                                                : (r[e] = { type: sN.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(sq),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: sR,
                                            },
                                        }
                                      : null;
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
                        .filter((e) => "/" === iU(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = sw(g))
                    ? null
                    : (g.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (s = g.design_image) && s.id !== sS(g)?.id ? s : null),
            (d = sS(g)),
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
                    null != d && null != m ? { experienceId: m, design: d, size: e0(g.overlay_widget ?? null) } : null,
            }),
        T = o.useMemo(
            () =>
                g.commands.some(sh)
                    ? sx({ ...g, bot: void 0 }, "commands", {
                          message: eh.intl.string(em.default.J7qggf),
                          reply: eh.intl.string(em.default.nqYtiy),
                          event: eh.intl.string(em.default["05lU9W"]),
                      })
                    : [],
            [g],
        ),
        L = (0, h.bG)([te.Ay], () => te.Ay.getProject(p)?.name, [p]),
        D = (0, h.bG)([te.Ay], () => te.Ay.getProject(p)?.install_scope === "guild", [p]),
        q = (0, h.bG)(
            [te.Ay, e6.A],
            () => {
                let e = te.Ay.getProject(p)?.guild_id;
                return null != e ? (e6.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        O =
            E && null != x
                ? eh.intl.formatToPlainString(em.default.YZ3qJs, { version: x.version })
                : eh.intl.string(em.default["3b6e7o"]),
        F = E ? (0, u.jsx)(lU, { children: eh.intl.string(em.default.hF2c41) }) : null;
    return (0, u.jsxs)(lz, {
        title: O,
        meta: F,
        superseded: E,
        bodyClassName: u$.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: u$.Qs,
                children: (0, u.jsx)(uD, {
                    appName: L ?? g.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: q,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(uj, { text: g.summary, commandNames: M }),
                            }),
                            (0, u.jsx)(uX, { projectId: p, proposal: g }),
                            "" !== P
                                ? (0, u.jsxs)("section", {
                                      className: u$.uW,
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
                                              children: (0, u.jsx)(uj, { text: P, commandNames: M }),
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
                                            ? (0, u.jsx)(uH, {
                                                  projectId: p,
                                                  design: R.ui.design,
                                                  alt: eh.intl.string(
                                                      null == (t = sw(g)) ? em.default["3/aHX6"] : sj[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, u.jsx)(uW, {
                                                  projectId: p,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, u.jsx)(uG, { ...N }) : null;
                            case "automod":
                                return null != g.automod && g.automod.examples.length > 0
                                    ? (0, u.jsx)(ul, { automod: g.automod })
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
                                        (r = l.some((e) => "command" === e.kind || sp(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, u.jsx)(ux, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: M,
                }),
            }),
            null == v || E
                ? null
                : (0, u.jsxs)("div", {
                      className: u$.qr,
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
                                          let e = await iK(p, g),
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
function uZ(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function uJ(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && uZ(t, e.status);
}
let uQ = new WeakMap();
var u0 = n(752605);
function u1(e) {
    let { projectId: t, publish: n } = e,
        l = (0, u0.A)(t, n);
    return (0, u.jsx)(b.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function u2(e) {
    let { projectId: t, cta: n } = e,
        l = (0, tn.Ay)(t);
    return null != l && uJ(l, n)
        ? (0, u.jsxs)(ru.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(u1, { projectId: t, publish: l }),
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
var u4 = n(303345),
    u3 = n(416473),
    u5 = n(289830);
function u7(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, h.bG)(
                    [te.Ay],
                    () => {
                        let t = te.Ay.getProject(e);
                        return null != t && (0, te.jf)(t);
                    },
                    [e],
                ),
                [r, i] = o.useState("idle"),
                [a, s] = o.useState(null),
                u = o.useCallback(async () => {
                    (i("sending"), s(null));
                    try {
                        (await (0, u3.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof u4.A ? e.message : eh.intl.string(em.default.EXceox)), i("error"));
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
    return (0, u.jsx)(lG, {
        title: eh.intl.string(em.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: u5.r,
            children: [
                (0, u.jsxs)("div", {
                    className: u5.z,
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
var u8 = n(989271);
function u6(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(ev.D, {
        className: d()(u8.nM, { [u8.f1]: i, [u8.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eh.intl.formatToPlainString(em.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: u8.jo,
                children: [
                    n
                        ? (0, u.jsx)(lo.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: u8.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: u8.G9,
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
function u9(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(lG, {
        title: eh.intl.string(em.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                u6,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var oe = n(313537),
    ot = n(125372);
let on = {
        add_to_server: em.default["7SD3ul"],
        remove_from_server: em.default.ErhKil,
        change_server: em.default["1E5/ay"],
    },
    ol = {
        add_to_server: em.default["Wy+mGW"],
        remove_from_server: em.default.vUWHZe,
        change_server: em.default.MfnSEe,
    };
var or = n(404938),
    oi = n(905399),
    oa = n(733791),
    os = n(680032),
    ou = n(624048),
    oo = n(947275),
    oc = n(127062),
    od = n(280645),
    of = n(177953),
    om = n(950305),
    oh = n(152367),
    op = n(664121),
    og = n(32924);
let ox = {
    bots: tE.RobotIcon,
    channels: tA.AppsIcon,
    test_app: oc.BeakerIcon,
    profile_widget: od.IdCardIcon,
    overlay: tN.GameControllerIcon,
    automod: uk.ShieldIcon,
    collaboration: of.GroupIcon,
    only_you: om.UserIcon,
    location: oh.MagicWandIcon,
    server: op.ServerIcon,
    settings: v.SettingsIcon,
};
function ov(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(ru.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eh.intl.string(em.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: og.aP,
                children: t.map((e) => {
                    let t = ox[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: og.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: og.Kk,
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
function ob(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, tz.GO)(e.id), [e.id]);
            let i = (0, oa.Bs)(e.id),
                a = (0, h.bG)(
                    [te.Ay, tY.A],
                    () => {
                        let t = tY.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                te.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                p = o.useMemo(() => (0, os.wJ)(e, c, d), [e, c, d]),
                g = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, ou.u6)(e.id));
                    try {
                        await (0, tz.kY)(e.id);
                    } catch {
                        return ((0, ou.MX)(e.id), r(eh.intl.string(em.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, oo.Ay)(e, "removed"));
                    let t = te.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eh.intl.formatToPlainString(t ? em.default.tOu7uv : em.default.TWYUzf, { app: m });
                }, [m, a, i, e]);
            return {
                appName: m,
                rows: p,
                destructive: f,
                keptChannels: null == c ? null : (0, oa.Mi)(c),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(or.a, {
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
                    null != e && ((0, p.P0)({ text: e, variant: "success" }), (0, nl.s7)(), (0, oi.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(ru.B, {
            gap: 12,
            children: [
                (0, u.jsx)(ov, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var oj = n(691885);
function oy(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, ot.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        h = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rY.Ay, { guild: e, size: rY.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(or.a, {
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
                    let n = te.Ay.getProject(t);
                    ((0, p.P0)({ text: e, variant: "success" }), (0, nl.s7)(), null != n && (0, oi.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(ru.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(oj.l, {
                          label: eh.intl.string(em.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(ov, { rows: d }) : null,
            ],
        }),
    });
}
function ow(e) {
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
        } = ((n = (0, h.bG)([te.Ay], () => te.Ay.getProject(x), [x])),
        (l = (0, oe.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, h.bG)([e6.A], () => e6.A.getGuild(t)?.name, [t]) ?? eh.intl.string(em.default["6bhivN"])),
        (a = (0, ot.Y3)(x).length > 0),
        (s = (0, h.bG)(
            [i5.A],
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
                })(i5.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, h.bG)(
                [i5.A],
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
                    })(i5.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, te.PV)(n)),
        (m = "remove_from_server" !== v.action),
        (p = d && f ? { kind: v.action, label: eh.intl.string(on[v.action]), disabled: m && !a } : null),
        (g = null),
        d && !f
            ? (g = eh.intl.string(em.default.Kt9exT))
            : p?.disabled === !0 && (g = eh.intl.string(em.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: s,
            done: o ? eh.intl.formatToPlainString(ol[v.action], { server: i }) : null,
            note: g,
        }),
        N = v.keep_label,
        E = j || I,
        _ = E && null != A,
        P = j && _ && null != N && null != y,
        M = C ?? (E ? S : null);
    return null != M || _
        ? (0, u.jsxs)(ru.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(ru.B, {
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
                                                  (0, nl.qf)((t) => (0, u.jsx)(ob, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, nl.qf)((e) => (0, u.jsx)(oy, { ...e, ...t }))));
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
var ok = n(431527),
    oA = n(530557),
    oI = n(628284),
    oC = n(564853),
    oS = n(383668),
    oN = n(782973),
    oE = n(971824),
    o_ = n(114339);
function oP(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, h.bG)([i3.A], () => i3.A.getSettings(e), [e]),
                i = au(e, l?.request ?? null, l?.askId),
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
                                  { saved: r, superseded: i, summary: a } = t;
                              return {
                                  ask: { kind: "settings", request: n, askId: l, saved: r, superseded: i },
                                  body: eh.intl.string(em.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                s = ao(a.ask, r),
                u = (function (e, t) {
                    let [n, l] = o.useState(() => i4(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(i4(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && an(c);
                }, [c]),
                { keys: f } = a,
                m = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && f?.length === 1 && f[0] === oN.B;
            return {
                state: s,
                copy: {
                    title: eh.intl.string(em.default["jZjP+I"]),
                    open: eh.intl.string(em.default.d49riY),
                    saved: eh.intl.string(em.default.AxBLLy),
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
        c = d()(o_.Nr, lP.XR, { [oE.O]: l.awaiting }),
        f = d()(c, { [o_.rO]: l.entering }),
        m =
            l.tags.length > 0
                ? (0, u.jsx)(ok.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: oA.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, u.jsx)(
            "article",
            {
                className: f,
                children: (0, u.jsx)(k.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: s.superseded,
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
                        className: o_.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: o_.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(oI.CircleCheckIcon, {
                                    size: "xs",
                                    color: nw.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: o_.o1,
                        children: (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(eh.t.bt75uw),
                            onClick: () => ad(t, l.editForm),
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
                ? (0, u.jsx)(oS.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: o_.o1,
                      children: (0, u.jsx)(b.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => ad(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(oC.A, {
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
                              className: o_.o1,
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
var oM = n(505932),
    oR = n(165648);
function oT(e) {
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
        x = o.useMemo(() => (0, n4.Jf)(n, l), [n, l]),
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
            className: ln.pj,
            "data-live": !1,
            children: (0, u.jsx)(ll, {
                glyph: (0, u.jsx)(aI.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eh.intl.string(em.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, n4.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = aB(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = aW(w);
    return (0, u.jsxs)("ol", {
        className: ln.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(lq, {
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
                let l = null != e.task.helperMark ? az(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, u.jsx)(
                          aV,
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
            (0, u.jsx)(a7, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, u.jsx)("li", {
                      className: ln.YO,
                      children: (0, u.jsx)(lX, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function oL(e) {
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
            () => aC({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: q, lastStreamedMessage: O, showsClosingMessage: F, closingContent: G } = D,
        $ = (0, h.bG)([i3.A], () => null != i3.A.getSettings(t), [t]),
        U = (I ? C : void 0) ?? D.attachmentsHost,
        z = F && !I,
        B = null == s ? null : (0, u.jsx)(lg, { projectId: t, attachments: s }),
        K = null == B ? null : (0, u.jsx)("div", { className: ln.MT, children: B }),
        H = w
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
        className: ln.ue,
        children: [
            q.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: ln.dO,
                      children: q
                          .filter((e) => "todos" !== e.type)
                          .map((e) =>
                              (0, u.jsxs)(
                                  "li",
                                  {
                                      className: ln.DV,
                                      children: [
                                          (0, u.jsx)("div", {
                                              className: oR.PT,
                                              children: (0, oM.U)(e.content, !0, {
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
                ? (0, u.jsx)(uY, { projectId: t, proposal: r, version: i, onApprove: y })
                : z
                  ? (0, u.jsxs)("div", {
                        className: d()(ln.ky, lP.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(oR.PT, ln.cW),
                                children: (0, oM.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            H,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(oP, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: p,
                      awaiting: "open" === p ? m : void 0,
                  })
                : null,
            null != g && $ ? (0, u.jsx)(oP, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || z) ? null : B,
            null != v ? (0, u.jsx)(u2, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(u9, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != S ? (0, u.jsx)(st, { proposal: S, onRestore: N }) : null,
            null != P ? (0, u.jsx)(ow, { projectId: t, change: P, current: M, onReply: L }) : null,
            null != R ? (0, u.jsx)(a9, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(u7, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : H,
        ],
    });
}
var oD = n(408634),
    oq = n(783977),
    oO = n(140177),
    oF = n(339200),
    oG = n(234320),
    o$ = n(191023),
    oU = n(285796),
    oz = n(153171);
function oB(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(la.p, {
        name: eh.intl.string(em.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: nN.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(o$.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: nN.OY,
                    children: (0, u.jsx)(rP.PencilIcon, {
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
            className: oz.o1,
            onClick: () => {
                Q(t)?.active === !1 ? er(t) : ee(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eh.intl.string(em.default.N852dj),
            children: (0, u.jsx)(oU.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function oK(e) {
    let { send: t } = e;
    return (0, u.jsxs)(la.p, {
        compact: !0,
        name: eh.intl.string(em.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eh.intl.string(em.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, u.jsx)(th.y, { type: th.t.SPINNING_CIRCLE_SIMPLE, className: oz.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(rc.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eh.intl.string(em.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var oH = n(495642);
function oW(e) {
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
        (0, u.jsx)("span", { className: d()(oH.hN, { [oH.Oo]: n }), "aria-hidden": !0 })
    );
}
var oV = n(950189),
    oX = n(347111),
    oY = n(120234),
    oZ = n(901173),
    oJ = n(161431),
    oQ = n(695184),
    o0 = n(661191);
function o1(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        u = (0, h.bG)([te.Ay], () => te.Ay.getProject(e), [e]),
        { creator: c, collaborators: d } =
            ((n = u?.id),
            (l = u?.owner_user_id),
            (r = (0, h.yK)(
                [i5.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  i5.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                null != l && ((0, eA.Y_)(l), r.forEach(eA.Y_));
            }, [l, r]),
            (i = (0, h.bG)([ek.default], () => (null == l ? null : ek.default.getUser(l)), [l])),
            (a = (0, h.yK)([ek.default], () => r.map((e) => ek.default.getUser(e)).filter((e) => null != e), [r])),
            o.useMemo(() => ({ creator: i ?? null, collaborators: a }), [i, a])),
        f = (0, h.bG)([to.default], () => to.default.getId()),
        m = null != u && (0, eJ.pL)(u) ? u.guild_id : void 0,
        p = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            s && null != m && null != p && oQ.A.requestMembers(m, p, 100);
        }, [s, m, p]),
        (0, h.yK)(
            [r3.Ay, e6.A, ek.default],
            () => {
                if (null == p) return [];
                let e = null != m ? e6.A.getGuild(m) : null,
                    t = (t) => (0, oZ.mO)(t, p, null != e ? r3.Ay.getNick(e.id, t.id) : null),
                    n = new Set(u?.collaborator_role_ids ?? []),
                    l = null != e && n.has(o0.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : r3.Ay.getMemberIds(e.id)
                                  .map((e) => ek.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (r3.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              r5.$3({ permission: tr.xBc.MANAGE_GUILD, user: r, context: e })),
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
var o2 = n(957071),
    o4 = n(927659),
    o3 = n(351906),
    o5 = n(407653),
    o7 = n(322915);
function o8(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, h.bG)([o3.A], () => o3.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      o4.Ay.User,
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
                      o4.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(o5.A, { projectId: n, file: e.file, className: o7.Vk }),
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
    return (0, u.jsx)(o4.Ay, {
        id: t,
        className: o7.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eh.intl.string(em.default.Vb3sUg),
            children: [
                m.length > 0
                    ? (0, u.jsx)(o6, { titleId: o, title: eh.intl.string(em.default.Vb3sUg), children: m })
                    : null,
                p.length > 0
                    ? (0, u.jsx)(o6, { titleId: c, title: eh.intl.string(em.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function o6(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: o7.Gf, children: n }),
            l,
        ],
    });
}
var o9 = n(514042),
    ce = n(50311);
function ct(e) {
    let { projectId: t, queued: n } = e,
        l = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
        r = (0, h.bG)([i5.A], () => !i5.A.isSaving(t), [t]);
    if (0 === n.length) return null;
    if (1 === n.length) {
        let e = n[0];
        return (0, u.jsx)("div", {
            className: ce.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: ce.p_,
                children: (0, u.jsx)(cl, {
                    message: e,
                    steerable: r,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: ay(t, e, l),
                }),
            }),
        });
    }
    return (0, u.jsx)(cn, { projectId: t, queued: n, currentUserId: l, steerable: r });
}
function cn(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eh.intl.formatToPlainString(em.default.FcsvKd, { count: n.length }),
        d = eh.intl.string(em.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: ce.NY,
            role: "region",
            "aria-label": eh.intl.string(em.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(ev.D, {
                className: ce.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: ce.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: ce.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: ce.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: ce.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(ua.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: ce.Qs,
                                children: "" !== s.content ? s.content : eh.intl.string(em.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: ce.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(o9.FileIcon, { size: "xxs", color: "currentColor" }),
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
                    (0, u.jsx)(rM.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: ce.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: ce.NY,
        role: "region",
        "aria-label": eh.intl.string(em.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(ev.D, {
                className: ce.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: ce.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: ce.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: ce.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: ce.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(n9.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: ce.ai }),
                ],
            }),
            (0, u.jsx)(nJ.Ch, {
                className: ce.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: ce.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(cl, { message: e, steerable: r, onAction: ay(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function cl(e) {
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
        className: d()(ce.nM, { [ce.n6]: r, [ce.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => g(!0) : void 0,
        onMouseLeave: b ? () => g(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(ce.cQ, { [ce.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(ex.m, {
                                      text: eh.intl.string(em.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: ce.Pl,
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
                                      className: ce.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(ex.m, {
                              text: eh.intl.string(em.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(ce.t8, { [ce.c$]: w }),
                                  children: (0, u.jsx)(ua.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: ce.Qs,
                              children: eh.intl.string(em.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: ce.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(ce.Qs, { [ce.Rh]: w }),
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
                        ? (0, u.jsx)(ex.m, {
                              text: S,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: ce.be,
                                  "aria-label": S,
                                  children: [
                                      (0, u.jsx)(o9.FileIcon, { size: "xxs", color: "currentColor" }),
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
                      className: ce.o1,
                      children: [
                          n
                              ? (0, u.jsx)(ex.m, {
                                    text: C,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(ev.D, {
                                        className: ce.xy,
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
                          (0, u.jsx)(ex.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(ev.D, {
                                  className: ce.DT,
                                  "aria-label": A,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, u.jsx)(n0.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let cr = Object.freeze({ x: 0.5, y: 0.5 });
function ci(e) {
    return "" !== e.trim();
}
function ca(e) {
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
let cs = "[conjure:selected] ",
    cu = " \u2014 ";
function co(e) {
    if (!e.startsWith(cs)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cs.length),
        i = r.indexOf(cu),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var cc = n(300024);
function cd(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, eA.vm)("user" === t.role ? t.userId : void 0),
        a = (0, ew.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eh.intl.string(eh.t.KD6OJJ)),
        c = o.useMemo(() => co(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, oZ.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(cc.eU, { [cc.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(ev.D, {
                className: cc.aC,
                onClick: l,
                "aria-label": eh.intl.formatToPlainString(eh.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: cc.Pf,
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
                                      className: cc.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: cc.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(ex.m, {
                text: eh.intl.string(eh.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(ev.D, {
                    className: cc.b,
                    onClick: n,
                    "aria-label": eh.intl.string(eh.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(oU.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var cf = n(50583),
    cm = n(719442),
    ch = n(355622),
    cp = n(408018),
    cg = n(186306),
    cx = n(323350),
    cv = n(35277),
    cb = n(306749),
    cj = n(267102),
    cy = n(259691);
let cw = (0, sz.createChannelRecord)({ id: "1", type: tr.rbe.DM });
function ck(e) {
    let t = oF.VW.end(e, []);
    return { anchor: t, focus: t };
}
function cA(e) {
    return (0, cx.WO)(oF.VW.richValue(e), { mode: "raw" });
}
function cI(e, t) {
    ((e.children = (0, cp.x7)(t)), (e.selection = ck(e)), e.onChange());
}
function cC(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ab.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(cy.A, { attachmentId: r }), n] });
}
var cS = n(366811);
function cN(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function cE(e) {
    let t = cS.A.getState().path;
    return cN(window.location.pathname, e) && (null == t || cN(t, e));
}
function c_(e, t) {
    return null != t && (0, nn.vq)(e) && t.contains(e);
}
var cP = n(719818),
    cM = n(465410);
let cR = null;
function cT(e) {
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
        (0, u.jsx)(oD.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(cP.xM, { [cP.s2]: n }),
        })
    );
}
let cL = o.memo(function (e) {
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
                confirmBeforeSend: p,
                onInterrupt: g,
                escapeScopeRef: x,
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
            _ = n && !l,
            M = (function (e) {
                let t = o.useContext(cj.Ay),
                    [n] = o.useState(() => {
                        let n = (0, cm.ie)();
                        return (
                            (n.children = (0, cp.x7)(e)),
                            (n.selection = ck(n)),
                            (0, cb.a)({
                                editor: n,
                                chatInputType: ch.oU.GENERIC_RICH_TEXTAREA,
                                channel: cw,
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
                                    for (let [t, l] of oF.VW.nodes(e, { at: [], match: oF.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(ab.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        cg.o.withMergedEntry(e, () =>
                                            oF.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    cv.b.textToVoid(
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
            })(ak.A.getDraft(t)),
            [R, T] = o.useState(() => cA(M));
        (0, oY.N$)(R);
        let L = o.useRef(R),
            [D, q] = o.useState(null),
            F = o.useCallback(() => {
                let e = cA(M);
                (e !== L.current && ((L.current = e), (0, oX.I)(t, e), T(e)),
                    q(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !oF.ZF.isCollapsed(t)) return null;
                            let [n] = oF.VW.node(e, t.anchor.path);
                            return oF.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(M),
                    ));
            }, [M, t]),
            G = o.useCallback((e) => cI(M, e), [M]),
            $ = "" !== R.trim();
        o.useEffect(() => A?.($), [$, A]);
        let U = o.useRef(t);
        o.useLayoutEffect(() => {
            U.current !== t && ((U.current = t), cI(M, ak.A.getDraft(t)));
        }, [M, t]);
        let z = (0, h.bG)([sY.Ay], () => sY.Ay.isSubmitButtonEnabled),
            [B, K] = o.useState(!1),
            [H, V] = o.useState(!1);
        (o.useEffect(() => {
            r ? V(!1) : (B && V(!0), K(!1));
        }, [r, B]),
            o.useEffect(() => {
                if (!H) return;
                let e = setTimeout(() => V(!1), cq);
                return () => clearTimeout(e);
            }, [H]));
        let {
                drafts: X,
                addFiles: Y,
                pasteFiles: J,
                removeDraft: et,
                settled: ei,
                takeRefs: ea,
            } = (0, no.FM)({ projectId: t, surface: "chat", onUploadFile: v }),
            es = Z.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && W(n);
            }),
            eu = Z.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eo = o.useRef(eu);
        (o.useEffect(() => {
            let e = eo.current;
            ((eo.current = eu), _ && null != e && null != eu && eu !== e && oF.VW.focus(M));
        }, [eu, _, M]),
            o.useEffect(() => {
                _ && m > 0 && oF.VW.focus(M);
            }, [m, _, M]));
        let ec = o.useRef(0),
            [ed, ef] = o.useState(0),
            eg = o.useRef(0),
            ev = o.useCallback(() => {
                ((eg.current += 1), ef(eg.current));
            }, []),
            eb = o.useCallback(() => ef(0), []),
            ej = (0, nl.Rv)();
        ((0, ep.mL)(t, N && !ej, (e) => {
            (G((0, ep.hC)(L.current, e)), _)
                ? (cancelAnimationFrame(ec.current),
                  (ec.current = requestAnimationFrame(() => {
                      (oF.VW.focus(M), (M.selection = ck(M)), M.onChange(), ev());
                  })))
                : ev();
        }),
            o.useEffect(() => () => cancelAnimationFrame(ec.current), []));
        let ey = o.useRef(!1);
        o.useEffect(() => {
            if (!N) {
                ey.current = !1;
                return;
            }
            if (ej) {
                ey.current = !0;
                return;
            }
            if (ey.current || !_) return;
            let e = requestAnimationFrame(() => {
                ((ey.current = !0),
                    (function (e) {
                        if (null == e || !e.ownerDocument.hasFocus()) return !1;
                        let t = e.ownerDocument.activeElement;
                        return (
                            null == t ||
                            t === e.ownerDocument.body ||
                            (!e.contains(t) &&
                                "IFRAME" !== t.tagName &&
                                null ==
                                    t.closest(
                                        'input, textarea, [contenteditable]:not([contenteditable="false"]), [role="dialog"]',
                                    ))
                        );
                    })(eY.current) && oF.VW.focus(M));
            });
            return () => cancelAnimationFrame(e);
        }, [N, _, ej, M]);
        let ew = "" !== R.trim() || X.length > 0 || es,
            ek = _ && ew && ei,
            [eA, eI] = o.useState(null),
            eC = o.useCallback(() => eI(null), []);
        o.useEffect(() => {
            if (null == eA) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eI(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eA]);
        let eS = (0, oJ.rU)(t),
            [eN, eE] = o.useState(null),
            [e_, eP] = o.useState(0),
            eR = o.useMemo(() => (null != D && _ ? (0, oZ.OG)(D, D.length) : null), [D, _]),
            eT = eR?.start ?? null;
        o.useEffect(() => {
            null == eT ? eE(null) : (0, oJ.IP)(t);
        }, [eT, t]);
        let eL = eT === eN ? null : eR,
            eD = o1(t, eL?.text ?? null),
            eq = o1(t, R.includes("@") ? "" : null, !1),
            eO = o.useMemo(() => (null == eL ? [] : (0, oZ.l$)(eD, eS, eL.text)), [eL, eD, eS]),
            eF = eL?.text;
        o.useEffect(() => eP(0), [eF]);
        let eG = eO.length > 0,
            e$ = Math.min(e_, Math.max(0, eO.length - 1)),
            eU = o.useId(),
            ez = o.useCallback(
                (e) => {
                    let t = eO[e];
                    null != eL &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (cv.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                cv.b.insertText(e, `${n} `));
                        })(M, eL.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eO, eL, M],
            ),
            eB = o.useCallback(() => {
                if (ek) {
                    if (null != p) return void p(e);
                    e();
                }
                function e() {
                    let e = ea(),
                        n = es
                            ? (function (e) {
                                  let t = Q(e);
                                  if (null == t || !W(t)) return null;
                                  let n = t.history.present,
                                      l = t.keptStill ?? en(e);
                                  return (
                                      Q(e)?.active === !1
                                          ? er(e)
                                          : ee(e, (e) => ({ ...e, history: O, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              i = arguments.length > 2 ? arguments[2] : void 0,
                                              { nonce: a, messageKey: s } = (0, eM.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (lJ.set(s, u),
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
                                                                  l = nK(e),
                                                                  r = nK(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  nB(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, na.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, na.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, eM.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          l0(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (lJ.delete(s),
                                                              window.setTimeout(() => {
                                                                  (l0(s, null),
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
                        r = (0, oZ.wl)(R, eq),
                        i = e.length > 0 ? e : void 0;
                    null != l ? (a(r, i, n ?? void 0, l), c?.()) : a(r, i, n ?? void 0);
                    let u = (function (e, t, n) {
                        let l,
                            r,
                            i = n.indexOf("\n"),
                            a = -1 === i ? 256 : Math.min(i, 256),
                            s = n.slice(0, a);
                        if (null == e || "" === s) return s;
                        null == cR && (cR = document.createElement("canvas").getContext("2d"));
                        let u = cR;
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
                    })(cF(eY.current), e5.current, (0, oZ.Lj)(R));
                    ("" !== u && eI(u), G(""), eE(null));
                }
            }, [ek, es, t, R, eq, a, s, c, p, ea, G]),
            eK = o.useCallback(
                (e) => {
                    (e.preventDefault(), eB());
                },
                [eB],
            ),
            eH = o.useCallback(() => {
                null != g && !B && (K(!0), g(), _ && oF.VW.focus(M));
            }, [g, B, _, M]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = o.useRef(r);
            (o.useEffect(() => {
                i.current = r;
            }),
                o.useEffect(() => {
                    if (!t) return;
                    let e = c_(document.activeElement, l?.current);
                    function r(t) {
                        e = c_(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !cE(n) ||
                            Q(n)?.active === !0 ||
                            (P.get(n) ?? E).active ||
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            a?.querySelector('[aria-expanded="true"][aria-haspopup]') == null &&
                                ((0, nn.vq)(r) && r !== document.body && r !== document.documentElement
                                    ? !!c_(r, a) &&
                                      null ==
                                          r.closest(
                                              'input, textarea, [contenteditable="true"], [aria-expanded="true"][aria-haspopup]',
                                          )
                                    : s) &&
                                (t.preventDefault(), t.stopPropagation(), i.current()));
                    }
                    return (
                        window.addEventListener("keydown", a, !0),
                        window.addEventListener("pointerdown", r, !0),
                        window.addEventListener("focusin", r, !0),
                        () => {
                            (window.removeEventListener("keydown", a, !0),
                                window.removeEventListener("pointerdown", r, !0),
                                window.removeEventListener("focusin", r, !0));
                        }
                    );
                }, [t, n, l]));
        })({ active: r && null != g && N, projectId: t, scopeRef: x, onEscape: eH });
        let eW = (r && null != g) || H,
            eV = o.useCallback(
                (e) => {
                    if (eG && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eO.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eP((e$ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), ez(e$));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eE(eL?.start ?? null));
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
                    if (
                        "Escape" !== e.key ||
                        x?.current?.querySelector('[aria-expanded="true"][aria-haspopup]') == null
                    ) {
                        if ("Escape" === e.key && r && null != g && cE(t)) {
                            (e.preventDefault(), e.stopPropagation(), eH());
                            return;
                        }
                        if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                            null != b && (e.preventDefault(), b());
                            return;
                        }
                        "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eB());
                    }
                },
                [eB, b, r, g, eH, eG, eO.length, e$, ez, eL, t, s, c, x],
            ),
            eX = o.useCallback(
                (e) => {
                    _ && J(e);
                },
                [_, J],
            );
        (0, oG.Vo)({
            event: tr.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eX(t);
            },
        });
        let eY = o.useRef(null),
            eZ = o.useCallback(() => {
                let e = L.current;
                y?.((0, oZ.Lj)(e), () => {
                    L.current === e && G("");
                });
            }, [y, G]),
            [eJ, eQ] = o.useState(0),
            [e0, e1] = o.useState(!1);
        o.useEffect(() => {
            if (0 === R.length) return void e1(!1);
            let e = cF(eY.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eQ(t);
            }
            e1(!0);
            let t = setTimeout(() => e1(!1), cD);
            return () => clearTimeout(t);
        }, [R]);
        let e2 = o.useMemo(() => ({ "--custom-glow-x": `${eJ}px` }), [eJ]),
            e4 = e0 ? ` ${cP.EB}` : "",
            e3 = i
                ? eh.intl.string(em.default.qqlUiW)
                : l
                  ? eh.intl.string(em.default.Z0hyNL)
                  : _
                    ? es
                        ? eh.intl.string(em.default["6rXxwa"])
                        : k
                          ? eh.intl.string(em.default.VxH5vv)
                          : w
                            ? eh.intl.string(em.default.IevBEw)
                            : eh.intl.string(r ? em.default["0BJa/0"] : em.default.TEeU7z)
                    : eh.intl.string(em.default.zZ9NgM),
            e5 = o.useRef(0),
            e7 = o.useRef(null),
            e8 = o.useCallback((e) => {
                if ((e7.current?.disconnect(), null == e)) return;
                e5.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    e5.current = e.clientWidth;
                });
                (t.observe(e), (e7.current = t));
            }, []),
            e6 = o.useId(),
            e9 = o.useId(),
            te = eA ?? e3,
            tt = "" === R && "" !== te;
        return (0, u.jsxs)("form", {
            onSubmit: eK,
            className: cP.DA,
            children: [
                eG
                    ? (0, u.jsx)(o8, {
                          id: eU,
                          projectId: t,
                          suggestions: eO,
                          selectedIndex: e$,
                          onHover: eP,
                          onSelect: ez,
                      })
                    : null,
                S.length > 0 ? (0, u.jsx)(ct, { projectId: t, queued: S }) : null,
                null != s && null != c
                    ? (0, u.jsx)(cd, { replyingTo: s, onCancel: c, onJumpTo: f, attachedBelow: S.length > 0 })
                    : null,
                X.length > 0 || es
                    ? (0, u.jsxs)("div", {
                          className: cP.lN,
                          children: [
                              X.map((e) => (0, u.jsx)(no.Nl, { draft: e, onRemove: et }, e.localId)),
                              es ? (0, u.jsx)(oB, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ed > 0
                    ? (0, u.jsx)("span", {
                          className: cP.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(oW, { onDone: eb }, ed),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${cP.wg} ${cP.LP}${e4}`, style: e2, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${cP.wg} ${cP.L3}${e4}`, style: e2, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: cP.VA,
                    ref: eY,
                    children: [
                        (0, u.jsx)(o2.A, {
                            navId: "conjure-composer-attach",
                            disabled: !_,
                            buttonClassName: `${cP.Y0} ${cP.nu}`,
                            iconClassName: cP.Qu,
                            onAddFiles: Y,
                            onImport: j,
                            onSendToOtherProjects: null != y ? eZ : void 0,
                        }),
                        tt
                            ? (0, u.jsx)("div", {
                                  ref: e8,
                                  className: cP.ar,
                                  "aria-hidden": "true",
                                  children: (0, u.jsx)(
                                      cT,
                                      { text: te, typed: null != eA, onBlur: eC },
                                      N ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, u.jsx)(tp.A, { id: e9, children: eh.intl.string(em.default.ldNl9x) }),
                        (0, u.jsx)(ab.Fu.Provider, {
                            value: t,
                            children: (0, u.jsx)(oO.A, {
                                editor: M,
                                containerClassName: d()(cP.sq, cM.dv),
                                className: cP.jp,
                                readOnly: !_,
                                canFocus: _,
                                onChange: F,
                                onBlur: () => q(null),
                                onKeyDown: eV,
                                onPaste: eX,
                                renderExtraElement: cC,
                                "aria-labelledby": e9,
                                "aria-describedby": tt ? e6 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eG,
                                "aria-controls": eG ? eU : void 0,
                                "aria-activedescendant": eG ? ((0, o4.aI)(e$) ?? void 0) : void 0,
                            }),
                        }),
                        tt ? (0, u.jsx)(tp.A, { id: e6, children: e3 }) : null,
                        (0, u.jsx)("div", {
                            className: cP.Sz,
                            onMouseDown: eW ? cO : void 0,
                            children: eW
                                ? (0, u.jsx)(ex.m, {
                                      text: eh.intl.string(em.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("button", {
                                          type: "button",
                                          className: `${cP.Y0} ${cP.$E} ${cP.PG}`,
                                          disabled: B || !r,
                                          onClick: eH,
                                          "aria-label": eh.intl.string(em.default.wiguT0),
                                          children: (0, u.jsx)(aI.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != I && null != C
                                  ? (0, u.jsx)(oV.A, {
                                        settings: I.tierSettings,
                                        tiers: I.tiers,
                                        choices: I.choices,
                                        disabled: !_,
                                        onChange: C,
                                        className: `${cP.Y0} ${cP.$E}`,
                                        icon: (0, u.jsx)(oq.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        z
                            ? (0, u.jsx)("div", {
                                  className: cP.fF,
                                  children: (0, u.jsx)(cf.A, { type: "submit", disabled: !ek }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    cD = 1500,
    cq = 1e3;
function cO(e) {
    e.preventDefault();
}
function cF(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var cG = n(772461),
    c$ = n(825484);
function cU(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(ru.B, {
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
            (0, u.jsxs)(c$.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "primary",
                        onClick: () => (0, cG.kA)(t, l, "once"),
                        text: eh.intl.string(em.default.B05C3K),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cG.kA)(t, l, "always"),
                        text: eh.intl.string(em.default["rGv+om"]),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cG.kA)(t, l, "deny"),
                        text: eh.intl.string(em.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var cz = n(986109);
let cB = o.createContext(null);
function cK(e) {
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
        f = o.useContext(cB),
        [m, h] = o.useState(() => sY.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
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
        className: d()(cz.xk, { [cz.g5]: m, [cz.Qo]: i, [cz.jL]: a, [cz.q3]: s }),
        children: n,
    });
}
function cH(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function cW(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != cH(e) || r);
}
var cV = n(506774);
let cX = "conjureTipDismissals",
    cY = new Set(),
    cZ = new Set(),
    cJ = 0;
function cQ() {
    let e = cV.w.get(cX);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function c0(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return cY.has(((n = e.id), `${t}:${n}`));
        case "app":
            return cQ().app[t]?.includes(e.id) === !0;
        case "forever":
            return cQ().forever.includes(e.id);
    }
}
function c1(e, t) {
    if (null == e.dismissal || c0(e, t)) return;
    let n = cQ();
    switch (e.dismissal) {
        case "session":
            var l;
            cY.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            cV.w.set(cX, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            cV.w.set(cX, { ...n, forever: [...n.forever, e.id] });
    }
    (cJ++, cZ.forEach((e) => e()));
}
function c2(e) {
    return (cZ.add(e), () => cZ.delete(e));
}
let c4 = {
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
            if (!t || n || r || i || a || cW(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    c3 = new Map(),
    c5 = "live_behind";
var c7 = n(880084),
    c8 = n(722268);
function c6(e, t, n) {
    let l = o.useMemo(() => i7(t), [t]),
        { saved: r, superseded: i } = au(e, l, n),
        a = (0, h.bG)(
            [i3.A],
            () => {
                let t = i3.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : ao({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return o.useMemo(() => (null == l || null == a ? null : { request: l, open: "open" === a }), [l, a]);
}
var c9 = n(985751);
function de(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function dt(e) {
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
function dn(e) {
    return dt(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let dl = [6e4, 9e4, 12e4];
var dr = n(292771);
function di(e) {
    let { presentation: t, render: n } = e,
        l = (0, h.bG)([sY.Ay], () => sY.Ay.useReducedMotion),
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
            className: dr.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(dr.qd, e.leaving ? dr.dv : dr.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var da = n(247171);
function ds(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(da.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(da.gutter, da[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: da.content, children: i }),
        ],
    });
}
var du = n(830205);
function dc(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(ds, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: du.aK,
        children: (0, u.jsxs)("div", {
            className: du.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: du.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)("div", {
                          className: du.X8,
                          children: (0, u.jsx)(ex.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tw.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n0.XSmallIcon,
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
function dd(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = o.useRef(!1),
        a = o.useRef(!1);
    if (null == n || null == r) return null;
    let s = "allow" === r ? (l ?? n) : n,
        c = (0, tt.PR)(s),
        d = c.join(", "),
        f = c.length,
        m = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, tt.Zu)(await (0, tz.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, tt.PR)(n)),
                            r = (0, tt.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eM.dv)(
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
                (0, eM.dv)(
                    t,
                    eh.intl.formatToPlainString(em.default.tPn7DK, { permissions: (0, tt.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(dc, {
        icon: uk.ShieldIcon,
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
var df = n(443865),
    dm = n(716502);
function dh(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(ds, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: dm.Nr,
        children: (0, u.jsxs)("section", {
            className: dm.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: dm.X8,
                          children: (0, u.jsx)(ex.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tw.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n0.XSmallIcon,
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
function dp(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: dm.DD,
        children: t,
    });
}
function dg(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: dm.rf,
        children: t,
    });
}
function dx(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: dm.o1, children: t });
}
let dv = {
    ...c4,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(dh, {
            icon: df.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(dp, { children: eh.intl.string(em.default.OJlbhX) }),
                (0, u.jsx)(dg, { children: eh.intl.string(em.default["3vJBni"]) }),
                (0, u.jsx)(dx, {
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
var db = n(95635);
function dj(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, u0.A)(t, n);
    return (0, u.jsx)(dc, {
        icon: db.UploadIcon,
        onDismiss: l,
        children: eh.intl.format(em.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let dy = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && cW(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(dd, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: cH(n),
                copy: (function (e) {
                    if (!cW(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = cH(e);
                    return null != t && null != n && r1.aI(r1.iu(t), r1.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || r1.aI(r1.iu(l), r1.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: c5,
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
                (null != n.publishCta && uJ(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(c5)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(dj, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    dv,
];
var dw = n(817921);
function dk(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, tn.Ay)(e),
                        s = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
                        u = t.at(-1),
                        c = null != u ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null,
                        d = (0, c8.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        m = Math.max((0, c9.r)(c, r), (0, c9.r)(f, r)),
                        p = null != (0, iW.pL)(e),
                        g = (0, c8.$p)(e),
                        x = (0, h.bG)(
                            [tY.A],
                            () => tY.A.isProjectPublishing(e) || tY.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, h.bG)(
                            [tY.A],
                            () => {
                                let t = tY.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tZ.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, h.yK)(
                            [te.Ay, c7.Ay],
                            () => {
                                if (te.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, tt.Zu)(te.Ay.getIntegrationStatus(e)),
                                    n = c7.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, tt.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = o.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || de(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, n3.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!de(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, n3.BL)(n)) return n;
                                    if (!(0, n3.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != iH(t),
                        A = null == w || dn(w) ? null : w,
                        I = null == w || dt(w) || k ? null : w,
                        C = u?.projectEvent?.type === "remixed" ? u.projectEvent : null,
                        S = c6(e, C, u?.id),
                        N = C?.settings_keys?.length ?? 0,
                        E = (0, h.bG)([i3.A], () => N > 0 && null == i3.A.getSettings(e), [N, e]),
                        _ = (0, cG.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, n3.Ji)(t)) || !!(0, n3.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !dn(w)) &&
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
                            let l = c3.get(`${e}:${n}`);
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
                        isDismissed: (t) => c0(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, dl);
            (o.useSyncExternalStore(c2, () => cJ),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && c1(c4, t);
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
                                c3.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => c1(e.tip, t) : void 0 },
                }))
            );
        })(dy, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(cK, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: dw.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(di, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let dA = /^m\d+$/;
function dI(e) {
    return !dA.test(e) && !e.startsWith("optimistic:");
}
function dC(e) {
    return (
        !0 === e.interrupted ||
        !0 === e.continued ||
        "side_reply" === e.kind ||
        "publish_notice" === e.kind ||
        "project_event" === e.kind
    );
}
function dS(e) {
    return "assistant" !== e.role || !0 === e.continued || null == e.turn_id || e.id.startsWith("turn:")
        ? e.id
        : `turn:${e.turn_id}`;
}
function dN(e, t) {
    if (dC(e) || !dI(dS(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, n3.BL)(e) && ("" !== n || null != e.proposal || (null != e.attachments && e.attachments.length > 0));
}
function dE(e, t) {
    let n = t ?? e.content,
        l =
            "" === n.trim()
                ? e.proposal?.summary != null && "" !== e.proposal.summary.trim()
                    ? e.proposal.summary.trim()
                    : null != e.attachments && e.attachments.length > 0
                      ? e.attachments.map((e) => e.name).join(", ")
                      : void 0
                : void 0;
    return {
        id: dS(e),
        role: e.role,
        content: n,
        ...("user" === e.role && null != e.user_id ? { userId: e.user_id } : {}),
        createdAt: e.created_at,
        ...(null != l ? { previewFallback: l } : {}),
    };
}
var d_ = n(52133),
    dP = n(899434);
function dM(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eh.intl.format(n ? em.default.esEGL5 : em.default["XrN+Bg"], {
                onOpen: () => (0, dP.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var dR = n(521277);
function dT(e) {
    return (0, h.bG)([te.Ay, sG.A], () => {
        let t = te.Ay.getProject(e);
        return null == t ? "" : (sG.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var dL = n(951465),
    dD = n(369455);
function dq(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = dT(a),
        c =
            null ==
            (i = (0, h.bG)([te.Ay, e6.A], () => {
                let e = te.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (e6.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, h.cf)([te.Ay, tY.A, e6.A, e9.A], () => {
            let e = te.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eJ.q7.AUTOMOD) === !0 ||
                    tY.A.getPublishStatus(a)?.surface === "automod",
                n = e6.A.getGuild(e.guild_id),
                l = null != n && e9.A.can(tr.xBc.MANAGE_GUILD, n);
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
                        null != c && (0, dP.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(dM, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(dO, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function dO(e) {
    let { projectId: t, notice: n } = e,
        l = (0, dR.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eh.intl.format(em.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    ev.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: dD.Z,
                                        onClick: () => (0, dR.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eh.intl.format(em.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, dR.tA)(t, l);
                                null != e && (0, dL.A)(e);
                            },
                        }),
              ],
          });
}
var dF = n(505527),
    dG = n(367790),
    d$ = n(354777),
    dU = n(491182),
    dz = n(74096),
    dB = n(549587),
    dK = n(448368),
    dH = n(21299),
    dW = n(538355),
    dV = n(715628),
    dX = n(752636),
    dY = n(9842),
    dZ = n(589022),
    dJ = n(967198),
    dQ = n(531685),
    d0 = n(863071),
    d1 = n(943444);
let d2 = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    d4 =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function d3(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function d5(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function d7(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = d5(e, t),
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
    if (d3(r) && d3(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && d3(d5(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function d8(e, t) {
    let { streaming: n } = t,
        l = (0, h.bG)([sY.Ay], () => sY.Ay.useReducedMotion),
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
                      for (; i > 0 && d7(t, i);) i--;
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
                                        for (; l > t + 1 && n - l < 12 && d2.has(e.charAt(l - 1));) l--;
                                        return d2.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var u = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    d4.lastIndex = 0;
                                    let a = d4.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = d4.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let o = u;
                                for (; o < t.length && o - u < 32 && d7(t, o);) o++;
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
var d6 = n(890377),
    d9 = n(92446),
    fe = n(957565),
    ft = n(180227);
function fn(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(ft.QE, { [ft.Rn]: t }),
              children: (0, u.jsx)(ld.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          ld.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function fl(e) {
    return null == e
        ? []
        : [{ id: "reply", label: eh.intl.string(eh.t["5IEsGx"]), icon: ua.ArrowAngleLeftUpIcon, onClick: e }];
}
function fr(e) {
    return fe.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eh.intl.string(eh.t.JrGD7E),
                  icon: ls.CopyIcon,
                  onClick: () => (0, fe.C)((0, d0.ON)(e)),
              },
          ]
        : [];
}
function fi(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eh.intl.string(em.default.CXtLD2),
                          tooltip: eh.intl.string(em.default.DOb1HM),
                          icon: d6.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eh.intl.string(em.default.urZwpN),
                          icon: n0.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(fn, { groupStart: n, actions: [...i, ...fl(r), ...fr(t)] });
}
function fa(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eh.intl.string(em.default.H8Jfhu), icon: nv.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: d9.BugIcon, onClick: i }];
    return (0, u.jsx)(fn, { groupStart: n, actions: [...fl(l), ...a, ...fr(t), ...s] });
}
var fs = n(767059);
let fu = (0, sz.createChannelRecord)({ id: "conjure-builder", type: tr.rbe.DM }),
    fo = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    fc = { ...fo, id: "0" };
function fd(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(ft.Yq, { [ft.x1]: t }), children: e });
}
function ff(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let fm = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function fh(e, t, n) {
    let l = o.useMemo(() => (0, ab.aW)(e.content) || (0, d0.mU)(e.content) || (0, d1.qG)(e.content), [e.content]),
        { content: r } = (0, dW.A)(l ? null : e, fm),
        i = o.useMemo(() => (l ? (0, d$.z2)(oM.U, e, fm).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: fu, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(dz.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, dV.A)(a, i);
}
function fp(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, dH.m)(e, fu, t.usernameProfile, l),
        a = (0, dH.Jo)(t.avatarProfile, l),
        s = (0, h.bG)([dJ.A], () => dJ.A.getGuildId()),
        c = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = ek.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(dZ.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let fg = { formatInline: !0, allowGameMentions: !0 };
function fx(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = o.useMemo(() => "" !== n.content && ((0, ab.aW)(n.content) || (0, d0.mU)(n.content)), [n.content]),
        { content: s } = (0, dW.A)(a ? null : n, fg),
        c = o.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, d$.z2)(oM.U, n, fg).content : s;
            return null == r
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: ft.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: ft.Rj,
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
            [rx.A],
            () => ({
                isReplyAuthorBlocked: !l && rx.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && rx.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        m = o.useMemo(() => (0, uo.FT)(null, null), []),
        p = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        g = (0, uo.X4)(l ? null : n),
        x = (0, uo.X4)(t),
        v = fp(n),
        b = (0, u.jsx)(dK.A, {
            repliedAuthor: l ? p : g,
            baseAuthor: x,
            baseMessage: t,
            channel: fu,
            referencedMessage: { state: dY.a.LOADED, message: n },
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
              className: ft.UP,
              children: [b, (0, u.jsx)("img", { className: ft._E, src: fs, alt: "" })],
          })
        : b;
}
function fv(e) {
    let t = e?.role === "assistant",
        n = (0, eA.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : co(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, sU.Ay)({ channelId: fu.id, content: i, author: t ? fc : n });
            return (0, s$.rh)({ ...a, id: e.id, timestamp: ff(e.createdAt, a.timestamp), state: tr.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function fb(e) {
    let { message: t, author: n } = e,
        l = fp(t);
    return (0, u.jsx)(dB.Ay, {
        message: t,
        channel: fu,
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
function fj(e) {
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
        f = (0, eA.vm)(l),
        m = o.useMemo(() => (0, uo.FT)(f, null), [f]),
        { referenced: h, selected: p, isAssistantTarget: g } = fv(a),
        x = o.useMemo(() => co(t), [t]),
        v = x?.body ?? t,
        b = (0, oZ.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: fu.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, sU.Ay)({ channelId: fu.id, content: v, author: f });
            return (0, s$.rh)({
                ...e,
                timestamp: ff(n, e.timestamp),
                state: tr.cmJ.SENT,
                ...(null != j ? { type: tr.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, u.jsx)(
              fy,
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
function fy(e) {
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
        h = fh(t, l);
    return (0, u.jsx)(dU.A, {
        className: ft.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, u.jsx)(fx, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: o,
                  }),
        childrenHeader: d || null != i ? (0, u.jsx)(fb, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, u.jsxs)("div", {
                      className: ft.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: ft.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: ft.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: ft.WO, children: h }),
                      ],
                  }),
        childrenAccessories: fd(c, "" !== l),
        childrenButtons: (0, u.jsx)(fi, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function fw(e) {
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
        { text: d, revealing: f } = d8(t, { streaming: (0, h.bG)([dQ.A], () => s && dQ.A.isFocused(), [s]) }),
        m = o.useMemo(() => (0, uo.FT)(null, null), []),
        p = o.useMemo(() => ({ ...m, nick: "Conjure", colorString: "var(--text-brand)" }), [m]),
        { referenced: g, selected: x, isAssistantTarget: v } = fv(r),
        b = o.useMemo(() => (null == r ? void 0 : { channel_id: fu.id, message_id: r.id }), [r]),
        [j] = o.useState(() => (0, sU.Ay)({ channelId: fu.id, content: "", author: fo })),
        y = o.useMemo(
            () =>
                (0, s$.rh)({
                    ...j,
                    timestamp: ff(n, j.timestamp),
                    state: tr.cmJ.SENT,
                    ...(null != b ? { type: tr.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = o.useMemo(() => y.set("content", d), [y, d]),
        k = o.useMemo(
            () => (0, dX.A)({ message: y, channel: fu, author: p, guildId: void 0, isGroupStart: a }),
            [y, p, a],
        ),
        A = fh(w, d, ft.OS);
    return (0, u.jsxs)("div", {
        className: ft.$4,
        "data-replying": null != g ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(dU.A, {
                className: ft.yE,
                author: p,
                childrenRepliedMessage:
                    null == g
                        ? null
                        : (0, u.jsx)(fx, {
                              baseMessage: y,
                              referenced: g,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: fd(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: ft.st, src: fs, alt: "" }) : null,
        ],
    });
}
var fk = n(981879);
function fA(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, s$.rh)(
                    { ...(0, sU.Ay)({ channelId: fu.id, content: "" }), id: `conjure:${t}`, state: tr.cmJ.SENT },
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
                (l7.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: fu.id,
                    messageId: l.id,
                    users: [fo],
                    emoji: e,
                    reactionType: dF.v6.NORMAL,
                }),
                    l7.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: fu.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: dF.v6.NORMAL,
                    }));
            }
            return (
                t(),
                l7.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    l7.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: fk.H,
            children: (0, u.jsx)(dG.A, {
                message: l,
                channel: fu,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var fI = n(990779),
    fC = n(155899);
function fS(e) {
    let { onSelect: t, onClose: n = lc.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, u.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(tj.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(tj.Dr, {
                          id: "reply",
                          label: eh.intl.string(eh.t["5IEsGx"]),
                          icon: ua.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(tj.Dr, {
                          id: "restore-version",
                          label: eh.intl.string(em.default.H8Jfhu),
                          icon: nv.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(tj.Dr, { id: "view-trace", label: "View Trace", icon: d9.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function fN(e) {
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
        w = null != y && null != v ? () => fE(y, v) : void 0,
        k =
            ((t =
                eO() && "assistant" === j.role && (0, n3.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, h.bG)(
                [fI.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : fI.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eL = { projectId: e, traceId: t }), [...eT])) n(e);
                      })(l, k)
                : void 0,
        I = null != o && dN(j, n.content) ? () => o(dE(j, "" !== n.content ? n.content : void 0)) : void 0,
        C = dS(j),
        S = j.in_reply_to,
        N = j.restoreProposal;
    return (0, u.jsx)(cK, {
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
                          void (0, lc.jA)(t, (e) =>
                              (0, u.jsx)(fS, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, u.jsx)(fw, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(fa, {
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
            accessories: (0, u.jsx)(oL, {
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
                              fE(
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
function fE(e, t) {
    (0, fC.F)({ onConfirm: () => t(e) });
}
var f_ = n(288539),
    fP = n(677683),
    fM = n(677690),
    fR = n(159711);
function fT(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, h.bG)([fP.A], () => fP.A.getOutcome(l))),
            (n = (0, h.bG)(
                [rg.A, ek.default, rx.A],
                () => {
                    let e = t?.status === "pinned" ? rg.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, rp.m1)(e, ek.default, rx.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eh.intl.string(em.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(lG, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: fR.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eh.intl.formatToPlainString(em.default.gKe6Lw, { channelName: i ?? "" })
                          : eh.intl.string(em.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(lG, { title: a, children: (0, u.jsx)(fL, { projectId: l }) });
}
function fL(e) {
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
            let n = (0, h.bG)([te.Ay], () => te.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, h.yK)(
                        [r4.A, e9.A],
                        () =>
                            null == t
                                ? []
                                : r4.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === tr.rbe.GUILD_VOICE && e9.A.can(tr.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, fM.pk)(d.id, f);
                    (s(!1), t ? (0, fM.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                p = o.useCallback(() => (0, fM.tg)(e, { status: "skipped" }), [e]);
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
        f = (0, rZ.A)(n, "voice"),
        m = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: fR.r,
        children: (0, u.jsxs)(ru.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eh.intl.string(em.default["1vVBAw"]),
                }),
                m.length > 0
                    ? (0, u.jsx)(ra.Z, {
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
                    className: fR.o,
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
var fD = n(504972);
function fq(e, t, n) {
    return (0, u.jsx)(f_.A, { userId: e, content: `@${t}` }, n);
}
function fO(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, eA.Y_)(l);
            }, [l]);
            let r = (0, h.bG)([ek.default], () => (null == l ? null : ek.default.getUser(l)), [l]),
                i = (0, ew.tx)(r),
                a = dT(e),
                s =
                    (0, h.bG)([e6.A], () => (null == t.guild_id ? null : e6.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eh.intl.string(em.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, h.bG)([e6.A], () => (null == u ? null : e6.A.getGuild(u)?.name), [u]),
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
                    return eh.intl.format(em.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eh.intl.string(em.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, fq),
        i = c6(t, l, n),
        a = (0, h.bG)([iN.A], () => null != iN.A.getCopy(t), [t]);
    if ("voice_channel_pin" === l.type) return (0, u.jsx)(fT, { projectId: t });
    let s =
        "remixed" === l.type
            ? (0, u.jsxs)(ru.B, {
                  gap: 8,
                  children: [
                      (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: r }),
                      (0, u.jsx)("ul", {
                          className: fD.e,
                          children: (!0 === l.copy || a
                              ? [
                                    eh.intl.format(em.default.YNr0YO, {}),
                                    eh.intl.format(em.default["9BOi1s"], {}),
                                    eh.intl.format(em.default.BjYCsY, {}),
                                ]
                              : [eh.intl.format(em.default.s8PIYh, {}), eh.intl.format(em.default.TQN0MY, {})]
                          ).map((e, t) =>
                              (0, u.jsx)(
                                  "li",
                                  {
                                      className: fD.y,
                                      children: (0, u.jsx)(k.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          children: e,
                                      }),
                                  },
                                  t,
                              ),
                          ),
                      }),
                  ],
              })
            : (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == i
        ? s
        : (0, u.jsxs)(ru.B, {
              gap: 8,
              children: [s, (0, u.jsx)(oP, { projectId: t, kind: "settings", request: i.request, askId: n })],
          });
}
let fF = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                o = n.message,
                c =
                    ((t = "user" === n.kind ? o.id : null),
                    lQ.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ab.DW)(o.attachments, o.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = o.in_reply_to,
                        f = null != s.onReply && dN(o) ? () => s.onReply?.(dE(o)) : void 0;
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: o.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fj, {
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
                                              null != t ? (0, u.jsx)(lg, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, u.jsx)(oK, { send: c }) : null,
                                              null != o.agentReaction
                                                  ? (0, u.jsx)(fA, { messageId: o.id, reaction: o.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: ay(l, o, a),
                        }),
                    });
                }
                case "prose":
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fw, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: o.created_at,
                            accessories:
                                n.hostsAttachments && null != o.attachments
                                    ? (0, u.jsx)(lg, { projectId: l, attachments: o.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oT, {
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
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fw, {
                            groupStart: n.groupStart,
                            content: null == o.publishNotice ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(dq, { projectId: l, notice: o.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(fw, {
                            groupStart: n.groupStart,
                            content: null == o.projectEvent ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(fO, { projectId: l, askId: o.id, event: o.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oT, { projectId: l, interrupted: !0, steps: o.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(cK, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(oT, {
                            projectId: l,
                            steps: fG,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(fN, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, d_.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, d_.A)(e.row, t.row, ["message"]) &&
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
                (0, d_.A)(e.replyTo, t.replyTo) &&
                (0, d_.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    fG = [],
    f$ = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    fU = new WeakMap();
function fz(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function fB(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let fK = ["wheel", "touchstart", "pointerdown", "keydown"];
function fH(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, nn.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let fW = o.memo(function (e) {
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
        T = (0, h.bG)([tY.A], () => tY.A.getPublishStatus(t)),
        L = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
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
                                        let t = (0, n4.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = fU.get(r);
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
                                (0, n3.ST)(e) ||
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
                        let i = !(0, n3.BL)(e),
                            a = aC({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, n4.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, n4.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && f$.test(n.prose.content)) f = !0;
                            else if (null != n.prose && n.prose.key !== a.replyKey) {
                                let t = `${e.render_id}:${n.key}`;
                                r(
                                    {
                                        kind: "prose",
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
                                        turnActive: n5(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = f$.test(e.content ?? "");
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
                                    key: t,
                                    message: e,
                                    groupStart: !1,
                                    active: i,
                                    attachmentsHost: a.attachmentsHost,
                                    content: a.closingContent,
                                    sideReply: "side_reply" === e.kind,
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
                    (fU.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return uZ(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = uQ.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), uQ.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        q = o.useMemo(() => D.map((e) => e.key), [D]),
        [O, F] = o.useState(null),
        G = (function (e, t, n) {
            if (null == t) return fz(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : fB(e, t.endKey, t.end - 1) + 1,
                i = fB(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), fz(e, i, r));
        })(q, O, b),
        $ = o.useRef(G),
        U = o.useRef(q),
        z = o.useRef(D),
        B = o.useRef(null),
        K = o.useRef(null),
        H = o.useRef(new Set()),
        W = o.useRef(null),
        V = o.useRef(!1),
        X = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = V.current ? fH(C.current) : null;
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
        for (let n of fK) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of fK) e.removeEventListener(n, t);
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
                    return ((n = Math.min(e.length, t.end + 30)), fz(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), fz(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? fz(e, a, t.end) : null;
            })(U.current, $.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, eM.P6)(t) : null != n && F(n);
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
                    (j(), F($.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let s = z.current.findIndex(
                    (t) => ("user" === t.kind || "closing" === t.kind) && (t.message.id === e || dS(t.message) === e),
                );
                if (-1 === s) {
                    (0, eM.P6)(t) && (J.current = e);
                    return;
                }
                (j(),
                    (K.current = () => {
                        (C.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    F(((n = U.current), fz(n, (l = Math.max(0, s - 30)), l + 60))));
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
                            let t = $.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        Z());
                },
                recordAnchor: Y,
                showLatest(e) {
                    if (((V.current = !1), null == $.current.endKey)) {
                        ((K.current = null), F(null), e?.());
                        return;
                    }
                    ((K.current = e ?? null), F(null));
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
    let et = null == G.endKey;
    (o.useLayoutEffect(() => I?.(et), [et, I]),
        o.useLayoutEffect(() => {
            (($.current = G), (U.current = q), (z.current = D));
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
                    })(W, t, n);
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
                    s = V.current && i.some((e) => "user" === e.kind);
                if (r && v.current && null != fH(l)) (j(), F($.current), (V.current = !0), X());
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
            H.current = new Set(q);
        }, [t, n, D, q, G.start, G.end, L, x, ee, v, j, y, X, Y, Z]));
    let en = o.useMemo(() => iH(n), [n]),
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
        er = (0, h.bG)([i5.A], () => i5.A.getQueuedMessages(t), [t]),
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
                    let t = new Map();
                    for (let n of e) {
                        if (dC(n)) continue;
                        let e = dE(n);
                        dI(e.id) && (t.set(e.id, e), n.id !== e.id && dI(n.id) && t.set(n.id, e));
                    }
                    return t;
                })(n),
            [n],
        ),
        es = n.at(-1),
        eu =
            (es?.role !== "assistant" || null == es.awaitingUser || null == es.secretRequest
                ? null
                : (0, n3.BL)(es)
                  ? es.awaitingUser
                  : null) ?? void 0,
        eo = (0, h.bG)([i3.A], () => i3.A.getSettings(t)?.secrets, [t]),
        ec = (0, cG.WT)(t),
        ed = o.useMemo(() => i2(n, eo), [n, eo]);
    if (!(0, n3.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(cz.x7, cz.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: cz.Ub, children: (0, u.jsx)(th.y, {}) }),
            });
        let e = "unavailable" === l ? em.default.Td4Sf4 : em.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: cz.x7,
            children: (0, u.jsx)(cK, { role: "assistant", children: (0, u.jsx)(fw, { content: eh.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(cB.Provider, {
        value: H,
        children: (0, u.jsxs)("ol", {
            ref: E,
            className: cz.x7,
            children: [
                D.slice(G.start, G.end).map((e) => {
                    let n = e.message,
                        l = dS(n),
                        i = null != p && (p === l || p === n.id);
                    if ("closing" !== e.kind)
                        return (0, u.jsx)(
                            fF,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && _ === n.id,
                                replying: "user" === e.kind && i,
                                currentUserId: "user" === e.kind ? L : void 0,
                                replyTo: "user" === e.kind && null != n.in_reply_to ? ea.get(n.in_reply_to) : void 0,
                                onJumpTo: "user" === e.kind ? Q : void 0,
                                onReply: "user" === e.kind ? g : void 0,
                            },
                            e.key,
                        );
                    let a = n === es;
                    return (0, u.jsx)(
                        fF,
                        {
                            row: e,
                            projectId: t,
                            highlighted: _ === l || _ === n.id,
                            replying: i,
                            replyTo: null != n.in_reply_to ? ea.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            onReply: g,
                            planVersion: el.get(n.render_id),
                            pickedIdeaIds: ei.get(n.render_id),
                            secretRequestAwaiting: a ? eu : void 0,
                            secretRequestStatus: ed.get(n.render_id),
                            isNewest: a,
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
                              cK,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(fw, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(cU, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eu && et
                    ? (0, u.jsx)(cK, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(fw, {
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
                et ? (0, u.jsx)(dk, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var fV = n(731084),
    fX = n(336288),
    fY = n(966507),
    fZ = n(187447);
function fJ(e) {
    let { activity: t, id: n } = e,
        l = (0, n2.j)(),
        { text: r, revealing: i } = d8(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: fZ.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(nJ.Ch, {
                ref: a,
                onScroll: f,
                className: fZ.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(oR.PT, fZ.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, oM.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var fQ = n(53659);
function f0(e) {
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
        y = (0, fV.xu)({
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
        w = (0, fY.A)(l),
        A = (0, fV.e5)(y, l, w),
        I = y === fV.kx["0"],
        C = y === em.default.rOmyii,
        [S, N] = o.useState(p ?? A),
        [E, _] = o.useState(C);
    E !== C && _(C);
    let P = (0, n2.j)();
    (r || C || E || (0, fV.E4)(A, S) || (!P && !I)) && S !== A && N(A);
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
        ((L.current = I), !I && (0, fV.E8)(T.current) && N(M.current));
    }, [I]),
        o.useEffect(() => {
            if (!P) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, fV.E8)(T.current) ? D.current + 1 : 0), N((0, fV.Ov)(D.current)))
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
        G = o.useCallback(() => {
            q && null != O && j((e) => (e === O ? null : O));
        }, [q, O]),
        $ = o.useCallback(() => j(null), []);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: F,
        onRequestClose: $,
        renderPopout: () => (0, u.jsx)(fJ, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(ev.D, {
                innerRef: x,
                className: d()(fQ.hF, q && fQ.Xd),
                "aria-label": eh.intl.string(
                    i
                        ? em.default.qqlUiW
                        : y === em.default.j8tmjK
                          ? em.default.j8tmjK
                          : I
                            ? fV.kx["0"]
                            : em.default["Uuj/gh"],
                ),
                "aria-expanded": F,
                "aria-describedby": F ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: G,
                children: [
                    (0, u.jsx)("span", {
                        className: fQ.bl,
                        children: (0, u.jsx)(fX.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: fQ.xu,
                        "aria-hidden": !!c || !!I || !!C || void 0,
                        children:
                            P && !C
                                ? (0, u.jsx)(oD.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: fQ.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: fQ.yE,
                                      children: S,
                                  }),
                    }),
                    C && null != l ? (0, u.jsx)(tp.A, { children: (0, fV.FC)(l) }) : null,
                ],
            }),
    });
}
let f1 = { second: 1e3, minute: 6e4 };
function f2(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = f1[t];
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
var f4 = n(719374);
function f3(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = f2(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: f4.$,
        "data-conjure-turn-timer": !0,
        children: (0, n6.C7)(l),
    });
}
function f5(e) {
    let { startedAt: t } = e,
        n = f2(t, "minute");
    return (0, u.jsx)(tp.A, { role: "timer", children: (0, n6.Us)(n) });
}
var f7 = n(885574),
    f8 = n(242779),
    f6 = n(436804);
function f9(e) {
    return e.toLocaleString();
}
function me(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: f6.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: f6.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [f9((0, f8.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    f9(n.input_tokens),
                    " in \xb7 ",
                    f9(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${f9(n.cache_creation_input_tokens)} cache write \xb7 ${f9(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function mt(e) {
    let { project: t } = e,
        n = (0, f8.wU)(t.compaction),
        l = (0, f8.wU)(t.classifier),
        r = (0, f8.wU)(t.image),
        i = (0, f8.wV)(t.orchestrator, t.codegen),
        a = (0, f8.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: f6.si,
        role: "dialog",
        "aria-label": eh.intl.string(em.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: f6.Q$,
                children: (0, u.jsxs)("div", {
                    className: f6.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eh.intl.formatToPlainString(em.default.gMuw5d, {
                                mp: f9((0, f8.a7)(t.cost_usd)),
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
            (0, u.jsx)(me, { label: eh.intl.string(em.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(me, { label: eh.intl.string(em.default.ANCEo3), usage: n }),
            (0, u.jsx)(me, { label: eh.intl.string(em.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(me, { label: eh.intl.string(em.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: f6.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eh.intl.string(em.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, f8.sj)(a) ? "\u2014" : `${Math.round(100 * (0, f8.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function mn(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(mt, { project: t }),
        children: (e) =>
            (0, u.jsx)(ev.D, {
                innerRef: n,
                className: f6.Y$,
                "aria-label": eh.intl.string(em.default.Z96gxQ),
                ...e,
                children: (0, u.jsx)(f7.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var ml = n(997421);
function mr(e) {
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
        g = (0, eF.Zv)(t),
        x = (0, h.bG)([tY.A], () => tY.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, h.bG)([tY.A], () => (0, tZ.fc)(tY.A.getPublishStatus(t), tY.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, fV.E8)(e) || e === eh.intl.string(em.default.mKK6wB) || e === eh.intl.string(em.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == m ? null : (0, fV.uc)(m),
        A = null != i,
        I = i ?? (n ? l : void 0),
        C = n || r || A || !0 === f;
    return (0, u.jsxs)("div", {
        className: ml.jf,
        children: [
            (0, u.jsxs)("div", {
                className: ml.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    C || a || g || x
                        ? (0, u.jsx)(f0, {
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
                    null != I ? (0, u.jsx)(f3, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, u.jsx)(f5, { startedAt: I }) : null,
            null == m || null == w
                ? null
                : (0, u.jsxs)("span", {
                      className: ml.BP,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": w.aria,
                              children: w.text,
                          }),
                          (0, u.jsx)(mn, { project: m }),
                      ],
                  }),
            "open" === p
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eh.intl.formatToPlainString(em.default["tCo+ZM"], { status: (0, fV.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: ml.XF,
                      children: (0, fV.Db)(p),
                  }),
        ],
    });
}
var mi = n(698638),
    ma = n(608711);
function ms(e) {
    let t,
        n,
        l,
        r,
        {
            projectId: i,
            restoreState: a,
            onRestoreVersion: s,
            onImportProject: c,
            escapeScopeRef: d,
            visible: f = !0,
        } = e,
        m = (0, h.bG)([i5.A], () => i5.A.getMessages(i), [i]),
        g = (0, h.bG)([eM.Ay], () => eM.Ay.getConnState(i), [i]),
        x = (0, h.bG)([i5.A], () => i5.A.getProjectUsage(i), [i]),
        v = (0, h.bG)([i5.A], () => i5.A.getThinkingActivity(i), [i]),
        b = (0, h.bG)([i5.A], () => i5.A.isCompacting(i), [i]),
        j = (0, h.bG)([i5.A], () => i5.A.getModelRetry(i), [i]),
        y = (0, h.bG)([i5.A], () => i5.A.isSaving(i), [i]),
        w = (0, h.bG)([iT.A], () => iT.A.getModelSettings(i), [i]),
        k = o.useRef(null),
        A = o.useRef(null),
        I = o.useRef(null),
        C = o.useRef(null),
        {
            stickToBottomRef: S,
            pinned: N,
            atBottom: E,
            unpin: _,
            pinToBottom: P,
            scrollToBottom: M,
            releasePinHold: R,
            showsLatest: T,
            showsLatestRef: L,
            handleShowsLatestChange: D,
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
                    for (let e of fK) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of fK) t.removeEventListener(e, f);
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
        })(A),
        O = o.useCallback(() => {
            (P(), I.current?.showLatest(M));
        }, [P, M]),
        F = o.useCallback(() => {
            function e() {
                let e = k.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (R(), L.current ? e() : I.current?.showLatest(e));
        }, [R, L]),
        G = o.useCallback(() => {
            (q(), I.current?.handleScroll());
            let e = C.current;
            null != e && (e.position = S.current ? null : (I.current?.snapshot() ?? null));
        }, [q, S]),
        $ = o.useContext(eW.A) === i;
    o.useLayoutEffect(() => {
        if (!$) return;
        let e = { position: eX.A.getProjectView(i).chatScroll };
        return ((C.current = e), () => (0, eV.g7)(i, { chatScroll: e.position }));
    }, [$, i]);
    let U = o.useRef(!$);
    (o.useLayoutEffect(() => {
        if (U.current || !(0, n3.i_)(m)) return;
        U.current = !0;
        let e = eX.A.getProjectView(i).chatScroll;
        null != e && I.current?.restore(e) !== !0 && null != C.current && (C.current.position = null);
    }, [m, i]),
        o.useLayoutEffect(() => {
            let e = k.current;
            if (null == e) return;
            let t = A.current?.getScrollerNode(),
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
                    r && (S.current ? M() : I.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [M, S]),
        o.useEffect(() => {
            (0, eM.ensureConnection)(i);
        }, [i]),
        (0, aw.E1)(i, (0, n2.j)()));
    let z = (function (e) {
            let t = (0, tn.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, h.bG)([e6.A], () => (null == n ? null : (e6.A.getGuild(n)?.name ?? null))),
                [r, i] = o.useState(null),
                a = t?.missingSurface ?? null;
            return null == a || r === e
                ? null
                : {
                      message: eh.intl.format("channel" === a ? em.default["1cm4fj"] : em.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(i),
        B = (function (e) {
            let t = (0, h.bG)([ap.A], () => ap.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : ag.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = ah.A.getSubmitRequestURL();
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
        })(i),
        K =
            ((t = (0, h.bG)([i0.A], () => i0.A.getFailure(i))),
            (n = o.useCallback(() => (0, i1.CM)(i), [i])),
            null == t
                ? null
                : {
                      message: eh.intl.format(em.default.Up6Ssw, { reason: t }),
                      retry: { text: eh.intl.string(em.default["ywA+ET"]), onClick: n },
                  }),
        H = (0, h.bG)([i0.A], () => i0.A.getSetupStartedAt(i), [i]),
        [W, V] = o.useState(null),
        X = W?.projectId === i ? W.target : null,
        [Y, Z] = o.useState(0),
        J = o.useCallback(
            (e) => {
                (V({ projectId: i, target: e }), Z((e) => e + 1));
            },
            [i],
        ),
        Q = o.useCallback(() => V(null), []),
        ee = o.useCallback(() => {
            null != X && I.current?.jumpTo(X.id);
        }, [X]),
        et = o.useCallback(
            (e, t, n) => {
                (O(), (0, eM.dv)(i, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [O, i],
        ),
        en = o.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    (O(), n(e, t, l));
                    return;
                }
                et(e, t, l);
            },
            [O, et],
        ),
        el = o.useCallback(
            (e) => {
                let t = iN.A.getCopy(i);
                if (null != t && !t.updatesPaused)
                    return void (
                        !iR &&
                        ((iR = !0),
                        (0, eo.A)({
                            title: eh.intl.string(em.default["5+rrdk"]),
                            subtitle: eh.intl.string(em.default.vroUpo),
                            confirmText: eh.intl.string(em.default.m6iDSK),
                            cancelText: eh.intl.string(eh.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                iR = !1;
                            },
                        }))
                    );
                e();
            },
            [i],
        ),
        er = o.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lJ)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eM.re)(e, l.nonce),
                        (function (e) {
                            let t = lJ.get(e);
                            (lJ.delete(e), l0(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(i) ||
                i5.A.isThinking(i)) &&
                (0, eM.fu)(i);
        }, [i]),
        ei = o.useCallback(
            (e) => {
                (O(), (0, l2.RQ)(i, e.implementation_prompt));
            },
            [O, i],
        ),
        ea = o.useCallback(
            (e) => {
                (O(), (0, l2.RQ)(i, e));
            },
            [O, i],
        ),
        [es, eu] = (function (e) {
            let [t, n] = o.useState(() => aA(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? aA(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(i),
        ec = (function (e) {
            let t = (0, h.bG)([iN.A], () => iN.A.getCopy(e), [e]),
                { lastSync: n, manualPublish: l } = (0, iE.cg)(e),
                r = (0, h.bG)([iN.A], () => iN.A.getUpstreamUpdate(e), [e]),
                i = o.useCallback(() => {
                    (0, iN.N)(e);
                }, [e]);
            return o.useMemo(() => {
                if (null != t) {
                    let e = t.sourceName;
                    if (t.updatesPaused)
                        return {
                            tone: "neutral",
                            title: eh.intl.string(em.default.afXzZ1),
                            subtitle:
                                null != e
                                    ? eh.intl.formatToPlainString(em.default["+lAaTT"], { name: e })
                                    : eh.intl.string(em.default["O/blcf"]),
                            action: null,
                            onDismiss: null,
                        };
                    if (n?.status === "held")
                        return {
                            tone: "warning",
                            title: eh.intl.string(em.default["VzGvA/"]),
                            subtitle: null,
                            action: {
                                label: eh.intl.string(em.default.tIYcrF),
                                prompt: eh.intl.string(em.default.setC1f),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    if (l) return null;
                    if (n?.status === "failed")
                        return {
                            tone: "critical",
                            title: eh.intl.string(em.default.H6hbWW),
                            subtitle: null,
                            action: {
                                label: eh.intl.string(em.default.sQQL6V),
                                prompt: eh.intl.string(em.default.WpSU8x),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    let r = n?.lastUpdatedAtMs ?? (n?.status === "updated" ? n.atMs : null);
                    if (null != r) {
                        let e = i_(r);
                        return {
                            tone: n?.status === "updated" ? "positive" : "neutral",
                            title: eh.intl.string(em.default["5/M5Gm"]),
                            subtitle: eh.intl.formatToPlainString(em.default.c2b5Fe, { time: e }),
                            action: {
                                label: eh.intl.string(em.default.j3UtB9),
                                prompt: eh.intl.string(em.default.gXV1cv),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    }
                    return {
                        tone: "neutral",
                        title: eh.intl.string(em.default["5/M5Gm"]),
                        subtitle:
                            null != e
                                ? eh.intl.formatToPlainString(em.default["F/Sm+O"], { name: e })
                                : eh.intl.string(em.default.uXeVun),
                        action: null,
                        onDismiss: null,
                    };
                }
                return null != r
                    ? {
                          tone: "info",
                          title: eh.intl.string(em.default.UEv41P),
                          subtitle: null != r.updatedAtMs ? i_(r.updatedAtMs) : null,
                          action: {
                              label: eh.intl.string(em.default.aE9VFn),
                              prompt: eh.intl.string(em.default.D1ITKf),
                              emphasis: "primary",
                          },
                          onDismiss: i,
                      }
                    : null;
            }, [t, i, n, l, r]);
        })(i),
        ed = o.useCallback(() => et(eh.intl.string(em.default["t5CN3+"])), [et]),
        ef = o.useCallback(
            (e, t, n) => {
                (O(), (0, l2.RQ)(i, e, { clarificationAnswers: t, attachments: n }));
            },
            [O, i],
        ),
        ep = o.useCallback((e) => (0, iL.X)(i, e), [i]),
        eg = o.useCallback((e) => (0, na.vX)(i, e), [i]),
        ev = o.useCallback((e) => (0, no.gn)(i, "chat", Array.from(e), eg), [i, eg]),
        eb = a?.status === "restoring",
        ej = "open" === g && !eb,
        ey = m[m.length - 1],
        ew = ey?.render_id ?? null,
        ek = null != ey && "assistant" === ey.role && null != ey.proposal,
        eA = ey?.role === "assistant" ? (ey.proposal ?? null) : null,
        eI = null != eA ? ey.id : null,
        eC = o.useMemo(() => iH(m), [m]),
        eS = o.useRef(!1),
        eN = o.useRef(null),
        eE = o.useRef(!0);
    (o.useEffect(
        () => (
            (eE.current = !0),
            () => {
                eE.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            eN.current = null;
        }, [i]),
        o.useEffect(() => {
            (ej && null != eC) || (eN.current = null);
        }, [ej, eC]));
    let e_ = o.useRef({
        canSend: ej,
        pendingProposalMessageId: eI,
        pendingPlanId: eC,
        lastMessageKey: ew,
        projectId: i,
    });
    o.useLayoutEffect(() => {
        e_.current = { canSend: ej, pendingProposalMessageId: eI, pendingPlanId: eC, lastMessageKey: ew, projectId: i };
    }, [ej, eI, eC, ew, i]);
    let eP = o.useCallback(async () => {
            let e = eC ?? eI,
                t = null != e && eN.current?.key === e && eN.current.lastMessageKey === ew;
            if (!eS.current && ej && !t) {
                eS.current = !0;
                try {
                    if ((O(), null != eA && !(await iK(i, eA)))) return;
                    let e = e_.current;
                    if (!eE.current || !e.canSend || e.projectId !== i || e.pendingProposalMessageId !== eI) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eN.current?.key === t && eN.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eN.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, l2.RQ)(i, eh.intl.string(em.default.Zc7gML)));
                } finally {
                    eS.current = !1;
                }
            }
        }, [ej, O, i, eA, eI, eC, ew]),
        [eR, eT] = o.useState(null),
        eL = o.useMemo(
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
                                    !(0, n3.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, n3.BL)(t) ||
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
                })(m),
            [m],
        ),
        eD = null != eL && eL.id !== eR ? eL : null,
        eq = o.useCallback(() => {
            null != eD && eT(eD.id);
        }, [eD]),
        [eO, eF] = o.useState(null),
        eG = (function (e) {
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
        })(i),
        e$ = ey?.appBuildRequest != null && (0, n3.BL)(ey) && ey.appBuildRequest.id !== eO ? ey.appBuildRequest : null,
        eU = eG.request ?? (null == eD ? e$ : null),
        ez = null == eG.request ? eD : null,
        eB = null != eU && eU === eG.request,
        { close: eK, sent: eH } = eG,
        eY = eG.request?.id,
        eZ = o.useCallback(() => {
            eB ? eK() : null != eU && eF(eU.id);
        }, [eU, eB, eK]),
        eJ = o.useCallback(
            (e) => {
                (null != eY && eH(eY),
                    (0, p.P0)({
                        text: eh.intl.formatToPlainString(em.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eY, eH],
        ),
        eQ = (function (e, t) {
            let n = (0, h.bG)([i3.A], () => i3.A.getSettings(e), [e]),
                l = al(),
                r = o.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ac;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, n3.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: i2(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = ar(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: aa(e.id, t, l),
                                              superseded: ai(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = ao(i, t);
                                return a > 0 ? { id: r.id, needed: a, form: s } : null;
                            }
                            return null;
                        })(t, n, l),
                    [t, n, l],
                ),
                [i, a] = o.useState(null),
                s = r?.id,
                u = o.useCallback(() => {
                    null != s && a(s);
                }, [s]);
            return { ask: null != r && r.id !== i ? r : null, dismiss: u };
        })(i, m),
        [e0, e1] = o.useState(null),
        e2 = ez?.id ?? eU?.id,
        e4 = null != eD || null != eU;
    o.useLayoutEffect(() => {
        let e = A.current?.getScrollerNode(),
            t = e0?.firstElementChild;
        if (null == e0 || null == e || !(0, nn.vq)(t, HTMLElement) || null == e2) return;
        function n() {
            S.current && M();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - e0.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [e0, e2, A, M, S]);
    let e3 = ax({
            historyLoaded: (0, h.bG)([i5.A], () => i5.A.hasLoadedHistory(i), [i]),
            historyUnavailable: (0, h.bG)([i5.A], () => i5.A.isHistoryUnavailable(i), [i]),
            connState: g,
        }),
        e5 = !(0, n3.i_)(m),
        e7 = "loading" === e3 && e5,
        e8 = o.useMemo(() => {
            for (let e = m.length - 1; e >= 0; e--) {
                let t = m[e];
                if ("assistant" === t.role && !(0, n3.BL)(t)) return t;
            }
        }, [m]),
        e9 = null != e8,
        te = (0, iW.XY)(i, f, e9, es),
        tt =
            ((l = (0, h.bG)([i5.A], () => i5.A.getMessages(i), [i])),
            (r = (0, h.bG)([i5.A], () => i5.A.getQueuedMessages(i), [i])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(l, r),
                [l, r],
            )),
        tl = null != e8 ? (0, av.S)(e8) : void 0,
        tr = ek && ej ? eP : void 0,
        ti = o.useCallback(() => {
            let e = e_.current;
            eE.current &&
                e.canSend &&
                e.projectId === i &&
                null != e.pendingPlanId &&
                (eN.current?.key !== e.pendingPlanId || eN.current.lastMessageKey !== e.lastMessageKey) &&
                ((eN.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                O(),
                (0, l2.RQ)(i, eh.intl.string(em.default.EMgIuY)));
        }, [O, i]),
        [ta, ts] = o.useState(null),
        [tu, to] = o.useState(e9);
    (tu !== e9 && (to(e9), e9 || ts(null)),
        o.useEffect(() => {
            if (!e9) return;
            let e = A.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? ts(null)
                        : ts(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [e9, e8?.steps, T]));
    let tc = T ? ta : "bottom",
        td = o.useMemo(() => {
            var e;
            return null != e8 ? ((e = e8.steps), (0, n4.w)(e) ?? eh.intl.string(em.default.t8skVB)) : "";
        }, [e8]),
        tf = o.useMemo(() => (null != e8 ? ((0, n4.lt)(e8.steps) ?? e8.todos) : void 0), [e8]),
        tm = e8?.provisionalTodo,
        th = null != e8 && n5(e8),
        tp = o.useMemo(() => {
            var e;
            return null != e8 ? ((e = e8.steps), aW((0, n4.Jf)(e, !0).tasks)) : void 0;
        }, [e8]);
    return (0, u.jsxs)("section", {
        ref: k,
        "data-conjure-chat": !0,
        className: ma.TE,
        children: [
            ej
                ? (0, u.jsx)(n1.A, {
                      title: eh.intl.string(em.default.gy7byi),
                      description: eh.intl.string(em.default["dkv/WO"]),
                      icons: mi.ir,
                      onDrop: ev,
                  })
                : null,
            (0, u.jsx)(lZ, {
                onJumpToActivity: F,
                line: td,
                placement: e9 && "top" === tc ? "top" : null,
                todos: tf,
                todosLive: th,
                provisionalTodo: tm,
                agents: tp,
            }),
            (0, u.jsxs)("div", {
                className: ma.JX,
                children: [
                    (0, u.jsx)(nJ.Ch, {
                        ref: A,
                        onScroll: G,
                        scrollbarGutter: e7 ? "both-edges" : "stable",
                        className: E ? ma.N$ : `${ma.N$} ${ma.hB}`,
                        children: (0, u.jsx)(ab.Fu.Provider, {
                            value: i,
                            children: (0, u.jsx)(fW, {
                                projectId: i,
                                messages: m,
                                emptyState: e3,
                                liveClarificationId: ez?.id,
                                onPickIdea: ej ? ei : void 0,
                                onAskForIdeas: ej ? ed : void 0,
                                draftHasText: es,
                                onApprovePlan: ej ? ti : void 0,
                                onRestoreVersion: eb || e9 ? void 0 : s,
                                onCardReply: ej ? ea : void 0,
                                replyingToId: X?.id ?? null,
                                onReply: ej ? J : void 0,
                                scrollerRef: A,
                                stickToBottomRef: S,
                                pinned: N,
                                onUnpin: _,
                                onPinToBottom: P,
                                onScrollToBottom: M,
                                handleRef: I,
                                onShowsLatestChange: D,
                            }),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: ma.NJ,
                        children: (0, u.jsx)(mr, {
                            projectId: i,
                            thinking: e9,
                            turnStartedAt: tl,
                            restoring: eb,
                            remixStartedAt: H,
                            recalling: e7,
                            thinkingActivity: v,
                            compacting: b,
                            retry: j,
                            saving: y,
                            projectUsage: x,
                            connState: g,
                        }),
                    }),
                    null == ez
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e1,
                              className: ma.B5,
                              children: (0, u.jsx)(
                                  iS,
                                  { projectId: i, clarification: ez, onSubmit: ej ? ef : void 0, onDismiss: eq },
                                  ez.id,
                              ),
                          }),
                    null == eU
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e1,
                              className: ma.B5,
                              children: (0, u.jsx)(
                                  rh,
                                  { projectId: i, request: eU, canSend: ej, onDismiss: eZ, onSent: eB ? eJ : void 0 },
                                  eU.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: ma.Jx,
                children: [
                    (0, u.jsx)(lZ, {
                        onJumpToActivity: F,
                        line: td,
                        placement: e9 && "bottom" === tc ? "bottom" : null,
                        todos: tf,
                        todosLive: th,
                        provisionalTodo: tm,
                        agents: tp,
                    }),
                    (0, u.jsx)(ri, { projectId: i }),
                    null == te ? null : (0, u.jsx)(iQ, { pending: te }, te.publishTurnId),
                    null == K
                        ? null
                        : (0, u.jsx)("div", {
                              className: ma.qB,
                              children: (0, u.jsx)(nQ.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: K.message,
                                  action: K.retry,
                              }),
                          }),
                    null == z
                        ? null
                        : (0, u.jsxs)("div", {
                              className: ma.Db,
                              children: [
                                  (0, u.jsx)(nQ.w, { type: "warning", role: "status", message: z.message }),
                                  (0, u.jsx)("div", {
                                      className: ma.jU,
                                      children: (0, u.jsx)(ex.m, {
                                          text: eh.intl.string(eh.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(tw.K, {
                                              "aria-label": eh.intl.string(eh.t.WAI6xu),
                                              icon: n0.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: z.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == B
                        ? null
                        : (0, u.jsx)("div", {
                              className: ma.qB,
                              children: (0, u.jsx)(nQ.w, {
                                  type: B.blocked ? "critical" : "warning",
                                  role: B.blocked ? "alert" : "status",
                                  message: B.message,
                              }),
                          }),
                    null == eQ.ask ? null : (0, u.jsx)(am, { projectId: i, ask: eQ.ask, onDismiss: eQ.dismiss }),
                    null == ec || e4 ? null : (0, u.jsx)(iM, { bar: ec, canSend: ej && !e9, onSendPrompt: et }),
                    (0, u.jsx)(cL, {
                        projectId: i,
                        escapeScopeRef: d,
                        canSend: ej,
                        running: e9,
                        restoring: eb,
                        onSend: en,
                        replyingTo: X,
                        onCancelReply: Q,
                        onJumpToReplying: ee,
                        replyFocusNonce: Y,
                        confirmBeforeSend: el,
                        onInterrupt: ej ? er : void 0,
                        onUploadFile: eg,
                        onImport: c,
                        onSendToOtherProjects: e4 ? void 0 : eG.open,
                        onApprove: tr,
                        questionOpen: e4,
                        secretPending: eQ.ask?.form.kind === "keys",
                        modelSettings: w,
                        onModelSettingsChange: ep,
                        onDraftHasTextChange: eu,
                        queued: tt,
                        aiPaused: B?.blocked === !0,
                        visible: f,
                    }),
                ],
            }),
        ],
    });
}
var mu = n(283973);
function mo(e) {
    let { projectId: t } = e,
        l = (0, h.bG)(
            [te.Ay],
            () => {
                let e = te.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, te.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = o.useRef(null);
    if (null == l) return null;
    let i = eh.intl.string(em.default["08CnFY"]);
    return (0, u.jsx)(ty.Q, {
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
            return (0, u.jsx)(t9.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: mu.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var mc = n(761508),
    md = n(209695);
function mf(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function mm(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function mh(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function mp(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function mg(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function mx(e) {
    return eh.intl.string("preview" === e ? em.default["2yLYlG"] : em.default.eiAi57);
}
let mv = ["all", "preview", "stable", "web"];
function mb(e) {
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
function mj(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eh.intl.formatToPlainString(em.default["XO/bN4"], {
              p50: mf(e.memory_p50_bytes ?? 0),
              p999: mf(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let my = {
    logs: () => em.default.KtPwZU,
    db: () => em.default["7l+DFG"],
    db_preview: () => em.default.FAuffi,
    runtime: () => em.default["Gkl+ab"],
    runtime_preview: () => em.default.ynpJzv,
    bot: () => em.default["5/i0cj"],
    bot_preview: () => em.default.m2jsnw,
};
var mw = n(911608),
    mk = n(177427),
    mA = n(400154);
function mI(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: mA.Mf, children: t });
}
function mC(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: mk.KE,
        children: [
            (0, u.jsx)("div", {
                className: mk.IQ,
                children:
                    "loading" === n
                        ? (0, u.jsx)(th.y, { type: th.t.PULSING_ELLIPSIS })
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
                                  children: eh.intl.formatToPlainString(em.default.INVO50, { time: mp(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(b.$, { variant: "secondary", size: "sm", text: eh.intl.string(em.default.oKEgiu), onClick: l }),
        ],
    });
}
function mS(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function mN(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: mk.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: mk.Gf, children: t }),
            n,
        ],
    });
}
function mE(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: mk.N8,
        children: [
            (0, u.jsxs)("div", {
                className: mk.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: mk.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: mk.kS,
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
function m_(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: mk.N8,
        children: [
            (0, u.jsxs)("div", {
                className: mk.x7,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, u.jsx)(mw.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? mk.dh : void 0,
            }),
        ],
    });
}
function mP(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(mE, {
            label: eh.intl.string(em.default.SXP7pD),
            value: eh.intl.string(em.default.E5hKVi),
            hint: mb(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(mE, {
            label: eh.intl.string(em.default.SXP7pD),
            value: "\u2014",
            hint: eh.intl.string(em.default.AGvoMJ),
        });
    let l = mj(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mE, { label: eh.intl.string(em.default["H/X+FI"]), value: mm(n.cpu_ms) }),
            null != l ? (0, u.jsx)(mE, { label: eh.intl.string(em.default.lmFmMO), value: l }) : null,
        ],
    });
}
function mM(e) {
    let { analytics: t } = e,
        n = eh.intl.string(em.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(mN, { title: n, children: (0, u.jsx)(mS, { children: mb(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? my[t] : null) ? eh.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(mN, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(mS, { children: eh.intl.string(em.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          mE,
                          {
                              label: n,
                              value: eh.intl.formatToPlainString(em.default["w/2voO"], { cpu: mm(t.cpu_ms) }),
                              hint: mj(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function mR(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(mN, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(mS, { children: eh.intl.string(em.default.umcjif) }),
        })
    );
}
function mT(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(mE, {
                      label: eh.intl.formatToPlainString(em.default["01ZMS4"], { env: mx(n) }),
                      value: ((t = l.connected), eh.intl.string(t ? em.default.Wv025I : em.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(mE, {
                      label: eh.intl.string(em.default["z1dh+F"]),
                      value: mh(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${mp(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(mE, { label: eh.intl.string(em.default.Iz5GnJ), value: mh(l.guild_count) }),
                  (0, u.jsx)(mE, {
                      label: eh.intl.string(em.default["7UqtNv"]),
                      value: mh(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eh.intl.formatToPlainString(em.default.MasSly, {
                                    code: l.last_close_code,
                                    time: mp(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default["x3+JXJ"]),
                            value: mh(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(mE, { label: mx(n), value: eh.intl.string(em.default.lTHQss) });
}
function mL(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(mE, {
        label: mx(t),
        value: eh.intl.formatToPlainString(em.default["Xq+wHT"], {
            requests: mh(n.requests),
            failures: mh(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eh.intl.formatToPlainString(em.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: mp(n.last_failure.at),
                  })
                : eh.intl.formatToPlainString(em.default["7KlGT6"], { time: mp(n.since) }),
    });
}
function mD(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mE, {
                label: eh.intl.formatToPlainString(em.default["92gVTm"], { env: mx(t) }),
                value: mh(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    mE,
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
                                  ? eh.intl.formatToPlainString(em.default.wxAWNv, { time: mp(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function mq(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(mE, {
        label: mx(t),
        value: eh.intl.formatToPlainString(em.default.suAOj9, { calls: mh(n.calls), errors: mh(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function mO(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(mN, {
            title: t,
            children: (0, u.jsx)(mS, { children: eh.intl.string(em.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(mN, {
        title: t,
        children: [
            (0, u.jsx)(mE, {
                label: eh.intl.string(em.default.xtD4Zp),
                value: mh(n.requests),
                hint: eh.intl.formatToPlainString(em.default["7KlGT6"], { time: mp(n.since) }),
            }),
            (0, u.jsx)(mE, { label: eh.intl.string(em.default.gfRhR3), value: mh(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(m_, {
                              label: eh.intl.string(em.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: mm,
                          }),
                          (0, u.jsx)(mE, {
                              label: eh.intl.string(em.default.mSKImM),
                              value: mm(n.cpu_ms_total / n.requests),
                              hint: eh.intl.formatToPlainString(em.default.JqMU05, {
                                  total: mm(n.cpu_ms_total),
                                  wall: mm(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(mE, {
                      label: eh.intl.string(em.default.LEJ5r3),
                      value: eh.intl.string(em.default["2Ekb2b"]),
                      hint: eh.intl.string(em.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(mE, { label: eh.intl.string(em.default.xvmL1D), value: mm(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(mE, {
                      label: eh.intl.string(em.default["4sQYwH"]),
                      value: mh(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(mE, {
                label: eh.intl.string(em.default.bQenOy),
                value: mh(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eh.intl.formatToPlainString(em.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(mE, { label: eh.intl.string(em.default.xgpn4Y), value: mg(n.build) }) : null,
        ],
    });
}
function mF(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eh.intl.string(em.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: mx("preview"), metrics: l },
                  { key: "stable", label: mx("stable"), metrics: n },
              ];
    return (0, u.jsx)(mN, {
        title: eh.intl.string(em.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(mE, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(mE, {
                                  label: eh.intl.formatToPlainString(em.default.u7kJJ4, { env: n }),
                                  value: mf(l.r2_bytes),
                                  hint: eh.intl.formatToPlainString(
                                      l.r2_truncated ? em.default.lH0oQw : em.default.m9h02S,
                                      { count: mh(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(m_, {
                                        label: eh.intl.formatToPlainString(em.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: mf,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mG(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(mI, {
        children: [
            (0, u.jsx)(mC, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(mO, {
                              title: eh.intl.string(em.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(mO, {
                              title: eh.intl.string(em.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(mF, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(mR, {
                                    title: eh.intl.string(em.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mT, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(mR, {
                                    title: eh.intl.string(em.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mL, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(mR, {
                                    title: eh.intl.string(em.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mD, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(mR, {
                                    title: eh.intl.string(em.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mq, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(mM, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(mN, {
                              title: eh.intl.string(em.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(mE, {
                                      label: mx("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? mg(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(mE, {
                                      label: mx("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? mg(t.deployments.stable_build)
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
var m$ = n(207438),
    mU = n(683438),
    mz = n(564218),
    mB = n(488412),
    mK = n(667931);
function mH(e, t) {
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
var mW = n(36986),
    mV = n(311540),
    mX = n(747653),
    mY = n(880449);
function mZ(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var mJ = n(575759),
    mQ = n(296032),
    m0 = n(872892);
let m1 = { running: m0.Vf, ok: m0.mo, error: m0.Sr };
function m2(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${m0.Om} ${m1[t]}`, role: "img", "aria-label": mB.Pv[t] });
}
function m4(e, t) {
    (0, nl.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function m3(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(ev.D, {
        className: m0.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: m0.sU,
                children: [
                    (0, u.jsx)(m2, { status: (0, mK.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: m0._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, mB.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, mB.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function m5(e) {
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
            (0, mz.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tb.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eh.intl.string(em.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(tj.rX, {
                    children: (0, u.jsx)(tj.Dr, {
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
            return (0, u.jsx)(tw.K, {
                ...e,
                buttonRef: l,
                icon: us.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function m7(e) {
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
            ((t = (0, h.yK)([fI.A], () => fI.A.getTimingTraces(f), [f])),
            (l = (0, h.yK)(
                [te.Ay],
                () => {
                    let e = te.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, h.bG)([mX.A], () => mX.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, mY.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => mH(t, m), [t, m])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        mH(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(mZ(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(mZ(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, mV.J)(mW.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return g.isEmpty
        ? (0, u.jsxs)("div", {
              className: m0.Ie,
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
                  (0, u.jsx)(mJ.y, {}),
              ],
          })
        : (0, u.jsxs)("div", {
              className: m0.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: m0.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: m0.fH,
                              children: (0, u.jsx)(mU.I, {
                                  query: m,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: eh.intl.string(em.default.zNEBix),
                                  "aria-label": eh.intl.string(em.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(mJ.y, {}),
                          (0, u.jsx)(m5, { projectId: f, traces: g.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(nJ.Ch, {
                      className: m0.XG,
                      children: [
                          (0, u.jsx)(mQ.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eh.intl.string(em.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: m0.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(m3, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, nl.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            m4(e, t.trace.id);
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
var m8 = n(678708),
    m6 = n(414499),
    m9 = n(714800),
    he = n(81466),
    ht = n(424383),
    hn = n(816943),
    hl = n(268791),
    hr = n(872351),
    hi = n(708988),
    ha = n(417270);
let hs = "Restart Agent",
    hu = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function ho(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function hc(e, t) {
    return { label: e, value: null != t && "" !== t ? mp(t) : "Unknown", icon: "calendar" };
}
function hd(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function hf(e, t, n, l) {
    let [r, i] = hu[n.status];
    return { label: e, value: `${hd(n.bytes)} of ${hd(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function hm(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = mp(e.at);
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
let hh = { main: "Main vs Remote", wip: "WIP vs Remote" };
function hp(e) {
    let t = `container ${ho(e.local)} \xb7 remote ${ho(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: hh[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${mh(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${mh(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${mh(n)} Ahead, ${mh(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let hg = ["main", "wip"],
    hx = {
        checkout: m8.FolderIcon,
        edit: rP.PencilIcon,
        remote: m6.CloudIcon,
        commits: m9.ListNumberedIcon,
        calendar: he.CalendarIcon,
        save: ht.SaveIcon,
        objects: op.ServerIcon,
        download: hn.CloudDownloadIcon,
        size: hl.SpeedometerIcon,
        file: o9.FileIcon,
    },
    hv = {
        ok: [oI.CircleCheckIcon, nw.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [lr.WarningIcon, nw.A.colors.ICON_FEEDBACK_WARNING],
        error: [oU.CircleXIcon, nw.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [hr.ArrowSmallUpIcon, nw.A.colors.ICON_MUTED],
        behind: [hi.ArrowSmallDownIcon, nw.A.colors.ICON_MUTED],
    };
function hb(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, h.bG)([fI.A], () => fI.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, m$.DK)(t), [t]),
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
                    `Updated ${mp(r)}`,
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
    return (0, u.jsxs)(mN, {
        title: eh.intl.string(em.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: mA.Lj,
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
                    if (!e.running || null != e.localError) return [hm(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            hm(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : mh(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = hg.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(hp))
                        : l.push(
                              { label: "Main", value: ho(e.heads.main), icon: "remote" },
                              { label: "WIP", value: ho(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? mh(e.commits) : "Unknown", icon: "commits" },
                            hc("Oldest Commit", e.oldest),
                            hc("Newest Commit", e.newest),
                            hm(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${mh(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${mh(t.loose)} loose (${mf(t.looseBytes)}) \xb7 ${mh(t.packed)} packed in ${n} (${mf(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${mh(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${mh(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                hf(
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
                                  hf("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = hx[r],
                        [s, o] = null != i ? hv[i] : [null, void 0];
                    return (0, u.jsx)(
                        mE,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: nw.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function hj(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, h.bG)([fI.A], () => fI.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, m$.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = fI.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, m$.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                l7.h.dispatch({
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
            let s = o.useCallback(() => (0, m$.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: hs,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, eo.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: mA.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: mA.nM,
                children: [
                    (0, u.jsx)(ro.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: ha.RetryIcon,
                        text: hs,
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
                            return `Restarted \xb7 new instance since ${mp(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${mp(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function hy(e, t) {
    return (0, u.jsx)(mE, {
        label: e,
        value: eh.intl.formatToPlainString(em.default.yHJxuP, { count: mh((0, f8.aM)(t)) }),
        hint: eh.intl.formatToPlainString(em.default.yxj1Va, {
            input: mh(t.input_tokens),
            output: mh(t.output_tokens),
            cacheRead: mh(t.cache_read_input_tokens),
        }),
    });
}
function hw(e) {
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
        } = ((t = (0, h.bG)([fI.A], () => fI.A.getLastTurnUsage(m), [m])),
        (n = (0, h.bG)([fI.A], () => fI.A.getLastCompaction(m), [m])),
        (l = (0, h.bG)([fI.A], () => fI.A.getLastCompactionDecline(m), [m])),
        (r = (0, h.bG)([fI.A], () => fI.A.getForceCompactionState(m), [m])),
        (i = (0, h.bG)([fI.A], () => fI.A.getSandboxRestartState(m), [m])),
        (a = (0, h.bG)([i5.A], () => i5.A.isThinking(m), [m])),
        (s = o.useCallback(() => (0, m$.Lj)(m), [m])),
        (c = o.useCallback(() => (0, m$.Lj)(m, !0), [m])),
        (d = o.useCallback(() => (0, m$.bq)(m), [m])),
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
        className: mA.Mf,
        children: [
            (0, u.jsx)(mC, { generatedAt: p?.generated_at ?? null, fetchState: g, onRefresh: x }),
            (0, u.jsx)(mN, {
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
                                  (0, u.jsx)(mE, {
                                      label: eh.intl.string(em.default["9nqym2"]),
                                      value: mh((0, f8.a7)(E.cost_usd)),
                                      hint: eh.intl.formatToPlainString(em.default.NCdUIh, { count: mh(E.turns) }),
                                  }),
                                  hy(eh.intl.string(em.default.xtxP0e), E.orchestrator),
                                  hy(eh.intl.string(em.default["9Sj3SX"]), E.codegen),
                                  hy(eh.intl.string(em.default.ANCEo3), (0, f8.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(mE, {
                                          label: eh.intl.string(em.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${mh(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(mN, {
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
                                  hy(eh.intl.string(em.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(mE, {
                                      label: eh.intl.string(em.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, f8.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(mN, {
                title: eh.intl.string(em.default.NbRk9a),
                children: [
                    null != j && null != M
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(m_, {
                                      label: eh.intl.string(em.default.Kw5wiQ),
                                      used: j.tokensAfter,
                                      max: M,
                                      formatValue: mh,
                                  }),
                                  (0, u.jsx)(mE, {
                                      label: eh.intl.string(em.default.mRbSns),
                                      value: `${mh(j.tokensBefore)} \u{2192} ${mh(j.tokensAfter)}`,
                                      hint: eh.intl.formatToPlainString(em.default.Vq3skS, {
                                          count: mh(j.retainedMessages),
                                          time: mp(j.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != M
                                      ? eh.intl.formatToPlainString(em.default.GMLCNv, { ceiling: mh(M) })
                                      : eh.intl.string(em.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default["4BX5KK"]),
                            value: `${mh(y.projected)} / ${mh(y.threshold)}`,
                            critical: !0,
                            hint: eh.intl.formatToPlainString(em.default["6ngCax"], { time: mp(y.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: mA.Lj,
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
                                    let t = mp(e.observedAt);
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
                        className: mA.Lj,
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
                                    let t = mp(e.observedAt);
                                    return eh.intl.formatToPlainString(
                                        "restarted" === e.outcome ? em.default["76mfqO"] : em.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, u.jsx)(hj, { projectId: m }),
                ],
            }),
            (0, u.jsx)(hb, { projectId: m }),
            (null != P || p?.analytics != null) &&
                (0, u.jsxs)(mN, {
                    title: eh.intl.string(em.default.EsSzCS),
                    children: [
                        null != P &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(mE, {
                                        label: eh.intl.string(em.default.CLXHAs),
                                        value: mp(P.instance_since),
                                        hint: eh.intl.string(em.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(mE, {
                                        label: eh.intl.string(em.default["8V8e1Z"]),
                                        value: mh(P.sockets),
                                    }),
                                    (0, u.jsx)(mE, {
                                        label: eh.intl.string(em.default["4pBzYW"]),
                                        value: P.turn_inflight
                                            ? eh.intl.string(em.default.Wv025I)
                                            : eh.intl.string(em.default["7/lsFY"]),
                                    }),
                                    P.queued_messages > 0 &&
                                        (0, u.jsx)(mE, {
                                            label: eh.intl.string(em.default["3oUYnv"]),
                                            value: mh(P.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, u.jsx)(mP, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(mN, {
                    title: eh.intl.string(em.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default.IlDBN3),
                            value: mh(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default["ZdzKR+"]),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mh(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default.cIhN2W),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: mh(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(mE, {
                            label: eh.intl.string(em.default["+fOn/q"]),
                            value: mh(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(mE, { label: eh.intl.string(em.default.kIHga0), value: mh(_.max_build_attempts) }),
                        (0, u.jsx)(mE, { label: eh.intl.string(em.default.Iw03yW), value: mh(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var hk = n(237528),
    hA = n(629584),
    hI = n(697361),
    hC = n(531893);
function hS(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: hC.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eh.intl.string(em.default.h1SE6R),
              }),
          });
}
function hN(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: hC.qf,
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
              className: hC.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function hE(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: hC.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eh.intl.string(em.default.V7Ri8H),
              }),
          })
        : null;
}
var h_ = n(109079);
let hP = o.memo(function (e) {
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
        className: h_.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: h_.Mt,
                selectable: !0,
                children: (0, hI.R)(n.ts) ?? n.ts,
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
                className: h_.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: h_.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: h_.Cq, children: (0, u.jsx)(hk.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: h_.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(hk.v, {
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
                                  (0, u.jsxs)(ev.D, {
                                      className: h_.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eh.intl.string(em.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(n9.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(le.ChevronSmallRightIcon, {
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
                                          className: h_.dF,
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
function hM(e) {
    let { projectId: t } = e,
        n = (0, h.bG)([md.A], () => md.A.getLogs(t), [t]),
        l = (0, h.bG)([md.A], () => md.A.getHistoryState(t, "logs")),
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
                mv.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return mx(e);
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
        className: h_.$F,
        children: [
            (0, u.jsxs)("div", {
                className: h_.y4,
                children: [
                    (0, u.jsx)(hA.I, {
                        look: "pill",
                        "aria-label": eh.intl.string(em.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: h_.KT,
                        children: (0, u.jsx)(mU.I, {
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
            n.length > 0 && (0, u.jsx)(hS, { state: l }),
            (0, u.jsxs)(nJ.Ch, {
                ref: d,
                onScroll: m,
                overflow: "auto",
                className: h_.sx,
                children: [
                    (0, u.jsx)(hE, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(hN, {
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
                          : c.map((e) => (0, u.jsx)(hP, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var hR = n(592465);
function hT(e) {
    let { projectId: t, onClose: n } = e,
        l = eO(),
        [r, i] = o.useState(() => (l && eL?.projectId === t ? "trace" : "logs")),
        a = (0, h.bG)([fI.A], () => fI.A.getStatus(t), [t]),
        s = (0, h.bG)([fI.A], () => fI.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, m$.R7)(t), (0, m$.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, eM.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eL || eL.projectId !== e) return null;
            let { traceId: t } = eL;
            return ((eL = null), t);
        })(t);
        return null != e && (m4(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        eD(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, fe.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: fI.A.getStatus(t),
                        last_turn_usage: fI.A.getLastTurnUsage(t),
                        last_compaction: fI.A.getLastCompaction(t),
                        last_compaction_decline: fI.A.getLastCompactionDecline(t),
                        timing_traces: fI.A.getTimingTraces(t),
                        logs: md.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, p.P0)({ text: eh.intl.string(em.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        m = eh.intl.string(em.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: hR.nd,
        "aria-label": m,
        children: [
            (0, u.jsxs)(t9.Ay, {
                "aria-label": m,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(t9.Ay.Icon, {
                            icon: ls.CopyIcon,
                            tooltip: eh.intl.string(em.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(t9.Ay.Icon, {
                            icon: n0.XSmallIcon,
                            tooltip: eh.intl.string(eh.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(t9.Ay.ChannelIcon, { icon: d9.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(t9.Ay.Title, { children: m }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: hR.rf,
                children: [
                    (0, u.jsxs)(mc.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eh.intl.string(em.default.RvvWIh),
                        className: hR.vR,
                        children: [
                            (0, u.jsx)(mc.V.Item, { id: "logs", children: eh.intl.string(em.default["+VRYCm"]) }),
                            (0, u.jsx)(mc.V.Item, { id: "worker", children: eh.intl.string(em.default["50D0FZ"]) }),
                            (0, u.jsx)(mc.V.Item, { id: "agent", children: eh.intl.string(em.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(mc.V.Item, { id: "trace", children: eh.intl.string(em.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(hM, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(mG, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(m7, { projectId: t })
                            : (0, u.jsx)(hw, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var hL = n(365912),
    hD = n(873715);
n(884868);
let hq = Object.freeze({ x: -1, y: -1 });
function hO(e) {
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
var hF = n(192888);
function hG(e, t) {
    return (0, hF.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(hO, () => ({ status: "failed" }));
}
var h$ = n(108308);
function hU(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function hz(e) {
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
function hB(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = q(a),
        c = (0, eF.Zv)(a),
        d = (0, nl.Rv)(),
        [f, m] = o.useState(null),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        [b, j] = o.useState(null),
        [y, w] = o.useState(!1),
        A = o.useRef(null),
        I = o.useRef(null),
        C = o.useRef(null),
        [S, N] = o.useState(null),
        [E, _] = o.useState(!1),
        [P, M] = o.useState(null),
        [R, T] = o.useState(null),
        D = o.useRef(!1),
        [O, F] = o.useState(!1),
        G = (0, h.bG)([ni.A], () => ni.A.hasLayers()),
        $ = s && !c && !d && !G;
    null == P || ($ && P.projectId === a) || M(null);
    let U = P?.projectId ?? null;
    o.useEffect(() => {
        if (null != U) return () => (0, l2.xJ)(U, "design");
    }, [U]);
    let z = nh(r, $);
    o.useEffect(() => {
        if (!$ || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (g(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, hD.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? hz(t.response) : null;
                    null == n ? v(!0) : m(n);
                },
                () => {
                    e && (g(!1), v(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [$, r, a]);
    let B = o.useRef(null);
    (o.useEffect(() => {
        if (!$ || null == z || null == a) return;
        if (null == f) {
            B.current = z;
            return;
        }
        if (nm(B.current, z)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((B.current = z),
                (0, hD.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !V.current) return;
                    let t = hz(e.response);
                    null != t && m(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [$, z, f, a, r]),
        o.useEffect(() => {
            if (!$)
                return () => {
                    (j(null), M(null), m(null));
                };
        }, [$]));
    let K = o.useRef(null),
        H = o.useRef(null),
        W = o.useRef(!1),
        V = o.useRef(!1);
    o.useEffect(() => {
        ((V.current = $), $ || ((K.current = null), (H.current = null), (C.current = null), w(!1)));
    }, [$]);
    let X = o.useCallback(
            function e() {
                if (W.current) return;
                let t = K.current;
                if (null == t) return;
                K.current = null;
                let n = r();
                null != n &&
                    ((W.current = !0),
                    hG(n, t).then((t) => {
                        if (((W.current = !1), V.current)) {
                            if ("picked" !== t.status || hV(t.target, et.current.rect, et.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? j(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = ca(t.target);
                                (N((t) => (hW(t, e) ? t : e)),
                                    j((e) => {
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
        Y = o.useCallback(() => {
            if (null == P) return;
            let e = !D.current;
            (T({ at: P.at, label: P.label, draft: P.draft, instant: e }), F(e), M(null));
        }, [P]);
    (o.useEffect(() => {
        if (!O) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => F(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [O]),
        o.useEffect(() => {
            if (null == R) return;
            let e = setTimeout(() => T(null), hK);
            return () => clearTimeout(e);
        }, [R]));
    let Z = null == f || null == z || f.viewport.width < 1 ? 1 : z.width / f.viewport.width,
        J = null != f || x,
        ee = o.useMemo(() => f?.elements ?? [], [f]),
        et = o.useRef({ rect: null, scale: 1 });
    o.useLayoutEffect(() => {
        et.current = { rect: z, scale: Z };
    }, [z, Z]);
    let en = o.useCallback(
            (e, t, n) => {
                null != a &&
                    ((0, l2.xJ)(a, "design"),
                    (D.current = !1),
                    M({ projectId: a, target: e, anchor: t, draft: "", at: n, label: ca(e) }));
            },
            [a],
        ),
        er = o.useCallback((e, t) => ({ x: (e.clientX - t.left) / Z, y: (e.clientY - t.top) / Z }), [Z]),
        ei = o.useCallback(() => {
            let e = C.current;
            if (null == e) return;
            let t = A.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = I.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    o.useLayoutEffect(ei);
    let ea = o.useCallback(
            (e) => {
                if (null == z) return;
                if (((C.current = { x: e.clientX, y: e.clientY }), ei(), w(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > hH || Math.abs(e.clientY - P.at.y) > hH) && (D.current = !0);
                    return;
                }
                if (!J) return void j(null);
                let t = er(e, z);
                if (E) {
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
                        })(ee, t.x, t.y),
                        n = null != e && hV(e, z, Z) ? null : e;
                    if (null != n) {
                        let e = ca(n);
                        N((t) => (hW(t, e) ? t : e));
                    }
                    j((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = H.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((H.current = n), (K.current = n), X());
            },
            [z, Z, J, er, E, ee, P, ei, X],
        ),
        es = $ && (y || P?.target.marker != null);
    o.useEffect(() => {
        if (es)
            return () => {
                let e = r();
                null != e && hG(e, hq);
            };
    }, [es, r]);
    let eu = o.useCallback(() => {
        (w(!1), j(null), (H.current = null), (K.current = null));
    }, []);
    o.useEffect(() => {
        if (!$ || !y || !J || E || null != P) return;
        let e = C.current,
            { rect: t, scale: n } = et.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((H.current = l), (K.current = l), X());
    }, [$, y, J, E, P, X]);
    let eo = o.useCallback(
            (e) => {
                if (null != P) return void Y();
                if (null == b || null == z) return;
                let t = er(e, z);
                en(
                    b,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? cr
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(b, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [b, z, er, P, en, Y],
        ),
        ec = o.useCallback(() => {
            null != a && (j(null), Q(a)?.active === !0 ? el(a) : L(a));
        }, [a]),
        ed = o.useCallback(() => {
            null != a && (null != P ? Y() : ec());
        }, [a, P, Y, ec]),
        ef = o.useRef(ed),
        ep = o.useRef(a),
        eg = o.useRef(ec);
    o.useLayoutEffect(() => {
        ((ef.current = ed), (ep.current = a), (eg.current = ec));
    });
    let ex = o.useRef(null);
    o.useEffect(() => {
        if ($)
            return (
                nr.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        nr.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ef.current());
        }
        function t(e) {
            let t = e.target;
            !(0, nn.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, hL.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ep.current || Q(ep.current)?.active !== !0) && eg.current());
        }
    }, [$, i]);
    let ev = o.useCallback(
            (e) => {
                if (null == a) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ed());
                    return;
                }
                if (null != P || 0 === ee.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == b ? -1 : ee.findIndex((e) => e.ref === b.ref);
                    j(ee[(n + (t ? 1 : -1) + ee.length) % ee.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != b &&
                    (e.preventDefault(),
                    en(b, cr, { x: (z?.left ?? 0) + b.rect.x * Z, y: (z?.top ?? 0) + b.rect.y * Z }));
            },
            [a, P, ee, b, en, ed, z, Z],
        ),
        eb = o.useCallback(
            (e) => {
                null == a ||
                    null == P ||
                    ((ci(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eM.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = ca(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${cs}${a}${cu}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        Y(),
                        j(null)));
            },
            [a, P, Y],
        ),
        ej = o.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, na.vX)(a, e)), [a]),
        ey = s
            ? p
                ? eh.intl.string(em.default["Eb/YV9"])
                : x
                  ? eh.intl.string(em.default.FD30bh)
                  : eh.intl.string(em.default.dTSqLF)
            : "",
        ew = $ && null != z,
        ek = P?.target ?? null,
        eA = P ?? R,
        eI = P ?? (R?.instant === !0 ? null : R);
    return (0, nt.createPortal)(
        (0, u.jsxs)("div", {
            ref: ex,
            className: h$.Li,
            children: [
                (0, u.jsx)(tp.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: ey,
                }),
                ew
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: h$.MT,
                                  style: { left: z.left, top: z.top, width: z.width, height: z.height },
                                  "data-plain-cursor": y ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eh.intl.string(em.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: ea,
                                  onMouseLeave: eu,
                                  onClick: eo,
                                  onKeyDown: ev,
                              }),
                              null != b && null == b.marker && null == P ? (0, u.jsx)(hX, { box: hU(b, z, Z) }) : null,
                              (0, u.jsx)("div", {
                                  ref: A,
                                  className: h$.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: h$.xz,
                                      "data-shown": null != b && null == P ? "" : void 0,
                                      "data-instant": O ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: h$.Ux,
                                          children: [
                                              null == S
                                                  ? null
                                                  : (0, u.jsx)("span", { className: h$.Tl, children: S.kind }),
                                              null == S || "" === S.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: h$.kh, children: [" ", S.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: I,
                                  className: h$.Y,
                                  children: y ? (0, u.jsx)("div", { className: h$.u }) : null,
                              }),
                              null == eI
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: h$.aZ,
                                        style: { transform: `translate3d(${eI.at.x + 20}px, ${eI.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: h$.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: h$.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: h$.Tl, children: eI.label.kind }),
                                                    "" === eI.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: h$.kh,
                                                              children: [" ", eI.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, u.jsx)("div", { className: h$.D0, style: hU(ek, z, Z), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == a
                                  ? null
                                  : (0, u.jsx)(nd, {
                                        projectId: a,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: z,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != P && ci(eA.draft),
                                        onChange: (e) => {
                                            null != P && M({ ...P, draft: e });
                                        },
                                        onSubmit: eb,
                                        onDismiss: Y,
                                        onUploadFile: ej,
                                        closing: null == P,
                                    }),
                          ],
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let hK = 300,
    hH = 2;
function hW(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function hV(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function hX(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: h$.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var hY = n(318774),
    hZ = n(91242),
    hJ = n(251363),
    hQ = n(697744),
    h0 = n(944142),
    h1 = n(532247),
    h2 = n(501628);
function h4(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, hQ.c)(),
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
            let l = (0, n2.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = eq.Q_.useSetting();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, u.jsx)("div", {
                className: h2.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, u.jsx)(
                        "span",
                        {
                            className: h2.PM,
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
function h3(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, h.bG)([h0.A], () => (i ? h0.A.getLiveReload(t) : null), [i, t]),
        s = (0, tH.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, h1.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, h1.QP)(e, a)));
            let d = (0, h.bG)(
                    [hZ.A],
                    () => {
                        let e = hZ.A.getFrame(n);
                        return (0, tV.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, hJ.ow)(null, n) && e();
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
        m = d ? null : (0, h1.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(tp.A, { tag: "div", role: "status", "aria-live": "polite", children: m?.title ?? "" }),
            null != m
                ? (0, u.jsx)("div", {
                      className: h2.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(h4, { progress: m }),
                  })
                : null,
        ],
    });
}
let h5 = 0;
var h7 = n(782134),
    h8 = n(878014),
    h6 = n(357858),
    h9 = n(343030),
    pe = n(759829),
    pt = n(11411),
    pn = n(206600),
    pl = n(240666),
    pr = n(306788),
    pi = n(798556);
let pa = [
        [em.default["3eDPxr"], em.default["9roTln"]],
        [em.default.swzUJ3, em.default.h9rT1n],
        [em.default["UNrBO+"], em.default["S/2dV7"]],
        [em.default["5BJABd"], em.default.jJEtPS],
        [em.default.UIr83d, em.default["3MFXfs"]],
    ],
    ps =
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
function pu(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, n2.j)(),
        a = (0, h.bG)([sY.Ay], () => sY.Ay.useReducedMotion),
        s = (0, h.bG)(
            [i5.A, eM.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = i5.A.getMessages(r);
                return e.length > 0
                    ? null != iH(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        ax({
                            historyLoaded: i5.A.hasLoadedHistory(r),
                            historyUnavailable: i5.A.isHistoryUnavailable(r),
                            connState: eM.Ay.getConnState(r),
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
            let [t] = o.useState(ps.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * pa.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => ps.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), ps.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), ps.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % pa.length, previous: e.index })));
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
        className: d()(t, pi.zr, { [tg.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(pi.Qs, { [pi.Gc]: g }),
                      onAnimationEnd: () => p(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: pi.L0,
                              children: (0, u.jsx)(pr.TopicsIcon, {
                                  size: "md",
                                  color: nw.A.colors.ICON_SUBTLE,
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
                      className: d()(pi.Qs, pi.Xq, { [pi.Hu]: !I && !c, [pi.dv]: g }),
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
                              className: pi.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eh.intl.string(em.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: pi.t$,
                              children: pa.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: pi.uN,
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
            l ? (0, u.jsx)(tp.A, { tag: "div", role: "status", children: eh.intl.string(eh.t.ZTNur7) }) : null,
        ],
    });
}
let po = { width: 1 / 0, height: 1 / 0 };
function pc(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : po;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var pd = n(685364),
    pf = n(944100);
function pm(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let ph = { opacity: "", visibility: "", clipPath: "" };
var pp = n(924464);
function pg(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1 } = e,
        { mobile: a, landscape: s } = (0, h.cf)([tW.A], () => ({
            mobile: tW.A.isBuilderPreviewMobile(),
            landscape: tW.A.isBuilderPreviewLandscape(),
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
            r = ph;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, ph), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = pf.A.getFrameEntry(n)?.container ?? null,
                        u = pf.A.getWinningTarget(n),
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
                                        null != l && ((n *= pm(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, pm(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = pf.A.subscribe(s);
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
                    i || (g.current = (0, pd.Tr)(e)),
                    () => {
                        e.classList.contains(tg.I0) || (0, pd.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, pd.eh)(e) });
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
            null != e && null != t && null != x && ((g.current = null), (0, pd.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        I = b.mobile
            ? pc(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        C = null == I ? void 0 : { width: I.width + (A?.borderWidth ?? 0), height: I.height + (A?.borderHeight ?? 0) };
    return (0, u.jsx)("div", {
        ref: c,
        className: pp.dw,
        children: (0, u.jsx)("div", {
            ref: f,
            className: d()(pp.hq, { [tg.Gt]: l, [tg.kH]: !i, [tg.I0]: r, [tg.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: C,
            children: (0, u.jsx)("div", { ref: p, className: d()(pp.R9, tg.hv), children: t }),
        }),
    });
}
var px = n(347927);
function pv(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(px.Bf, l && px.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: px.Ux,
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
var pb = n(332383),
    pj = n(957272);
let py = d()(pj.qs, tg.Gt);
function pw(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(pk, { ...e, onRetry: l }, i) : (0, u.jsx)(pA, { ...e, onRetry: l }, i);
}
function pk(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tV.VA)(t, n),
        c = null != (0, pe.A)(s),
        { data: d, isLoading: f } = (0, ta.YY)(t),
        m = null != d && !(0, h8.D)(d),
        h = m || (null == d && f),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tz.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != hZ.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tK.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, u.jsx)(pA, { ...e })
        : m
          ? (0, u.jsx)(pC, { state: pn.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(pC, { state: p ? pn.n.Error : pn.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function pA(e) {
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
        { frame: m, state: h } = (0, pn.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = o.useState(!1),
        x = o.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tz.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, pl.A)(t, n), h === pn.n.Launched)) {
        let e = (0, u.jsx)(pt.A, { frameId: m.id, level: h9.A.WithinAppContent, className: pj.Z7, overlay: r });
        return (0, td.Q5)(n) || (0, td.UT)(m)
            ? (0, u.jsx)(pI, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === pn.n.DoesNotSupportSurface
        ? (0, u.jsx)(pC, { state: pn.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: p })
        : (0, u.jsx)(pC, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function pI(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, pb.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tU.Sl, {}) : null, r] });
    return (0, td.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: pj.bX, children: (0, u.jsx)(tx, { plain: l || !n }) }),
                  (0, u.jsx)(pg, { frameId: t.id, framed: n, hidden: !o, instant: s, children: c }),
              ],
          });
}
function pC(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? py : pj.qs;
    switch (t) {
        case pn.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(pv, {
                    title: eh.intl.string(em.default["9kpdo7"]),
                    body: eh.intl.string(em.default.iIA8Nj),
                }),
            });
        case pn.n.NoApplication:
            return (0, u.jsx)(pu, { className: pj.qs, framed: n, projectId: l ? null : i });
        case pn.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tU.Sl, {}) : null,
                    (0, u.jsx)(pv, {
                        wide: r,
                        title: eh.intl.string(r ? em.default.JZvIcM : em.default["7k4GyN"]),
                        body: eh.intl.string(r ? em.default.VXcQmF : em.default.zdIy3R),
                    }),
                ],
            });
        case pn.n.Error:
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
                        className: pj.tj,
                        children: eh.intl.string(em.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: pj.pb,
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
        case pn.n.AwaitingLaunch:
        case pn.n.Loading:
            return (0, u.jsx)(tx, { plain: l || !n });
    }
}
var pS = n(308528),
    pN = n(334738),
    pE = n(5206),
    p_ = n(365971);
let pP = null,
    pM = new Map();
var pR = n(703462);
function pT(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(pR.fB, tg.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(tA.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function pL(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, pd.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(pR.gK, tg.Gt, tg.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(pR.$w, tg.hv),
                children: [
                    (0, u.jsx)(tU.Sl, {}),
                    (0, u.jsx)(pE.A, { channel: t, guild: null, chatInputType: ch.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function pD(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = e$("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, h.bG)(
            [rg.A, to.default],
            () =>
                null != c
                    ? rg.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== pP) return null;
                            let l = pM.get(`${t}:${n}`),
                                r = null != l ? rg.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(to.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && pS.default.preload(tr.ME, t);
        }, [t]),
        (n = (0, h.bG)([dQ.A], () => dQ.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, p_.Xg)();
            return (
                (0, pN.yl)(t, e),
                () => {
                    (0, pN.dm)(t, e);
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
                      let n = to.default.getId(),
                          l = await (0, eY.CN)(e);
                      if (null == n || to.default.getId() !== n) return l;
                      pP !== n && (pM.clear(), (pP = n));
                      let r = `${e}:${t}`;
                      (pM.delete(r), pM.set(r, l));
                      let i = pM.keys().next();
                      return (pM.size > 8 && !0 !== i.done && pM.delete(i.value), l);
                  })(l, r)
                : (0, eY.CN)(l)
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
        ? (0, u.jsx)(pT, { message: eh.intl.string(em.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(pR.fB, tg.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(th.y, {}),
            })
          : (0, u.jsx)(pL, { channel: f });
}
var pq = n(765671),
    pO = n(596977),
    pF = n(582063);
function pG(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eY.vX)(t, n?.id ?? null);
    }
    let s = eh.intl.string(em.default.Gl3XtE),
        o = eh.intl.string(em.default["3FvcrY"]);
    return (0, u.jsxs)("div", {
        className: pF.aF,
        children: [
            (0, u.jsx)(ex.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(tw.K, {
                    icon: rT.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: pF.Dn,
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
            (0, u.jsx)(ex.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(tw.K, {
                    icon: le.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
let p$ = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function pU() {
    (0, p.P0)({ text: eh.intl.string(em.default.jj3abP), variant: "critical" });
}
function pz(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eh.intl.string(em.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(ty.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(pB, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: pF.m2,
                        children: (0, u.jsx)(ex.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(tw.K, {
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
                accept: p$.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (p$.includes(n.type)
                                ? n.size > lf.aI
                                    ? (0, p.P0)({ text: eh.intl.string(em.default.T8Spiu), variant: "critical" })
                                    : (0, ly.M$)(t, n).catch(pU)
                                : (0, p.P0)({ text: eh.intl.string(em.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function pB(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, h.bG)([ss.A], () => ss.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(tb.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eh.intl.string(em.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(tj.rX, {
                children: [
                    (0, u.jsx)(tj.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eh.intl.string(em.default.uQpDky),
                        icon: im.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(tj.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eh.intl.string(em.default.AiAz8J),
                        icon: ha.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, ly.Og)(t).catch(pU));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(tj.rX, {
                children: (0, u.jsx)(tj.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eh.intl.string(em.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, ly.Y1)(t, !i) || pU();
                    },
                }),
            }),
        ],
    });
}
function pK(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, pq.Ay)(),
        { captures: c, selected: f } = sa(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: e1({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = e1({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, pd.Tf)(h),
        o.useEffect(() => (0, pO.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(pF.JH, tg.Gt),
            children: [
                (0, u.jsx)(so, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: pF.dw,
                    children: (0, u.jsx)("div", {
                        className: pF.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(pw, {
                            applicationId: t,
                            surface: td.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(pz, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(pG, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var pH = n(869146),
    pW = n(187645);
let pV = [],
    pX = d()(pW.t, pW.L);
function pY(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = pV } = e;
    !(function (e, t, n) {
        let l = (0, h.yK)([hZ.A], () => (0, td.Mm)(e, hZ.A.getAllFrames()), [e]),
            r = (0, pb.Fh)(l, t),
            i = (0, h.bG)([pH.A], () => pH.A.getWindowOpen(tr.MLl.ACTIVITY_POPOUT)),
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
            u = null == s ? null : (0, tV.VA)(e, s),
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
                        await tK.A.launchFrame({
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
        [hZ.A],
        () =>
            (0, td.Mm)(t, hZ.A.getAllFrames())
                .filter((e) => (0, tV.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, nt.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(pt.A, { frameId: e, level: h9.A.Backstage, className: pX }, e)),
        }),
        document.body,
    );
}
function pZ(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(pv, {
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
var pJ = n(187097),
    pQ = n(388664),
    p0 = n(384739);
function p1(e) {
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
                        await (0, tz.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, pQ.A)(await (0, p0.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(pv, {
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
var p2 = n(652227);
let p4 = d()(p2.qs, tg.Gt);
function p3(e) {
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
            overlayWidgetSize: p = eQ,
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, h.bG)([i0.A], () => null != g && null != i0.A.getSetupStartedAt(g), [g]),
        w = (0, h.bG)([i0.A], () => null != g && i0.A.isStarting(g), [g]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, ta.YY)(n ? t : null),
                i = null != l && (0, h8.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && l7.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            l7.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => l7.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tz.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(g, t, (y || w) && "frame" === f && A),
        C = (0, h.bG)(
            [te.Ay, tY.A],
            () => {
                if (null == g) return !1;
                let e = tY.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : te.Ay.getProject(g)?.preview_supported_surfaces?.includes(eJ.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        S = (0, ou.ss)(g),
        N = "settling" === S;
    if (s?.type === "checking") return (0, u.jsx)(tx, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: p4,
            children: (0, u.jsx)(pZ, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tx, { plain: !0 })
            : (0, u.jsx)(pu, { className: p2.qs, framed: !0, loading: y, projectId: g });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(p4, p2.Lk),
            role: "status",
            children: [
                (0, u.jsx)(th.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eh.intl.string(em.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tx, { plain: j });
    let E = (0, e3.yf)(c, f);
    return (0, u.jsxs)(p5, {
        children: [
            (0, td.Q5)(l) && !v
                ? (0, u.jsx)(pY, {
                      applicationId: t,
                      shownFrameId: E ? (0, tV.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(p7, { projectId: g, onResume: b })
                    : (0, u.jsx)(pw, {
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
                          className: p4,
                          children: (0, u.jsx)(pv, {
                              wide: !0,
                              title: eh.intl.string(em.default["08U+YO"]),
                              body: eh.intl.string(em.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != g
                      ? (0, u.jsx)("div", {
                            className: p2.qs,
                            children: (0, u.jsx)(p1, { projectId: g, applicationId: m }),
                        })
                      : (0, u.jsx)(pJ.A, { applicationId: m })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, u.jsx)(pK, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(tV.ZN) })
                : null,
            "bot" === f && null != n && null != g ? (0, u.jsx)(pD, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function p5(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == ps.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(p2.RG, { [p2.Lj]: n }), children: t });
}
function p7(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, h6.Pu)(t),
        (0, u.jsx)("div", {
            className: p4,
            children: (0, u.jsx)(pv, {
                wide: !0,
                title: eh.intl.string(em.default.MMWEH2),
                body: eh.intl.string(em.default.iKSu55),
                children:
                    null != n
                        ? (0, u.jsx)(b.$, {
                              size: "sm",
                              variant: "primary",
                              icon: h7.PlayIcon,
                              text: eh.intl.string(em.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var p8 = n(175841),
    p6 = n(156548),
    p9 = n(750506),
    ge = n(867193),
    gt = n(539197),
    gn = n(977020);
function gl(e) {
    let { projectId: t } = e,
        n = (0, gt.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gt.Ie)(e);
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
        className: gn.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [gt.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(gn.hN, gn.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(gn.hN, gn.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(gn.UE, { [gn.SP]: n.shown, [gn.Vq]: n.pressed, [gn.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gr = n(417760);
function gi(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, h.bG)([i5.A], () => null != e && i5.A.isThinking(e)),
                [n, l] = o.useState(!1),
                [r, i] = o.useState(t);
            (t !== r && (i(t), t || l(!1)),
                o.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = o.useCallback(() => {
                null != e && (l(!0), (0, eM.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, eF.CU)(n),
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
              className: d()(gr.M0, gr.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(fX.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(p8.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: gr.ID, children: c }),
                  s ? (0, u.jsx)(tp.A, { children: eh.intl.string(em.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: gr.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: gr.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: gr.sp,
                      children: [
                          (0, u.jsx)(p8.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(fX.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: gr.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gr.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gr.Rb,
                                            children: eh.intl.string(em.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: gr.lC, children: f }) : null,
              ],
          });
}
function ga(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, eF.Zv)(null != n && n === l ? t : null),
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
        c = (0, nl.Rv)(),
        d = (0, p6.cR)(i);
    o.useEffect(() => {
        a && d && null != i && (0, p6.BL)(i);
    }, [a, d, i]);
    let [f, m] = o.useState(null),
        [h, p] = o.useState(null),
        [g, x] = o.useState(null),
        v = "idle" !== s;
    o.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nf(r());
            m((t) => (nm(t, e) ? t : e));
            let t = null == h ? null : nf(h);
            (x((e) => (nm(e, t) ? e : t)), null != h && (0, ge.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, ge.C)(0));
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
            let [e] = o.useContext(p9.uY),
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
                      className: gr.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: gr.QF,
                          children: (0, u.jsx)(gi, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, nt.createPortal)(
                (0, u.jsx)(u.Fragment, {
                    children: (0, u.jsx)(tp.A, {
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
                ? (0, nt.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gr.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(oW, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: gr.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(gl, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gs = n(621884),
    gu = n(853555),
    go = n(327152);
let gc = { width: 1280, height: 720 },
    gd = new Map(),
    gf = !1;
function gm() {
    let e = new Map();
    for (let t of new Set([...i5.A.getActivityOrderedProjectIds(), ...(0, eF.T7)()])) {
        if (!(i5.A.isThinking(t) || (0, eF.wK)(t)) || eZ.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = te.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, td.Rc)(t), (0, td.Th)(t)].find(tV.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...gd]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            gd.delete(t),
            n.unregisterLookup(),
            pf.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, go.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        gd.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = pW.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gh(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gd.set(e, l),
                    (l.unregisterLookup = (0, gu.Ng)(e, () => (0, hJ.n5)(n, t))),
                    pf.A.registerFrameTarget(t, n, h9.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gd) gh(t.element, e, t.frameId);
}
function gh(e, t, n) {
    if (hZ.A.getFrame(n)?.surface.type === m.U.OVERLAY) {
        let l = e2(te.Ay.getProject(t));
        (e.classList.remove(pW.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, go.Pn)(n, l));
        return;
    }
    let l = tW.A.isBuilderPreviewMobile();
    e.classList.toggle(pW.L, !l);
    let r = l ? pc(tW.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, go.Pn)(n, r ?? gc));
}
var gp = n(873727),
    gg = n(47671),
    gx = n(418842),
    gv = n(413599);
let gb = 0;
var gj = n(487887);
let gy = null;
var gw = n(780338),
    gk = n(782603),
    gA = n(189714);
function gI(e) {
    let { projectId: t } = e,
        n = (0, gA.iI)(t),
        l = o.useRef(null),
        r = eh.intl.string(eh.t.h850Ss);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: l,
        animation: ty.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tb.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(tj.rX, {
                    children: (0, u.jsx)(tj.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eh.intl.string(n ? em.default.s9rCuH : em.default["a+i/As"]),
                        action: () => (0, gA.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(t9.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? gw.BellSlashIcon : gk.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var gC = n(541940);
function gS(e) {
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
            fullBleedApp: m,
            connectBuilder: p,
            previewPanelId: g,
            previewPanelLabelledBy: x,
            content: v,
            sidebar: b,
            showsFrame: j,
            paused: y,
        } = e,
        [w, k] = o.useState(null),
        A = (0, tH.A)(l, i),
        I = A?.id ?? null;
    (!(function (e, t) {
        let n = (0, h.bG)([gv.A], () => (0, gp.x4)(gv.A.theme)),
            l = (0, h.bG)([gg.A], () => gg.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, h.cf)([sY.Ay], () => ({
                reducedMotion: sY.Ay.useReducedMotion,
                fontScale: (0, gp.U0)(),
                highContrast: sY.Ay.isHighContrastModeEnabled,
                forcedColors: sY.Ay.useForcedColors,
                underlineLinks: sY.Ay.alwaysShowLinkDecorations,
            })),
            c = eq.hH.useSetting(),
            d = (0, h.bG)([o3.A], () => o3.A.hidePersonalInformation),
            f = (0, gx.C)(),
            m = (0, h.bG)(
                [hZ.A, tW.A],
                () =>
                    tW.A.isBuilderPreviewMobile() &&
                    hZ.A.getFrame(t)?.applicationId === tW.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            p = o.useRef(!1),
            g = o.useRef(!1),
            x = o.useRef(null),
            v = o.useCallback(() => {
                let l = (0, hJ.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let o = {
                    revision: ++gb,
                    baseTheme: n,
                    customTheme: (0, gp.Lq)(),
                    uiDensity: f,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: s,
                    underlineLinks: u,
                    formFactor: m,
                    hidePersonalInformation: d,
                };
                (0, hF.W)(l, "set-env", o, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, s, i, m, t, d, a, c, e, r, f, u]),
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
                let n = (0, hJ.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, hJ.n5)(e, t) && ((x.current = null), j());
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
    })(w, I),
        o.useEffect(() => {
            if (null != t && p) return (0, gu.Ng)(t, () => (0, hJ.n5)(w, I));
        }, [t, p, w, I]));
    let C = o.useCallback(() => (0, hJ.ow)(w, I), [w, I]),
        S = o.useCallback(() => (j ? (0, hJ.ow)(w, I) : w), [j, w, I]),
        N = f || m,
        E = null == c ? null : (0, u.jsx)("div", { className: gC.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(gC.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: gC.dw,
                        children: [
                            f ? E : null,
                            (0, u.jsxs)("div", {
                                className: d()(gC.Ji, { [gC.g3]: N }),
                                "data-conjure-full-bleed-canvas": N ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: gC.qj }),
                                    m
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: gC.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: gC.q3,
                                                      children: (0, u.jsx)("div", { className: gC.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : E,
                                    (0, u.jsxs)("div", {
                                        className: gC.jN,
                                        children: [
                                            y || !p
                                                ? null
                                                : (0, u.jsx)(ga, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: S,
                                                      frameId: I,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: k,
                                                id: g,
                                                role: null == g ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                className: gC.fm,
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
                          (0, u.jsx)(hB, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: C,
                              toggleRef: n,
                          }),
                          (0, u.jsx)(nX, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: C }),
                      ],
                  }),
        ],
    });
}
function gN(e) {
    var t, n, l;
    let r,
        i,
        {
            projectId: a,
            designFeedbackToggleRef: s,
            applicationId: c,
            previewApplicationId: f,
            surface: p,
            frameLaunchParams: g,
            backgroundPreviewSurfaces: x,
            header: v,
            controlBar: b,
            solidToolbar: j = !1,
            fullBleedApp: y = !1,
            connectBuilder: w = !0,
            previewPanelId: k,
            previewPanelLabelledBy: A,
            chatOpen: I,
            onCloseChat: C,
            onRestoreVersion: S,
            onImportProject: N,
            debugOpen: E = !1,
            onCloseDebug: _,
            restoreState: P,
            previewReady: M,
            previewGate: R,
            availability: T,
            activeMode: L,
            widgetApplicationId: D,
            overlayWidgetSize: q,
            previewPaused: O = !1,
            onResumePreview: F,
        } = e;
    (0, gs.k)(w ? a : null, w ? D : null);
    let G = p.type === m.U.MAIN || (0, td.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, h.cf)([tW.A], () => ({
            mobile: tW.A.isBuilderPreviewMobile(),
            landscape: tW.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gj.aX.LANDSCAPE : gj.aX.PORTRAIT), (gy = e));
                else {
                    if (gy !== e) return;
                    ((l = gj.aX.UNHANDLED), (gy = null));
                }
                l7.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(G ? c : null);
    let $ = o.useRef(null),
        [U, z] = o.useState(0);
    ((t = w ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, nZ.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nZ.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let B = (0, e3.yf)(T, L),
        K = null != c && (0, td.Q5)(p);
    ((n = K ? c : null),
        (l = K && B ? (0, tV.VA)(c, p) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, td.Mm)(n)) e.id !== r.current && (0, ts.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            G && ((i.current = ++h5), (0, eY.HV)(c));
        }, [c, G]),
        o.useEffect(() => {
            if (!G) return;
            let e = i.current;
            return () => {
                e === h5 && (0, eY.HV)(null);
            };
        }, [c, G]),
        o.useEffect(() => {
            if (null != a && w)
                return (
                    gf ||
                        ((gf = !0),
                        i5.A.addChangeListener(gm),
                        te.Ay.addChangeListener(gm),
                        hZ.A.addChangeListener(gm),
                        tW.A.addChangeListener(gm),
                        eZ.A.addChangeListener(gm),
                        (0, eF.W3)(gm),
                        gm()),
                    (0, eM.y5)(a)
                );
        }, [a, w]),
        o.useLayoutEffect(() => {
            let e = $.current;
            if (null == e) return;
            function t() {
                null != e && z(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let H = Math.max(450, U - 320),
        W = (0, ne.P)({ maxWidth: H, minWidth: 450 }),
        V = w && (I || G);
    return (0, u.jsx)("div", {
        className: gC.cL,
        children: (0, u.jsx)("div", {
            ref: $,
            className: gC.LB,
            children: (0, u.jsx)(gS, {
                projectId: a,
                designFeedbackToggleRef: s,
                applicationId: c,
                previewApplicationId: f,
                surface: p,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: k,
                previewPanelLabelledBy: A,
                showsFrame: B,
                paused: O,
                mainClassName: null == v ? void 0 : d()(gC.ez, { [gC.zt]: I }),
                content: (0, u.jsx)(p3, {
                    applicationId: c,
                    previewApplicationId: f,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: M,
                    previewGate: R,
                    availability: T,
                    activeMode: L,
                    widgetApplicationId: D,
                    overlayWidgetSize: q,
                    projectId: a,
                    paused: O,
                    onResume: F,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, u.jsx)(h3, { projectId: a, applicationId: c, previewApplicationId: f, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != a && V
                        ? (0, u.jsx)("div", {
                              className: I ? d()(gC.v7, { [gC.z4]: W, [gC.iu]: W && null != b }) : gC.LL,
                              children: (0, u.jsx)(t6.A, {
                                  sidebarType: t6.X.CallChatSidebar,
                                  maxWidth: H,
                                  capturePointer: !0,
                                  children: (0, u.jsx)("div", {
                                      className: gC.cO,
                                      children: E
                                          ? (0, u.jsx)(hT, { projectId: a, onClose: _ ?? (() => {}) }, a)
                                          : (0, u.jsxs)(u.Fragment, {
                                                children: [
                                                    (0, u.jsx)(hY.Ay, { projectId: a }),
                                                    (0, u.jsx)(gE, { projectId: a, onClose: C }),
                                                    (0, u.jsx)("div", {
                                                        className: gC.cb,
                                                        children: (0, u.jsx)(
                                                            ms,
                                                            {
                                                                projectId: a,
                                                                restoreState: P,
                                                                onRestoreVersion: S,
                                                                onImportProject: N,
                                                                escapeScopeRef: $,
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
function gE(e) {
    let { projectId: t, onClose: n } = e,
        l = eh.intl.string(em.default.vLoFRs),
        r = eh.intl.string(em.default.JD6Oit);
    return (0, u.jsx)(t9.Ay, {
        "aria-label": l,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(mo, { projectId: t }),
                (0, u.jsx)(gI, { projectId: t }),
                (0, u.jsx)(t9.Ay.Icon, { icon: t8.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, u.jsx)(t9.Ay.Title, { children: l }),
    });
}
var g_ = n(609731),
    gP = n(788120),
    gM = n(473935);
let gR = new Set([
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
var gT = n(421682),
    gL = n(688954);
let gD = new Set();
var gq = n(530165),
    gO = n(127139),
    gF = n(167483),
    gG = n(256616),
    g$ = n(719588),
    gU = n(273569);
function gz(e) {
    (0, p.P0)({ text: e, variant: "critical" });
}
function gB(e) {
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
        v = (0, g$.A)(t, n),
        b = (0, oa.CU)(t),
        j = (0, oa.nO)(t),
        y = (0, gq.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = o.useState(gD),
                r = o.useRef(gD),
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
                                        n = await (0, gL.h)(e, "/agent/external-auth/authorize-url", {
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
                                                (e = "string" == typeof r && gR.has(r) ? r : null));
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
                                    ? (0, gT.h)({ href: l.url, trusted: !1 })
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
        })(t, gz),
        A = (0, h.bG)([i3.A], () => i3.A.getDeclaredConnections(t), [t]),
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
    return (0, u.jsxs)(tb.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: x,
        onSelect: x,
        children: [
            f && (null != p || null != g)
                ? (0, u.jsx)(tj.rX, {
                      children:
                          m && null != g
                              ? (0, u.jsx)(tj.Dr, {
                                    id: "unpin-from-rail",
                                    label: eh.intl.string(em.default.fQk4Zq),
                                    icon: g_.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: g_.PinUprightSlashIcon },
                                    action: g,
                                })
                              : m || null == p
                                ? null
                                : (0, u.jsx)(tj.Dr, {
                                      id: "pin-to-rail",
                                      label: eh.intl.string(em.default.ACVCM1),
                                      icon: gP.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: gP.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != d
                ? (0, u.jsx)(tj.rX, {
                      children: (0, u.jsx)(tj.Dr, { id: "remix", label: eh.intl.string(em.default.SKQZHi), action: d }),
                  })
                : null,
            (0, u.jsxs)(tj.rX, {
                children: [
                    r
                        ? (0, u.jsx)(tj.Dr, {
                              id: "move",
                              label: eh.intl.string(em.default.J9OF2X),
                              action: () => (0, gU.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(tj.Dr, { id: "export", label: eh.intl.string(em.default.WsEEP7), action: i }),
                    (0, u.jsx)(tj.Dr, { id: "history", label: eh.intl.string(em.default["3hIVou"]), action: a }),
                ],
            }),
            fe.p5 || null != s
                ? (0, u.jsxs)(tj.rX, {
                      children: [
                          fe.p5
                              ? (0, u.jsx)(tj.Dr, {
                                    id: "copy-project-id",
                                    label: eh.intl.string(em.default["nm/zuU"]),
                                    icon: gM.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gM.IdIcon },
                                    action: () => (0, gO.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(tj.sL, {
                                    id: "debug",
                                    label: eh.intl.string(em.default.Mt5k9d),
                                    leftIcon: d9.BugIcon,
                                    leadingAccessory: { type: "icon", icon: d9.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
            I.length > 0
                ? (0, u.jsx)(tj.rX, {
                      children: I.map((e) =>
                          (0, u.jsx)(
                              tj.Dr,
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
                ? (0, u.jsxs)(tj.rX, {
                      children: [
                          b
                              ? (0, u.jsx)(tj.Dr, {
                                    id: "unpublish",
                                    label: eh.intl.string(em.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = te.Ay.getProject(t);
                                        null != e && (0, gG.A)({ project: e });
                                    },
                                })
                              : null,
                          j
                              ? (0, u.jsx)(tj.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eh.intl.string(em.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = te.Ay.getProject(t);
                                        null != e && (0, gG.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(tj.Dr, {
                              id: "delete",
                              label: eh.intl.string(eh.t.oyYWHE),
                              color: "danger",
                              action: v,
                          }),
                      ],
                  })
                : null,
            null != y
                ? (0, u.jsx)(tj.rX, {
                      children: (0, u.jsx)(tj.Dr, {
                          id: "unpublish-from-server",
                          label: eh.intl.string(em.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = te.Ay.getProject(t);
                              null != e && (0, gF.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gK(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(gB, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(C.A.Icon, {
                ref: t,
                icon: us.MoreHorizontalIcon,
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
var gH = n(31300),
    gW = n(646270),
    gV = n(831453),
    gX = n(358618),
    gY = n(80291),
    gZ = n(152916),
    gJ = n(533835),
    gQ = n(65051),
    g0 = n(51906),
    g1 = n(851767),
    g2 = n(555755),
    g4 = n(150981),
    g3 = n(113494),
    g5 = n(86147),
    g7 = n(729475),
    g8 = n(12470),
    g6 = n(811893),
    g9 = n(387758),
    xe = n(715482),
    xt = n(429582),
    xn = n(475815);
function xl(e) {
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
            let n = (0, p6.cR)(e?.id ?? null),
                l = (0, eF.Zv)(t),
                r = (0, h.bG)(
                    [pH.A, hZ.A],
                    () => null != e && pH.A.getWindowOpen(tr.MLl.ACTIVITY_POPOUT) && hZ.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tV.x1)(e) || r || l) return null;
            let i = (0, p6.fl)(e.id);
            return null != i && (0, xn.Ub)(i) ? { active: n, toggle: () => (0, p6.U8)(e.id) } : null;
        })(a, t),
        f = n ? h7.PlayIcon : g3.PauseIcon,
        m = d?.active === !0 ? g5.FullscreenExitIcon : g7.FullscreenEnterIcon,
        p = o ? g8.WindowReturnIcon : g6.WindowLaunchIcon,
        g = eh.intl.string(em.default.WjdaFw),
        x = (0, gu.UJ)(t),
        v = null != x ? (0, xt.FO)(x) : null;
    return (0, u.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, u.jsxs)(tj.rX, {
            children: [
                (0, u.jsx)(tj.Dr, {
                    id: "toggle-pause",
                    icon: f,
                    leadingAccessory: { type: "icon", icon: f },
                    label: eh.intl.string(n ? em.default.ZKd2Cw : em.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != d
                    ? (0, u.jsx)(tj.Dr, {
                          id: "toggle-fullscreen",
                          icon: m,
                          leadingAccessory: { type: "icon", icon: m },
                          label: eh.intl.string(d.active ? eh.t.Z7MyNB : eh.t.OIDkcp),
                          action: d.toggle,
                      })
                    : null,
                null != s
                    ? (0, u.jsx)(tj.Dr, {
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
                    ? (0, u.jsx)(tj.Dr, {
                          id: "open-devtools",
                          icon: g9.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: g9.AngleBracketsIcon },
                          label: eh.intl.string(em.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function xr(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xl, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, u.jsx)(t9.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? n9.ChevronSmallDownIcon : xe.ChevronLargeDownIcon,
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
var xi = n(705609);
function xa(e) {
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
function xs(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(t9.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function xu(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        v,
        j,
        y,
        w,
        k,
        I,
        C,
        S,
        N,
        {
            project: E,
            toolbar: _,
            activeMode: P,
            activeTarget: M,
            onCloseApp: R,
            onAdd: T,
            widgetRefreshApplicationId: L,
            previewPaused: D,
            onTogglePreviewPaused: q,
            onTogglePopout: O,
            poppedOut: F,
            agentDrivingPreview: G,
            previewControlsBlocked: $,
            blockedPreviewControlLabel: U,
            previewPanelId: z,
            editToggle: B,
            solid: K = !1,
            hidePinnedAppOpen: H = !1,
            animateEntrance: W = !1,
        } = e,
        {
            previewTargetOptions: V,
            handleSelectPreviewTarget: X,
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
        } = _,
        ea = "frame" === P,
        es = (0, A.A)(Y?.id),
        { pending: eo, refresh: ec } = (0, gY.A)(L),
        ed = eu(E.id) && !D,
        ef =
            ((n = (0, gJ.A)(E)),
            (l = (0, oe.fL)(E)),
            (r = E?.application_id ?? null),
            (i = E?.id ?? null),
            (s = null != (a = M?.mode === "frame" && M.surface === m.U.APP_CHANNEL ? M : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (v = (0, h.bG)(
                [rg.A, e9.A, ek.default, rx.A, tY.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tY.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(rg.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === tr.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    e9.A.can(tr.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, rp.m1)(e, ek.default, rx.A) === (0, gQ.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, gQ.A)(f);
                        return t.find((t) => (0, rp.m1)(t, ek.default, rx.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, s, l, r, i, c, f],
            )),
            (j = M?.mode === "widget"),
            o.useMemo(
                () =>
                    n
                        ? j
                            ? { type: "profile" }
                            : null != l && null != v
                              ? { type: "app_channel", guildId: l, channelId: v }
                              : null
                        : null,
                [n, j, l, v],
            )),
        ep =
            ((t = M?.mode === "widget"),
            (y = (0, gJ.A)(E)),
            (w = (0, h.bG)([to.default], () => to.default.getId())),
            (k = t && ("guild" === E.install_scope || E.owner_user_id === w)),
            (I = y && E.supported_surfaces?.includes(eJ.q7.PROFILE_WIDGET) === !0),
            (C = (0, h.bG)(
                [te.Ay, tB.A],
                () =>
                    "user" === E.install_scope &&
                    (te.Ay.getIntegrationStatus(E.id) ?? tB.A.getIntegrationStatus(E.id))
                        ?.owner_authorization_revoked === !0,
                [E.id, E.install_scope],
            )),
            (S = k && I && !C),
            o.useEffect(() => {
                S && (0, g0.yO)((0, sF.eO)(w));
            }, [S, w]),
            (N = (0, h.bG)(
                [g1.A],
                () => {
                    if (!S) return !1;
                    let e = g1.A.getUserProfile(w);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, uq.E)(e, E.application_id));
                },
                [S, w, E.application_id],
            )),
            t ? (k && !S ? "publish_first" : y && null != N ? (N ? "add" : "open") : null) : null),
        eg = o.useCallback(
            () =>
                (0, dP.D5)({
                    type: "profile_widget",
                    guildId: "guild" === E.install_scope ? (E.guild_id ?? void 0) : void 0,
                    applicationId: E.application_id,
                }),
            [E.application_id, E.guild_id, E.install_scope],
        ),
        ev = (0, g2.A)(E, eg, { showToast: p.P0, turnOnServerWidget: g4.A }),
        eb = ea ? (0, gZ.A)(Y) : null,
        ej = (0, h.bG)([tQ.A], () => tQ.A.isPinned(E.id), [E.id]),
        ey = ea && (0, t1._)(E, !0),
        ew = eh.intl.string(em.default.B6hJQC),
        eA = null;
    if ("publish_first" === ep) {
        let e = eh.intl.string(em.default.kDnsfQ);
        eA = (0, u.jsx)(ex.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, u.jsx)(b.$, {
                variant: "primary",
                size: "sm",
                text: ew,
                "aria-label": `${ew}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ep
            ? (eA = (0, u.jsx)(b.$, {
                  variant: "primary",
                  size: "sm",
                  text: ew,
                  loading: ev.adding,
                  disabled: ev.disabled,
                  onClick: ev.add,
              }))
            : "open" === ep
              ? (eA = (0, u.jsx)(b.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eh.intl.string(em.default["+W6q0F"]),
                    onClick: eg,
                }))
              : ef?.type === "app_channel"
                ? (eA = (0, u.jsx)(b.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eh.intl.string(em.default.BNaTA3),
                      onClick: () => (0, dP.D5)(ef),
                  }))
                : ey &&
                  (ej
                      ? H ||
                        (eA = (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.g9lhyb),
                            onClick: () => (0, t2.gD)(E.id),
                        }))
                      : (eA = (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            icon: gP.PinUprightIcon,
                            text: eh.intl.string(em.default.srLfk0),
                            onClick: () => (0, t2.x9)(E.id, E.name),
                        })));
    let eI = null;
    "widget" === P
        ? null != L &&
          (eI = (0, u.jsx)(xs, {
              icon: g.RefreshIcon,
              label: eh.intl.string(em.default["/nOi5n"]),
              disabled: eo,
              onClick: ec,
          }))
        : (0, tV.x1)(Z) &&
          (eI = (0, u.jsx)(xs, {
              icon: g.RefreshIcon,
              label: eh.intl.string(em.default.FZIHQN),
              disabled: J,
              onClick: Q,
          }));
    let eC = U(et),
        eS = U(er),
        eN =
            null != B || null != eI || ea || es
                ? (0, u.jsxs)("div", {
                      className: K ? xi.RL : xi.Io,
                      children: [
                          B,
                          ea
                              ? (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(xs, {
                                            icon: ee ? gH.ScreenIcon : gW.MobilePhoneIcon,
                                            label: eC,
                                            disabled: $,
                                            onClick: en,
                                        }),
                                        ee
                                            ? (0, u.jsx)(t9.Ay.Icon, {
                                                  icon: gV.RotateIcon,
                                                  tooltip: eS,
                                                  "aria-label": eS,
                                                  role: "switch",
                                                  "aria-checked": el,
                                                  selected: el,
                                                  disabled: $,
                                                  onClick: ei,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eI,
                          null != eb
                              ? (0, u.jsx)(xs, {
                                    icon: eb.muted ? gX.VoiceXIcon : tI.VoiceNormalIcon,
                                    label: eb.label,
                                    onClick: eb.toggle,
                                })
                              : null,
                          es
                              ? (0, u.jsx)(xs, {
                                    icon: x.DoorExitIcon,
                                    label: eh.intl.string(em.default["/TlGcK"]),
                                    onClick: R,
                                })
                              : null,
                          ea
                              ? (0, u.jsx)(xr, {
                                    projectId: E.id,
                                    previewPaused: D,
                                    pauseDisabled: !D && G,
                                    onTogglePreviewPaused: q,
                                    drawing: ed,
                                    fullscreenFrame: D ? null : Y,
                                    onTogglePopout: O,
                                    poppedOut: F,
                                    smallChevron: K,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": W ? "" : void 0,
        className: d()(xi.M0, { [xi.fR]: K, [t5.CI]: W }),
        onFocus: K ? xa : void 0,
        children: [
            (0, u.jsx)(tG, {
                targets: V,
                activeTarget: M,
                projectName: E.name,
                onSelect: X,
                onAdd: T,
                panelId: z,
                solid: K,
            }),
            (0, u.jsxs)("div", { className: xi.o1, children: [K ? null : eA, eN, K ? eA : null] }),
        ],
    });
}
function xo(e) {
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
        h = c ? g8.WindowReturnIcon : g6.WindowLaunchIcon;
    return (0, u.jsx)(ty.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(tb.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eh.intl.string(eh.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    null != s || null != d
                        ? (0, u.jsxs)(tj.rX, {
                              children: [
                                  null != s
                                      ? (0, u.jsx)(tj.Dr, {
                                            id: "toggle-popout",
                                            label: eh.intl.string(c ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                                            icon: h,
                                            leadingAccessory: { type: "icon", icon: h },
                                            action: s,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(tj.Dr, {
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
                        ? (0, u.jsxs)(tj.rX, {
                              children: [
                                  null != i
                                      ? (0, u.jsx)(tj.Dr, {
                                            id: "edit-app",
                                            label: eh.intl.string(em.default.jMMrDM),
                                            icon: oh.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: oh.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != a
                                      ? (0, u.jsx)(tj.Dr, {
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
                    (0, u.jsx)(tj.rX, {
                        children: n
                            ? (0, u.jsx)(tj.Dr, {
                                  id: "unpin",
                                  label: eh.intl.string(em.default.fQk4Zq),
                                  icon: g_.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: g_.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(tj.Dr, {
                                  id: "pin",
                                  label: eh.intl.string(em.default.ACVCM1),
                                  icon: gP.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: gP.PinUprightIcon },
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
                icon: us.MoreHorizontalIcon,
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
var xc = n(962998),
    xd = n(278416),
    xf = n(456106),
    xm = n(995273),
    xh = n(580342),
    xp = n(134431),
    xg = n(435558),
    xx = n(29790),
    xv = n(782909),
    xb = n(47031),
    xj = n(118512),
    xy = n(78921),
    xw = n(98329);
let xk = {
        ...xy.P,
        name: xd.TagIcon,
        description: f7.CircleInformationIcon,
        icon: o$.ImageIcon,
        cover: xf.ImageTextIcon,
        permission: uk.ShieldIcon,
    },
    xA = [
        { group: "added", label: () => eh.intl.string(em.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eh.intl.string(em.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eh.intl.string(em.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eh.intl.string(em.default.TK2mQq), color: "text-feedback-warning" },
    ];
function xI(e) {
    let { change: t } = e,
        n = xk[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: xw.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xw.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: xw.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: xw.qn,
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
        className: xw.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xw.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? xw.Ep : xw.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: xw.qn,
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
function xC(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        i = (0, tn.Ay)(l, r),
        {
            changes: a,
            summaryItems: s,
            summaryLoading: c,
            pendingBotPermissions: d,
            viewPlacement: f,
            appChannelsLimitCaption: m,
            removedAppChannelIds: g,
        } = (0, xp._k)(l),
        x = (function (e, t, n, l) {
            let r = (0, h.bG)(
                    [te.Ay, e6.A, r4.A, e9.A, ek.default, rx.A],
                    () =>
                        (function (e) {
                            let t = te.Ay.getProject(e);
                            if (t?.install_scope !== "guild" || null == t.guild_id) return null;
                            let n = e6.A.getGuild(t.guild_id);
                            return null != n && (0, te.PV)(t) && e9.A.can(tr.xBc.MANAGE_CHANNELS, n)
                                ? (0, r7.xI)(n.id, t.application_id)
                                      .filter(
                                          (e) =>
                                              !e.isObfuscated() &&
                                              e9.A.can(tr.xBc.VIEW_CHANNEL, e) &&
                                              e9.A.can(tr.xBc.MANAGE_CHANNELS, e),
                                      )
                                      .map((e) => ({ id: e.id, name: (0, rp.m1)(e, ek.default, rx.A) }))
                                : null;
                        })(e),
                    [e],
                    xg.isEqual,
                ),
                [i, a] = o.useState({}),
                s = t?.views,
                u =
                    null == n
                        ? null
                        : new Set(
                              n.app_channels.map((e) => {
                                  let { name: t } = e;
                                  return (0, gQ.A)(t);
                              }),
                          ),
                c =
                    s?.mounts.appChannels.filter((e) => {
                        let { id: t, name: n } = e;
                        return (
                            !l.includes(t) &&
                            (null != u ? u.has((0, gQ.A)(n)) : s.placed || s.renamableAppChannelIds?.includes(t))
                        );
                    }) ?? [],
                d =
                    r?.filter((e) => {
                        let { id: t } = e;
                        return s?.renamableAppChannelIds?.includes(t) && c.some((e) => e.id === t);
                    }) ?? [],
                f =
                    null == r || null == s || 0 === s.views.length
                        ? []
                        : (t?.newAppChannels ?? []).filter((e) => null == u || u.has(e));
            function m(e, t) {
                let n = i[e] ?? t,
                    l = (0, gQ.A)(n.trim());
                return { key: e, value: n, slug: l, changed: n !== t && l !== t };
            }
            let p = d.map((e) => {
                    let { id: t, name: n } = e;
                    return { id: t, ...m(t, n) };
                }),
                g = f.map((e) => ({ proposedName: e, ...m(`added:${e}`, e) })),
                x = [...p, ...g],
                v = c
                    .filter((e) => {
                        let { id: t } = e;
                        return !p.some((e) => e.id === t);
                    })
                    .map((e) => {
                        let { name: t } = e;
                        return (0, gQ.A)(t);
                    }),
                b = new Map();
            for (let e of x) {
                if (!e.changed) continue;
                let t = new Set(v);
                for (let n of x) n.key !== e.key && t.add(n.slug);
                let n = (0, xv.xj)((0, xx.sr)(e.value.trim(), t));
                null != n && b.set(e.key, n);
            }
            function j(e) {
                let { key: t, value: n } = e;
                return { value: n, error: b.get(t) ?? null, onChange: (e) => a((n) => ({ ...n, [t]: e })) };
            }
            let y = x
                .filter((e) => e.changed && !b.has(e.key))
                .map((e) => ("id" in e ? { id: e.id, name: e.slug } : { from: e.proposedName, name: e.slug }));
            return {
                existing: p.map((e) => ({ id: e.id, input: j(e) })),
                added: new Map(g.map((e) => [e.proposedName, j(e)])),
                blocked: b.size > 0,
                changed: y.length > 0,
                viewPlacement: n,
                renames: y.length > 0 ? y : void 0,
            };
        })(l, i?.status ?? null, f, g),
        v = s.length > 0 || c,
        j = x.changed || s.length > 0 || a.some((e) => "cant_add" !== e.group),
        y = j || (i?.state !== "up_to_date" && i?.state !== "auto_synced"),
        A = o.useId(),
        I = `${A}-summary`,
        C = o.useRef(null);
    ((0, xh.A)(l),
        o.useEffect(() => {
            C.current?.focus({ preventScroll: !0 });
        }, []));
    let S = i?.status?.publishedAt,
        N = null == S ? 0 / 0 : Date.parse(S);
    return (0, u.jsxs)("div", {
        ref: C,
        className: xw.SW,
        role: "dialog",
        "aria-labelledby": A,
        tabIndex: -1,
        children: [
            (0, u.jsxs)("div", {
                className: xw.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: xw.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: A,
                                variant: "heading-md/semibold",
                                children: eh.intl.string(em.default.XhR1Pu),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eh.intl.string(j ? em.default.VkrhaO : em.default.zujdWF),
                            }),
                        ],
                    }),
                    v || a.length > 0
                        ? (0, u.jsxs)("div", {
                              className: xw.TN,
                              children: [
                                  v
                                      ? (0, u.jsxs)("section", {
                                            className: xw.Os,
                                            "aria-labelledby": I,
                                            children: [
                                                (0, u.jsx)(k.E, {
                                                    id: I,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eh.intl.string(em.default.wwaNfN),
                                                }),
                                                s.length > 0
                                                    ? (0, u.jsx)("ul", {
                                                          className: xw.QW,
                                                          children: s.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: xw.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: xw.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: xw.g5,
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
                                                          className: xw.rD,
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
                                  xA.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = a.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${A}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: xw.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: xw.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? x.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: xw.nM,
                                                                        children: (0, u.jsx)(xb.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(xI, { change: e }, e.key);
                                                      }),
                                                  }),
                                                  "cant_add" === t && null != m
                                                      ? (0, u.jsx)(k.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-feedback-warning",
                                                            children: m,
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
                    x.existing.length > 0
                        ? (0, u.jsxs)("section", {
                              className: xw.Os,
                              "aria-labelledby": `${A}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${A}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eh.intl.string(em.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: xw.Ge,
                                      children: x.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: xw.nM,
                                                  children: [
                                                      (0, u.jsx)(xb.A, { ...n }),
                                                      x.renames?.some((e) => e.id === t)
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
            (0, u.jsxs)("div", {
                className: xw.qr,
                children: [
                    (0, u.jsx)("div", {
                        className: xw.Ub,
                        children: Number.isNaN(N)
                            ? null
                            : (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: eh.intl.formatToPlainString(em.default.NuKw7I, { time: (0, xm.jb)(N) }),
                              }),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: y ? "primary" : "secondary",
                        text: eh.intl.string(em.default["120EFN"]),
                        disabled: null == i || i.disabled || x.blocked,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: i, entryPoint: a } = e,
                                        { viewPlacement: s, renames: u } = n;
                                    (0, xj.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tz.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, p.P0)({
                                                    text: eh.intl.string(em.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, tn.FZ)(
                                            r,
                                            a,
                                            i,
                                            null == s && null == u
                                                ? void 0
                                                : {
                                                      ...(null != s && { viewMounts: s, removedAppChannelIds: l }),
                                                      ...(null != u && { appChannelRenames: u }),
                                                  },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, xj.zv)(r, !1);
                                    }
                                })(t, d, x, g));
                        },
                    }),
                ],
            }),
        ],
    });
}
function xS(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, xj.d8)(t),
        i = o.useCallback(() => {
            ((0, xj.GC)(), n.current?.focus());
        }, [n]);
    return (0, u.jsx)(ty.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? i()
                : ((0, nn.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, xj.GC)();
        },
        renderPopout: () => (null == r ? null : (0, u.jsx)(xC, { request: r, onClose: i })),
        children: () => l(null != r),
    });
}
var xN = n(323140);
function xE() {
    return (0, u.jsx)(th.y, { type: th.t.SPINNING_CIRCLE_SIMPLE, className: xN.Hv, itemClassName: xN.C5 });
}
function x_(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: i, variant: a, text: s, hint: c } = n,
        f = (0, u0.A)(t.id, r, l),
        m = r?.status?.safetyHold === !0,
        h = r?.isUpdate === !0 && !m,
        p = (function (e, t, n) {
            let { changes: l, listed: r, summaryItems: i } = (0, xp._k)(e);
            return r && (i.length > 0 || l.some((e) => "cant_add" !== e.group))
                ? "primary"
                : n && !(0, tn.t8)(e)
                  ? "secondary"
                  : t;
        })(t.id, a, h),
        g = (0, xj.sB)(t.id),
        x = (0, xj.ZJ)(t.id),
        v = (0, gq.UC)(t.id),
        j = o.useRef(null),
        y = g || "publishing" === i,
        w = c ?? ("up_to_date" === i ? eh.intl.string(em.default.fkonYz) : null),
        k = null != r && ("guild" === t.install_scope || "primary" === a || "primary" === p || y || x || m),
        [A] = o.useState(k);
    return k
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: d()(xN.As, { [t5.CI]: !A }),
              onMouseDown:
                  r.disabled || y || m
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, xc.dx)(t.id);
                        },
              onContextMenu:
                  null == v
                      ? void 0
                      : (e) => {
                            (0, lc.jA)(e, () =>
                                (0, u.jsx)(tb.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eh.intl.string(eh.t.ogxXGq),
                                    onClose: lc.Z_,
                                    onSelect: lc.Z_,
                                    children: (0, u.jsx)(tj.Dr, {
                                        id: "unpublish-from-server",
                                        label: eh.intl.string(em.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gF.A)({ project: t, target: v, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, u.jsx)(xS, {
                  projectId: t.id,
                  buttonRef: j,
                  children: (e) =>
                      (0, u.jsx)(ex.m, {
                          text: e ? null : w,
                          targetElementRef: j,
                          children: (0, u.jsx)(b.$, {
                              buttonRef: j,
                              size: "sm",
                              variant: y ? "primary" : p,
                              icon: y ? xE : void 0,
                              text:
                                  g && "publishing" !== i
                                      ? eh.intl.string(em.default.Rhx0rn)
                                      : "secondary" !== a || m
                                        ? s
                                        : eh.intl.string(em.default["120EFN"]),
                              "aria-expanded": !!e || void 0,
                              "aria-busy": !!y || void 0,
                              "aria-disabled": !!y || void 0,
                              onClick: y ? void 0 : () => f("header"),
                          }),
                      }),
              }),
          })
        : null;
}
var xP = n(631417);
function xM(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: a = !1 } = e,
        s = eh.intl.string(em.default.FzfmQ8);
    return (0, u.jsx)(C.A, {
        hideSearch: !0,
        toolbar: n,
        className: xP.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: xP.QF,
            children: [
                null == r
                    ? (0, u.jsx)(oh.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nw.A.colors.ICON_STRONG,
                          className: xP.Kk,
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
                        ? (0, u.jsx)(ex.m, {
                              asContainer: !0,
                              text: s,
                              position: "bottom",
                              children: (0, u.jsx)(ev.D, {
                                  className: xP.FF,
                                  onClick: i,
                                  "aria-label": s,
                                  children: (0, u.jsx)(rd.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(rd.A, { project: r, size: "title", className: xP.VJ })
                    : null,
                (0, u.jsx)(C.A.Title, { className: xP.Qw, wrapperClassName: xP.DD, children: t }),
                a
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: xP.qY,
                          children: [
                              (0, u.jsx)(rP.PencilIcon, {
                                  size: "xxs",
                                  color: nw.A.colors.ICON_SUBTLE,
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
function xR(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        N = "pinned" === c,
        [E, _] = o.useState(!1),
        P = N && !E,
        M = o.useContext(eW.A),
        [R] = o.useState(() => (null != M ? eX.A.getProjectView(M) : null)),
        [D, O] = o.useState(!N && (R?.chatOpen ?? !0)),
        [F, G] = o.useState(!N && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != M && (0, eV.g7)(M, { chatOpen: D, debugOpen: F });
    }, [M, D, F]);
    let $ = o.useCallback(
            (e) => {
                null != M && (0, eV.g7)(M, { previewSelection: e });
            },
            [M],
        ),
        U = eO(),
        z = e$("ConjureSelectedProjectScreen"),
        B = o.useCallback(() => O(!0), []),
        K = o.useCallback(() => {
            (G(!1), O(!0));
        }, []),
        { restoreState: H, handleRestoreVersion: W } = (function (e, t) {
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
                                (0, eK.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, p.P0)({
                                                        text: eh.intl.formatToPlainString(em.default.Z4n6LX, {
                                                            title: (0, eB.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eH.c)(o, r);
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
                    [te.Ay, tB.A],
                    () => (null == l ? null : (te.Ay.getIntegrationStatus(l) ?? tB.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, ta.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                m = a?.bot_permissions_changed === !0,
                p = (0, e3.Qg)({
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
                            await (0, ta.TA)(e);
                        } catch {}
                    })(s);
            }, [m, c, p, s]);
            let g = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tz.CG)(l)?.catch(() => (0, tz.U1)(l, e.signal)) ?? (0, tz.U1)(l, e.signal));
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
        es = (0, h.bG)([tY.A], () => (null == V ? null : tY.A.getPublishStatus(V)), [V]),
        eg = (0, h.bG)([tX.A], () => (null == V ? null : tX.A.getPublishStatus(V)), [V]),
        ex = (0, tZ.YF)(es, eg, r, X),
        { showControls: ev, onPreviewShown: eb } = (0, tU.Sr)(r, X, ex),
        ej = es?.previewAppChannels ?? X?.preview_app_channels ?? eg?.previewAppChannels,
        ey = ex?.views?.views,
        ew = ex?.publishState ?? null,
        ek = (0, f.zy)().state?.conjureEntryPoint,
        eA = (0, h.bG)(
            [eM.Ay],
            () => {
                if (null == V) return !1;
                let e = eM.Ay.getConnState(V);
                return "failed" === e || "closed" === e;
            },
            [V],
        ),
        eI = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, h.cf)(
                [tY.A],
                () => {
                    let t = null == e ? null : tY.A.getPublishStatus(e);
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
        eC = (0, eR.A)(V),
        {
            availability: eS,
            activeMode: eN,
            setMode: e_,
            frameSurface: eP,
            frameSurfaceOptions: eT,
            setFrameSurface: eL,
            appChannel: eq,
            setAppChannel: eG,
            view: eQ,
            setView: e0,
            frameLaunchParams: e1,
            widgetApplicationId: e5,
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
                    previewAppChannels: d = tf,
                    previewViews: f = tm,
                    initialSelection: p,
                    onSelectionChange: g,
                } = e,
                [x, v] = o.useState(p?.mode ?? null),
                [b, j] = o.useState(p?.frameSurface ?? null),
                [y, w] = o.useState(p?.appChannel ?? null),
                [k, A] = o.useState(p?.view ?? null),
                [I, C] = o.useState(t);
            I !== t && (C(t), null != I && (v(null), j(null), w(null), A(null)));
            let S = o.useRef(g);
            (o.useLayoutEffect(() => {
                S.current = g;
            }),
                o.useEffect(() => {
                    S.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, h.bG)([to.default], () => to.default.getId()),
                { applicationWidgetConfig: _ } = (0, ti.A)(E, N ?? void 0),
                P = _?.surfaces,
                M = (0, e3.yZ)(P),
                R = null != N && (u ? M.hasMainCard : M.hasAny),
                { data: T } = (0, ta.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: q } = (0, ta.YY)(t ?? void 0),
                O = l || (0, tu.X)(D),
                F = null != t && q && null == D,
                G = (0, e3.P5)(r, {
                    legacy: { hasFrame: O, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                $ = f.length > 0,
                U = (0, e3.Xm)({
                    installScope: i,
                    ...G,
                    hasFrame: G.hasFrame || $,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                z = o.useMemo(() => (0, tc.ku)(r, f), [r, f]),
                {
                    frameSurface: B,
                    view: K,
                    appChannel: H,
                } = (0, tc.hv)({ frameSurface: b, appChannel: y, view: k }, z, d, f),
                W = K?.id ?? H,
                V = o.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                o.useEffect(() => {
                    null != t && (0, td.sY)(t, B, W);
                }, [t, B, W]),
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
                        n = z.map(tc.BR),
                        l = !$ && (0 === e.length || z.includes(m.U.MAIN));
                    for (let r of (0, td.Mm)(t)) {
                        let t = (0, td._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === m.U.APP_CHANNEL ? l : !$) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, ts.r)(r.id);
                    }
                }, [t, $, f, d, z]),
                {
                    availability: U,
                    isResolving: F,
                    activeMode: F ? null : (0, e3.Qs)(x, U),
                    setMode: v,
                    frameSurface: B,
                    frameSurfaceOptions: z,
                    setFrameSurface: j,
                    appChannel: H,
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
            supportsOverlay: r?.preview_supported_surfaces?.includes(eJ.q7.OVERLAY) === !0,
            previewAppChannels: ej,
            previewViews: ey,
            initialSelection: R?.previewSelection,
            onSelectionChange: $,
        }),
        e7 = e2(r);
    ((0, e4.x)(V, (e) => {
        eS.modes.includes(e) && e_(e);
    }),
        eD(V, () => {
            (O(!0), G(!0));
        }));
    let e8 = eS.modes.includes("frame"),
        th = (0, h.bG)([eZ.A], () => eZ.A.isPaused(V), [V]),
        tp = (function (e) {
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
                v = (0, h.bG)([tW.A], () => tW.A.isBuilderPreviewMobile()),
                b = eh.intl.string(v ? em.default.tKGF0Q : em.default.peqEOY),
                j = o.useCallback(() => (0, eY.GG)(!v), [v]),
                y = (0, h.bG)([tW.A], () => tW.A.isBuilderPreviewLandscape()),
                w = eh.intl.string(y ? em.default.tunI2l : em.default.DoNdjA),
                k = o.useCallback(() => (0, eY.Lw)(!y), [y]),
                A = (0, td.jS)(t),
                I = u?.customId,
                C = o.useMemo(() => (0, td.Op)(A, r, I), [A, r, I]),
                S = o.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === I ? [] : [(0, td.Op)(A, e.surface, t)];
                        }),
                    [g, A, I],
                ),
                N = (0, tH.A)(t?.preview_application_id ?? null, C),
                E = (0, tH.A)(t?.preview_application_id ?? null, tV.ZN),
                _ = "overlay" === l ? E : N,
                P = (0, tV.x1)(_) && _.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != _ && !P)
                        for (let e of "overlay" === l ? [_] : (0, td.Mm)(_.applicationId))
                            (0, tV.x1)(e) && !e.data.proxyTicketRefreshing && tK.A.refreshProxyTicket(e.id);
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
            modes: eS.modes,
            activeMode: eN,
            frameSurface: eP,
            frameSurfaceOptions: eT,
            previewAppChannels: ej,
            previewViews: ey,
            frameLaunchParams: e1,
            setMode: e_,
            setFrameSurface: eL,
            setAppChannel: eG,
            setView: e0,
        }),
        { previewSurface: tg, backgroundPreviewSurfaces: tx, previewFrame: tv } = tp,
        tb = (0, A.A)(tv?.id),
        tj = (0, I.A)(tv),
        ty = e8 && !th,
        tw = eu(V),
        tk = tj.isPoppedOut ? em.default.pmkK8i : th ? em.default.Yet11p : null,
        tA = null != tk;
    function tI(e) {
        return null == tk ? e : eh.intl.formatToPlainString(tk, { label: e });
    }
    let tC = o.useCallback(() => O(!1), []),
        tS = o.useCallback(() => {
            (_(!0), O(!0));
        }, []);
    o.useEffect(() => {
        if (N) return (0, t0._9)(V, tS);
    }, [N, V, tS]);
    let tN = o.useCallback(() => {
            (null != V && er(V),
                tp.mobilePreview && tp.handleToggleMobilePreview(),
                eS.modes.includes("frame") &&
                    (e_("frame"), eP !== m.U.APP_CHANNEL && eT.includes(m.U.APP_CHANNEL) && eL(m.U.APP_CHANNEL)),
                _(!1),
                O(!1),
                G(!1));
        }, [V, tp, eS.modes, e_, eP, eT, eL]),
        tE = (0, h.bG)([tQ.A], () => tQ.A.isPinned(V), [V]),
        t_ = (0, t1._)(r, e8),
        tP = o.useCallback(() => {
            null != r && (0, t2.x9)(r.id, r.name);
        }, [r]),
        tM = o.useCallback(() => {
            null != r && (0, t2.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: tR,
            designFeedbackToggleRef: tT,
            agentDrivingPreview: tL,
            designFeedbackLabel: tD,
            handleToggleDesignFeedback: tq,
        } = (function (e, t, n) {
            let { active: l } = q(e);
            o.useEffect(() => {
                null != e && l && !t && L(e);
            }, [e, l, t]);
            let r = o.useRef(null),
                i = (0, eF.Zv)(e),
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
        })(V, ty && (!tj.isPoppedOut || tw), K),
        [tF] = o.useState(() => S.isPlatformEmbedded && (0, t$.qM)());
    o.useEffect(() => {
        null != V && tw && !ty && er(V);
    }, [V, tw, ty]);
    let tG = o.useCallback(() => {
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
        t8 = o.useCallback(
            (e) => {
                null != V && (K(), (0, ep.MP)(V, e));
            },
            [V, K],
        ),
        t6 = o.useCallback(() => {
            null != V && el(V);
        }, [V]),
        t9 =
            tA && !tw
                ? tI(eh.intl.string(em.default["XWU+XF"]))
                : eh.intl.string(tw ? em.default.tuQ5f3 : tL ? em.default.agwlrD : em.default["XWU+XF"]),
        ne = tA ? tI(eh.intl.string(em.default["cl/Jyl"])) : tD,
        nt = o.useCallback(() => {
            G((e) => !e && (O(!0), !0));
        }, []),
        nn = o.useCallback(() => G(!1), []),
        nl = o.useCallback(() => {
            null != V && (0, eY._j)(V);
        }, [V]),
        nr = o.useCallback(() => {
            null != V && (th ? (0, eY._j)(V) : (0, eY.di)(V, tv?.id));
        }, [V, th, tv?.id]),
        ni = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tv?.id), (0, eM.Bn)(e), (0, ts.r)(t), (0, eY.rO)(e)), a());
        }, [r, tv?.id, a]),
        na =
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
        ns = o.useCallback(async () => {
            if (
                !(
                    null == V ||
                    (await (async function (e, t) {
                        return (0, tt.Qq)(te.Ay.getIntegrationStatus(e))
                            ? (await (0, tl.b)(e), te.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, tn.vL)(e, t)) !== "failed";
                    })(V, s))
                )
            ) {
                let e, t;
                (0, p.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? te.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? e6.A.getGuild(e)
                                    : null) && e9.A.can(tr.xBc.MANAGE_GUILD, t)
                            ? eh.intl.string(em.default.omAJZf)
                            : eh.intl.string(em.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        nu = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eJ._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, tt.Qq)(t),
                s = (0, h.bG)([eM.Ay], () => null != l && eM.Ay.isPreviewBotReady(l), [l]),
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
        })(r, X, eN)
            ? (0, e3.aN)(eN, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: ns, loading: Y }
                : et && null == X && !(null != ew ? "nothing_built" === ew : "create" === ek || "remix" === ek)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        no = (0, h.bG)([te.Ay], () => null != V && te.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || no) && a();
    }, [r, i, no, a]);
    let nc = (0, tJ.A)(V, s, et || Y),
        { publishOptions: nd, pendingChanges: nf } = nc,
        nm = o.useCallback(() => {
            null != r && (0, t4.A)(r, s);
        }, [r, s]),
        nh = "frame" === eN && !th && (0, tV.x1)(tv) && (tj.isPoppedOut || tj.canPopout),
        np = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, ez.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: H?.status === "restoring",
                        onRestoreVersion: (e, t) => W(e, t, !0),
                    });
            },
            [r, H?.status, W],
        );
    (0, eU.z)(V, np);
    let ng =
            null == r || eC
                ? void 0
                : () =>
                      (0, t3.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => np("database"),
                      }),
        nx = eS.modes.includes("widget") && "available" === eS.profileState ? e5 : null,
        nv = null != eI,
        nb = eh.intl.string(em.default.FzfmQ8),
        nj = eh.intl.string(em.default.xjJAQm),
        ny = eh.intl.string(em.default.FZIHQN),
        nw = eh.intl.string(em.default["/TlGcK"]),
        nk = (0, u.jsx)(xM, {
            title: r?.name ?? eh.intl.string(em.default.G1WwgK),
            project: r,
            onOpenProjectSettings: P ? void 0 : ng,
            draft: !P && nf && !nv,
            actions:
                null == r
                    ? null
                    : P
                      ? (0, u.jsxs)("div", {
                            className: xN.FO,
                            children: [
                                (0, tV.x1)(tp.refreshFrame)
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: g.RefreshIcon,
                                          tooltip: ny,
                                          "aria-label": ny,
                                          disabled: tp.isRefreshing,
                                          onClick: tp.handleRefresh,
                                      })
                                    : null,
                                tb
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: x.DoorExitIcon,
                                          tooltip: nw,
                                          "aria-label": nw,
                                          onClick: ni,
                                      })
                                    : null,
                                (0, u.jsx)(xo, {
                                    projectId: r.id,
                                    pinned: tE,
                                    onPin: tP,
                                    onUnpin: tM,
                                    onEdit: eC ? void 0 : tS,
                                    onOpenSettings: ng,
                                    onTogglePopout: nh ? (tj.isPoppedOut ? tj.popIn : tj.popOut) : void 0,
                                    poppedOut: tj.isPoppedOut,
                                    onCloseApp: (0, tV.x1)(tv) ? ni : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: xN.FO,
                            children: [
                                (0, u.jsx)(eE, { projectId: r.id, guildId: s }),
                                null != ng
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: v.SettingsIcon,
                                          tooltip: nb,
                                          "aria-label": nb,
                                          onClick: ng,
                                      })
                                    : null,
                                (0, u.jsx)(gK, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, te.PV)(r),
                                    onExport: na.onExport,
                                    onHistory: () => np(),
                                    onToggleDebug: U ? nt : void 0,
                                    debugOpen: F,
                                    onRemix: (0, te.H_)(r) ? nm : void 0,
                                    canPinToRail: t_,
                                    pinnedToRail: tE,
                                    onPinToRail: tP,
                                    onUnpinFromRail: tM,
                                }),
                                (0, u.jsxs)("div", {
                                    className: xN.Cl,
                                    children: [
                                        ev
                                            ? (0, u.jsxs)(
                                                  o.Fragment,
                                                  {
                                                      children: [
                                                          (0, u.jsx)(t7, { projectId: r.id }),
                                                          nv ? null : (0, u.jsx)(x_, { project: r, button: nc }),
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
                                                  onClick: tN,
                                              })
                                            : null,
                                    ],
                                }),
                                D || eC
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: xN.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(C.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nj,
                                                  "aria-label": nj,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nA = o.useId(),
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
        })(eN, eP, eq, eQ),
        nC = e8
            ? tF
                ? (0, u.jsx)(C.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: t9,
                      "aria-label": t9,
                      role: "switch",
                      "aria-checked": tw,
                      selected: tw,
                      disabled: (tA || tL) && !tw,
                      onClick: tw ? t6 : tG,
                  })
                : (0, u.jsx)(C.A.Icon, {
                      ref: tT,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: ne,
                      "aria-label": ne,
                      role: "switch",
                      "aria-checked": tR,
                      selected: tR,
                      disabled: tA || tL,
                      onClick: tq,
                  })
            : null,
        nS = ev && !P && null != r && ((null == es && !!eA) || (null != ew && "nothing_built" !== ew)),
        [nN, nE] = o.useState(() => ({ projectId: V, shown: nS }));
    nN.projectId !== V && nE({ projectId: V, shown: nS });
    let n_ = nN.projectId === V ? nN.shown : nS,
        nP = nS
            ? (0, u.jsx)(xu, {
                  solid: z,
                  editToggle: nC,
                  project: r,
                  toolbar: tp,
                  activeMode: eN,
                  activeTarget: nI,
                  onCloseApp: ni,
                  onAdd: t8,
                  widgetRefreshApplicationId: nx,
                  previewPaused: th,
                  onTogglePreviewPaused: nr,
                  onTogglePopout: nh ? (tj.isPoppedOut ? tj.popIn : tj.popOut) : void 0,
                  poppedOut: tj.isPoppedOut,
                  agentDrivingPreview: tL,
                  previewControlsBlocked: tA,
                  blockedPreviewControlLabel: tI,
                  previewPanelId: nA,
                  hidePinnedAppOpen: N,
                  animateEntrance: !n_,
              })
            : null,
        nM = (0, u.jsxs)("div", {
            className: d()(xN.nj, t5.TU),
            children: [
                na.importInput,
                (0, u.jsx)("main", {
                    className: xN.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: xN.j5,
                                  children: [
                                      nk,
                                      (0, u.jsxs)("div", {
                                          className: xN.sD,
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
                                                  onClick: () => (0, tz.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : eC
                              ? (0, u.jsxs)("div", {
                                    className: xN.j5,
                                    children: [
                                        nk,
                                        (0, u.jsx)("div", {
                                            className: xN.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eh.intl.string(em.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != eI
                                ? (0, u.jsx)(tn.bI.Provider, {
                                      value: nd,
                                      children: (0, u.jsxs)("div", {
                                          className: xN.j5,
                                          children: [
                                              nk,
                                              (0, u.jsxs)("div", {
                                                  className: xN.$b,
                                                  children: [
                                                      (0, u.jsx)(w.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: eI.title,
                                                      }),
                                                      (0, u.jsx)(k.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: eI.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, u.jsx)(tn.bI.Provider, {
                                      value: nd,
                                      children: (0, u.jsx)(
                                          gN,
                                          {
                                              projectId: r.id,
                                              designFeedbackToggleRef: tT,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tg,
                                              frameLaunchParams: e1,
                                              backgroundPreviewSurfaces: tx,
                                              header: nk,
                                              controlBar: nP,
                                              solidToolbar: z,
                                              fullBleedApp: P,
                                              connectBuilder: !P,
                                              previewPanelId: null == nP ? void 0 : nA,
                                              previewPanelLabelledBy: null == nP || null == nI ? void 0 : tO(nA, nI),
                                              chatOpen: !P && D,
                                              onCloseChat: tC,
                                              debugOpen: U && F,
                                              onCloseDebug: nn,
                                              onRestoreVersion: W,
                                              onImportProject: (0, te.PV)(r) ? na.onImport : void 0,
                                              restoreState: H,
                                              previewReady: en,
                                              previewGate: nu,
                                              availability: eS,
                                              activeMode: eN,
                                              widgetApplicationId: e5,
                                              overlayWidgetSize: e7,
                                              previewPaused: th,
                                              onResumePreview: nl,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tU.gH.Provider, { value: eb, children: nM });
}
