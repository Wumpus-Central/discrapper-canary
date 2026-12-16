let l, r, i;
n.d(t, { A: () => xi });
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
    S = n(742589),
    C = n(723702),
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
let $ = { past: [], present: [], future: [] };
function q(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function G(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function F(e, t, n) {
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
    Q = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: $,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function J(e) {
    return Z.getState().byProject[e] ?? null;
}
function ee(e, t) {
    let n = J(e);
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
    let t = J(e);
    if (null != t) {
        if (!H(t)) return void er(e);
        (t.active && ee(e, (t) => ({ ...t, active: !1, keptStill: en(e) })), L(e));
    }
}
function er(e) {
    if (null == J(e)) return;
    let { [e]: t, ...n } = Z.getState().byProject;
    (Z.setState({ byProject: n }), L(e));
}
function ei(e, t) {
    null != J(e) &&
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
                        e.present.map((e) => (e.id === t.id ? F(e, t.dx, t.dy) : e)),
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
    em = n(258576),
    eh = n(146587),
    eg = n(536608),
    ep = n(778712),
    ex = n(866665),
    ev = n(939249),
    eb = n(97808),
    ej = n(573435),
    ey = n(342296),
    ew = n(427262),
    ek = n(287809),
    eA = n(503275),
    eI = n(315780),
    eS = n(497147);
let eC = ep._3.SIZE_24,
    eN = (0, ep.FT)(eC);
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
        className: eS.WM,
        role: "group",
        "aria-label": eh.intl.string(em.default.pQZqMA),
        children: [
            a.map((e, t) => {
                let n = t < a.length - 1 || s > 0;
                return (0, u.jsx)(
                    ej.Ay,
                    {
                        className: n ? eS.RO : void 0,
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
                      className: eS.OS,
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
            className: eS.KI,
            "aria-label": a,
            "aria-haspopup": "dialog",
            children: (0, u.jsx)(eb.eu, { src: t.getAvatarURL(n, (0, ep.FT)(eC)), size: eC, "aria-hidden": !0 }),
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
var eO = n(253932);
function e$() {
    return eO.Q_.useSetting() || !1;
}
var eq = n(573083),
    eG = n(971079),
    eF = n(61577),
    eU = n(686507),
    ez = n(380682),
    eB = n(128761),
    eK = n(517222),
    eW = n(967008),
    eH = n(227007),
    eV = n(398773),
    eX = n(735769),
    eY = n(513845),
    eZ = n(802905),
    eQ = n(951178);
let eJ = { width: 320, height: 240 };
function e0(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eJ;
}
function e1(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e2(e) {
    return e0(e?.preview_overlay_widget ?? null);
}
var e3 = n(855859),
    e5 = n(238490);
function e4(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e7 = n(696645);
function e6(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e8 = n(71393),
    e9 = n(576705),
    te = n(260498),
    tt = n(814662),
    tn = n(738604),
    tl = n(378749),
    tr = n(652215),
    ti = n(598748),
    ta = n(294323),
    ts = n(627363),
    tu = n(457827),
    to = n(25451),
    tc = n(46653),
    td = n(373677),
    tf = n(754027);
let tm = [],
    th = [];
var tg = n(289873),
    tp = n(140735),
    tx = n(178630);
function tv(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: tx.u1, role: "status", children: (0, u.jsx)(tg.y, {}) })
        : (0, u.jsx)(tp.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eh.intl.string(eh.t.ZTNur7),
          });
}
var tb = n(52724),
    tj = n(165862),
    ty = n(477782),
    tw = n(265872),
    tk = n(408278),
    tA = n(499373),
    tI = n(323384),
    tS = n(983851),
    tC = n(794083),
    tN = n(861004),
    tE = n(687966),
    t_ = n(430392);
let tP = { [m.U.APP_CHANNEL]: tI.AppsIcon, [m.U.VOICE_CHANNEL]: tS.VoiceNormalIcon, [m.U.MAIN]: tC.ActivitiesIcon };
function tM(e) {
    switch (e.mode) {
        case "frame":
            return tP[e.surface];
        case "widget":
            return tN.UserSquareIcon;
        case "overlay":
            return tE.GameControllerIcon;
        case "bot":
            return t_.RobotIcon;
    }
}
var tR = n(989171);
let tT = [
    {
        id: "app-channel",
        icon: tM({ mode: "frame", surface: m.U.APP_CHANNEL }),
        label: em.default.giV2I7,
        prompt: em.default.cmSEup,
    },
    { id: "bot", icon: tM({ mode: "bot" }), label: em.default.hPEQqZ, prompt: em.default.we48he },
    { id: "profile-widget", icon: tM({ mode: "widget" }), label: em.default.UZRBAV, prompt: em.default.fQjSfg },
    { id: "overlay-widget", icon: tM({ mode: "overlay" }), label: em.default.SvQFfA, prompt: em.default["2mTz98"] },
];
function tL(e) {
    return eh.intl.string(!0 === e ? em.default.SWSZlt : em.default.h2z6Lc);
}
function tD(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, u.jsx)(tj.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tL(l),
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(ty.rX, {
            children: tT.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, u.jsx)(
                    ty.Dr,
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
function tO(e) {
    let t = o.useRef(null),
        n = tL(e.solid);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(tD, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: tR.W,
                children: (0, u.jsx)(ex.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(tk.K, {
                        icon: tA.PlusMediumIcon,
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
var t$ = n(388155);
function tq(e, t) {
    return `${e}-tab-${e6(t).replace(/\s+/g, "-")}`;
}
function tG(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tF(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: i, panelId: a, solid: s = !1 } = e,
        c = null == n ? null : e6(n),
        f = t.some((e) => e6(e) === c) ? c : t.length > 0 ? e6(t[0]) : null,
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${t$.Mf}`))) a.observe(e);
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
        let l = (0, tb.C)({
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
            n = e.currentTarget.closest(`.${t$.Mf}`);
        null != t && null != n && tG(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = h.current,
                t = p.current;
            null != e && null != t && tG(e, t);
        }, [c]),
        (0, u.jsxs)("div", {
            className: d()(t$.Os, { [t$.F$]: s }),
            children: [
                (0, u.jsx)("div", {
                    ref: h,
                    className: d()(t$.vR, { [t$.e$]: x.left, [t$.Rh]: x.right }),
                    children: (0, u.jsx)("div", {
                        ref: g,
                        className: t$.gj,
                        role: "tablist",
                        "aria-label": eh.intl.string(em.default.I2ucou),
                        children: t.map((e) => {
                            let t = e6(e),
                                n = t === c,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return eh.intl.string(em.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === m.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e4(t);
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
                                o = tM(e);
                            return (0, u.jsx)(
                                "div",
                                {
                                    ref: n ? p : void 0,
                                    className: d()(t$.Mf, { [t$.yR]: n, [t$.Vh]: s }),
                                    children: (0, u.jsxs)(ev.D, {
                                        id: tq(a, e),
                                        className: t$.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? a : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, u.jsx)(o, { size: "xs", color: "currentColor", className: t$.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: t$.Gn,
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
                (0, u.jsx)(tO, { onAdd: i, panelId: a, solid: s }),
            ],
        })
    );
}
var tU = n(27184),
    tz = n(9039),
    tB = n(233470),
    tK = n(153207),
    tW = n(625180),
    tH = n(672929),
    tV = n(111534),
    tX = n(165610),
    tY = n(401549),
    tZ = n(722701),
    tQ = n(811587),
    tJ = n(557175),
    t0 = n(827813),
    t1 = n(331779),
    t2 = n(697712),
    t3 = n(137801),
    t5 = n(95264),
    t4 = n(616334),
    t7 = n(606128);
function t6(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, h.cf)(
            [te.Ay, tK.A, tZ.A, tY.A],
            () => {
                let e = te.Ay.getProject(t),
                    n = te.Ay.getIntegrationStatus(t) ?? tK.A.getIntegrationStatus(t),
                    l = (0, tQ.YF)(tZ.A.getPublishStatus(t), tY.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, te.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tQ.lE)(l)) };
            },
            [t],
        ),
        [r] = o.useState(l),
        i = o.useRef(null),
        a = o.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(991335),
                n.e(749354),
                n.e(422716),
                n.e(909915),
                n.e(268622),
            ]).then(n.bind(n, 140445));
            return () => (0, u.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : t7.CI,
              children: (0, u.jsx)(tw.Q, {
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
    t9 = n(812771),
    ne = n(58736),
    nt = n(743898),
    nn = n(333007),
    nl = n(621466),
    nr = n(192308),
    ni = n(775121),
    na = n(186111),
    ns = n(989145),
    nu = n(81369),
    no = n(826745),
    nc = n(34595),
    nd = n(470779);
function nf(e) {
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
        } = (0, nc.FM)({ projectId: t, surface: "design", onUploadFile: h }),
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
        className: d()(nd.M0, { [nd.ho]: N && !m, [nd.ET]: m }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: nd.Fg,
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
                                  className: nd.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eh.intl.string(em.default.lgvqSB),
                                  children: (0, u.jsx)(nu.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: nd.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(no.y, {
                autoFocus: !0,
                rows: 1,
                className: nd.hF,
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
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), C());
                },
            }),
            b.length > 0
                ? (0, u.jsx)("div", {
                      className: nd.ZO,
                      children: b.map((e) => (0, u.jsx)(nc.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function nm(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nh(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function ng(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? nm(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nm(e());
                l((e) => (nh(e, t) ? e : t));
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
    nx = n(48507),
    nv = n(193885),
    nb = n(744898),
    nj = n(803656),
    ny = n(241326),
    nw = n(972213),
    nk = n(646514);
function nA(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nI(e, t, n) {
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
let nS = nI("red", nA(nk.A.unsafe_rawColors.RED_400), () => eh.intl.string(em.default.tvXfjt)),
    nC = [
        nS,
        nI("yellow", nA(nk.A.unsafe_rawColors.YELLOW_300), () => eh.intl.string(em.default.FYuaJ1)),
        nI("green", nA(nk.A.unsafe_rawColors.GREEN_360), () => eh.intl.string(em.default["Vv+paS"])),
        nI("blue", nA(nk.A.unsafe_rawColors.BLUE_345), () => eh.intl.string(em.default.k9b1QJ)),
        nI("white", nA(nk.A.unsafe_rawColors.WHITE), () => eh.intl.string(em.default["1sOXwH"])),
    ];
function nN(e) {
    return nC.find((t) => t.id === e) ?? nS;
}
var nE = n(39416);
function n_(e) {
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
function nP(e) {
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
function nM(e) {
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
function nR(e) {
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
let nT = V.map((e) => nR(Math.min(16, e + 3))),
    nL = X.map((e) => nR(Math.min(16, e / 2.5))),
    nD = [em.default.jZtZUr, em.default.cTQdD0, em.default.J3ucEg],
    nO = {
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
function n$(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(ex.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: nE.z6,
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
function nq(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(ex.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(tk.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nG(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: nE.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: nE.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function nF(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nN(n.colorId),
        h = nO[o],
        g = eh.intl.string(em.default.hUm825),
        p = eh.intl.string(em.default.n5IA3a),
        x = eh.intl.string(em.default.r5dX6t),
        v = eh.intl.string(em.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: nE.t$,
        children: [
            (0, u.jsx)("div", {
                className: nE.NT,
                children: (0, u.jsx)(n$, {
                    icon: nP,
                    label: eh.intl.string(em.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ei(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: nE.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eh.intl.string(em.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(n$, {
                        icon: n_,
                        label: eh.intl.string(em.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ei(t, "move"),
                    }),
                    (0, u.jsx)(n$, {
                        icon: nx.LettersIcon,
                        label: eh.intl.string(em.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ei(t, "text"),
                    }),
                    (0, u.jsx)(nG, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(n$, {
                                icon: nv.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ei(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nT.map((n, l) =>
                                (0, u.jsx)(
                                    n$,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nD[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nG, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(n$, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ei(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nO).map((n) =>
                                (0, u.jsx)(
                                    n$,
                                    {
                                        icon: nO[n].icon,
                                        label: nO[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ei(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nG, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(n$, {
                                icon: nM,
                                label: p,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ei(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nL.map((n, l) =>
                                (0, u.jsx)(
                                    n$,
                                    {
                                        icon: n,
                                        label: eh.intl.string(nD[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (ee(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), L(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(nG, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(nq, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nC.map((n) =>
                                (0, u.jsx)(
                                    n$,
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
                    (0, u.jsx)("div", { className: nE.Gz, role: "separator" }),
                    (0, u.jsx)(nq, {
                        icon: nb.UndoIcon,
                        label: eh.intl.string((0, C.cX)() ? em.default["j/XmBQ"] : em.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(nq, {
                        icon: nj.RedoIcon,
                        label: eh.intl.string((0, C.cX)() ? em.default.C7jhpn : em.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(nq, {
                        icon: ny.TrashIcon,
                        label: eh.intl.string(em.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: nE.Gz, role: "separator" }),
                    (0, u.jsx)(nq, { icon: nw.XLargeIcon, label: eh.intl.string(em.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nU = nk.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nz = nk.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nB = nk.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nK(e, t, n) {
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
                    (e.strokeStyle = nB),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nW(e) {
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
    nV = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nX = 1;
function nY(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Z.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = O(i),
        c = (0, nr.Rv)(),
        d = (0, h.bG)([na.A], () => na.A.hasLayers()),
        [f, m] = o.useState(!1);
    o.useEffect(() => {
        if (null != i)
            return () => {
                J(i)?.active === !0 && er(i);
            };
    }, [i]);
    let g = a?.active === !0 && "pick" === a.tool;
    o.useEffect(() => {
        null == i || !g || s || c || d || T(i);
    }, [i, g, s, c, d]);
    let p = o.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tU.wn)(e);
        if (null != t) return t;
        function n() {
            m(!1);
        }
        (0, nn.flushSync)(() => m(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tU.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (et(i, p), () => et(i, null));
    }, [i, p]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(nZ, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function nZ(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = ng(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, g] = o.useState(nH),
        p = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = nN(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? V[n.markerSize] : "eraser" === n.tool ? X[n.eraserSize] : null,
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
                                  i(n, `fill="none" stroke="${nz}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nU}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nU}" stroke="${nz}" stroke-width="1"`),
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
            s = null == a ? w.present : w.present.map((e) => (e.id === a.id ? F(e, h.dx, h.dy) : e)),
            u = v.current;
        nK(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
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
                id: `mark-${nX++}`,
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
                                id: `mark-${nX++}`,
                                kind: "erase",
                                width: X[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nX++}`,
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
                                id: `mark-${nX++}`,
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
                ((b.current = null), g(nH), ea(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (ea(t, { type: "commit", shape: n }), es(t)) : _());
        }, [t, i, h, _]),
        O = o.useCallback(() => el(t), [t]),
        $ = o.useCallback(() => ea(t, { type: "undo" }), [t]),
        q = o.useCallback(() => ea(t, { type: "redo" }), [t]),
        G = o.useCallback(() => ea(t, { type: "clear" }), [t]),
        H = o.useRef({ tool: y, selected: N, exit: O, undo: $, redo: q });
    if (
        (o.useLayoutEffect(() => {
            H.current = { tool: y, selected: N, exit: O, undo: $, redo: q };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, nl.Cw)((0, nl.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nV[s];
                null != u && (e.preventDefault(), ei(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (ni.A.disable(), () => ni.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : W(null == b.current ? N : F(N, h.dx, h.dy), i);
    return (0, nn.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: nE.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: nE.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: p,
                            className: nE.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eh.intl.string(em.default["qlgN+X"]),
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
                                  className: nE.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: nE.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: nE.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: nE.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: nE.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(nf, {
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
                          onUploadFile: (e) => (0, ns.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: nE.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(nF, { projectId: t, state: n, onExit: O, onUndo: $, onRedo: q, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var nQ = n(308081),
    nJ = n(516521),
    n0 = n(683071),
    n1 = n(789645),
    n2 = n(65593),
    n3 = n(218394),
    n5 = n(115982),
    n4 = n(886540);
function n7(e) {
    return !(0, n4.BL)(e) && !0 !== e.stopRequested;
}
var n6 = n(683063),
    n8 = n(56681),
    n9 = n(615839),
    le = n(847374),
    lt = n(320448),
    ln = n(344587),
    ll = n(59678);
function lr(e) {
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
        { text: v, phase: b } = (0, ln.Q)(n),
        j = m ? le.ChevronSmallDownIcon : lt.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: ll.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(ll.qo, { [ll._q]: "exit" === b, [ll.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: ll.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: ll.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: ll.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(ll.$m, ll.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: g,
        className: ll.K1,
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
                      className: d()(ll.ep, ll.EK),
                      "aria-expanded": m,
                      "aria-controls": p,
                      "aria-label": eh.intl.formatToPlainString(em.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: ll.ep, children: A }),
            (0, u.jsx)("div", { id: p, hidden: !m, "data-conjure-entrance": !0, className: ll.BA, children: a }),
        ],
    });
}
var li = n(738188),
    la = n(256905),
    ls = n(922329),
    lu = n(666476),
    lo = n(800284),
    lc = n(986109);
function ld(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(lf),
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback((e) => {
            i((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, u.jsx)("div", {
        className: lc.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, u.jsx)(lm, { name: e.name }, n)
                : lf(e)
                  ? (0, u.jsx)(
                        lg,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: a,
                        },
                        n,
                    )
                  : (0, u.jsx)(lh, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function lf(e) {
    return null != e.id && lu.XB.has(e.content_type);
}
function lm(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eh.intl.formatToPlainString(em.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(ls.p, { name: l, compact: !0 });
}
function lh(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(() => {
            (0, lo.c)(t, n).then(
                (e) => {
                    e || i(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, u.jsx)(lm, { name: l, unavailable: !0 })
        : (0, u.jsx)(ls.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eh.intl.formatToPlainString(em.default["g5+7Vs"], { name: l }),
              onClick: a,
          });
}
function lg(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: i } = e,
        { id: a, name: s } = n[l],
        [c, d] = o.useState(null),
        f = r.has(a),
        [m, h] = o.useState(0);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, ns.PK)(t, a).then(
                (t) => {
                    e || d(t);
                },
                () => {},
            ),
            () => {
                e = !0;
            }
        );
    }, [t, a, m]);
    let g = o.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                r.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, ns.PK)(t, e.id), alt: e.name, onDownload: (0, lo.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, la.R)({
                        items: e.filter((e) => null != e),
                        startingIndex: e.slice(0, l).filter((e) => null != e).length,
                        shouldHideMediaOptions: !0,
                        location: "ConjureChat",
                    });
            },
            () => {},
        );
    }, [t, n, l, r]);
    return f
        ? (0, u.jsx)(lm, { name: s, unavailable: !0 })
        : (0, u.jsx)(ls.n, {
              name: s,
              thumbSrc: c,
              ariaLabel: eh.intl.formatToPlainString(em.default.GtNukg, { name: s }),
              onClick: g,
              onThumbError: () => {
                  (d(null),
                      (0, ns.n6)(t, a).then(
                          (e) => {
                              e ? 0 === m && h(1) : i(a);
                          },
                          () => {},
                      ));
              },
          });
}
var lp = n(463660),
    lx = n(730134);
function lv(e) {
    let { userId: t } = e,
        n = (0, h.bG)([ek.default], () => ek.default.getUser(t), [t]),
        l = (0, ew.tx)(n);
    if (null == n || null == l) return null;
    let r = eh.intl.formatToPlainString(em.default["664n2O"], { name: l });
    return (0, u.jsx)(ex.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: ll.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(lx.A, { user: n, size: ep._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let lb = /^(.*?)\s*\(([^()]+)\)$/,
    lj = /^([\s\S]*?)\s\((exit \d+)\)$/,
    ly = /[[\]{}<>`\xab\xbb;$\\=]/,
    lw = /'[^']*'|"[^"]*"/,
    lk = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lA(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: ll.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: lk[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lI(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lj : lb).exec(t);
    return null == r || ly.test(r[2]) || lw.test(r[2])
        ? lA(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  lA(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? ll.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? ll.eh
                                  : ll.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lS = n(162052);
function lC(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, n5.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        p = d()(ll.iq, { [lS.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: ll.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: g,
                selectable: !0,
                className: p,
                children: (0, u.jsx)(lI, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? le.ChevronSmallDownIcon : lt.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: ll.Dx,
        children: [
            (0, u.jsxs)(ev.D, {
                tag: "div",
                className: ll.kG,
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
                        children: (0, u.jsx)(lI, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: ll.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: ll.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: ll.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [lS.Hz]: l && h }),
                                        children: (0, u.jsx)(lI, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(lv, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(ex.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: ll.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(li.WarningIcon, {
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
                              className: ll.y8,
                              children: b.map((e) => (0, u.jsx)(lE, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(ld, { projectId: t, attachments: j }) : null,
                ],
            }),
        ],
    });
}
function lN() {}
function lE(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, lp.aF)(t, n).then(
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
            (0, lp.aF)(t, n).then((e) => {
                (0, la.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lN);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(ls.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var l_ = n(895253);
function lP(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: l_.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: l_.tE, className: d()(ll.Z$, ll.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: l_.tW, className: d()(ll.Z$, ll.Q_) }),
        ],
    });
}
function lM(e) {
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
        c = (0, n5.SY)(n),
        d = (0, n8.Q7)(eh.intl.string(em.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, n9.nY)(f) : null != c ? (0, n5.WQ)(c) : (l ?? eh.intl.string(em.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(lr, {
        glyph: (0, u.jsx)(n6.u, {
            asset: (0, u.jsx)(lP, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: ll.nC, children: (0, u.jsx)(lP, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: ll.dO,
                  children: n.map((e) => (0, u.jsx)(lC, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lR = n(643278),
    lT = n(138212);
function lL(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(lT.wx, null != n && lT.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(lT.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(ev.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var lD = n(148590);
function lO(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function l$(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, g] = o.useState(l);
    h !== l && (g(l), m(!l));
    let p = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(lL, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: lD.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(lt.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(lD.vg, f && lD.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && lD.y6, !f && lD.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && lD.PH, !f && lD.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: lD.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
n(321073);
var lq = n(883646);
let lG = [];
function lF(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(lq.xL, {
            [lq.Vb]: "in_progress" === t,
            [lq.cT]: "completed" === t,
            [lq.GZ]: "unfinished" === t,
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
            (0, u.jsx)(tg.y, {
                type: tg.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lq.Qd,
                itemClassName: lq.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: lq.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: lq.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lU(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : lG), [n, t]),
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
        className: lq.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    n6.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: lq.MA,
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
                      className: lq.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function lz(e) {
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
            ((t = (r ?? lG).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lG),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: lq.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(lq.AS, { [lq.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(lF, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lq.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: lq.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(lU, { agents: s.get(e.id) ?? lG, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: lq.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(lF, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lq.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: lq.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lB(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eh.intl.formatToPlainString(em.default["P/I+JW"], { completed: s, total: o }),
        d = eh.intl.formatToPlainString(em.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(l$, {
        title: eh.intl.string(em.default.RtzECX),
        meta: (0, u.jsx)(lO, { children: c }),
        superseded: a,
        className: lq.Nr,
        bodyClassName: lq.rf,
        beforeBody: r && !a ? (0, u.jsx)(tp.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(lz, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lK = n(903847);
function lW(e) {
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
              className: lK.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(lK.vK, { [lK.ho]: p && c, [lK.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(lK.Rk, ll.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(lr, {
                                        glyph: (0, u.jsx)(lP, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(ev.D, {
                                    className: lK.pZ,
                                    onClick: s,
                                    "aria-label": eh.intl.string(em.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(lK.Rk, ll.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(lr, {
                                            glyph: (0, u.jsx)(lP, {}),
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
                                        className: lK.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eh.intl.string(em.default.RtzECX),
                                        children: (0, u.jsx)(lR.ClipboardListIcon, {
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
                            className: d()(lK.vB, { [lK.pg]: v && A, [lK.ui]: !v }),
                            children: (0, u.jsx)(lB, {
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
let lH = new Map(),
    lV = (0, N.D)(() => ({ byMessageKey: {} }));
function lX(e, t) {
    let { [e]: n, ...l } = lV.getState().byMessageKey;
    lV.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lY = n(195880),
    lZ = n(287111),
    lQ = n(16619);
function lJ(e) {
    let t = (0, lQ.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var l0 = n(337232),
    l1 = n(73153);
let l2 = new Map(),
    l3 = new Set(),
    l5 = !1;
function l4() {
    for (let e of l3) e();
}
function l7(e) {
    let t = l2.get(e);
    null != t && (clearTimeout(t.timer), l2.delete(e), l4());
}
function l6(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...l2.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? l7(e.callerProjectId)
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
                                              ? l7(t.callerProjectId)
                                              : ((t.phase = "connecting"), l4()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => l7(t.callerProjectId), 36e4)),
                                          l4());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, l0.p)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (l2.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), l4());
                                          return;
                                      }
                                      if (l2.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void l4());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), l4());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? l7(t.callerProjectId)
                                          : ((t.phase = "connecting"), l4());
                                  })(e)
                                : ((e.phase = "connecting"), l4())));
                })(e, t));
    }
}
function l8(e) {
    let t = l2.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var l9 = n(515883);
function re(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => l8(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(l8(e));
                    }
                    return (
                        t(),
                        l3.add(t),
                        () => {
                            l3.delete(t);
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
              className: l9.lm,
              children: (0, u.jsx)(n0.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: l9.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(tg.y, { type: tg.t.SPINNING_CIRCLE_SIMPLE, className: l9.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: l9.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(tk.K, {
                      icon: n1.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eh.intl.string(em.default.KQUuAZ),
                      onClick: () => {
                          l7(t);
                      },
                  }),
              ],
          });
}
var rt = n(890497),
    rn = n(103557),
    rl = n(331322),
    rr = n(150934),
    ri = n(123292),
    ra = n(845079),
    rs = n(29073),
    ru = n(590077);
function ro(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: m, onSent: g } = e,
        p = (function (e, t, n, l, r) {
            let i = lJ(e),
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
                S = o.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                C = (0, h.cf)(
                    [te.Ay],
                    () => Object.fromEntries(S.map((e) => [e.projectId, te.Ay.getProject(e.projectId) ?? null])),
                    [S],
                ),
                N = (0, h.cf)(
                    [tZ.A],
                    () => Object.fromEntries(S.map((e) => [e.projectId, tZ.A.getPublishStatus(e.projectId)])),
                    [S],
                ),
                E = o.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = o.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                P = o.useMemo(
                    () =>
                        null != r
                            ? []
                            : S.filter((e) => {
                                  let t = C[e.projectId];
                                  if (null == t || !(0, te.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, C, N, S],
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
                D = n && !p && (S.length > 0 ? "" !== L : u.length > 0),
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
                                    (l5 ||
                                        ((l5 = !0),
                                        l1.h.subscribe("CONJURE_TURN_SETTLED", l6),
                                        l1.h.subscribe("CONJURE_TURN_NOTIFICATION", l6),
                                        l1.h.subscribe("CONJURE_CHAT_TURN_FINISHED", l6)),
                                        l7(e));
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
                                        timer: setTimeout(() => l7(e), 6e5),
                                    };
                                    (l2.set(e, i), l4());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, lZ.RQ)(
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
                $ = o.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === S.length) return void O(u);
                    (x(!0), b(!1));
                    let l =
                        ((t = te.Ay.getProject(e)?.name ?? e),
                        (n = eh.intl.formatToPlainString(em.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        S.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lY.m)() }), j.current.set(e.projectId, t)),
                                (0, l0.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = S.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...u, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === S.length || y.current) {
                            n.length > 0 && O(n);
                            return;
                        }
                        (c(n), s(S.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, O, u, e, S, L]),
                q = o.useCallback(() => {
                    ((y.current = !0), u.length > 0 && !p && O(u), l());
                }, [O, u, l, p]);
            return {
                projects: k,
                targets: S,
                targetProjects: C,
                targetIds: I,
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
                submit: $,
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
        S = `${c.id}-heading`,
        C =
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
        className: d()(rs.nd, rs.jx),
        "aria-labelledby": S,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: rs.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: S,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rs.TK,
                        children: C,
                    }),
                    (0, u.jsx)(tk.K, {
                        icon: n1.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: p.dismiss,
                        "aria-label": eh.intl.string(em.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: ru.rf,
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
                                      : (0, u.jsx)(rt.Z, {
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
                                  (0, u.jsx)(rn.f, {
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
                        : (0, u.jsxs)(rl.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: ru.zV,
                                      children: p.targets.map((e) => {
                                          let t = p.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: ru.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(ra.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: ru.Pz,
                                                                children: (0, u.jsx)(tI.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: nk.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                        ? (0, u.jsxs)(rl.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(rr.S, {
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
                className: rs.qr,
                children: [
                    x
                        ? (0, u.jsx)(ri.Q, {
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
                        className: rs.zt,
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
var rc = n(47167),
    rd = n(734057),
    rf = n(994500),
    rm = n(360047);
function rh(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function rg(e) {
    return 0 === e.options.length && null == e.input;
}
function rp(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rx(e, t, n) {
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
function rv(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function rb(e, t, n, l) {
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
let rj = {
    [tr.rbe.GUILD_TEXT]: "text",
    [tr.rbe.GUILD_VOICE]: "voice",
    [tr.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [tr.rbe.GUILD_STAGE_VOICE]: "stage",
    [tr.rbe.GUILD_FORUM]: "forum",
    [tr.rbe.GUILD_MEDIA]: "media",
};
function ry(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = rd.A.getChannel(t)?.type) ? void 0 : rj[n];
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
let rw = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rk = {
        channel: [em.default["9+dfPT"], em.default.pGSJqE],
        role: [em.default["2VkCoD"], em.default.c8YlX8],
        user: [em.default.GZIAxl, em.default["4bptbQ"]],
        project: [em.default.twlOb6, em.default.twlOb6],
        server: [em.default.ZWXDeI, em.default.ZWXDeI],
    };
function rA(e, t) {
    return eh.intl.string(rk[e][+!!t]);
}
var rI = n(658675),
    rS = n(22231),
    rC = n(900797),
    rN = n(762026),
    rE = n(921853),
    r_ = n(377626);
function rP(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: r_.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: r_.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: r_.xk,
                      children: (0, u.jsx)(rE.ChevronSmallLeftIcon, { size: "xxs", color: nk.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: r_.WO,
                      children: (0, u.jsx)(lt.ChevronSmallRightIcon, { size: "xxs", color: nk.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: r_.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rM = n(900276);
function rR(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: rM.yA,
        children: [
            null != n
                ? (0, u.jsx)(ra.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: rM.Pz,
                      children: (0, u.jsx)(tI.AppsIcon, { size: "xxs", color: nk.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rT(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: rM.wx,
        role: "img",
        "aria-label": (0, rN.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(rR, { name: t, project: l }),
            (0, u.jsx)(rP, { flow: i, play: a }),
            (0, u.jsx)(rR, { name: n, project: r }),
        ],
    });
}
var rL = n(985965),
    rD = n(831819);
function rO(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: rD.N,
        children: (0, u.jsxs)(rl.B, {
            gap: 4,
            children: [
                (0, u.jsx)(rT, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(rL.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var r$ = n(155078);
function rq(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rG = [];
function rF(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eh.intl.string(em.default.ZZ641e)
          : eh.intl.string(1 === e.options.length ? em.default["2g3gk9"] : em.default.dkzChE);
}
let rU = {};
function rz(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rB(e, t) {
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
var rK = n(682163),
    rW = n(300344),
    rH = n(614733),
    rV = n(904363),
    rX = n(950902),
    rY = n(136722),
    rZ = n(778858),
    rQ = n(808728),
    rJ = n(696451),
    r0 = n(488926),
    r1 = n(426035),
    r2 = n(246338);
let r3 = rY.kg(tr.xBc.VIEW_CHANNEL, tr.xBc.SEND_MESSAGES);
var r5 = n(384017);
function r4(e) {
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
        return ry(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: r5.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(rt.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(g(e), t),
              })
            : (0, u.jsx)(rt.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : g([e]), t),
              }),
    });
}
function r7(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, rW.A)(n, r.question.channel_filter);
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
                        return null == e ? null : (0, r1.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || rJ.Ay.isMember(r, n) || rZ.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, h.bG)(
                    [rQ.A, rJ.Ay, e8.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = e8.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rQ.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, r2.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && rJ.Ay.isMember(r, n))
                            return r0.$3({ permission: r3, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? rY.BY;
                        return rY.X8(s, r3) ? null : a;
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
                            u(((e = []), ry("channel", [c.id], () => (0, rc.m1)(c, ek.default, rf.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(r4, { ...r, guildId: n, options: i, placeholder: rA("channel", !0 === r.question.multi_select) });
}
function r6(e) {
    let { guildId: t, ...n } = e,
        l = (0, rV.A)(t);
    return (0, u.jsx)(r4, { ...n, guildId: t, options: l, placeholder: rA("role", !0 === n.question.multi_select) });
}
function r8(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rH.A)(t);
    return (0, u.jsx)(r4, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rA("user", !0 === n.question.multi_select),
    });
}
function r9(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lJ(t),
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
    return 0 === i.length ? n : (0, u.jsx)(r4, { ...l, options: i, placeholder: rA("project", !1) });
}
function ie(e) {
    let t = e.target;
    (0, nl.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function it(e) {
    let { fallback: t, ...n } = e,
        l = (0, lQ.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rK.Ay, { guild: e, size: rK.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: ie,
              onMouseUp: ie,
              children: (0, u.jsx)(r4, { ...n, options: r, placeholder: rA("server", !1) }),
          });
}
function il(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rX.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(r9, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(it, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(r7, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(r6, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(r8, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var ir = n(87221),
    ii = n(771871),
    ia = n(26430),
    is = n(750943),
    iu = n(173936),
    io = n(95477),
    ic = n(490707),
    id = n(907702);
function im(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, ic._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(id.Gt, id.b6),
              children: [
                  (0, u.jsx)(ir.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eh.intl.string(em.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(id.Gt, { [id.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: id.Sl,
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
function ih(e) {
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
        className: d()(id.Vs, { [id.Q9]: a, [id.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(ev.D, {
                className: d()(id.Up, { [id.XF]: null != r.image }),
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
                        className: id.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(im, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, u.jsx)("span", { className: id.Gt }),
                            (0, u.jsx)("span", {
                                className: id.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(rI.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(ii.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: id.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, r$.E)(t) : "")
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
                      className: id.B4,
                      children: (0, u.jsx)(ex.m, {
                          text: eh.intl.string(em.default.HQEXJM),
                          children: (0, u.jsx)(tk.K, {
                              icon: ny.TrashIcon,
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
                        className: id.B4,
                        children: (0, u.jsx)(ex.m, {
                            text: eh.intl.string(em.default["4/eeDD"]),
                            children: (0, u.jsx)(tk.K, {
                                icon: ia.MaximizeIcon,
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
function ig(e) {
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
                    Promise.all(n.map((e) => (0, ns.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, la.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, lo.B)(t, n[l].image.attachment_id),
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
        className: id.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(id.fF, "gallery" === m ? id.nV : id.nM, { [id.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  ih,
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
                                    ih,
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
            (0, u.jsx)(ip, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eh.intl.string(/\bicons?\b/i.test(n.question) ? em.default.qU4WN6 : em.default.cbMDDB),
            }),
        ],
    });
}
function ip(e) {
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
        className: id.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: id.QJ,
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: is.ImagePlusIcon,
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
                              icon: iu.LinkIcon,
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
                        className: id.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lZ.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: id.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: id.Hs,
                              children: (0, u.jsx)(io.k, {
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
                              className: id.gd,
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
                                  (0, u.jsx)(ri.Q, {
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
function ix(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(ev.D, {
        className: d()(r5.uK, { [r5.ue]: l, [r5.h4]: !0 === a }),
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
                ? (0, u.jsx)("span", { className: r5.dy, children: (0, u.jsx)(rI.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: r5.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: r5.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: r5.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: r5.ed,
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
                      className: r5.rM,
                      children: eh.intl.string(em.default.zku6r1),
                  })
                : null,
        ],
    });
}
function iv(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return rq(n)
        ? (0, u.jsx)(ig, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      ix,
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
let ib = [],
    ij = [];
function iy(e) {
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
        f = !0 === n.multi_select ? eh.intl.string(em.default.tE8qbz) : rF(n);
    return (0, u.jsxs)("div", {
        className: d()(r5.Ge, r5.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: r5.aK,
                      children: f,
                  }),
            (0, u.jsx)(iv, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: rB(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rq(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: r5.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: r5.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rS.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(r5.Pu, r5.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: r5.$0,
                      children: (0, u.jsx)(ri.Q, {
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
function iw(e) {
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
                                let l = rh(e, t, n[t.id] ?? []);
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
                                let l = await (0, rm.LW)(e, t);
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
                builds: rU,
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
                                callerHasPreview: null == f || (0, eQ._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, rN.xP)(h?.link_purpose ?? u.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, p),
        [A, I] = o.useState(!1),
        [S, C] = o.useState(0),
        [N, E] = o.useState(null),
        [_, P] = o.useState(null),
        [M, R] = o.useState(null),
        [T, L] = o.useState(!1),
        D = o.useRef(null),
        [O, $] = o.useState(null),
        q = o.useRef(null),
        G = o.useRef(0),
        F = null == r,
        U = l.questions.length,
        z = Math.min(S, U - 1),
        B = l.questions[z],
        [K, W] = o.useState({ id: B.id, expanded: !1 }),
        H = K.id === B.id && K.expanded,
        [V, X] = o.useState(null),
        Y = c[B.id] ?? "",
        Z = !0 === B.multi_select,
        Q = rq(B),
        J = Z ? eh.intl.string(em.default.tE8qbz) : rF(B),
        ee = Z
            ? (m[B.id] ?? ib)
            : ((t = a[B.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rG),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eh.intl.string(em.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : rz(t[e.id])),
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
                        if (o) return rB(h, f(s));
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
                                    null != l && (0, ns.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, ns.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rz(e[d])) return e;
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
                                (0, ns.gm)(e, t).then(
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
        { text: er, phase: ei } = (0, ln.Q)(B.question),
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
                        let i = rv(t, n);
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
                                              let r = rh(e, t, [n]);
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
                                              return (0, rm.Ol)(t, n, l);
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
                    C(e));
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
        let e = setTimeout(() => P(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ef]);
    let eg = o.useCallback(
            (e) => {
                let t = rx(l, e, z);
                null == t ? eo(e) : ec(t, t < z ? "back" : "forward");
            },
            [l, z, eo, ec],
        ),
        ep = o.useCallback(
            (e) => {
                if (F) return;
                let t = { ...a, [B.id]: e };
                (s(t), eg(t));
            },
            [eg, a, F, B.id],
        ),
        eb = o.useCallback(() => {
            F || 0 === z || ec(z - 1, "back");
        }, [F, z, ec]),
        ej = z > 0 && !F,
        ey = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [B.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? F || s((e) => ({ ...e, [B.id]: t })) : ep(t);
            },
            [F, Q, B.id, ep],
        ),
        ew = o.useCallback(() => {
            (f((e) => ({ ...e, [B.id]: "" })), ep({ kind: "custom", text: eh.intl.string(em.default.zxSq2q) }));
        }, [B.id, ep]),
        { multiPartFor: ek } = et,
        eA = o.useMemo(() => (Z ? rb(B, ee, Y, ek(B)) : null), [Y, Z, ek, B, ee]),
        eI = p[B.id] ?? ij,
        eS = w(B.id),
        eC = o.useMemo(() => {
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
                          ...eI.map((t) => (t.name.startsWith(rw[e]) ? t.name : `${rw[e]}${t.name}`)),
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
        eP = et.controlsFor(B, F),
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
                        ? rb(B, [t.optionId], Y)
                        : rb(B, [], Y, t)
            );
        }, [a, Y, B]),
        eR = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eC, eA ?? eM, Y),
            [Y, eA, eM, eC],
        ),
        eT = o.useCallback(() => {
            null != eR && ep(eR);
        }, [eR, ep]),
        [eL, eD] = o.useState(!1),
        [eO, e$] = o.useState(!1);
    o.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eD(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eq = o.useCallback(() => {
            null != i && (e$(!0), setTimeout(i, 150));
        }, [i]),
        eG = eR ?? (null == eC && null == eA ? (a[B.id] ?? null) : null),
        eF = o.useMemo(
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
                          return null == rx(e, r, n) && "" === rv(e, r) ? null : r;
                      })(l, a, z)
                    : null,
            [a, l, z, eG],
        ),
        eU = null != eF,
        ez = (null != eG || eU) && !F,
        eB = z === U - 1,
        eK = o.useCallback(() => {
            F || (null != eG ? ep(eG) : null != eF && (s(eF), eg(eF)));
        }, [eg, F, eG, ep, eF]),
        eW = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, nl.vq)(e.target, HTMLTextAreaElement) ||
                    (0, nl.vq)(e.target, HTMLInputElement) ||
                    ((!(0, nl.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && ez && (e.preventDefault(), eK())));
            },
            [ej, ez, eb, eK],
        ),
        eH =
            Q && !0 !== B.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: r5.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: r5.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(rS.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(no.y, {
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
                              placeholder: eh.intl.string(rg(B) ? em.default.yLN1x6 : em.default["tOC+tn"]),
                              "aria-label": eh.intl.formatToPlainString(em.default["4JeYPB"], { question: B.question }),
                              disabled: F,
                              rows: 1,
                              className: r5.Pu,
                              "data-conjure-clarification-other": B.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(r5.$O, { [r5.fI]: eL && !eO, [r5.Oh]: eO }),
        role: "dialog",
        "aria-label": B.question,
        "data-conjure-clarification": l.id,
        "data-state": F ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": z,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, u.jsxs)("div", {
                className: r5.rf,
                style: null == M ? void 0 : { height: M.heading + M.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: r5.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: $,
                                tag: "span",
                                id: `${B.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(rs.TK, r5.R_, { [r5.TB]: "exit" === ei, [r5.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: rs.Q7,
                                      children: (0, u.jsx)(ex.m, {
                                          text: eu,
                                          children: (0, u.jsx)(tk.K, {
                                              icon: H ? rC.ChevronSmallUpIcon : le.ChevronSmallDownIcon,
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
                                : (0, u.jsx)(ev.D, {
                                      className: d()(rs.gb, rs.Q7),
                                      onClick: eq,
                                      "aria-label": eh.intl.string(em.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(n1.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: r5.Cg,
                        style: null == M ? void 0 : { insetBlockStart: M.heading },
                        children: (0, u.jsxs)("div", {
                            className: r5.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: q,
                                    className: r5.Ge,
                                    role: "group",
                                    "aria-labelledby": `${B.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: r5.aK,
                                                  children: J,
                                              }),
                                        (0, u.jsx)(iv, {
                                            projectId: n,
                                            question: B,
                                            selected: ee,
                                            disabled: F,
                                            onPick: (e) =>
                                                Z
                                                    ? g((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [B.id]:
                                                                  ((n = t[B.id] ?? ib),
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
                                            ? (0, u.jsx)(il, {
                                                  projectId: n,
                                                  question: B,
                                                  value: eI,
                                                  disabled: F,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: rp(B) ? null : eH,
                                              })
                                            : null,
                                        null != eS ? (0, u.jsx)(rO, { link: eS, disabled: F }) : null,
                                        null != B.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: r5.aK,
                                                  children: B.note,
                                              })
                                            : null,
                                        rp(B) ? eH : null,
                                        !0 === B.upload
                                            ? (0, u.jsx)("div", {
                                                  className: r5.$0,
                                                  children: (0, u.jsx)(ri.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eh.intl.string(em.default.zxSq2q),
                                                      disabled: F,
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
                                          iy,
                                          {
                                              projectId: n,
                                              question: _.question,
                                              draft: _.draft,
                                              selected: _.selected,
                                              ownImage: _.ownImage,
                                              ownSelected: _.ownSelected,
                                              direction: _.direction,
                                              disabled: F,
                                          },
                                          _.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            U > 1 || Z || Q || null != B.input || !0 === B.optional || rg(B)
                ? (0, u.jsxs)("div", {
                      className: rs.qr,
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
                              className: rs.zt,
                              children: [
                                  ej
                                      ? (0, u.jsx)(ri.Q, {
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
var ik = n(782068);
function iA(e) {
    return new Date(e).toLocaleString(eh.intl.currentLocale, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
var iI = n(346396);
function iS(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = eh.intl.string(eh.t.WAI6xu),
        i = t.action;
    if ("warning" === t.tone || "critical" === t.tone)
        return (0, u.jsx)("div", {
            "data-conjure-copy-bar": t.tone,
            className: iI.lm,
            children: (0, u.jsx)(n0.w, {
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
        className: d()(iI.M0, { [iI.J2]: a }),
        children: [
            (0, u.jsx)("span", {
                className: iI.Kk,
                children: (function (e) {
                    switch (e) {
                        case "positive":
                            return (0, u.jsx)(p.RefreshIcon, {
                                size: "md",
                                color: nk.A.colors.ICON_FEEDBACK_POSITIVE,
                                "aria-hidden": !0,
                            });
                        case "info":
                            return (0, u.jsx)(p.RefreshIcon, {
                                size: "md",
                                color: nk.A.colors.ICON_FEEDBACK_INFO,
                                "aria-hidden": !0,
                            });
                        default:
                            return (0, u.jsx)(p.RefreshIcon, {
                                size: "md",
                                color: nk.A.colors.ICON_SUBTLE,
                                "aria-hidden": !0,
                            });
                    }
                })(t.tone),
            }),
            (0, u.jsxs)("div", {
                className: iI.Pf,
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
                      className: iI.o1,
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
                                    children: (0, u.jsx)(tk.K, {
                                        "aria-label": r,
                                        icon: n1.XSmallIcon,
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
let iC = !1;
var iN = n(557744),
    iE = n(223347),
    i_ = n(611599);
n(205816);
var iP = n(155718),
    iM = n(886094);
function iR(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iT = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function iL(e) {
    let t = Object.hasOwn(iT, e) ? iT[e] : e;
    return Object.hasOwn(tr.xBc, t) ? tr.xBc[t] : null;
}
function iD(e) {
    return e.type === iP.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iP.kc.USER || e.type === iP.kc.MESSAGE
          ? ""
          : "/";
}
let iO = new i_.Vy("allowConjurePlanPermissions"),
    i$ = new Map();
async function iq(e, t) {
    if (i$.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = te.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, tt.Qq)(te.Ay.getIntegrationStatus(e)))
            try {
                await (0, tB.U1)(e);
            } catch (e) {
                iO.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = te.Ay.getProject(e),
                r = l?.guild_id == null ? null : e8.A.getGuild(l.guild_id),
                i = te.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, tt.Qq)(i)) return null;
            let a = rY.WQ(rY.iu(i?.approved_bot_permissions ?? "0"), rY.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = iL(t);
                    return null == n || rY.aI(n, tr.xBc.ADMINISTRATOR) || rY.X8(a, n) ? e : rY.WQ(e, n);
                }, rY.BY);
            return rY.aI(s, rY.BY) ? null : (0, r1.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tB.rj)(e, l);
            } catch (e) {
                iO.warn("Could not allow the plan permissions", e);
            }
    })();
    i$.set(e, n);
    try {
        return (await n, !0);
    } finally {
        i$.get(e) === n && i$.delete(e);
    }
}
function iG(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, n4.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var iF = n(890698),
    iU = n(27232),
    iz = n(505930);
let iB = [1, 2, 3, 4, 5];
n(786986);
var iK = n(693654);
function iW(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: iK.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, iF.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: iK.uf,
                children: iB.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? iU.StarIcon : iz.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: iK.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: iK.hF,
                                    "aria-label": (0, iF.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(iK.d4, { [iK.cO]: i }),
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
function iH(e) {
    let { pending: t } = e,
        n = (0, iF.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: iK.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: iK.X8,
                children: (0, u.jsx)(ex.m, {
                    text: eh.intl.string(eh.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(tk.K, {
                        "aria-label": eh.intl.string(eh.t.WAI6xu),
                        icon: n1.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(rl.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(rl.B, {
                        gap: 4,
                        className: iK.wx,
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
                    (0, u.jsxs)(rl.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    iW,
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
                    (0, u.jsx)(rn.f, {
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
                    (0, u.jsx)(rl.B, {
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
var iV = n(894443),
    iX = n(525530),
    iY = n(564963),
    iZ = n(442331),
    iQ = n(513425);
function iJ(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eh.intl.string(em.default.F2yVHg) };
}
var i0 = n(512976),
    i1 = n(661095);
let i2 = new Set(),
    i3 = new Set();
function i5(e) {
    return (
        i3.add(e),
        () => {
            i3.delete(e);
        }
    );
}
function i4(e) {
    if (!i2.has(e)) for (let t of ((i2 = new Set([...i2, e])), i3)) t();
}
function i7() {
    return o.useSyncExternalStore(i5, () => i2);
}
function i6(e) {
    if ("assistant" !== e.role) return null;
    let t = iJ(e.projectEvent);
    return null != t ? t : (0, n4.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function i8(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? i6(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function i9(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eh.intl.string(em.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != i6(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let ae = [];
function at(e, t, n) {
    let l = i7(),
        r = (0, h.bG)([iQ.A], () => null != n && i9(n, iQ.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, h.bG)([iQ.A], () => null != n && i8(iQ.A.getMessages(e)).has(n), [e, n]),
        summary: (0, h.yK)(
            [iZ.A, rd.A],
            () => {
                var n;
                let l = iZ.A.getSettings(e);
                return null == t || null == l
                    ? ae
                    : ((n = (e) => rd.A.getChannel(e)?.name ?? null),
                      (0, i0.f8)(t, l).flatMap((e) => {
                          let t = (0, i0.Fk)(e, l);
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
                                                                      .map((e) => {
                                                                          let t = n(e);
                                                                          return null != t
                                                                              ? `#${t}`
                                                                              : eh.intl.string(em.default.Fw9G9A);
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
                                                      })(t.def, (0, i1.MQ)(l, t.def), n),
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
function an(e, t) {
    if ("keys" === e.kind) {
        let { request: n, status: l } = e,
            r = new Set((t?.secrets ?? []).filter((e) => e.set).map((e) => e.name)),
            i = n.fields.filter((e) => !r.has(e.name)).length;
        return {
            status: "received" === l ? "saved" : l,
            presentation: "button",
            needed: "open" !== l ? 0 : i > 0 ? i : n.fields.length,
            form: { kind: "keys", request: n },
        };
    }
    let { request: n, askId: l, saved: r, superseded: i } = e;
    return {
        status: !(function (e, t, n) {
            if (!n || null == t) return !1;
            let l = (0, i0.f8)(e, t);
            return l.length > 0 && 0 === (0, i0.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, i0.xn)(n, t),
        needed: (0, i0.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let al = new Set();
function ar(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, nr.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, t4.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => i4(i) : void 0,
    });
}
var ai = n(694264);
function aa(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => ar(t, n.form), [n, t]),
        i = eh.intl.string(em.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: ai.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: ai.P,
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
                children: (0, u.jsx)(tk.K, {
                    "aria-label": eh.intl.string(em.default["920tul"]),
                    icon: n1.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var as = n(975571),
    au = n(427123);
let ao = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
function ac(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var ad = n(874421),
    af = n(932111),
    am = n(940874);
function ah(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, am.tp)(e, t.id, n);
}
var ag = n(404373),
    ap = n(89222);
function ax(e) {
    return "" !== ap.A.getDraft(e).trim();
}
var av = n(29080);
function ab(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, n5.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, n5.Lf)(r) }),
    };
}
var aj = n(62617),
    ay = n(182368);
let aw = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    ak = {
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
    aA = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        goat: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-orange-40)",
        },
        frog: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-green-40)",
        },
        bunny: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-pink-40)",
        },
        cat: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-pink-40)",
        },
        caterpillar: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-green-40)",
        },
        butterfly: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-purple-40)",
        },
        dog: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        spider: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-orange-40)",
        },
        bee: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    a = o.useMemo(
                        () => (0, aj.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, u.jsx)("img", {
                    style: a,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, aj.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: ay.u, tint: "var(--illo-purple-40)" },
    };
function aI(e) {
    return { ...aA[e], name: eh.intl.string(ak[e]()) };
}
function aS(e) {
    return aw.includes(e) ? aI(e) : void 0;
}
function aC(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aw.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aw[(t + n) % aw.length]);
            }),
            l
        );
    })(e))
        t.set(n, aI(l));
    return t;
}
function aN(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eh.intl.string(em.default.KcFvbo);
}
function aE(e) {
    let t = (0, n5.SY)(e.steps);
    return null != t ? (0, n5.WQ)(t) : aN(e.task);
}
function a_(e) {
    let t = aC(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? aS(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aN(e.task),
                      todoId: e.task.todoId,
                      line: aE(e),
                  },
              ];
    });
}
function aP(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        o = "running" === s.status,
        c = (0, n5.SY)(n.steps),
        d = o
            ? aE(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aN(e));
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
                                  duration: (0, n9.MB)(e.durationMs),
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
                                    className: ll.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(lC, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: ll.iq,
                                      children: (0, u.jsx)(lI, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(lr, {
        glyph: (0, u.jsx)(n6.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: aN(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: ll.nC,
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
var aM = n(998445),
    aR = n(643210),
    aT = n(648127),
    aL = n(372795),
    aD = n(163897);
let aO = "conjure-browser-viewer";
function a$(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, h.yK)(
            [aR.A],
            () =>
                n.flatMap((e) => {
                    let n = aR.A.getTab(t, e);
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
        className: aD.kR,
        "aria-label": eh.intl.string(em.default.Uvkr1G),
        children: l.map((e) =>
            (0, u.jsx)("li", { children: (0, u.jsx)(aq, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function aq(e) {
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
        s = (0, nr.Ry)(aO),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, aT.i)(l.session);
    return (0, u.jsxs)(ev.D, {
        innerRef: i,
        className: d()(aD.Nr, h && aD.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, nr.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, u.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: aO },
                )
            );
        },
        "aria-label": eh.intl.formatToPlainString(em.default.G3a822, { title: g }),
        children: [
            (0, u.jsxs)("div", {
                className: aD.Gt,
                children: [
                    (0, u.jsx)(aL.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: aD.Ji,
                        "aria-label": eh.intl.formatToPlainString(em.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, u.jsx)("div", {
                              className: aD.qf,
                              children: (0, u.jsx)(aM.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, u.jsx)("div", {
                              className: aD.HS,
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
                className: aD.pG,
                children: [
                    (0, u.jsx)("span", { className: d()(aD.W9, h && aD.oM) }),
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
var aG = n(268409);
let aF = new WeakMap(),
    aU = new WeakMap();
function az(e) {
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
            [iQ.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = aF.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = aU.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), aU.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (aF.set(e, n), n);
                })(iQ.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, u.jsx)("li", { className: aG.h, children: (0, u.jsx)(a$, { projectId: t, sessionIds: a }) });
}
var aB = n(765178),
    aK = n(413334);
function aW(e) {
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
                    [iQ.A],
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
                        })(iQ.A.getMessages(e), t, i),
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
                            await (0, tB.r)(e);
                        } catch {
                            ((d.current = !1), m(!1));
                            let e = eh.intl.string(em.default["xSbZZ/"]);
                            (p(e), aB.O.announce(e, "assertive"));
                            return;
                        }
                        (m(!1),
                            u("allowed"),
                            aB.O.announce(eh.intl.string(em.default["3uwqln"]), "polite"),
                            l(eh.intl.string(em.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        aB.O.announce(eh.intl.string(em.default["7xEld5"]), "polite"),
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
        (0, u.jsx)(lL, {
            title: eh.intl.string(em.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: aK.r,
                children: (0, u.jsxs)(rl.B, {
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
                            ? (0, u.jsxs)(rl.B, {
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
var aH = n(469393);
function aV(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eB.lG)(t.authored_at);
    return (0, u.jsx)(lL, {
        title: eh.intl.string(em.default["t+b0rz"]),
        children: (0, u.jsxs)("div", {
            className: aH.r,
            children: [
                (0, u.jsxs)("div", {
                    className: aH.z,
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
var aX = n(288610),
    aY = n(493490),
    aZ = n(17742);
let aQ = [];
function aJ(e) {
    let t = (0, h.bG)([aY.A], () => (null != e ? aY.A.getCaptures(e) : aQ)),
        n = (0, h.bG)([aY.A], () => (null != e ? aY.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, aZ._F)(e, n);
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
var a0 = n(714917),
    a1 = n(970211);
function a2(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, h.bG)([a0.A], () => (null != e ? a0.A.getBackground(e) : null)),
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
                                r = await (0, lp.Mg)(e, l);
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
        a = aJ(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: a1.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(a1.LO, { [a1.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
function a3(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let a5 = ["command", "user_command", "message_command", "message"],
    a4 = new Set([iP.kc.CHAT, iP.kc.USER, iP.kc.MESSAGE]);
function a7(e) {
    return e.type ?? iP.kc.CHAT;
}
function a6(e) {
    return a4.has(a7(e));
}
function a8(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function a9(e, t) {
    let n = a5.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !a8(e)), ...n.filter(a8)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || a8(r) || l.push(r);
    }
    return a5.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function se(e, t, n) {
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
    let s = e.commands.filter(a6).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (a7(e)) {
                    case iP.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iP.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(a8),
        o = i.length > 0 ? a9([...i, ...u], !0) : a9("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var st = n(377941),
    sn = n.n(st);
let sl = {
        [eQ.q7.APP_CHANNEL]: em.default["3/aHX6"],
        [eQ.q7.VOICE_CHANNEL]: em.default["3/aHX6"],
        [eQ.q7.ACTIVITY]: em.default["3/aHX6"],
        [eQ.q7.OVERLAY]: em.default["rPpf5/"],
        [eQ.q7.PROFILE_WIDGET]: null,
        [eQ.q7.AUTOMOD]: null,
        [eQ.q7.BOT]: null,
        [eQ.q7.APPLICATION_COMMANDS]: null,
    },
    sr = [eQ.q7.ACTIVITY, eQ.q7.APP_CHANNEL, eQ.q7.VOICE_CHANNEL, eQ.q7.OVERLAY];
function si(e) {
    return sr.find((t) => a3(e, t)) ?? null;
}
let sa = 1920 / 1018;
function ss(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let su = ss(24, 1018),
    so = ss(24, 1920);
function sc(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var sd = n(90947),
    sf = (((a = {}).IMAGE = "image"), a),
    sm = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    sh = n(773669);
let sg = [],
    sp = {},
    sx = {};
function sv(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sb(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sf.IMAGE,
        visibility: sm.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var sj = n(127258),
    sy = n(803306),
    sw = n(587895),
    sk = n(432005),
    sA = n(963852),
    sI = n(95701),
    sS = n(619019);
let sC = new sI.nA({ id: "1337", guild_id: "1337", type: tr.rbe.GUILD_TEXT, name: "preview" });
function sN(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, h.bG)([ek.default], () => ek.default.getUser(e), [e]);
    return (
        o.useEffect(() => {
            r && i?.username !== t && (0, sy.nj)(new sS.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let sE = /^@\S+/,
    s_ = /\s*\(Preview\)$/i,
    sP = /^[\p{L}\p{N}\p{M}_-]/u;
var sM = n(775602);
let sR = [em.default["3eTjcV"], em.default.l3j5nS];
var sT = n(486020),
    sL = n(46054),
    sD = n(200700);
let sO = {
        alert: { label: () => eh.intl.string(em.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eh.intl.string(em.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eh.intl.string(em.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eh.intl.string(em.default.RGzFNK), blockedStyle: !1 },
    },
    s$ = {
        blocked: { label: () => eh.intl.string(em.default.YdnZ8q), tone: "red" },
        alert: { label: () => eh.intl.string(em.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eh.intl.string(em.default.RGzFNK), tone: "green" },
    },
    sq = ["blocked", "alert", "allowed"],
    sG = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function sF(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eh.intl.formatToPlainString(eh.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, sD.getFriendlyDurationString)(n))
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
var sU = n(984097),
    sz = n(13673);
let sB = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sK(e) {
    let { example: t } = e,
        n = sF(t);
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
let sW = ["glazedgamer", "sprinkles", "donutking"];
function sH(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: a } = sO[n.outcome];
    return (0, u.jsxs)("li", {
        className: d()(sU.nM, { [d()(sU.HV, sz.DX)]: a }),
        children: [
            (0, u.jsx)(tp.A, { children: `${i()}: ` }),
            (0, u.jsx)("span", {
                className: sU.my,
                children: (0, u.jsx)(eb.eu, {
                    src: (0, sT.AE)(void 0, void 0),
                    size: ep._3.SIZE_24,
                    "aria-label": eh.intl.string(em.default["1yI0xV"]),
                }),
            }),
            (0, u.jsxs)("div", {
                className: sU.fw,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), sL.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, u.jsx)(sK, { example: n }) : null,
                ],
            }),
        ],
    });
}
function sV(e) {
    let { group: t, firstIndex: n } = e,
        l = o.useId(),
        r = s$[t.section],
        i = new Set(t.examples.map(sF)),
        a = 1 === i.size ? t.examples.map(sF)[0] : null;
    return (0, u.jsxs)("div", {
        className: sU.UO,
        children: [
            (0, u.jsxs)("div", {
                className: sU.RZ,
                children: [
                    (0, u.jsx)(k.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: sB[r.tone],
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
                                      className: sU.IQ,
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
                className: sU.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, u.jsx)(sH, { example: e, username: sW[(n + t) % sW.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function sX(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            sq
                .map((e) => ({ section: e, examples: t.filter((t) => sG[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, u.jsxs)("div", {
        className: sU.Nr,
        children: [
            "" !== r
                ? (0, u.jsx)("div", {
                      className: sU.hk,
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
                    sV,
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
var sY = n(276293),
    sZ = n(460905),
    sQ = n(110384),
    sJ = n(365199),
    s0 = n(633018),
    s1 = n(763754),
    s2 = n(267508),
    s3 = n(194085),
    s5 = n(20851),
    s4 = n(692508),
    s7 = n(798819);
function s6(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, u.jsxs)("div", {
        className: d()(s7.item, s7.labelContainer, s7.colorDefault, {
            [s7.focused]: !0 === t.highlighted,
            [s7.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, u.jsx)("div", {
                      className: s7.iconContainerLeft,
                      children: (0, u.jsx)(n, { color: "currentColor", className: s7.icon }),
                  })
                : null,
            (0, u.jsx)("div", { className: d()(s7.label, s4.Gy), children: t.label }),
            null != l
                ? (0, u.jsx)("div", {
                      className: s7.iconContainer,
                      children: (0, u.jsx)(l, { color: "currentColor", className: s7.icon }),
                  })
                : null,
        ],
    });
}
function s8(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = o.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, u.jsx)("img", { src: l, alt: "", className: d()(t, s4.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eh.intl.string(eh.t["5IEsGx"]), icon: sQ.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eh.intl.string(eh.t.LYju5J), muted: !0 };
    return (0, u.jsx)("div", {
        className: d()(s7.menu, s4.MK),
        "aria-hidden": !0,
        children: (0, u.jsxs)("div", {
            className: s7.scroller,
            children: [
                (0, u.jsx)(s6, { item: i }),
                (0, u.jsx)("div", { className: s7.separator }),
                (0, u.jsx)(s6, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function s9() {}
function ue(e) {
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
        } = ((t = (0, h.bG)([ek.default], () => ek.default.getCurrentUser())),
        (n = (0, h.bG)([te.Ay], () => te.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, h.bG)([sw.A], () => sw.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eh.intl.string(em.default.JEYq8M)),
        (a = (0, h.bG)([ek.default], () => (null != l ? ek.default.getUser(l) : void 0), [l])),
        (c = sN("31337", i, { bot: !0, enabled: !(s = a?.bot === !0) })),
        (f = s ? a : c),
        (m = sN("31338", eh.intl.string(em.default["9iAOsw"]), { discriminator: "0003" })),
        (g = sN("31339", (0, ew.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, sk.rh)({
                                          ...(0, sA.Ay)({
                                              channelId: sC.id,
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
                                                        type: sj.G.APPLICATION_COMMAND,
                                                        user: (0, sA.Vi)(s),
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
                                                  for (let e of [t.username, t.username.replace(s_, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!sP.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(sE, `<@${t.id}>`);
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
    let y = sC.name;
    return (0, u.jsxs)("div", {
        className: s4.Ix,
        children: [
            (0, u.jsxs)("div", {
                className: s4.ZO,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(sY.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: y }),
                ],
            }),
            (0, u.jsx)("ol", {
                className: d()(s4.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, u.jsxs)(
                        "li",
                        {
                            className: null != r ? s4.Rz : void 0,
                            children: [
                                (0, u.jsx)(s5.A, {
                                    message: n,
                                    channel: sC,
                                    author: (0, s1.FT)(n.author, sC),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (b ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, u.jsx)(s2.A, { message: n, channel: sC }) : void 0,
                                    usernameClassName: r?.target === "user" ? s4.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, u.jsx)("div", {
                                          className: s4.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, u.jsxs)(s3.Ay, {
                                              children: [
                                                  (0, u.jsx)(s3.qv, {
                                                      label: eh.intl.string(eh.t.lfIHs4),
                                                      icon: sZ.ReactionIcon,
                                                      onClick: s9,
                                                  }),
                                                  (0, u.jsx)(s3.qv, {
                                                      label: eh.intl.string(eh.t["5IEsGx"]),
                                                      icon: sQ.ArrowAngleLeftUpIcon,
                                                      onClick: s9,
                                                  }),
                                                  (0, u.jsx)(s3.qv, {
                                                      label: eh.intl.string(eh.t["UKOtz+"]),
                                                      icon: sJ.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: s9,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, u.jsx)("div", {
                                          className: "user" === r.target ? s4.ET : s4.je,
                                          inert: !0,
                                          children: (0, u.jsx)(s8, {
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
                className: s4.DA,
                "aria-hidden": !0,
                children: [
                    (0, u.jsx)(s0.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var ut = n(332173);
function un(e) {
    let { name: t } = e;
    return (0, u.jsxs)(ut.A, { children: ["/", t] });
}
function ul(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(sn());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(un, { name: e.name }, e.start) : e.text));
}
n(827669);
var ur = n(757789),
    ui = n(26137),
    ua = n(231483),
    us = n(558393);
let uu = { frame: em.default.Z2bt4u, bot: em.default.EbvC13, commands: em.default.EbvC13, automod: em.default.tiMvei },
    uo = {
        user_widget: { server: em.default.VlI3et, personal: em.default.njJ4YL },
        overlay_widget: { server: em.default.nUcjJ1, personal: em.default.RDpKqP },
    };
function uc(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var ud = n(573634);
let uf = {
    frame: tE.GameControllerIcon,
    overlay_widget: ur.WindowTopIcon,
    user_widget: ui.UserCircleIcon,
    bot: t_.RobotIcon,
    commands: t_.RobotIcon,
    automod: ua.ShieldIcon,
};
function um(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(ud.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uh(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: ud.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: ud.jw,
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
function ug(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: ud.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(ud.Vo, ud.G),
                children: (0, u.jsx)(tI.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: ud.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function up(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: ud.wZ,
        children: t.map((e, t) => {
            let n = iD(e),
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
                                ? (0, u.jsx)(un, { name: e.name })
                                : (0, u.jsx)(ut.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function ux(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: ud.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: ud.Aw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, u.jsx)(ul, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function uv(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = uc(t) ? tI.AppsIcon : uf[t.kind],
        o = (function (e, t) {
            if (uc(e)) return eh.intl.string(em.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = uo[e.kind];
                return eh.intl.string(t ? n.server : n.personal);
            }
            return eh.intl.string(uu[e.kind]);
        })(t, n),
        c = n && t.kind in uo ? eh.intl.string(em.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: ud.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: ud.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: ud.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: ud.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(ul, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(ux, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: ud.PG, children: i }) : null,
        ],
    });
}
function ub(e) {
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
                                let n = t.map(sn()).join("|");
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
        className: ud.aN,
        children: [
            (0, u.jsxs)("div", {
                className: ud.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: ud.yF, role: "separator" }),
                            (0, u.jsx)(uv, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? us.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: em.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = iL(e)) ? (0, iM.A)(t, r) : iR(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: em.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iR,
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
                                                      um,
                                                      { caption: n, children: (0, u.jsx)(uh, { labels: l }) },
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
                                                        if (t.surfaces.includes(eQ.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: e4(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eQ.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eQ.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, u.jsx)(
                                                                um,
                                                                {
                                                                    className: ud.Iw,
                                                                    caption: eh.intl.formatToPlainString(
                                                                        em.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: ud.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                ug,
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
                                                                    um,
                                                                    {
                                                                        caption: eh.intl.string(em.default.MY6UGJ),
                                                                        children: (0, u.jsx)(uh, { labels: r }),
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
                                                              um,
                                                              {
                                                                  caption: eh.intl.string(eh.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(up, { commands: e.commands }),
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
var uj = n(633075),
    uy = n(591410),
    uw = n(27399);
function uk(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()),
        r = o.useMemo(() => new uj.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: uw.H,
              children: (0, u.jsx)(uy.A, {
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
var uA = n(443863);
function uI(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: ss(i.width * t, 1920), height: ss(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(a2, { projectId: n }),
            (0, u.jsx)("div", {
                className: uA.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": su,
                    "--custom-conjure-plan-overlay-widget-end": so,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: uA.M7, onError: a }),
            }),
        ],
    });
}
function uS(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, ns.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, la.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, lo.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function uC(e) {
    return new Promise((t) => setTimeout(t, e));
}
function uN(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await uC(50);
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
            className: d()(uA.nj, uA.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(sa) },
            children: (0, u.jsx)(uI, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function uE(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ic._)(t, r);
    return a
        ? null
        : (0, u.jsx)(ev.D, {
              className: uA.xX,
              onClick: () => uS(t, [{ id: r, alt: l }], 0),
              "aria-label": eh.intl.string(em.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: uA.sN, onError: s }),
          });
}
function u_(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, ic._)(t, r),
        [c, f] = o.useState(!1),
        [m, g] = o.useState(!1),
        {
            slide: p,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, h.bG)([sM.Ay], () => sM.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % sR.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: sR.map((e) => eh.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || m }),
        b = eh.intl.string(em.default.mjryK4),
        j = eh.intl.string(em.default["rPpf5/"]),
        { generateImage: y } = (0, aX.R)({
            renderComponent: (e) =>
                null == i ? null : (0, u.jsx)(uN, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: uA.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, u.jsx)(ev.D, {
                      className: d()(uA.xX, uA.nj, { [uA.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(sa) },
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
                                  t = await (0, ns.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), uC(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, la.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, lo.B)(n, l) },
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
                                ? (0, u.jsx)("img", { src: i, alt: b, className: uA.Ac, onError: s })
                                : (0, u.jsx)(uI, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: uA._4,
                      role: "group",
                      "aria-label": eh.intl.string(em.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              ev.D,
                              {
                                  className: d()(uA.c, { [uA.Cw]: p === t }),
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
function uP(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, ic._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(ev.D, {
                  className: uA.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: uA.rA, onError: s }),
              }),
          });
}
function uM(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eh.intl.formatToPlainString(em.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: uA.Op,
              children: (0, u.jsxs)("div", {
                  className: uA.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eh.intl.string(em.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: uA.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(uP, { projectId: t, id: r, alt: i, onOpen: () => uS(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function uR(e) {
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
    let S = null != v;
    (o.useEffect(() => {
        S || ((A.current = !1), (w.current = !1), y(!1));
    }, [S]),
        o.useEffect(() => {
            ((A.current = !1), (w.current = !1), y(!1));
        }, [g, p]));
    let { botExchanges: C } =
            ((n = a3(p, eQ.q7.APPLICATION_COMMANDS)),
            (l =
                a3(p, eQ.q7.BOT) || n
                    ? null != p.bot
                        ? p.bot.interaction
                        : n && p.commands.some(a6)
                          ? "commands"
                          : null
                    : null),
            (r = o.useMemo(
                () =>
                    null == l
                        ? []
                        : se(p, l, {
                              message: eh.intl.string(em.default.J7qggf),
                              reply: eh.intl.string(em.default.nqYtiy),
                              event: eh.intl.string(em.default["05lU9W"]),
                          }),
                [p, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sx } = t,
                r = (0, h.bG)([sh.default], () => sh.default.locale),
                i = (0, h.bG)([te.Ay], () => {
                    let t = te.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(sp);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, ns.PK)(e, l.id).then(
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
                                                          ...sv(n),
                                                          ...(null != n.fallback ? { fallback: sv(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = sd.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[ti.m.WIDGET_TOP] || null == a[ti.m.WIDGET_BOTTOM]
                                      ? null
                                      : {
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
                                                                    type: sd.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: sd.oG.NUMBER, value: i })
                                                                : (r[e] = { type: sd.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(sb),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: sg,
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
                        .filter((e) => "/" === iD(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((a =
                null == (i = si(p))
                    ? null
                    : (p.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (s = p.design_image) && s.id !== sc(p)?.id ? s : null),
            (d = sc(p)),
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
                    null != d && null != m ? { experienceId: m, design: d, size: e0(p.overlay_widget ?? null) } : null,
            }),
        T = o.useMemo(
            () =>
                p.commands.some(a6)
                    ? se({ ...p, bot: void 0 }, "commands", {
                          message: eh.intl.string(em.default.J7qggf),
                          reply: eh.intl.string(em.default.nqYtiy),
                          event: eh.intl.string(em.default["05lU9W"]),
                      })
                    : [],
            [p],
        ),
        L = (0, h.bG)([te.Ay], () => te.Ay.getProject(g)?.name, [g]),
        D = (0, h.bG)([te.Ay], () => te.Ay.getProject(g)?.install_scope === "guild", [g]),
        O = (0, h.bG)(
            [te.Ay, e8.A],
            () => {
                let e = te.Ay.getProject(g)?.guild_id;
                return null != e ? (e8.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        $ =
            E && null != x
                ? eh.intl.formatToPlainString(em.default.YZ3qJs, { version: x.version })
                : eh.intl.string(em.default["3b6e7o"]),
        q = E ? (0, u.jsx)(lO, { children: eh.intl.string(em.default.hF2c41) }) : null;
    return (0, u.jsxs)(l$, {
        title: $,
        meta: q,
        superseded: E,
        bodyClassName: uA.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: uA.Qs,
                children: (0, u.jsx)(ub, {
                    appName: L ?? p.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: O,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(ul, { text: p.summary, commandNames: M }),
                            }),
                            (0, u.jsx)(uM, { projectId: g, proposal: p }),
                            "" !== P
                                ? (0, u.jsxs)("section", {
                                      className: uA.uW,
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
                                              children: (0, u.jsx)(ul, { text: P, commandNames: M }),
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
                                            ? (0, u.jsx)(uE, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eh.intl.string(
                                                      null == (t = si(p)) ? em.default["3/aHX6"] : sl[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, u.jsx)(u_, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, u.jsx)(uk, { ...N }) : null;
                            case "automod":
                                return null != p.automod && p.automod.examples.length > 0
                                    ? (0, u.jsx)(sX, { automod: p.automod })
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
                                        (r = l.some((e) => "command" === e.kind || a8(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, C, T);
                                return t.length > 0 ? (0, u.jsx)(ue, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: M,
                }),
            }),
            null == v || E
                ? null
                : (0, u.jsxs)("div", {
                      className: uA.qr,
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
                                          let e = await iq(g, p),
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
function uT(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function uL(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && uT(t, e.status);
}
let uD = new WeakMap();
var uO = n(752605);
function u$(e) {
    let { projectId: t, publish: n } = e,
        l = (0, uO.A)(t, n);
    return (0, u.jsx)(b.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function uq(e) {
    let { projectId: t, cta: n } = e,
        l = (0, tn.Ay)(t);
    return null != l && uL(l, n)
        ? (0, u.jsxs)(rl.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(u$, { projectId: t, publish: l }),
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
var uG = n(303345),
    uF = n(416473),
    uU = n(289830);
function uz(e) {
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
                        (await (0, uF.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof uG.A ? e.message : eh.intl.string(em.default.EXceox)), i("error"));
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
    return (0, u.jsx)(lL, {
        title: eh.intl.string(em.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: uU.r,
            children: [
                (0, u.jsxs)("div", {
                    className: uU.z,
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
var uB = n(478016),
    uK = n(989271);
function uW(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(ev.D, {
        className: d()(uK.nM, { [uK.f1]: i, [uK.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eh.intl.formatToPlainString(em.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: uK.jo,
                children: [
                    n
                        ? (0, u.jsx)(uB.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: uK.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: uK.G9,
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
function uH(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(lL, {
        title: eh.intl.string(em.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                uW,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var uV = n(313537),
    uX = n(125372);
let uY = {
        add_to_server: em.default["7SD3ul"],
        remove_from_server: em.default.ErhKil,
        change_server: em.default["1E5/ay"],
    },
    uZ = {
        add_to_server: em.default["Wy+mGW"],
        remove_from_server: em.default.vUWHZe,
        change_server: em.default.MfnSEe,
    };
var uQ = n(404938),
    uJ = n(905399),
    u0 = n(733791),
    u1 = n(680032),
    u2 = n(624048),
    u3 = n(947275),
    u5 = n(127062),
    u4 = n(280645),
    u7 = n(177953),
    u6 = n(950305),
    u8 = n(152367),
    u9 = n(664121),
    oe = n(32924);
let ot = {
    bots: t_.RobotIcon,
    channels: tI.AppsIcon,
    test_app: u5.BeakerIcon,
    profile_widget: u4.IdCardIcon,
    overlay: tE.GameControllerIcon,
    automod: ua.ShieldIcon,
    collaboration: u7.GroupIcon,
    only_you: u6.UserIcon,
    location: u8.MagicWandIcon,
    server: u9.ServerIcon,
    settings: v.SettingsIcon,
};
function on(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(rl.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eh.intl.string(em.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: oe.aP,
                children: t.map((e) => {
                    let t = ot[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: oe.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: oe.Kk,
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
function ol(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, tB.GO)(e.id), [e.id]);
            let i = (0, u0.Bs)(e.id),
                a = (0, h.bG)(
                    [te.Ay, tZ.A],
                    () => {
                        let t = tZ.A.getPublishStatus(e.id)?.publishState;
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
                g = o.useMemo(() => (0, u1.wJ)(e, c, d), [e, c, d]),
                p = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, u2.u6)(e.id));
                    try {
                        await (0, tB.kY)(e.id);
                    } catch {
                        return ((0, u2.MX)(e.id), r(eh.intl.string(em.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, u3.Ay)(e, "removed"));
                    let t = te.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eh.intl.formatToPlainString(t ? em.default.tOu7uv : em.default.TWYUzf, { app: m });
                }, [m, a, i, e]);
            return {
                appName: m,
                rows: g,
                destructive: f,
                keptChannels: null == c ? null : (0, u0.Mi)(c),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(uQ.a, {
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
                    null != e && ((0, g.P0)({ text: e, variant: "success" }), (0, nr.s7)(), (0, uJ.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(rl.B, {
            gap: 12,
            children: [
                (0, u.jsx)(on, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var or = n(691885);
function oi(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, uX.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        h = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(rK.Ay, { guild: e, size: rK.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(uQ.a, {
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
                    ((0, g.P0)({ text: e, variant: "success" }), (0, nr.s7)(), null != n && (0, uJ.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(rl.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(or.l, {
                          label: eh.intl.string(em.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(on, { rows: d }) : null,
            ],
        }),
    });
}
function oa(e) {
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
            done: S,
            note: C,
        } = ((n = (0, h.bG)([te.Ay], () => te.Ay.getProject(x), [x])),
        (l = (0, uV.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, h.bG)([e8.A], () => e8.A.getGuild(t)?.name, [t]) ?? eh.intl.string(em.default["6bhivN"])),
        (a = (0, uX.Y3)(x).length > 0),
        (s = (0, h.bG)(
            [iQ.A],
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
                })(iQ.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, h.bG)(
                [iQ.A],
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
                    })(iQ.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, te.PV)(n)),
        (m = "remove_from_server" !== v.action),
        (g = d && f ? { kind: v.action, label: eh.intl.string(uY[v.action]), disabled: m && !a } : null),
        (p = null),
        d && !f
            ? (p = eh.intl.string(em.default.Kt9exT))
            : g?.disabled === !0 && (p = eh.intl.string(em.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: s,
            done: o ? eh.intl.formatToPlainString(uZ[v.action], { server: i }) : null,
            note: p,
        }),
        N = v.keep_label,
        E = j || I,
        _ = E && null != A,
        P = j && _ && null != N && null != y,
        M = S ?? (E ? C : null);
    return null != M || _
        ? (0, u.jsxs)(rl.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(rl.B, {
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
                                                  (0, nr.qf)((t) => (0, u.jsx)(ol, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, nr.qf)((e) => (0, u.jsx)(oi, { ...e, ...t }))));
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
var os = n(431527),
    ou = n(530557),
    oo = n(628284),
    oc = n(290713),
    od = n(383668),
    of = n(782973),
    om = n(971824),
    oh = n(114339);
function og(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, h.bG)([iZ.A], () => iZ.A.getSettings(e), [e]),
                i = at(e, l?.request ?? null, l?.askId),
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
                s = an(a.ask, r),
                u = (0, iY.bB)(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && i4(c);
                }, [c]),
                { keys: f } = a,
                m = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && f?.length === 1 && f[0] === of.B;
            return {
                state: s,
                copy: {
                    title: eh.intl.string(em.default["jZjP+I"]),
                    open: eh.intl.string(em.default.d49riY),
                    saved: eh.intl.string(em.default.AxBLLy),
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
        c = d()(oh.Nr, lS.XR, { [om.O]: l.awaiting }),
        f = d()(c, { [oh.rO]: l.entering }),
        m =
            l.tags.length > 0
                ? (0, u.jsx)(os.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: ou.KeyIcon })),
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
                        className: oh.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: oh.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(oo.CircleCheckIcon, {
                                    size: "xs",
                                    color: nk.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: oh.o1,
                        children: (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(eh.t.bt75uw),
                            onClick: () => ar(t, l.editForm),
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
                ? (0, u.jsx)(od.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: oh.o1,
                      children: (0, u.jsx)(b.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => ar(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(oc.A, {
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
                              className: oh.o1,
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
var op = n(642789),
    ox = n(165648);
function ov(e) {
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
        x = o.useMemo(() => (0, n5.Jf)(n, l), [n, l]),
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
            className: ll.pj,
            "data-live": !1,
            children: (0, u.jsx)(lr, {
                glyph: (0, u.jsx)(av.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eh.intl.string(em.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, n5.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = aC(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        I = a_(w);
    return (0, u.jsxs)("ol", {
        className: ll.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(lM, {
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
                let l = null != e.task.helperMark ? aS(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, u.jsx)(
                          aP,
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
            (0, u.jsx)(az, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, u.jsx)("li", {
                      className: ll.YO,
                      children: (0, u.jsx)(lB, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function ob(e) {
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
            hoistedAttachmentsHost: S,
            restoreProposal: C,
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
        { streamed: O, lastStreamedMessage: $, showsClosingMessage: q, closingContent: G } = D,
        F = (0, h.bG)([iZ.A], () => null != iZ.A.getSettings(t), [t]),
        U = (I ? S : void 0) ?? D.attachmentsHost,
        z = q && !I,
        B = null == s ? null : (0, u.jsx)(ld, { projectId: t, attachments: s }),
        K = null == B ? null : (0, u.jsx)("div", { className: ll.MT, children: B }),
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
        className: ll.ue,
        children: [
            O.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: ll.dO,
                      children: O.filter((e) => "todos" !== e.type).map((e) =>
                          (0, u.jsxs)(
                              "li",
                              {
                                  className: ll.DV,
                                  children: [
                                      (0, u.jsx)("div", {
                                          className: ox.PT,
                                          children: (0, op.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === U && e === $ ? K : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, u.jsx)(uR, { projectId: t, proposal: r, version: i, onApprove: y })
                : z
                  ? (0, u.jsxs)("div", {
                        className: d()(ll.ky, lS.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(ox.PT, ll.cW),
                                children: (0, op.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(og, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: g,
                      awaiting: "open" === g ? m : void 0,
                  })
                : null,
            null != p && F ? (0, u.jsx)(og, { projectId: t, kind: "settings", request: p, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || z) ? null : B,
            null != v ? (0, u.jsx)(uq, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(uH, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != C ? (0, u.jsx)(aV, { proposal: C, onRestore: N }) : null,
            null != P ? (0, u.jsx)(oa, { projectId: t, change: P, current: M, onReply: L }) : null,
            null != R ? (0, u.jsx)(aW, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(uz, { projectId: t, proposal: E, current: _ }) : null,
            z ? null : W,
        ],
    });
}
var oj = n(408634),
    oy = n(783977),
    ow = n(140177),
    ok = n(339200),
    oA = n(234320),
    oI = n(191023),
    oS = n(285796),
    oC = n(153171);
function oN(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(ls.p, {
        name: eh.intl.string(em.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: nE.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(oI.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: nE.OY,
                    children: (0, u.jsx)(rS.PencilIcon, {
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
            className: oC.o1,
            onClick: () => {
                J(t)?.active === !1 ? er(t) : ee(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eh.intl.string(em.default.N852dj),
            children: (0, u.jsx)(oS.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function oE(e) {
    let { send: t } = e;
    return (0, u.jsxs)(ls.p, {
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
            "uploading" === t.status ? (0, u.jsx)(tg.y, { type: tg.t.SPINNING_CIRCLE_SIMPLE, className: oC.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(ri.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eh.intl.string(em.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var o_ = n(495642);
function oP(e) {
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
        (0, u.jsx)("span", { className: d()(o_.hN, { [o_.Oo]: n }), "aria-hidden": !0 })
    );
}
var oM = n(950189),
    oR = n(347111),
    oT = n(120234),
    oL = n(901173),
    oD = n(161431),
    oO = n(695184),
    o$ = n(661191);
function oq(e, t) {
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
                [iQ.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  iQ.A.getMessages(n)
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
        f = (0, h.bG)([tc.default], () => tc.default.getId()),
        m = null != u && (0, eQ.pL)(u) ? u.guild_id : void 0,
        g = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            s && null != m && null != g && oO.A.requestMembers(m, g, 100);
        }, [s, m, g]),
        (0, h.yK)(
            [rJ.Ay, e8.A, ek.default],
            () => {
                if (null == g) return [];
                let e = null != m ? e8.A.getGuild(m) : null,
                    t = (t) => (0, oL.mO)(t, g, null != e ? rJ.Ay.getNick(e.id, t.id) : null),
                    n = new Set(u?.collaborator_role_ids ?? []),
                    l = null != e && n.has(o$.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : rJ.Ay.getMemberIds(e.id)
                                  .map((e) => ek.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (rJ.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              r0.$3({ permission: tr.xBc.MANAGE_GUILD, user: r, context: e })),
                                  ),
                    i = new Set();
                return [...[...(null != c ? [c] : []), ...d].filter(t), ...r].filter(
                    (e) => !(e.id === f || e.bot || i.has(e.id)) && (i.add(e.id), !0),
                );
            },
            [u, m, g, c, d, f],
        )
    );
}
var oG = n(957071),
    oF = n(927659),
    oU = n(351906),
    oz = n(407653),
    oB = n(322915);
function oK(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, h.bG)([oU.A], () => oU.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      oF.Ay.User,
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
                      oF.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(oz.A, { projectId: n, file: e.file, className: oB.Vk }),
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
    return (0, u.jsx)(oF.Ay, {
        id: t,
        className: oB.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eh.intl.string(em.default.Vb3sUg),
            children: [
                m.length > 0
                    ? (0, u.jsx)(oW, { titleId: o, title: eh.intl.string(em.default.Vb3sUg), children: m })
                    : null,
                g.length > 0
                    ? (0, u.jsx)(oW, { titleId: c, title: eh.intl.string(em.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function oW(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: oB.Gf, children: n }),
            l,
        ],
    });
}
var oH = n(50583),
    oV = n(719442),
    oX = n(355622),
    oY = n(408018),
    oZ = n(186306),
    oQ = n(323350),
    oJ = n(35277),
    o0 = n(306749),
    o1 = n(267102),
    o2 = n(259691);
let o3 = (0, sI.createChannelRecord)({ id: "1", type: tr.rbe.DM });
function o5(e) {
    let t = ok.VW.end(e, []);
    return { anchor: t, focus: t };
}
function o4(e) {
    return (0, oQ.WO)(ok.VW.richValue(e), { mode: "raw" });
}
function o7(e, t) {
    ((e.children = (0, oY.x7)(t)), (e.selection = o5(e)), e.onChange());
}
function o6(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(af.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(o2.A, { attachmentId: r }), n] });
}
var o8 = n(366811);
function o9(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function ce(e) {
    let t = o8.A.getState().path;
    return o9(window.location.pathname, e) && (null == t || o9(t, e));
}
function ct(e, t) {
    return null != t && (0, nl.vq)(e) && t.contains(e);
}
var cn = n(497437),
    cl = n(465410);
let cr = null;
function ci(e) {
    let { text: t, typed: n } = e;
    return (0, u.jsx)(oj.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: d()(cn.xM, { [cn.s2]: n }),
    });
}
let ca = o.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                aiPaused: l = !1,
                running: r,
                restoring: i = !1,
                onSend: a,
                confirmBeforeSend: s,
                onInterrupt: c,
                escapeScopeRef: f,
                onUploadFile: m,
                onApprove: g,
                onImport: p,
                onSendToOtherProjects: x,
                questionOpen: v = !1,
                secretPending: b = !1,
                onDraftHasTextChange: j,
                modelSettings: y,
                onModelSettingsChange: w,
                visible: k = !0,
            } = e,
            A = n && !l,
            I = (function (e) {
                let t = o.useContext(o1.Ay),
                    [n] = o.useState(() => {
                        let n = (0, oV.ie)();
                        return (
                            (n.children = (0, oY.x7)(e)),
                            (n.selection = o5(n)),
                            (0, o0.a)({
                                editor: n,
                                chatInputType: oX.oU.GENERIC_RICH_TEXTAREA,
                                channel: o3,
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
                                    for (let [t, l] of ok.VW.nodes(e, { at: [], match: ok.l5.isText }))
                                        for (let e of t.text.matchAll(af.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        oZ.o.withMergedEntry(e, () =>
                                            ok.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    oJ.b.textToVoid(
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
            })(ap.A.getDraft(t)),
            [S, C] = o.useState(() => o4(I));
        (0, oT.N$)(S);
        let N = o.useRef(S),
            [_, M] = o.useState(null),
            R = o.useCallback(() => {
                let e = o4(I);
                (e !== N.current && ((N.current = e), (0, oR.I)(t, e), C(e)),
                    M(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !ok.ZF.isCollapsed(t)) return null;
                            let [n] = ok.VW.node(e, t.anchor.path);
                            return ok.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(I),
                    ));
            }, [I, t]),
            T = o.useCallback((e) => o7(I, e), [I]),
            L = "" !== S.trim();
        o.useEffect(() => j?.(L), [L, j]);
        let D = o.useRef(t);
        o.useLayoutEffect(() => {
            D.current !== t && ((D.current = t), o7(I, ap.A.getDraft(t)));
        }, [I, t]);
        let O = (0, h.bG)([sM.Ay], () => sM.Ay.isSubmitButtonEnabled),
            [q, G] = o.useState(!1),
            [F, U] = o.useState(!1);
        (o.useEffect(() => {
            r ? U(!1) : (q && U(!0), G(!1));
        }, [r, q]),
            o.useEffect(() => {
                if (!F) return;
                let e = setTimeout(() => U(!1), cu);
                return () => clearTimeout(e);
            }, [F]));
        let {
                drafts: z,
                addFiles: B,
                pasteFiles: K,
                removeDraft: W,
                settled: V,
                takeRefs: X,
            } = (0, nc.FM)({ projectId: t, surface: "chat", onUploadFile: m }),
            Y = Z.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && H(n);
            }),
            Q = Z.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            et = o.useRef(Q);
        o.useEffect(() => {
            let e = et.current;
            ((et.current = Q), A && null != e && null != Q && Q !== e && ok.VW.focus(I));
        }, [Q, A, I]);
        let ei = o.useRef(0),
            [ea, es] = o.useState(0),
            eu = o.useRef(0),
            eo = o.useCallback(() => {
                ((eu.current += 1), es(eu.current));
            }, []),
            ec = o.useCallback(() => es(0), []),
            ed = (0, nr.Rv)();
        ((0, eg.mL)(t, k && !ed, (e) => {
            (T((0, eg.hC)(N.current, e)), A)
                ? (cancelAnimationFrame(ei.current),
                  (ei.current = requestAnimationFrame(() => {
                      (ok.VW.focus(I), (I.selection = o5(I)), I.onChange(), eo());
                  })))
                : eo();
        }),
            o.useEffect(() => () => cancelAnimationFrame(ei.current), []));
        let ef = "" !== S.trim() || z.length > 0 || Y,
            ep = A && ef && V,
            [ev, eb] = o.useState(null);
        o.useEffect(() => {
            if (null == ev) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eb(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ev]);
        let ej = (0, oD.rU)(t),
            [ey, ew] = o.useState(null),
            [ek, eA] = o.useState(0),
            eI = o.useMemo(() => (null != _ && A ? (0, oL.OG)(_, _.length) : null), [_, A]),
            eS = eI?.start ?? null;
        o.useEffect(() => {
            null == eS ? ew(null) : (0, oD.IP)(t);
        }, [eS, t]);
        let eC = eS === ey ? null : eI,
            eN = oq(t, eC?.text ?? null),
            eE = oq(t, S.includes("@") ? "" : null, !1),
            e_ = o.useMemo(() => (null == eC ? [] : (0, oL.l$)(eN, ej, eC.text)), [eC, eN, ej]),
            eP = eC?.text;
        o.useEffect(() => eA(0), [eP]);
        let eR = e_.length > 0,
            eT = Math.min(ek, Math.max(0, e_.length - 1)),
            eL = o.useId(),
            eD = o.useCallback(
                (e) => {
                    let t = e_[e];
                    null != eC &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (oJ.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                oJ.b.insertText(e, `${n} `));
                        })(I, eC.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [e_, eC, I],
            ),
            eO = o.useCallback(() => {
                if (ep) {
                    if (null != s) return void s(e);
                    e();
                }
                function e() {
                    let e = X(),
                        n = Y
                            ? (function (e) {
                                  let t = J(e);
                                  if (null == t || !H(t)) return null;
                                  let n = t.history.present,
                                      l = t.keptStill ?? en(e);
                                  return (
                                      J(e)?.active === !1
                                          ? er(e)
                                          : ee(e, (e) => ({ ...e, history: $, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              { nonce: i, messageKey: a } = (0, eM.Wx)(e, t, r),
                                              s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                          (lH.set(a, s),
                                              (s.job = (function (e) {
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
                                                                  l = nW(e),
                                                                  r = nW(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  nK(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, ns.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, ns.n6)(e, t.id),
                                                  send: (n) => (0, eM.dv)(e, t, [...r, n], { nonce: i }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == s.thumbUrl &&
                                                          (s.thumbUrl = URL.createObjectURL(t)),
                                                          lX(a, {
                                                              status: e,
                                                              thumbUrl: s.thumbUrl,
                                                              retry: () => s.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (lH.delete(a),
                                                              window.setTimeout(() => {
                                                                  (lX(a, null),
                                                                      null != s.thumbUrl &&
                                                                          URL.revokeObjectURL(s.thumbUrl));
                                                              }, 6e4)));
                                                  },
                                              })));
                                      }
                                  );
                              })(t)
                            : null;
                    a((0, oL.wl)(S, eE), e.length > 0 ? e : void 0, n ?? void 0);
                    let l = (function (e, t, n) {
                        let l,
                            r,
                            i = n.split("\n", 1)[0] ?? "";
                        if (null == e || "" === i) return i;
                        null == cr && (cr = document.createElement("canvas").getContext("2d"));
                        let a = cr;
                        if (null == a) return i;
                        let s = getComputedStyle(e);
                        a.font = "" !== s.font ? s.font : `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
                        let u =
                            t > 0
                                ? t
                                : ((l = parseFloat(s.paddingInlineStart)),
                                  (r = parseFloat(s.paddingInlineEnd)),
                                  e.clientWidth - (Number.isNaN(l) ? 0 : l) - (Number.isNaN(r) ? 0 : r));
                        if (u <= 0 || a.measureText(i).width <= u) return i;
                        let o = 0,
                            c = i.length;
                        for (; o < c;) {
                            let e = Math.ceil((o + c) / 2);
                            a.measureText(i.slice(0, e)).width <= u ? (o = e) : (c = e - 1);
                        }
                        let d = i.slice(0, o),
                            f = d.lastIndexOf(" ");
                        return (f > 0 ? d.slice(0, f) : d).trimEnd();
                    })(cc(ez.current), eQ.current, (0, oL.Lj)(S));
                    ("" !== l && eb(l), T(""), ew(null));
                }
            }, [ep, Y, t, S, eE, a, s, X, T]),
            e$ = o.useCallback(
                (e) => {
                    (e.preventDefault(), eO());
                },
                [eO],
            ),
            eq = o.useCallback(() => {
                null != c && !q && (G(!0), c(), A && ok.VW.focus(I));
            }, [c, q, A, I]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = o.useRef(r);
            (o.useEffect(() => {
                i.current = r;
            }),
                o.useEffect(() => {
                    if (!t) return;
                    let e = ct(document.activeElement, l?.current);
                    function r(t) {
                        e = ct(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !ce(n) ||
                            J(n)?.active === !0 ||
                            (P.get(n) ?? E).active ||
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, nl.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!ct(r, a) &&
                                  null ==
                                      r.closest(
                                          'input, textarea, [contenteditable="true"], [aria-expanded="true"][aria-haspopup]',
                                      )
                                : s) && (t.preventDefault(), t.stopPropagation(), i.current()));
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
        })({ active: r && null != c && k, projectId: t, scopeRef: f, onEscape: eq });
        let eG = (r && null != c) || F,
            eF = o.useCallback(
                (e) => {
                    if (eR && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = e_.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eA((eT + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eD(eT));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), ew(eC?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && J(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), el(t));
                        return;
                    }
                    if ("Escape" === e.key && r && null != c && ce(t)) {
                        (e.preventDefault(), e.stopPropagation(), eq());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != g && (e.preventDefault(), g());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eO());
                },
                [eO, g, r, c, eq, eR, e_.length, eT, eD, eC, t],
            ),
            eU = o.useCallback(
                (e) => {
                    A && K(e);
                },
                [A, K],
            );
        (0, oA.Vo)({
            event: tr.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eU(t);
            },
        });
        let ez = o.useRef(null),
            eB = o.useCallback(() => {
                let e = N.current;
                x?.((0, oL.Lj)(e), () => {
                    N.current === e && T("");
                });
            }, [x, T]),
            [eK, eW] = o.useState(0),
            [eH, eV] = o.useState(!1);
        o.useEffect(() => {
            if (0 === S.length) return void eV(!1);
            let e = cc(ez.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eW(t);
            }
            eV(!0);
            let t = setTimeout(() => eV(!1), cs);
            return () => clearTimeout(t);
        }, [S]);
        let eX = o.useMemo(() => ({ "--custom-glow-x": `${eK}px` }), [eK]),
            eY = eH ? ` ${cn.EB}` : "",
            eZ = i
                ? eh.intl.string(em.default.qqlUiW)
                : l
                  ? eh.intl.string(em.default.Z0hyNL)
                  : A
                    ? Y
                        ? eh.intl.string(em.default["6rXxwa"])
                        : b
                          ? eh.intl.string(em.default.VxH5vv)
                          : v
                            ? eh.intl.string(em.default.IevBEw)
                            : eh.intl.string(r ? em.default["0BJa/0"] : em.default.TEeU7z)
                    : eh.intl.string(em.default.zZ9NgM),
            eQ = o.useRef(0),
            eJ = o.useRef(null),
            e0 = o.useCallback((e) => {
                if ((eJ.current?.disconnect(), null == e)) return;
                eQ.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    eQ.current = e.clientWidth;
                });
                (t.observe(e), (eJ.current = t));
            }, []),
            e1 = o.useId(),
            e2 = o.useId(),
            e3 = ev ?? eZ,
            e5 = "" === S && "" !== e3;
        return (0, u.jsxs)("form", {
            onSubmit: e$,
            className: cn.DA,
            children: [
                eR
                    ? (0, u.jsx)(oK, {
                          id: eL,
                          projectId: t,
                          suggestions: e_,
                          selectedIndex: eT,
                          onHover: eA,
                          onSelect: eD,
                      })
                    : null,
                z.length > 0 || Y
                    ? (0, u.jsxs)("div", {
                          className: cn.lN,
                          children: [
                              z.map((e) => (0, u.jsx)(nc.Nl, { draft: e, onRemove: W }, e.localId)),
                              Y ? (0, u.jsx)(oN, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ea > 0
                    ? (0, u.jsx)("span", {
                          className: cn.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(oP, { onDone: ec }, ea),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${cn.wg} ${cn.LP}${eY}`, style: eX, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${cn.wg} ${cn.L3}${eY}`, style: eX, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: cn.VA,
                    ref: ez,
                    children: [
                        (0, u.jsx)(oG.A, {
                            navId: "conjure-composer-attach",
                            disabled: !A,
                            buttonClassName: `${cn.Y0} ${cn.nu}`,
                            iconClassName: cn.Qu,
                            onAddFiles: B,
                            onImport: p,
                            onSendToOtherProjects: null != x ? eB : void 0,
                        }),
                        e5
                            ? (0, u.jsx)("div", {
                                  ref: e0,
                                  className: cn.ar,
                                  "aria-hidden": "true",
                                  children: (0, u.jsx)(ci, { text: e3, typed: null != ev }, k ? "visible" : "hidden"),
                              })
                            : null,
                        (0, u.jsx)(tp.A, { id: e2, children: eh.intl.string(em.default.ldNl9x) }),
                        (0, u.jsx)(af.Fu.Provider, {
                            value: t,
                            children: (0, u.jsx)(ow.A, {
                                editor: I,
                                containerClassName: d()(cn.sq, cl.dv),
                                className: cn.jp,
                                readOnly: !A,
                                canFocus: A,
                                onChange: R,
                                onBlur: () => M(null),
                                onKeyDown: eF,
                                onPaste: eU,
                                renderExtraElement: o6,
                                "aria-labelledby": e2,
                                "aria-describedby": e5 ? e1 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eR,
                                "aria-controls": eR ? eL : void 0,
                                "aria-activedescendant": eR ? ((0, oF.aI)(eT) ?? void 0) : void 0,
                            }),
                        }),
                        e5 ? (0, u.jsx)(tp.A, { id: e1, children: eZ }) : null,
                        (0, u.jsx)("div", {
                            className: cn.Sz,
                            onMouseDown: eG ? co : void 0,
                            children: eG
                                ? (0, u.jsx)(ex.m, {
                                      text: eh.intl.string(em.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("button", {
                                          type: "button",
                                          className: `${cn.Y0} ${cn.$E} ${cn.PG}`,
                                          disabled: q || !r,
                                          onClick: eq,
                                          "aria-label": eh.intl.string(em.default.wiguT0),
                                          children: (0, u.jsx)(av.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != y && null != w
                                  ? (0, u.jsx)(oM.A, {
                                        settings: y.tierSettings,
                                        tiers: y.tiers,
                                        choices: y.choices,
                                        disabled: !A,
                                        onChange: w,
                                        className: `${cn.Y0} ${cn.$E}`,
                                        icon: (0, u.jsx)(oy.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        O
                            ? (0, u.jsx)("div", {
                                  className: cn.fF,
                                  children: (0, u.jsx)(oH.A, { type: "submit", disabled: !ep }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    cs = 1500,
    cu = 1e3;
function co(e) {
    e.preventDefault();
}
function cc(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var cd = n(772461),
    cf = n(825484);
function cm(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(rl.B, {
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
            (0, u.jsxs)(cf.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(b.$, {
                        variant: "primary",
                        onClick: () => (0, cd.kA)(t, l, "once"),
                        text: eh.intl.string(em.default.B05C3K),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cd.kA)(t, l, "always"),
                        text: eh.intl.string(em.default["rGv+om"]),
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "secondary",
                        onClick: () => (0, cd.kA)(t, l, "deny"),
                        text: eh.intl.string(em.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let ch = o.createContext(null);
function cg(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: i = !1,
            continuation: a = !1,
            onContextMenu: s,
        } = e,
        c = o.useContext(ch),
        [f, m] = o.useState(() => sM.Ay.useReducedMotion || (null != l && c?.current.has(l) === !0)),
        h = o.useCallback((e) => {
            e.target === e.currentTarget && m(!0);
        }, []);
    return (0, u.jsx)("li", {
        onContextMenu: s,
        onAnimationEnd: f ? void 0 : h,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: d()(lc.xk, { [lc.g5]: f, [lc.Qo]: i, [lc.q3]: a }),
        children: n,
    });
}
function cp(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function cx(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != cp(e) || r);
}
var cv = n(506774);
let cb = "conjureTipDismissals",
    cj = new Set(),
    cy = new Set(),
    cw = 0;
function ck() {
    let e = cv.w.get(cb);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function cA(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return cj.has(((n = e.id), `${t}:${n}`));
        case "app":
            return ck().app[t]?.includes(e.id) === !0;
        case "forever":
            return ck().forever.includes(e.id);
    }
}
function cI(e, t) {
    if (null == e.dismissal || cA(e, t)) return;
    let n = ck();
    switch (e.dismissal) {
        case "session":
            var l;
            cj.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            cv.w.set(cb, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            cv.w.set(cb, { ...n, forever: [...n.forever, e.id] });
    }
    (cw++, cy.forEach((e) => e()));
}
function cS(e) {
    return (cy.add(e), () => cy.delete(e));
}
let cC = {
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
            if (!t || n || r || i || a || cx(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    cN = new Map(),
    cE = "live_behind";
var c_ = n(880084),
    cP = n(722268);
function cM(e, t, n) {
    let l = o.useMemo(() => iJ(t), [t]),
        { saved: r, superseded: i } = at(e, l, n),
        a = (0, h.bG)(
            [iZ.A],
            () => {
                let t = iZ.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : an({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return o.useMemo(() => (null == l || null == a ? null : { request: l, open: "open" === a }), [l, a]);
}
var cR = n(985751);
function cT(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function cL(e) {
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
function cD(e) {
    return cL(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let cO = [6e4, 9e4, 12e4];
var c$ = n(292771);
function cq(e) {
    let { presentation: t, render: n } = e,
        l = (0, h.bG)([sM.Ay], () => sM.Ay.useReducedMotion),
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
            className: c$.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(c$.qd, e.leaving ? c$.dv : c$.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var cG = n(247171);
function cF(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(cG.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(cG.gutter, cG[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: cG.content, children: i }),
        ],
    });
}
var cU = n(830205);
function cz(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(cF, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: cU.aK,
        children: (0, u.jsxs)("div", {
            className: cU.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: cU.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)("div", {
                          className: cU.X8,
                          children: (0, u.jsx)(ex.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tk.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n1.XSmallIcon,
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
function cB(e) {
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
                        let n = (0, tt.Zu)(await (0, tB.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, tt.PR)(n)),
                            r = (0, tt.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eM.dv)(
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
                (0, eM.dv)(
                    t,
                    eh.intl.formatToPlainString(em.default.tPn7DK, { permissions: (0, tt.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(cz, {
        icon: ua.ShieldIcon,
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
var cK = n(443865),
    cW = n(716502);
function cH(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(cF, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: cW.Nr,
        children: (0, u.jsxs)("section", {
            className: cW.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: cW.X8,
                          children: (0, u.jsx)(ex.m, {
                              text: eh.intl.string(eh.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(tk.K, {
                                  "aria-label": eh.intl.string(eh.t.WAI6xu),
                                  icon: n1.XSmallIcon,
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
function cV(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: cW.DD,
        children: t,
    });
}
function cX(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: cW.rf,
        children: t,
    });
}
function cY(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: cW.o1, children: t });
}
let cZ = {
    ...cC,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(cH, {
            icon: cK.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(cV, { children: eh.intl.string(em.default.OJlbhX) }),
                (0, u.jsx)(cX, { children: eh.intl.string(em.default["3vJBni"]) }),
                (0, u.jsx)(cY, {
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
var cQ = n(95635);
function cJ(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, uO.A)(t, n);
    return (0, u.jsx)(cz, {
        icon: cQ.UploadIcon,
        onDismiss: l,
        children: eh.intl.format(em.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let c0 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && cx(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(cB, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: cp(n),
                copy: (function (e) {
                    if (!cx(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = cp(e);
                    return null != t && null != n && rY.aI(rY.iu(t), rY.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rY.aI(rY.iu(l), rY.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: cE,
        priority: 2,
        resolve: function (e) {
            var t;
            let { turn: n, publish: l, draftHasText: r, idleMs: i } = e;
            return null == n ||
                r ||
                l?.state !== "action_needed" ||
                !l.isUpdate ||
                null != l.disabledReason ||
                i < 12e4 ||
                (null != n.publishCta && uL(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(cE)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(cJ, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    cZ,
];
var c1 = n(817921);
function c2(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, tn.Ay)(e),
                        s = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
                        u = t.at(-1),
                        c = null != u ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null,
                        d = (0, cP.Jm)(e),
                        f = null != d ? Math.max(c ?? 0, d) : null,
                        m = Math.max((0, cR.r)(c, r), (0, cR.r)(f, r)),
                        g = null != (0, iF.pL)(e),
                        p = (0, cP.$p)(e),
                        x = (0, h.bG)(
                            [tZ.A],
                            () => tZ.A.isProjectPublishing(e) || tZ.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, h.bG)(
                            [tZ.A],
                            () => {
                                let t = tZ.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tQ.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, h.yK)(
                            [te.Ay, c_.Ay],
                            () => {
                                if (te.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, tt.Zu)(te.Ay.getIntegrationStatus(e)),
                                    n = c_.Ay.getTurnedOffBotPermissions(e);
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
                                        if ("assistant" !== l.role || cT(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, n4.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!cT(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, n4.BL)(n)) return n;
                                    if (!(0, n4.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != iG(t),
                        A = null == w || cD(w) ? null : w,
                        I = null == w || cL(w) || k ? null : w,
                        S = u?.projectEvent?.type === "remixed" ? u.projectEvent : null,
                        C = cM(e, S, u?.id),
                        N = S?.settings_keys?.length ?? 0,
                        E = (0, h.bG)([iZ.A], () => N > 0 && null == iZ.A.getSettings(e), [N, e]),
                        _ = (0, cd.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, n4.Ji)(t)) || !!(0, n4.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !cD(w)) &&
                            !k &&
                            C?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != c ? Math.max(0, m - c) : 0,
                        quietMs: null != f ? Math.max(0, m - f) : 0,
                        justRemixed: null != S,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = cN.get(`${e}:${n}`);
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
                        isDismissed: (t) => cA(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, cO);
            (o.useSyncExternalStore(cS, () => cw),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && cI(cC, t);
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
                                cN.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => cI(e.tip, t) : void 0 },
                }))
            );
        })(c0, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(cg, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: c1.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(cq, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var c3 = n(52133),
    c5 = n(899434);
function c4(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eh.intl.format(n ? em.default.esEGL5 : em.default["XrN+Bg"], {
                onOpen: () => (0, c5.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var c7 = n(521277);
function c6(e) {
    return (0, h.bG)([te.Ay, sw.A], () => {
        let t = te.Ay.getProject(e);
        return null == t ? "" : (sw.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var c8 = n(951465),
    c9 = n(591836);
function de(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = c6(a),
        c =
            null ==
            (i = (0, h.bG)([te.Ay, e8.A], () => {
                let e = te.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (e8.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, h.cf)([te.Ay, tZ.A, e8.A, e9.A], () => {
            let e = te.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eQ.q7.AUTOMOD) === !0 ||
                    tZ.A.getPublishStatus(a)?.surface === "automod",
                n = e8.A.getGuild(e.guild_id),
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
                        null != c && (0, c5.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(c4, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(dt, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function dt(e) {
    let { projectId: t, notice: n } = e,
        l = (0, c7.Ay)(t, n);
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
                                        className: c9.Z,
                                        onClick: () => (0, c7.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eh.intl.format(em.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, c7.tA)(t, l);
                                null != e && (0, c8.A)(e);
                            },
                        }),
              ],
          });
}
var dn = n(505527),
    dl = n(367790),
    dr = n(354777),
    di = n(491182),
    da = n(74096),
    ds = n(549587),
    du = n(448368),
    dc = n(21299),
    dd = n(538355),
    df = n(715628),
    dm = n(752636),
    dh = n(9842),
    dg = n(589022),
    dp = n(967198),
    dx = n(531685);
let dv = Object.freeze({ x: 0.5, y: 0.5 });
function db(e) {
    return "" !== e.trim();
}
function dj(e) {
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
let dy = "[conjure:selected] ",
    dw = " \u2014 ";
function dk(e) {
    if (!e.startsWith(dy)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(dy.length),
        i = r.indexOf(dw),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var dA = n(863071);
let dI = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function dS(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function dC(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function dN(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = dC(e, t),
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
    if (dS(r) && dS(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && dS(dC(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function dE(e, t) {
    let { streaming: n } = t,
        l = (0, h.bG)([sM.Ay], () => sM.Ay.useReducedMotion),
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
                      for (; i > 0 && dN(t, i);) i--;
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
                                );
                                var s = (function (e, t, n) {
                                    if (n >= e.length) return n;
                                    let l = n;
                                    for (; l > t + 1 && n - l < 12 && dI.has(e.charAt(l - 1));) l--;
                                    return dI.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && dN(t, u);) u++;
                                return u;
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
var d_ = n(624479),
    dP = n(890377),
    dM = n(92446),
    dR = n(957565),
    dT = n(180227);
function dL(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(dT.QE, { [dT.Rn]: t }),
              children: (0, u.jsx)(s3.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          s3.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function dD(e) {
    return dR.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: eh.intl.string(eh.t.JrGD7E), icon: d_.CopyIcon, onClick: () => (0, dR.C)(e) }]
        : [];
}
function dO(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eh.intl.string(em.default.CXtLD2),
                          tooltip: eh.intl.string(em.default.DOb1HM),
                          icon: dP.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eh.intl.string(em.default.urZwpN),
                          icon: n1.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(dL, { groupStart: n, actions: [...r, ...dD(t)] });
}
function d$(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        i =
            null == l
                ? []
                : [{ id: "restore-version", label: eh.intl.string(em.default.H8Jfhu), icon: nb.UndoIcon, onClick: l }],
        a = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: dM.BugIcon, onClick: r }];
    return (0, u.jsx)(dL, { groupStart: n, actions: [...i, ...dD(t), ...a] });
}
var dq = n(767059);
let dG = (0, sI.createChannelRecord)({ id: "conjure-builder", type: tr.rbe.DM }),
    dF = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function dU(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(dT.Yq, { [dT.x1]: t }), children: e });
}
function dz(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let dB = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function dK(e, t, n) {
    let { content: l } = (0, dd.A)(e, dB),
        r =
            o.useMemo(
                () => ((0, af.aW)(e.content) || (0, dA.m)(e.content) ? (0, dr.z2)(op.U, e, dB).content : null),
                [e],
            ) ?? l,
        i = o.useMemo(() => ({ message: e, channel: dG, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(da.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, df.A)(i, r);
}
function dW(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, dc.m)(e, dG, t.usernameProfile, l),
        a = (0, dc.Jo)(t.avatarProfile, l),
        s = (0, h.bG)([dp.A], () => dp.A.getGuildId()),
        c = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = ek.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(dg.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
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
let dH = { formatInline: !0, allowGameMentions: !0 };
function dV(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: i } = (0, dd.A)(n, dH),
        a = o.useMemo(() => {
            let e =
                "" === n.content
                    ? null
                    : (0, af.aW)(n.content) || (0, dA.m)(n.content)
                      ? (0, dr.z2)(op.U, n, dH).content
                      : i;
            return null == l
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: dT.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: dT.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 14,
                                      height: 14,
                                  }),
                                  l,
                              ],
                          }),
                          e,
                      ],
                  });
        }, [n, i, l]),
        { isReplyAuthorBlocked: s, isReplyAuthorIgnored: c } = (0, h.cf)(
            [rf.A],
            () => ({
                isReplyAuthorBlocked: rf.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: rf.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        d = (0, s1.X4)(n),
        f = (0, s1.X4)(t),
        m = dW(n);
    return (0, u.jsx)(du.A, {
        repliedAuthor: d,
        baseAuthor: f,
        baseMessage: t,
        channel: dG,
        referencedMessage: { state: dh.a.LOADED, message: n },
        content: a,
        compact: !1,
        isReplyAuthorBlocked: s,
        isReplyAuthorIgnored: c,
        isReplySpineClickable: null != r,
        showReplySpine: !0,
        renderPopout: m.renderPopout,
        showAvatarPopout: m.showAvatarPopout,
        showUsernamePopout: m.showUsernamePopout,
        onClickAvatar: m.onClickAvatar,
        onClickUsername: m.onClickUsername,
        onClickReply: r,
        onPopoutRequestClose: m.onPopoutRequestClose,
    });
}
function dX(e) {
    let { message: t, author: n } = e,
        l = dW(t);
    return (0, u.jsx)(ds.Ay, {
        message: t,
        channel: dG,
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
function dY(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: i, onQueuedAction: a } = e,
        s = (0, eA.vm)(l),
        c = o.useMemo(() => (0, s1.FT)(s, null), [s]),
        d = o.useMemo(() => dk(t), [t]),
        f = d?.body ?? t,
        m = (0, oL.Qu)(f),
        h = o.useMemo(() => {
            if (null == s) return null;
            let e = (0, sA.Ay)({ channelId: dG.id, content: f, author: s });
            return (0, sk.rh)({ ...e, timestamp: dz(n, e.timestamp), state: tr.cmJ.SENT });
        }, [f, s, n]);
    return null == h
        ? null
        : (0, u.jsx)(
              dZ,
              {
                  message: h,
                  author: c,
                  content: f,
                  selected: d?.label,
                  accessories: r,
                  groupStart: i,
                  onQueuedAction: a,
              },
              m,
          );
}
function dZ(e) {
    let { message: t, author: n, content: l, selected: r, accessories: i, groupStart: a = !0, onQueuedAction: s } = e,
        o = dK(t, l);
    return (0, u.jsx)(di.A, {
        className: dT.yE,
        author: n,
        childrenHeader: a ? (0, u.jsx)(dX, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, u.jsxs)("div", {
                      className: dT.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: dT.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: dT.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: dT.WO, children: o }),
                      ],
                  }),
        childrenAccessories: dU(i, "" !== l),
        childrenButtons: (0, u.jsx)(dO, { content: l, groupStart: a, onQueuedAction: s }),
    });
}
function dQ(e) {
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
        { text: d, revealing: f } = dE(t, { streaming: (0, h.bG)([dx.A], () => s && dx.A.isFocused(), [s]) }),
        m = o.useMemo(() => (0, s1.FT)(null, null), []),
        g = o.useMemo(() => ({ ...m, nick: "Conjuring", colorString: "var(--text-brand)" }), [m]),
        p = r?.userId,
        x = (0, eA.vm)(p),
        v = o.useMemo(() => (null == r ? null : dk(r.content)), [r]),
        b = o.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, sA.Ay)({ channelId: dG.id, content: v?.body ?? r.content, author: x });
            return (0, sk.rh)({ ...e, id: r.id, timestamp: dz(r.createdAt, e.timestamp), state: tr.cmJ.SENT });
        }, [r, v, x]),
        j = o.useMemo(() => (null == r ? void 0 : { channel_id: dG.id, message_id: r.id }), [r]),
        [y] = o.useState(() => (0, sA.Ay)({ channelId: dG.id, content: "", author: dF })),
        w = o.useMemo(
            () =>
                (0, sk.rh)({
                    ...y,
                    timestamp: dz(n, y.timestamp),
                    state: tr.cmJ.SENT,
                    ...(null != j ? { type: tr.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = o.useMemo(() => w.set("content", d), [w, d]),
        A = o.useMemo(
            () => (0, dm.A)({ message: w, channel: dG, author: g, guildId: void 0, isGroupStart: a }),
            [w, g, a],
        ),
        I = dK(k, d, dT.OS);
    return (0, u.jsxs)("div", {
        className: dT.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(di.A, {
                className: dT.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, u.jsx)(dV, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: i }),
                childrenHeader: A,
                childrenMessageContent: I,
                childrenAccessories: dU(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: dT.st, src: dq, alt: "" }) : null,
        ],
    });
}
var dJ = n(981879);
function d0(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, sk.rh)(
                    { ...(0, sA.Ay)({ channelId: dG.id, content: "" }), id: `conjure:${t}`, state: tr.cmJ.SENT },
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
                (l1.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: dG.id,
                    messageId: l.id,
                    users: [dF],
                    emoji: e,
                    reactionType: dn.v6.NORMAL,
                }),
                    l1.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: dG.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: dn.v6.NORMAL,
                    }));
            }
            return (
                t(),
                l1.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    l1.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: dJ.H,
            children: (0, u.jsx)(dl.A, {
                message: l,
                channel: dG,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var d1 = n(442433);
n(775443);
var d2 = n(990779),
    d3 = n(155899);
function d5(e) {
    let { onSelect: t, onClose: n = d1.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, u.jsx)(tj.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(ty.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(ty.Dr, {
                          id: "restore-version",
                          label: eh.intl.string(em.default.H8Jfhu),
                          icon: nb.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(ty.Dr, { id: "view-trace", label: "View Trace", icon: dM.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function d4(e) {
    let t,
        {
            row: n,
            projectId: l,
            replyTo: r,
            onJumpTo: i,
            planVersion: a,
            pickedIdeaIds: s,
            secretRequestAwaiting: o,
            secretRequestStatus: c,
            isNewest: d = !1,
            onPickIdea: f,
            onApprovePlan: m,
            onRestoreVersion: g,
            onCardReply: p,
        } = e,
        x = n.message,
        v =
            null != g
                ? "assistant" !== x.role || null == x.sourceSha
                    ? null
                    : {
                          sha: x.sourceSha,
                          authorName: "",
                          authorEmail: "",
                          authoredAt: new Date(x.created_at).toISOString(),
                          subject: x.content,
                      }
                : null,
        b = null != v && null != g ? () => d7(v, g) : void 0,
        j =
            ((t =
                e$() && "assistant" === x.role && (0, n4.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, h.bG)(
                [d2.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : d2.A.getTimingTraces(l).findLast((e) => {
                                  let { name: n, spans: l } = e;
                                  return "turn" === n && l.find((e) => null == e.parent)?.attrs?.turn_id === t;
                              });
                    return null == e || e.live ? null : e.id;
                },
                [l, t],
            )),
        y =
            null != j
                ? () =>
                      (function (e, t) {
                          for (let n of ((eL = { projectId: e, traceId: t }), [...eT])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, u.jsx)(cg, {
        rowKey: n.key,
        role: "assistant",
        continuation: !n.groupStart,
        onContextMenu:
            null != b || null != y
                ? (e) => {
                      var t, n, l;
                      return (
                          (t = e),
                          (n = b),
                          (l = y),
                          void (0, d1.jA)(t, (e) => (0, u.jsx)(d5, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, u.jsx)(dQ, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(d$, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != i ? () => i(w) : void 0,
            accessories: (0, u.jsx)(ob, {
                projectId: l,
                steps: x.steps,
                content: "",
                proposal: x.proposal,
                planVersion: a,
                interrupted: !0 === x.interrupted,
                hoistedProse: !0,
                hoistedAttachmentsHost: n.attachmentsHost,
                sideReply: n.sideReply,
                sideReplyAcknowledges: x.acknowledges,
                active: n.active,
                ideas: n.active ? void 0 : x.ideas,
                pickedIdeaIds: null == x.ideas ? void 0 : s,
                attachments: x.attachments,
                secretRequest: n.active ? void 0 : x.secretRequest,
                secretRequestId: x.render_id,
                secretRequestAwaiting: o,
                secretRequestStatus: c,
                settingsRequest: n.active ? void 0 : x.settingsRequest,
                settingsAskId: x.id,
                publishCta: n.active ? null : x.publishCta,
                onPickIdea: f,
                onApprovePlan: m,
                restoreProposal: k,
                publishScheduleProposal: x.publishScheduleProposal,
                publishScheduleProposalCurrent: d,
                serverChange: n.active ? void 0 : x.serverChange,
                serverChangeCurrent: d,
                discordAccessRequest: n.active ? void 0 : x.discordAccessRequest,
                discordAccessRequestCurrent: d,
                onCardReply: p,
                onRestoreProposal:
                    null != k && null != g && d
                        ? () =>
                              d7(
                                  {
                                      sha: k.sha,
                                      authorName: "",
                                      authorEmail: "",
                                      authoredAt: k.authored_at,
                                      subject: k.subject,
                                  },
                                  g,
                              )
                        : void 0,
            }),
        }),
    });
}
function d7(e, t) {
    (0, d3.F)({ onConfirm: () => t(e) });
}
var d6 = n(288539),
    d8 = n(677683),
    d9 = n(677690),
    fe = n(159711);
function ft(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, h.bG)([d8.A], () => d8.A.getOutcome(l))),
            (n = (0, h.bG)(
                [rd.A, ek.default, rf.A],
                () => {
                    let e = t?.status === "pinned" ? rd.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, rc.m1)(e, ek.default, rf.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eh.intl.string(em.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(lL, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: fe.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eh.intl.formatToPlainString(em.default.gKe6Lw, { channelName: i ?? "" })
                          : eh.intl.string(em.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(lL, { title: a, children: (0, u.jsx)(fn, { projectId: l }) });
}
function fn(e) {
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
                        [rQ.A, e9.A],
                        () =>
                            null == t
                                ? []
                                : rQ.A.getChannels(t)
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
                    let t = await (0, d9.pk)(d.id, f);
                    (s(!1), t ? (0, d9.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                g = o.useCallback(() => (0, d9.tg)(e, { status: "skipped" }), [e]);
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
        f = (0, rW.A)(n, "voice"),
        m = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: fe.r,
        children: (0, u.jsxs)(rl.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eh.intl.string(em.default["1vVBAw"]),
                }),
                m.length > 0
                    ? (0, u.jsx)(rt.Z, {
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
                    className: fe.o,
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
var fl = n(504972);
function fr(e, t, n) {
    return (0, u.jsx)(d6.A, { userId: e, content: `@${t}` }, n);
}
function fi(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, eA.Y_)(l);
            }, [l]);
            let r = (0, h.bG)([ek.default], () => (null == l ? null : ek.default.getUser(l)), [l]),
                i = (0, ew.tx)(r),
                a = c6(e),
                s =
                    (0, h.bG)([e8.A], () => (null == t.guild_id ? null : e8.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eh.intl.string(em.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, h.bG)([e8.A], () => (null == u ? null : e8.A.getGuild(u)?.name), [u]),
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
        })(t, l, fr),
        i = cM(t, l, n),
        a = (0, h.bG)([ik.A], () => null != ik.A.getCopy(t), [t]);
    if ("voice_channel_pin" === l.type) return (0, u.jsx)(ft, { projectId: t });
    let s =
        "remixed" === l.type
            ? (0, u.jsxs)(rl.B, {
                  gap: 8,
                  children: [
                      (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: r }),
                      (0, u.jsx)("ul", {
                          className: fl.e,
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
                                      className: fl.y,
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
        : (0, u.jsxs)(rl.B, {
              gap: 8,
              children: [s, (0, u.jsx)(og, { projectId: t, kind: "settings", request: i.request, askId: n })],
          });
}
let fa = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: i, ...a } = e,
                s = n.message,
                o =
                    ((t = "user" === n.kind ? s.id : null),
                    lV.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, af.DW)(s.attachments, s.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: s.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(dY, {
                            groupStart: n.groupStart,
                            content: s.content,
                            createdAt: s.created_at,
                            userId: s.user_id,
                            accessories:
                                null != t || null != o || null != s.agentReaction
                                    ? (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              null != t ? (0, u.jsx)(ld, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, u.jsx)(oE, { send: o }) : null,
                                              null != s.agentReaction
                                                  ? (0, u.jsx)(d0, { messageId: s.id, reaction: s.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: ah(l, s, i),
                        }),
                    });
                }
                case "prose":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(dQ, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: s.created_at,
                            accessories:
                                n.hostsAttachments && null != s.attachments
                                    ? (0, u.jsx)(ld, { projectId: l, attachments: s.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(ov, {
                            projectId: l,
                            steps: s.steps,
                            segment: n.segment,
                            active: n.active,
                            closed: n.closed,
                            segmentDurationMs: n.segmentDurationMs,
                            reportsDuration: n.reportsDuration,
                            hostsChecklist: n.hostsChecklist,
                            turnActive: n.turnActive,
                            checklistSuperseded: n.checklistSuperseded,
                            durationMs: null != s.finished_at ? s.finished_at - s.created_at : void 0,
                            todos: s.todos,
                            provisionalTodo: s.provisionalTodo,
                        }),
                    });
                case "publishNotice":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(dQ, {
                            groupStart: n.groupStart,
                            content: null == s.publishNotice ? s.content : "",
                            createdAt: s.created_at,
                            accessories:
                                null == s.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(de, { projectId: l, notice: s.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(dQ, {
                            groupStart: n.groupStart,
                            content: null == s.projectEvent ? s.content : "",
                            createdAt: s.created_at,
                            accessories:
                                null == s.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(fi, { projectId: l, askId: s.id, event: s.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(ov, { projectId: l, interrupted: !0, steps: s.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(cg, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(ov, {
                            projectId: l,
                            steps: fs,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: s.todos,
                            provisionalTodo: s.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(d4, { row: n, projectId: l, ...a });
            }
        },
        function (e, t) {
            return (
                (0, c3.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, c3.A)(e.row, t.row, ["message"]) &&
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
                (0, c3.A)(e.replyTo, t.replyTo) &&
                (0, c3.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    fs = [],
    fu = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    fo = new WeakMap();
function fc(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function fd(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let ff = ["wheel", "touchstart", "pointerdown", "keydown"];
function fm(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, nl.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let fh = o.memo(function (e) {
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
            scrollerRef: g,
            stickToBottomRef: p,
            pinned: x,
            onUnpin: v,
            onPinToBottom: b,
            onScrollToBottom: j,
            handleRef: y,
            onShowsLatestChange: w,
        } = e,
        A = o.useRef(null),
        [I, S] = o.useState(null),
        C = o.useCallback((e) => {
            ((A.current = e), S(e));
        }, []),
        [N, E] = o.useState(null),
        _ = o.useRef(0);
    o.useEffect(() => () => window.clearTimeout(_.current), []);
    let P = o.useCallback((e) => {
            (E(e), window.clearTimeout(_.current), (_.current = window.setTimeout(() => E(null), 1600)));
        }, []),
        M = (0, h.bG)([tZ.A], () => tZ.A.getPublishStatus(t)),
        R = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
        T = o.useMemo(() => {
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
                                        let t = (0, n5.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = fo.get(r);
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
                                (0, n4.ST)(e) ||
                                    r(
                                        { kind: "user", key: e.render_id, message: e, groupStart: !1 },
                                        { actor: "user", authorId: e.user_id, boundary: void 0 },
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
                        let i = !(0, n4.BL)(e),
                            a = ab({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, n5.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, n5.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && fu.test(n.prose.content)) f = !0;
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
                                        turnActive: n7(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = fu.test(e.content ?? "");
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
                    (fo.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return uT(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, M)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = uD.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), uD.set(t, n)), n);
                      })),
                c,
            );
        }, [n, M, c]),
        L = o.useMemo(() => T.map((e) => e.key), [T]),
        [D, O] = o.useState(null),
        $ = (function (e, t, n) {
            if (null == t) return fc(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : fd(e, t.endKey, t.end - 1) + 1,
                i = fd(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), fc(e, i, r));
        })(L, D, x),
        q = o.useRef($),
        G = o.useRef(L),
        F = o.useRef(T),
        U = o.useRef(null),
        z = o.useRef(null),
        B = o.useRef(new Set()),
        K = o.useRef(null),
        W = o.useRef(!1),
        H = o.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = W.current ? fm(A.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    o.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == I) return;
        let t = () => {
            W.current = !1;
        };
        for (let n of ff) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of ff) e.removeEventListener(n, t);
        };
    }, [g, I]);
    let V = o.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = A.current;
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
            U.current = null != a && null != s ? { key: s, offset: a.getBoundingClientRect().top - n } : null;
        }, [g]),
        X = o.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), fc(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), fc(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? fc(e, a, t.end) : null;
            })(G.current, q.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, eM.P6)(t) : null != n && O(n);
        }, [g, p, t]);
    o.useImperativeHandle(
        y,
        () => ({
            handleScroll() {
                (V(),
                    O((e) => {
                        let t = q.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    X());
            },
            recordAnchor: V,
            showLatest(e) {
                if (((W.current = !1), null == q.current.endKey)) {
                    ((z.current = null), O(null), e?.());
                    return;
                }
                ((z.current = e ?? null), O(null));
            },
            snapshot() {
                let e = U.current;
                return null == e ? null : { window: q.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!G.current.includes(n.key)) return !1;
                (v(), (U.current = n));
                let l = q.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = g.current?.getScrollerNode(),
                        t = A.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else O(t);
                return !0;
            },
        }),
        [V, X, v, g],
    );
    let Y = o.useRef(null),
        Z = o.useCallback(
            (e) => {
                var n;
                let l;
                ((Y.current = null), (W.current = !1));
                let r = A.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (v(), O(q.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let i = F.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eM.P6)(t) && (Y.current = e);
                    return;
                }
                (v(),
                    (z.current = () => {
                        (A.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), fc(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [P, v, t],
        );
    o.useEffect(() => {
        let e = Y.current;
        null != e && Z(e);
    }, [T, Z]);
    let Q = o.useCallback(() => {
        null != j ? j() : g.current?.scrollToBottom();
    }, [j, g]);
    o.useLayoutEffect(() => {
        if (null == I) return;
        let e = I.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), p.current)) return void Q();
                    (H(), V());
                }
            });
        return (t.observe(I), () => t.disconnect());
    }, [I, H, V, Q, p]);
    let J = null == $.endKey;
    (o.useLayoutEffect(() => w?.(J), [J, w]),
        o.useLayoutEffect(() => {
            ((q.current = $), (G.current = L), (F.current = T));
        }),
        o.useLayoutEffect(() => {
            let e = g.current?.getScrollerNode(),
                l = A.current,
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
                    })(K, t, n);
            if (null != e && null != l) {
                let t = U.current,
                    n = -1;
                for (let e = T.length - 1; e >= 0; e--)
                    if (B.current.has(T[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? T.slice(n + 1) : [],
                    a = null != R && i.some((e) => "user" === e.kind && e.message.user_id === R),
                    s = W.current && i.some((e) => "user" === e.kind);
                if (r && p.current && null != fm(l)) (v(), O(q.current), (W.current = !0), H());
                else if (a || s) ((W.current = !1), b?.(), O(null), Q());
                else if (p.current) Q();
                else if (W.current) H();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = z.current;
                ((z.current = null), u?.(), V(), X());
            }
            B.current = new Set(L);
        }, [t, n, T, L, $.start, $.end, R, g, Q, p, v, b, H, V, X]));
    let ee = o.useMemo(() => iG(n), [n]),
        et = o.useMemo(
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
        en = (0, h.bG)([iQ.A], () => iQ.A.getQueuedMessages(t), [t]),
        el = o.useMemo(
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
                })(n, en),
            [n, en],
        ),
        er = o.useMemo(
            () =>
                (function (e) {
                    let t = new Map();
                    for (let n of e)
                        "user" !== n.role ||
                            t.has(n.id) ||
                            t.set(n.id, {
                                id: n.id,
                                content: n.content,
                                ...(null != n.user_id ? { userId: n.user_id } : {}),
                                createdAt: n.created_at,
                            });
                    return t;
                })(n),
            [n],
        ),
        ei = n.at(-1),
        ea =
            (ei?.role !== "assistant" || null == ei.awaitingUser || null == ei.secretRequest
                ? null
                : (0, n4.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        es = (0, h.bG)([iZ.A], () => iZ.A.getSettings(t)?.secrets, [t]),
        eu = (0, cd.WT)(t),
        eo = o.useMemo(() => (0, iY.Mv)(n, es), [n, es]);
    if (!(0, n4.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(lc.x7, lc.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: lc.Ub, children: (0, u.jsx)(tg.y, {}) }),
            });
        let e = "unavailable" === l ? em.default.Td4Sf4 : em.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: lc.x7,
            children: (0, u.jsx)(cg, { role: "assistant", children: (0, u.jsx)(dQ, { content: eh.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(ch.Provider, {
        value: B,
        children: (0, u.jsxs)("ol", {
            ref: C,
            className: lc.x7,
            children: [
                T.slice($.start, $.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, u.jsx)(
                            fa,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && N === n.id,
                                currentUserId: "user" === e.kind ? R : void 0,
                            },
                            e.key,
                        );
                    let l = n === ei;
                    return (0, u.jsx)(
                        fa,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Z,
                            planVersion: et.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ea : void 0,
                            secretRequestStatus: eo.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === ee ? s : void 0,
                            onRestoreVersion: f,
                            onCardReply: m,
                        },
                        e.key,
                    );
                }),
                J
                    ? eu.map((e) =>
                          (0, u.jsx)(
                              cg,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(dQ, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(cm, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && J
                    ? (0, u.jsx)(cg, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(dQ, {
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
                J ? (0, u.jsx)(c2, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var fg = n(731084),
    fp = n(336288),
    fx = n(966507),
    fv = n(187447);
function fb(e) {
    let { activity: t, id: n } = e,
        l = (0, n3.j)(),
        { text: r, revealing: i } = dE(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: fv.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(nJ.Ch, {
                ref: a,
                onScroll: f,
                className: fv.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(ox.PT, fv.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: sL.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var fj = n(53659);
function fy(e) {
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
        y = (0, fg.xu)({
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
        w = (0, fx.A)(l),
        A = (0, fg.e5)(y, l, w),
        I = y === fg.kx["0"],
        S = y === em.default.rOmyii,
        [C, N] = o.useState(g ?? A),
        [E, _] = o.useState(S);
    E !== S && _(S);
    let P = (0, n3.j)();
    (r || S || E || (0, fg.E4)(A, C) || (!P && !I)) && C !== A && N(A);
    let M = o.useRef(A);
    (o.useEffect(() => {
        M.current = A;
    }, [A]),
        o.useEffect(() => {
            E || p?.(C);
        }, [C, E, p]));
    let R = o.useRef(null),
        T = o.useRef(C);
    o.useEffect(() => {
        T.current = C;
    }, [C]);
    let L = o.useRef(I),
        D = o.useRef(0);
    (o.useEffect(() => {
        ((L.current = I), !I && (0, fg.E8)(T.current) && N(M.current));
    }, [I]),
        o.useEffect(() => {
            if (!P) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, fg.E8)(T.current) ? D.current + 1 : 0), N((0, fg.Ov)(D.current)))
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
        $ = t?.session ?? null,
        q = O && null != $ && b === $,
        G = o.useCallback(() => {
            O && null != $ && j((e) => (e === $ ? null : $));
        }, [O, $]),
        F = o.useCallback(() => j(null), []);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: F,
        renderPopout: () => (0, u.jsx)(fb, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(ev.D, {
                innerRef: x,
                className: d()(fj.hF, O && fj.Xd),
                "aria-label": eh.intl.string(
                    i
                        ? em.default.qqlUiW
                        : y === em.default.j8tmjK
                          ? em.default.j8tmjK
                          : I
                            ? fg.kx["0"]
                            : em.default["Uuj/gh"],
                ),
                "aria-expanded": q,
                "aria-describedby": q ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: G,
                children: [
                    (0, u.jsx)("span", {
                        className: fj.bl,
                        children: (0, u.jsx)(fp.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: fj.xu,
                        "aria-hidden": !!c || !!I || !!S || void 0,
                        children:
                            P && !S
                                ? (0, u.jsx)(oj.o, {
                                      ref: R,
                                      text: C,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: fj.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: fj.yE,
                                      children: C,
                                  }),
                    }),
                    S && null != l ? (0, u.jsx)(tp.A, { children: (0, fg.FC)(l) }) : null,
                ],
            }),
    });
}
let fw = { second: 1e3, minute: 6e4 };
function fk(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = fw[t];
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
var fA = n(719374);
function fI(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = fk(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: fA.$,
        "data-conjure-turn-timer": !0,
        children: (0, n9.C7)(l),
    });
}
function fS(e) {
    let { startedAt: t } = e,
        n = fk(t, "minute");
    return (0, u.jsx)(tp.A, { role: "timer", children: (0, n9.Us)(n) });
}
var fC = n(885574),
    fN = n(242779),
    fE = n(436804);
function f_(e) {
    return e.toLocaleString();
}
function fP(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: fE.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: fE.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [f_((0, fN.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    f_(n.input_tokens),
                    " in \xb7 ",
                    f_(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${f_(n.cache_creation_input_tokens)} cache write \xb7 ${f_(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function fM(e) {
    let { project: t } = e,
        n = (0, fN.wU)(t.compaction),
        l = (0, fN.wU)(t.classifier),
        r = (0, fN.wU)(t.image),
        i = (0, fN.wV)(t.orchestrator, t.codegen),
        a = (0, fN.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: fE.si,
        role: "dialog",
        "aria-label": eh.intl.string(em.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: fE.Q$,
                children: (0, u.jsxs)("div", {
                    className: fE.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eh.intl.formatToPlainString(em.default.gMuw5d, {
                                mp: f_((0, fN.a7)(t.cost_usd)),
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
            (0, u.jsx)(fP, { label: eh.intl.string(em.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(fP, { label: eh.intl.string(em.default.ANCEo3), usage: n }),
            (0, u.jsx)(fP, { label: eh.intl.string(em.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(fP, { label: eh.intl.string(em.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: fE.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eh.intl.string(em.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, fN.sj)(a) ? "\u2014" : `${Math.round(100 * (0, fN.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function fR(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(fM, { project: t }),
        children: (e) =>
            (0, u.jsx)(ev.D, {
                innerRef: n,
                className: fE.Y$,
                "aria-label": eh.intl.string(em.default.Z96gxQ),
                ...e,
                children: (0, u.jsx)(fC.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var fT = n(990250);
function fL(e) {
    let { projectId: t, queued: n } = e,
        l = (0, h.bG)([ek.default], () => ek.default.getCurrentUser()?.id),
        r = (0, h.bG)([iQ.A], () => !iQ.A.isSaving(t), [t]),
        i = eh.intl.string(em.default.hzgPbZ);
    return (0, u.jsxs)("div", {
        className: fT.nd,
        role: "dialog",
        "aria-label": i,
        "data-testid": "conjure-queued-card",
        children: [
            (0, u.jsxs)("div", {
                className: fT.wx,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/semibold", color: "text-default", children: i }),
                    (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, u.jsx)(nJ.Ch, {
                className: fT.XG,
                children: (0, u.jsx)("ul", {
                    className: fT.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(fD, { content: e.content, steerable: r, onAction: ah(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function fD(e) {
    let { content: t, steerable: n, onAction: l } = e,
        r = o.useId(),
        i = o.useRef(null),
        [a, s] = o.useState(!1),
        [c, d] = o.useState(!1);
    o.useLayoutEffect(() => {
        let e = i.current;
        null == e || a || d(e.scrollHeight > e.clientHeight);
    }, [t, a]);
    let f =
        null == l
            ? null
            : (0, u.jsxs)("div", {
                  className: fT.o1,
                  children: [
                      n
                          ? (0, u.jsx)(ri.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: eh.intl.string(em.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, u.jsx)(ri.Q, {
                          variant: "secondary",
                          textVariant: "body-xs/medium",
                          text: eh.intl.string(em.default.urZwpN),
                          "aria-describedby": r,
                          onClick: () => l("cancel"),
                      }),
                  ],
              });
    return "" === t
        ? (0, u.jsxs)("li", {
              className: fT.AS,
              children: [
                  (0, u.jsx)(k.E, {
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eh.intl.string(em.default["07XimM"]),
                  }),
                  f,
              ],
          })
        : (0, u.jsxs)("li", {
              className: fT.AS,
              children: [
                  (0, u.jsx)(k.E, {
                      id: r,
                      ref: i,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: a ? void 0 : 3,
                      className: fT.Qs,
                      children: t,
                  }),
                  c
                      ? (0, u.jsx)(ri.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: eh.intl.string(a ? em.default.nEMoeN : em.default["W+la29"]),
                            "aria-expanded": a,
                            onClick: () => s((e) => !e),
                        })
                      : null,
                  f,
              ],
          });
}
var fO = n(181585);
function f$(e) {
    let { projectId: t, queued: n, className: l } = e,
        r = o.useRef(null),
        i = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : eh.intl.string(em.default["07XimM"]);
        })(n);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(fL, { projectId: t, queued: n }),
        children: (e) =>
            (0, u.jsxs)(ev.D, {
                innerRef: r,
                className: l,
                "aria-haspopup": "dialog",
                "data-testid": "conjure-queued-pill",
                ...e,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: eh.intl.formatToPlainString(em.default.REnNUn, { count: n.length }),
                    }),
                    null == i || "" === i
                        ? null
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-default",
                              lineClamp: 1,
                              className: fO.V,
                              children: i,
                          }),
                ],
            }),
    });
}
var fq = n(997421);
function fG(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: i,
            recalling: a = !1,
            thinkingActivity: s,
            compacting: c,
            retry: f,
            saving: m,
            projectUsage: g,
            connState: p,
            queued: x,
        } = e,
        v = (0, eq.Zv)(t),
        b = (0, h.bG)([tZ.A], () => tZ.A.getPublishStatus(t)?.publishing === !0, [t]),
        j = (0, h.bG)([tZ.A], () => (0, tQ.fc)(tZ.A.getPublishStatus(t), tZ.A.getPublishAdds(t)), [t]),
        [y, w] = o.useState(null),
        A = o.useCallback(
            (e) =>
                w(
                    (0, fg.E8)(e) || e === eh.intl.string(em.default.mKK6wB) || e === eh.intl.string(em.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        I = null == g ? null : (0, fg.uc)(g),
        S = null != i,
        C = i ?? (n ? l : void 0),
        N = n || r || S || !0 === m;
    return (0, u.jsxs)("div", {
        className: fq.jf,
        children: [
            (0, u.jsxs)("div", {
                className: fq.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    N || a || v || b
                        ? (0, u.jsx)(fy, {
                              activity: s,
                              compacting: c,
                              retry: f,
                              saving: m,
                              restoring: r,
                              remixing: S,
                              recalling: a,
                              controlling: v,
                              publishPending: b && N,
                              publishing: b,
                              publishAdds: j,
                              spoken: y,
                              onSpokenChange: A,
                          })
                        : null,
                    null != C ? (0, u.jsx)(fI, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, u.jsx)(fS, { startedAt: C }) : null,
            0 === x.length ? null : (0, u.jsx)(f$, { projectId: t, queued: x, className: d()(fq.BP, fq.A1) }),
            null == g || null == I
                ? null
                : (0, u.jsxs)("span", {
                      className: fq.BP,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": I.aria,
                              children: I.text,
                          }),
                          (0, u.jsx)(fR, { project: g }),
                      ],
                  }),
            "open" === p
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eh.intl.formatToPlainString(em.default["tCo+ZM"], { status: (0, fg.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: fq.XF,
                      children: (0, fg.Db)(p),
                  }),
        ],
    });
}
var fF = n(698638),
    fU = n(608711);
function fz(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        {
            projectId: d,
            restoreState: f,
            onRestoreVersion: m,
            onImportProject: p,
            escapeScopeRef: x,
            visible: v = !0,
        } = e,
        b = (0, h.bG)([iQ.A], () => iQ.A.getMessages(d), [d]),
        j = (0, h.bG)([eM.Ay], () => eM.Ay.getConnState(d), [d]),
        y = (0, h.bG)([iQ.A], () => iQ.A.getProjectUsage(d), [d]),
        w = (0, h.bG)([iQ.A], () => iQ.A.getThinkingActivity(d), [d]),
        k = (0, h.bG)([iQ.A], () => iQ.A.isCompacting(d), [d]),
        A = (0, h.bG)([iQ.A], () => iQ.A.getModelRetry(d), [d]),
        I = (0, h.bG)([iQ.A], () => iQ.A.isSaving(d), [d]),
        S = (0, h.bG)([iN.A], () => iN.A.getModelSettings(d), [d]),
        C = o.useRef(null),
        N = o.useRef(null),
        E = o.useRef(null),
        _ = o.useRef(null),
        {
            stickToBottomRef: P,
            pinned: M,
            atBottom: R,
            unpin: T,
            pinToBottom: L,
            scrollToBottom: D,
            releasePinHold: O,
            showsLatest: $,
            showsLatestRef: q,
            handleShowsLatestChange: G,
            updatePin: F,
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
                    for (let e of ff) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of ff) t.removeEventListener(e, f);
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
        })(N),
        U = o.useCallback(() => {
            (L(), E.current?.showLatest(D));
        }, [L, D]),
        z = o.useCallback(() => {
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
            (O(), q.current ? e() : E.current?.showLatest(e));
        }, [O, q]),
        B = o.useCallback(() => {
            (F(), E.current?.handleScroll());
            let e = _.current;
            null != e && (e.position = P.current ? null : (E.current?.snapshot() ?? null));
        }, [F, P]),
        K = o.useContext(eH.A) === d;
    o.useLayoutEffect(() => {
        if (!K) return;
        let e = { position: eX.A.getProjectView(d).chatScroll };
        return ((_.current = e), () => (0, eV.g7)(d, { chatScroll: e.position }));
    }, [K, d]);
    let W = o.useRef(!K);
    (o.useLayoutEffect(() => {
        if (W.current || !(0, n4.i_)(b)) return;
        W.current = !0;
        let e = eX.A.getProjectView(d).chatScroll;
        null != e && E.current?.restore(e) !== !0 && null != _.current && (_.current.position = null);
    }, [b, d]),
        o.useLayoutEffect(() => {
            let e = C.current;
            if (null == e) return;
            let t = N.current?.getScrollerNode(),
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
                    r && (P.current ? D() : E.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [D, P]),
        o.useEffect(() => {
            (0, eM.ensureConnection)(d);
        }, [d]),
        (0, ag.E1)(d, (0, n3.j)()));
    let H = (function (e) {
            let t = (0, tn.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, h.bG)([e8.A], () => (null == n ? null : (e8.A.getGuild(n)?.name ?? null))),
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
        })(d),
        V = (function (e) {
            let t = (0, h.bG)([au.A], () => au.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : ao.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = as.A.getSubmitRequestURL();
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
        X =
            ((t = (0, h.bG)([iV.A], () => iV.A.getFailure(d))),
            (n = o.useCallback(() => (0, iX.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eh.intl.format(em.default.Up6Ssw, { reason: t }),
                      retry: { text: eh.intl.string(em.default["ywA+ET"]), onClick: n },
                  }),
        Y = (0, h.bG)([iV.A], () => iV.A.getSetupStartedAt(d), [d]),
        Z = o.useCallback(
            (e, t) => {
                (U(), (0, eM.dv)(d, e, t));
            },
            [U, d],
        ),
        Q = o.useCallback(
            (e, t, n) => {
                (null != n && U(), (n ?? Z)(e, t));
            },
            [U, Z],
        ),
        J = o.useCallback(
            (e) => {
                let t = ik.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !iC &&
                        ((iC = !0),
                        (0, eo.A)({
                            title: eh.intl.string(em.default["5+rrdk"]),
                            subtitle: eh.intl.string(em.default.vroUpo),
                            confirmText: eh.intl.string(em.default.m6iDSK),
                            cancelText: eh.intl.string(eh.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                iC = !1;
                            },
                        }))
                    );
                e();
            },
            [d],
        ),
        ee = o.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lH)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eM.re)(e, l.nonce),
                        (function (e) {
                            let t = lH.get(e);
                            (lH.delete(e), lX(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                iQ.A.isThinking(d)) &&
                (0, eM.fu)(d);
        }, [d]),
        et = o.useCallback(
            (e) => {
                (U(), (0, lZ.RQ)(d, e.implementation_prompt));
            },
            [U, d],
        ),
        en = o.useCallback(
            (e) => {
                (U(), (0, lZ.RQ)(d, e));
            },
            [U, d],
        ),
        [el, er] = (function (e) {
            let [t, n] = o.useState(() => ax(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? ax(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        ei =
            ((l = (0, h.bG)([ik.A], () => ik.A.getCopy(d), [d])),
            (r = (0, h.bG)([ik.A], () => ik.A.getLastSync(d), [d])),
            (i = (0, h.bG)([ik.A], () => ik.A.getUpstreamUpdate(d), [d])),
            (a = o.useCallback(() => {
                (0, ik.N)(d);
            }, [d])),
            o.useMemo(() => {
                if (null != l) {
                    let e = l.sourceName;
                    if (l.updatesPaused)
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
                    if (r?.status === "held")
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
                    if (r?.status === "failed")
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
                    let t = r?.lastUpdatedAtMs ?? (r?.status === "updated" ? r.atMs : null);
                    if (null != t) {
                        let e = iA(t);
                        return {
                            tone: r?.status === "updated" ? "positive" : "neutral",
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
                return null != i
                    ? {
                          tone: "info",
                          title: eh.intl.string(em.default.UEv41P),
                          subtitle: null != i.updatedAtMs ? iA(i.updatedAtMs) : null,
                          action: {
                              label: eh.intl.string(em.default.aE9VFn),
                              prompt: eh.intl.string(em.default.D1ITKf),
                              emphasis: "primary",
                          },
                          onDismiss: a,
                      }
                    : null;
            }, [l, a, r, i])),
        ea = o.useCallback(() => Z(eh.intl.string(em.default["t5CN3+"])), [Z]),
        es = o.useCallback(
            (e, t, n) => {
                (U(), (0, lZ.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [U, d],
        ),
        eu = o.useCallback((e) => (0, iE.X)(d, e), [d]),
        ec = o.useCallback((e) => (0, ns.vX)(d, e), [d]),
        ed = o.useCallback((e) => (0, nc.gn)(d, "chat", Array.from(e), ec), [d, ec]),
        ef = f?.status === "restoring",
        eg = "open" === j && !ef,
        ep = b[b.length - 1],
        ev = ep?.render_id ?? null,
        eb = null != ep && "assistant" === ep.role && null != ep.proposal,
        ej = ep?.role === "assistant" ? (ep.proposal ?? null) : null,
        ey = null != ej ? ep.id : null,
        ew = o.useMemo(() => iG(b), [b]),
        ek = o.useRef(!1),
        eA = o.useRef(null),
        eI = o.useRef(!0);
    (o.useEffect(
        () => (
            (eI.current = !0),
            () => {
                eI.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            eA.current = null;
        }, [d]),
        o.useEffect(() => {
            (eg && null != ew) || (eA.current = null);
        }, [eg, ew]));
    let eS = o.useRef({
        canSend: eg,
        pendingProposalMessageId: ey,
        pendingPlanId: ew,
        lastMessageKey: ev,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eS.current = { canSend: eg, pendingProposalMessageId: ey, pendingPlanId: ew, lastMessageKey: ev, projectId: d };
    }, [eg, ey, ew, ev, d]);
    let eC = o.useCallback(async () => {
            let e = ew ?? ey,
                t = null != e && eA.current?.key === e && eA.current.lastMessageKey === ev;
            if (!ek.current && eg && !t) {
                ek.current = !0;
                try {
                    if ((U(), null != ej && !(await iq(d, ej)))) return;
                    let e = eS.current;
                    if (!eI.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== ey) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eA.current?.key === t && eA.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eA.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lZ.RQ)(d, eh.intl.string(em.default.Zc7gML)));
                } finally {
                    ek.current = !1;
                }
            }
        }, [eg, U, d, ej, ey, ew, ev]),
        [eN, eE] = o.useState(null),
        e_ = o.useMemo(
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
                                    !(0, n4.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, n4.BL)(t) ||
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
                })(b),
            [b],
        ),
        eP = null != e_ && e_.id !== eN ? e_ : null,
        eR = o.useCallback(() => {
            null != eP && eE(eP.id);
        }, [eP]),
        [eT, eL] = o.useState(null),
        eD = (function (e) {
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
        eO = ep?.appBuildRequest != null && (0, n4.BL)(ep) && ep.appBuildRequest.id !== eT ? ep.appBuildRequest : null,
        e$ = eD.request ?? (null == eP ? eO : null),
        eq = null == eD.request ? eP : null,
        eG = null != e$ && e$ === eD.request,
        { close: eF, sent: eU } = eD,
        ez = eD.request?.id,
        eB = o.useCallback(() => {
            eG ? eF() : null != e$ && eL(e$.id);
        }, [e$, eG, eF]),
        eK = o.useCallback(
            (e) => {
                (null != ez && eU(ez),
                    (0, g.P0)({
                        text: eh.intl.formatToPlainString(em.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [ez, eU],
        ),
        eW = (function (e, t) {
            let n = (0, h.bG)([iZ.A], () => iZ.A.getSettings(e), [e]),
                l = i7(),
                r = o.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : al;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, n4.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, iY.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = i6(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: i9(e.id, t, l),
                                              superseded: i8(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = an(i, t);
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
        })(d, b),
        [eY, eZ] = o.useState(null),
        eQ = eq?.id ?? e$?.id,
        eJ = null != eP || null != e$;
    o.useLayoutEffect(() => {
        let e = N.current?.getScrollerNode(),
            t = eY?.firstElementChild;
        if (null == eY || null == e || !(0, nl.vq)(t, HTMLElement) || null == eQ) return;
        function n() {
            P.current && D();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eY.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eY, eQ, N, D, P]);
    let e0 = ac({
            historyLoaded: (0, h.bG)([iQ.A], () => iQ.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, h.bG)([iQ.A], () => iQ.A.isHistoryUnavailable(d), [d]),
            connState: j,
        }),
        e1 = !(0, n4.i_)(b),
        e2 = "loading" === e0 && e1,
        e3 = o.useMemo(() => {
            for (let e = b.length - 1; e >= 0; e--) {
                let t = b[e];
                if ("assistant" === t.role && !(0, n4.BL)(t)) return t;
            }
        }, [b]),
        e5 = null != e3,
        e4 = (0, iF.XY)(d, v, e5, el),
        e7 =
            ((s = (0, h.bG)([iQ.A], () => iQ.A.getMessages(d), [d])),
            (c = (0, h.bG)([iQ.A], () => iQ.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        e6 = null != e3 ? (0, ad.S)(e3) : void 0,
        e9 = eb && eg ? eC : void 0,
        te = o.useCallback(() => {
            let e = eS.current;
            eI.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eA.current?.key !== e.pendingPlanId || eA.current.lastMessageKey !== e.lastMessageKey) &&
                ((eA.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                U(),
                (0, lZ.RQ)(d, eh.intl.string(em.default.EMgIuY)));
        }, [U, d]),
        [tt, tl] = o.useState(null),
        [tr, ti] = o.useState(e5);
    (tr !== e5 && (ti(e5), e5 || tl(null)),
        o.useEffect(() => {
            if (!e5) return;
            let e = N.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? tl(null)
                        : tl(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [e5, e3?.steps, $]));
    let ta = $ ? tt : "bottom",
        ts = o.useMemo(() => {
            var e;
            return null != e3 ? ((e = e3.steps), (0, n5.w)(e) ?? eh.intl.string(em.default.t8skVB)) : "";
        }, [e3]),
        tu = o.useMemo(() => (null != e3 ? ((0, n5.lt)(e3.steps) ?? e3.todos) : void 0), [e3]),
        to = e3?.provisionalTodo,
        tc = null != e3 && n7(e3),
        td = o.useMemo(() => {
            var e;
            return null != e3 ? ((e = e3.steps), a_((0, n5.Jf)(e, !0).tasks)) : void 0;
        }, [e3]);
    return (0, u.jsxs)("section", {
        ref: C,
        "data-conjure-chat": !0,
        className: fU.TE,
        children: [
            eg
                ? (0, u.jsx)(n2.A, {
                      title: eh.intl.string(em.default.gy7byi),
                      description: eh.intl.string(em.default["dkv/WO"]),
                      icons: fF.ir,
                      onDrop: ed,
                  })
                : null,
            (0, u.jsx)(lW, {
                onJumpToActivity: z,
                line: ts,
                placement: e5 && "top" === ta ? "top" : null,
                todos: tu,
                todosLive: tc,
                provisionalTodo: to,
                agents: td,
            }),
            (0, u.jsxs)("div", {
                className: fU.JX,
                children: [
                    (0, u.jsx)(nJ.Ch, {
                        ref: N,
                        onScroll: B,
                        scrollbarGutter: e2 ? "both-edges" : "stable",
                        className: R ? fU.N$ : `${fU.N$} ${fU.hB}`,
                        children: (0, u.jsx)(af.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(fh, {
                                projectId: d,
                                messages: b,
                                emptyState: e0,
                                liveClarificationId: eq?.id,
                                onPickIdea: eg ? et : void 0,
                                onAskForIdeas: eg ? ea : void 0,
                                draftHasText: el,
                                onApprovePlan: eg ? te : void 0,
                                onRestoreVersion: ef || e5 ? void 0 : m,
                                onCardReply: eg ? en : void 0,
                                scrollerRef: N,
                                stickToBottomRef: P,
                                pinned: M,
                                onUnpin: T,
                                onPinToBottom: L,
                                onScrollToBottom: D,
                                handleRef: E,
                                onShowsLatestChange: G,
                            }),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: fU.NJ,
                        children: (0, u.jsx)(fG, {
                            projectId: d,
                            thinking: e5,
                            turnStartedAt: e6,
                            restoring: ef,
                            remixStartedAt: Y,
                            recalling: e2,
                            thinkingActivity: w,
                            compacting: k,
                            retry: A,
                            saving: I,
                            projectUsage: y,
                            connState: j,
                            queued: e7,
                        }),
                    }),
                    null == eq
                        ? null
                        : (0, u.jsx)("div", {
                              ref: eZ,
                              className: fU.B5,
                              children: (0, u.jsx)(
                                  iw,
                                  { projectId: d, clarification: eq, onSubmit: eg ? es : void 0, onDismiss: eR },
                                  eq.id,
                              ),
                          }),
                    null == e$
                        ? null
                        : (0, u.jsx)("div", {
                              ref: eZ,
                              className: fU.B5,
                              children: (0, u.jsx)(
                                  ro,
                                  { projectId: d, request: e$, canSend: eg, onDismiss: eB, onSent: eG ? eK : void 0 },
                                  e$.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: fU.Jx,
                children: [
                    (0, u.jsx)(lW, {
                        onJumpToActivity: z,
                        line: ts,
                        placement: e5 && "bottom" === ta ? "bottom" : null,
                        todos: tu,
                        todosLive: tc,
                        provisionalTodo: to,
                        agents: td,
                    }),
                    (0, u.jsx)(re, { projectId: d }),
                    null == e4 ? null : (0, u.jsx)(iH, { pending: e4 }, e4.publishTurnId),
                    null == X
                        ? null
                        : (0, u.jsx)("div", {
                              className: fU.qB,
                              children: (0, u.jsx)(n0.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: X.message,
                                  action: X.retry,
                              }),
                          }),
                    null == H
                        ? null
                        : (0, u.jsxs)("div", {
                              className: fU.Db,
                              children: [
                                  (0, u.jsx)(n0.w, { type: "warning", role: "status", message: H.message }),
                                  (0, u.jsx)("div", {
                                      className: fU.jU,
                                      children: (0, u.jsx)(ex.m, {
                                          text: eh.intl.string(eh.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(tk.K, {
                                              "aria-label": eh.intl.string(eh.t.WAI6xu),
                                              icon: n1.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: H.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == V
                        ? null
                        : (0, u.jsx)("div", {
                              className: fU.qB,
                              children: (0, u.jsx)(n0.w, {
                                  type: V.blocked ? "critical" : "warning",
                                  role: V.blocked ? "alert" : "status",
                                  message: V.message,
                              }),
                          }),
                    null == eW.ask ? null : (0, u.jsx)(aa, { projectId: d, ask: eW.ask, onDismiss: eW.dismiss }),
                    null == ei || eJ ? null : (0, u.jsx)(iS, { bar: ei, canSend: eg && !e5, onSendPrompt: Z }),
                    (0, u.jsx)(ca, {
                        projectId: d,
                        escapeScopeRef: x,
                        canSend: eg,
                        running: e5,
                        restoring: ef,
                        onSend: Q,
                        confirmBeforeSend: J,
                        onInterrupt: eg ? ee : void 0,
                        onUploadFile: ec,
                        onImport: p,
                        onSendToOtherProjects: eJ ? void 0 : eD.open,
                        onApprove: e9,
                        questionOpen: eJ,
                        secretPending: eW.ask?.form.kind === "keys",
                        modelSettings: S,
                        onModelSettingsChange: eu,
                        onDraftHasTextChange: er,
                        aiPaused: V?.blocked === !0,
                        visible: v,
                    }),
                ],
            }),
        ],
    });
}
var fB = n(283973);
function fK(e) {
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
    return (0, u.jsx)(tw.Q, {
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
                n.e(749354),
                n.e(808375),
                n.e(909915),
                n.e(193696),
            ]).then(n.bind(n, 165539));
            return () => (0, u.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(ne.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: fB.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var fW = n(761508),
    fH = n(209695);
function fV(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fX(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fY(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fZ(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fQ(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fJ(e) {
    return eh.intl.string("preview" === e ? em.default["2yLYlG"] : em.default.eiAi57);
}
let f0 = ["all", "preview", "stable", "web"];
function f1(e) {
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
function f2(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eh.intl.formatToPlainString(em.default["XO/bN4"], {
              p50: fV(e.memory_p50_bytes ?? 0),
              p999: fV(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let f3 = {
    logs: () => em.default.KtPwZU,
    db: () => em.default["7l+DFG"],
    db_preview: () => em.default.FAuffi,
    runtime: () => em.default["Gkl+ab"],
    runtime_preview: () => em.default.ynpJzv,
    bot: () => em.default["5/i0cj"],
    bot_preview: () => em.default.m2jsnw,
};
var f5 = n(911608),
    f4 = n(177427),
    f7 = n(400154);
function f6(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: f7.Mf, children: t });
}
function f8(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: f4.KE,
        children: [
            (0, u.jsx)("div", {
                className: f4.IQ,
                children:
                    "loading" === n
                        ? (0, u.jsx)(tg.y, { type: tg.t.PULSING_ELLIPSIS })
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
                                  children: eh.intl.formatToPlainString(em.default.INVO50, { time: fZ(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(b.$, { variant: "secondary", size: "sm", text: eh.intl.string(em.default.oKEgiu), onClick: l }),
        ],
    });
}
function f9(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function me(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: f4.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: f4.Gf, children: t }),
            n,
        ],
    });
}
function mt(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: f4.N8,
        children: [
            (0, u.jsxs)("div", {
                className: f4.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: f4.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: f4.kS,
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
function mn(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: f4.N8,
        children: [
            (0, u.jsxs)("div", {
                className: f4.x7,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, u.jsx)(f5.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? f4.dh : void 0,
            }),
        ],
    });
}
function ml(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(mt, {
            label: eh.intl.string(em.default.SXP7pD),
            value: eh.intl.string(em.default.E5hKVi),
            hint: f1(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(mt, {
            label: eh.intl.string(em.default.SXP7pD),
            value: "\u2014",
            hint: eh.intl.string(em.default.AGvoMJ),
        });
    let l = f2(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mt, { label: eh.intl.string(em.default["H/X+FI"]), value: fX(n.cpu_ms) }),
            null != l ? (0, u.jsx)(mt, { label: eh.intl.string(em.default.lmFmMO), value: l }) : null,
        ],
    });
}
function mr(e) {
    let { analytics: t } = e,
        n = eh.intl.string(em.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(me, { title: n, children: (0, u.jsx)(f9, { children: f1(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? f3[t] : null) ? eh.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(me, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(f9, { children: eh.intl.string(em.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          mt,
                          {
                              label: n,
                              value: eh.intl.formatToPlainString(em.default["w/2voO"], { cpu: fX(t.cpu_ms) }),
                              hint: f2(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function mi(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(me, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(f9, { children: eh.intl.string(em.default.umcjif) }),
        })
    );
}
function ma(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(mt, {
                      label: eh.intl.formatToPlainString(em.default["01ZMS4"], { env: fJ(n) }),
                      value: ((t = l.connected), eh.intl.string(t ? em.default.Wv025I : em.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(mt, {
                      label: eh.intl.string(em.default["z1dh+F"]),
                      value: fY(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fZ(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(mt, { label: eh.intl.string(em.default.Iz5GnJ), value: fY(l.guild_count) }),
                  (0, u.jsx)(mt, {
                      label: eh.intl.string(em.default["7UqtNv"]),
                      value: fY(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eh.intl.formatToPlainString(em.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fZ(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default["x3+JXJ"]),
                            value: fY(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(mt, { label: fJ(n), value: eh.intl.string(em.default.lTHQss) });
}
function ms(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(mt, {
        label: fJ(t),
        value: eh.intl.formatToPlainString(em.default["Xq+wHT"], {
            requests: fY(n.requests),
            failures: fY(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eh.intl.formatToPlainString(em.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fZ(n.last_failure.at),
                  })
                : eh.intl.formatToPlainString(em.default["7KlGT6"], { time: fZ(n.since) }),
    });
}
function mu(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(mt, {
                label: eh.intl.formatToPlainString(em.default["92gVTm"], { env: fJ(t) }),
                value: fY(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    mt,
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
                                  ? eh.intl.formatToPlainString(em.default.wxAWNv, { time: fZ(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function mo(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(mt, {
        label: fJ(t),
        value: eh.intl.formatToPlainString(em.default.suAOj9, { calls: fY(n.calls), errors: fY(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function mc(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(me, {
            title: t,
            children: (0, u.jsx)(f9, { children: eh.intl.string(em.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(me, {
        title: t,
        children: [
            (0, u.jsx)(mt, {
                label: eh.intl.string(em.default.xtD4Zp),
                value: fY(n.requests),
                hint: eh.intl.formatToPlainString(em.default["7KlGT6"], { time: fZ(n.since) }),
            }),
            (0, u.jsx)(mt, { label: eh.intl.string(em.default.gfRhR3), value: fY(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(mn, {
                              label: eh.intl.string(em.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fX,
                          }),
                          (0, u.jsx)(mt, {
                              label: eh.intl.string(em.default.mSKImM),
                              value: fX(n.cpu_ms_total / n.requests),
                              hint: eh.intl.formatToPlainString(em.default.JqMU05, {
                                  total: fX(n.cpu_ms_total),
                                  wall: fX(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(mt, {
                      label: eh.intl.string(em.default.LEJ5r3),
                      value: eh.intl.string(em.default["2Ekb2b"]),
                      hint: eh.intl.string(em.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(mt, { label: eh.intl.string(em.default.xvmL1D), value: fX(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(mt, {
                      label: eh.intl.string(em.default["4sQYwH"]),
                      value: fY(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(mt, {
                label: eh.intl.string(em.default.bQenOy),
                value: fY(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eh.intl.formatToPlainString(em.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(mt, { label: eh.intl.string(em.default.xgpn4Y), value: fQ(n.build) }) : null,
        ],
    });
}
function md(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eh.intl.string(em.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fJ("preview"), metrics: l },
                  { key: "stable", label: fJ("stable"), metrics: n },
              ];
    return (0, u.jsx)(me, {
        title: eh.intl.string(em.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(mt, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(mt, {
                                  label: eh.intl.formatToPlainString(em.default.u7kJJ4, { env: n }),
                                  value: fV(l.r2_bytes),
                                  hint: eh.intl.formatToPlainString(
                                      l.r2_truncated ? em.default.lH0oQw : em.default.m9h02S,
                                      { count: fY(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(mn, {
                                        label: eh.intl.formatToPlainString(em.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: fV,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mf(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(f6, {
        children: [
            (0, u.jsx)(f8, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(mc, {
                              title: eh.intl.string(em.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(mc, {
                              title: eh.intl.string(em.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(md, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(mi, {
                                    title: eh.intl.string(em.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(ma, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(mi, {
                                    title: eh.intl.string(em.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(ms, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(mi, {
                                    title: eh.intl.string(em.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mu, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(mi, {
                                    title: eh.intl.string(em.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(mo, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(mr, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(me, {
                              title: eh.intl.string(em.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(mt, {
                                      label: fJ("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fQ(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(mt, {
                                      label: fJ("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? fQ(t.deployments.stable_build)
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
var mm = n(207438),
    mh = n(683438),
    mg = n(564218),
    mp = n(488412),
    mx = n(667931);
function mv(e, t) {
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
var mb = n(36986),
    mj = n(311540),
    my = n(747653),
    mw = n(279293);
function mk(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var mA = n(296032),
    mI = n(872892);
let mS = { running: mI.Vf, ok: mI.mo, error: mI.Sr };
function mC(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${mI.Om} ${mS[t]}`, role: "img", "aria-label": mp.Pv[t] });
}
function mN(e, t) {
    (0, nr.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function mE(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(ev.D, {
        className: mI.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: mI.sU,
                children: [
                    (0, u.jsx)(mC, { status: (0, mx.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: mI._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, mp.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, mp.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function m_(e) {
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
            (0, mg.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tw.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tj.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eh.intl.string(em.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ty.rX, {
                    children: (0, u.jsx)(ty.Dr, {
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
            return (0, u.jsx)(tk.K, {
                ...e,
                buttonRef: l,
                icon: sJ.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function mP(e) {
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
            ((t = (0, h.yK)([d2.A], () => d2.A.getTimingTraces(f), [f])),
            (l = (0, h.yK)(
                [te.Ay],
                () => {
                    let e = te.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, h.bG)([my.A], () => my.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, mw.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => mv(t, m), [t, m])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        mv(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(mk(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(mk(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, mj.J)(mb.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return p.isEmpty
        ? (0, u.jsxs)("div", {
              className: mI.Ie,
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
              ],
          })
        : (0, u.jsxs)("div", {
              className: mI.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: mI.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: mI.fH,
                              children: (0, u.jsx)(mh.I, {
                                  query: m,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: eh.intl.string(em.default.zNEBix),
                                  "aria-label": eh.intl.string(em.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(m_, { projectId: f, traces: p.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(nJ.Ch, {
                      className: mI.XG,
                      children: [
                          (0, u.jsx)(mA.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eh.intl.string(em.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: mI.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(mE, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, nr.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            mN(e, t.trace.id);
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
var mM = n(678708),
    mR = n(414499),
    mT = n(714800),
    mL = n(81466),
    mD = n(424383),
    mO = n(816943),
    m$ = n(268791),
    mq = n(514042),
    mG = n(872351),
    mF = n(708988),
    mU = n(417270);
let mz = "Restart Agent",
    mB = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function mK(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function mW(e, t) {
    return { label: e, value: null != t && "" !== t ? fZ(t) : "Unknown", icon: "calendar" };
}
function mH(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function mV(e, t, n, l) {
    let [r, i] = mB[n.status];
    return { label: e, value: `${mH(n.bytes)} of ${mH(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function mX(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fZ(e.at);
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
let mY = { main: "Main vs Remote", wip: "WIP vs Remote" };
function mZ(e) {
    let t = `container ${mK(e.local)} \xb7 remote ${mK(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: mY[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fY(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fY(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fY(n)} Ahead, ${fY(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let mQ = ["main", "wip"],
    mJ = {
        checkout: mM.FolderIcon,
        edit: rS.PencilIcon,
        remote: mR.CloudIcon,
        commits: mT.ListNumberedIcon,
        calendar: mL.CalendarIcon,
        save: mD.SaveIcon,
        objects: u9.ServerIcon,
        download: mO.CloudDownloadIcon,
        size: m$.SpeedometerIcon,
        file: mq.FileIcon,
    },
    m0 = {
        ok: [oo.CircleCheckIcon, nk.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [li.WarningIcon, nk.A.colors.ICON_FEEDBACK_WARNING],
        error: [oS.CircleXIcon, nk.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [mG.ArrowSmallUpIcon, nk.A.colors.ICON_MUTED],
        behind: [mF.ArrowSmallDownIcon, nk.A.colors.ICON_MUTED],
    };
function m1(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, h.bG)([d2.A], () => d2.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, mm.DK)(t), [t]),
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
                    `Updated ${fZ(r)}`,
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
    return (0, u.jsxs)(me, {
        title: eh.intl.string(em.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: f7.Lj,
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
                    if (!e.running || null != e.localError) return [mX(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            mX(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fY(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = mQ.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(mZ))
                        : l.push(
                              { label: "Main", value: mK(e.heads.main), icon: "remote" },
                              { label: "WIP", value: mK(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fY(e.commits) : "Unknown", icon: "commits" },
                            mW("Oldest Commit", e.oldest),
                            mW("Newest Commit", e.newest),
                            mX(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fY(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fY(t.loose)} loose (${fV(t.looseBytes)}) \xb7 ${fY(t.packed)} packed in ${n} (${fV(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fY(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fY(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                mV(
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
                                  mV("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = mJ[r],
                        [s, o] = null != i ? m0[i] : [null, void 0];
                    return (0, u.jsx)(
                        mt,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: nk.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function m2(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, h.bG)([d2.A], () => d2.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, mm.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = d2.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, mm.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                l1.h.dispatch({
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
            let s = o.useCallback(() => (0, mm.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: mz,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, eo.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: f7.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: f7.nM,
                children: [
                    (0, u.jsx)(rr.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(b.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: mU.RetryIcon,
                        text: mz,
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
                            return `Restarted \xb7 new instance since ${fZ(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fZ(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function m3(e, t) {
    return (0, u.jsx)(mt, {
        label: e,
        value: eh.intl.formatToPlainString(em.default.yHJxuP, { count: fY((0, fN.aM)(t)) }),
        hint: eh.intl.formatToPlainString(em.default.yxj1Va, {
            input: fY(t.input_tokens),
            output: fY(t.output_tokens),
            cacheRead: fY(t.cache_read_input_tokens),
        }),
    });
}
function m5(e) {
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
            handleForceCompaction: S,
            handleForceCompactionOverride: C,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: P,
            contextCeiling: M,
        } = ((t = (0, h.bG)([d2.A], () => d2.A.getLastTurnUsage(m), [m])),
        (n = (0, h.bG)([d2.A], () => d2.A.getLastCompaction(m), [m])),
        (l = (0, h.bG)([d2.A], () => d2.A.getLastCompactionDecline(m), [m])),
        (r = (0, h.bG)([d2.A], () => d2.A.getForceCompactionState(m), [m])),
        (i = (0, h.bG)([d2.A], () => d2.A.getSandboxRestartState(m), [m])),
        (a = (0, h.bG)([iQ.A], () => iQ.A.isThinking(m), [m])),
        (s = o.useCallback(() => (0, mm.Lj)(m), [m])),
        (c = o.useCallback(() => (0, mm.Lj)(m, !0), [m])),
        (d = o.useCallback(() => (0, mm.bq)(m), [m])),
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
        className: f7.Mf,
        children: [
            (0, u.jsx)(f8, { generatedAt: g?.generated_at ?? null, fetchState: p, onRefresh: x }),
            (0, u.jsx)(me, {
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
                                  (0, u.jsx)(mt, {
                                      label: eh.intl.string(em.default["9nqym2"]),
                                      value: fY((0, fN.a7)(E.cost_usd)),
                                      hint: eh.intl.formatToPlainString(em.default.NCdUIh, { count: fY(E.turns) }),
                                  }),
                                  m3(eh.intl.string(em.default.xtxP0e), E.orchestrator),
                                  m3(eh.intl.string(em.default["9Sj3SX"]), E.codegen),
                                  m3(eh.intl.string(em.default.ANCEo3), (0, fN.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(mt, {
                                          label: eh.intl.string(em.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fY(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(me, {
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
                                  m3(eh.intl.string(em.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(mt, {
                                      label: eh.intl.string(em.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, fN.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(me, {
                title: eh.intl.string(em.default.NbRk9a),
                children: [
                    null != j && null != M
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(mn, {
                                      label: eh.intl.string(em.default.Kw5wiQ),
                                      used: j.tokensAfter,
                                      max: M,
                                      formatValue: fY,
                                  }),
                                  (0, u.jsx)(mt, {
                                      label: eh.intl.string(em.default.mRbSns),
                                      value: `${fY(j.tokensBefore)} \u{2192} ${fY(j.tokensAfter)}`,
                                      hint: eh.intl.formatToPlainString(em.default.Vq3skS, {
                                          count: fY(j.retainedMessages),
                                          time: fZ(j.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != M
                                      ? eh.intl.formatToPlainString(em.default.GMLCNv, { ceiling: fY(M) })
                                      : eh.intl.string(em.default.s0U5Fv),
                          }),
                    null != y &&
                        (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default["4BX5KK"]),
                            value: `${fY(y.projected)} / ${fY(y.threshold)}`,
                            critical: !0,
                            hint: eh.intl.formatToPlainString(em.default["6ngCax"], { time: fZ(y.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: f7.Lj,
                        children: [
                            (0, u.jsx)(b.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eh.intl.string(em.default["1EiJeb"]),
                                disabled: "pending" === w,
                                onClick: S,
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
                                    let t = fZ(e.observedAt);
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
                                            onClick: C,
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
                        className: f7.Lj,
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
                                    let t = fZ(e.observedAt);
                                    return eh.intl.formatToPlainString(
                                        "restarted" === e.outcome ? em.default["76mfqO"] : em.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, u.jsx)(m2, { projectId: m }),
                ],
            }),
            (0, u.jsx)(m1, { projectId: m }),
            (null != P || g?.analytics != null) &&
                (0, u.jsxs)(me, {
                    title: eh.intl.string(em.default.EsSzCS),
                    children: [
                        null != P &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(mt, {
                                        label: eh.intl.string(em.default.CLXHAs),
                                        value: fZ(P.instance_since),
                                        hint: eh.intl.string(em.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(mt, {
                                        label: eh.intl.string(em.default["8V8e1Z"]),
                                        value: fY(P.sockets),
                                    }),
                                    (0, u.jsx)(mt, {
                                        label: eh.intl.string(em.default["4pBzYW"]),
                                        value: P.turn_inflight
                                            ? eh.intl.string(em.default.Wv025I)
                                            : eh.intl.string(em.default["7/lsFY"]),
                                    }),
                                    P.queued_messages > 0 &&
                                        (0, u.jsx)(mt, {
                                            label: eh.intl.string(em.default["3oUYnv"]),
                                            value: fY(P.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, u.jsx)(ml, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(me, {
                    title: eh.intl.string(em.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default.IlDBN3),
                            value: fY(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default["ZdzKR+"]),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: fY(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default.cIhN2W),
                            value: eh.intl.formatToPlainString(em.default.yHJxuP, {
                                count: fY(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(mt, {
                            label: eh.intl.string(em.default["+fOn/q"]),
                            value: fY(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(mt, { label: eh.intl.string(em.default.kIHga0), value: fY(_.max_build_attempts) }),
                        (0, u.jsx)(mt, { label: eh.intl.string(em.default.Iw03yW), value: fY(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var m4 = n(237528),
    m7 = n(629584),
    m6 = n(697361),
    m8 = n(531893);
function m9(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: m8.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eh.intl.string(em.default.h1SE6R),
              }),
          });
}
function he(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: m8.qf,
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
              className: m8.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function ht(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: m8.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eh.intl.string(em.default.V7Ri8H),
              }),
          })
        : null;
}
var hn = n(109079);
let hl = o.memo(function (e) {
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
        className: hn.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: hn.Mt,
                selectable: !0,
                children: (0, m6.R)(n.ts) ?? n.ts,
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
                className: hn.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: hn.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: hn.Cq, children: (0, u.jsx)(m4.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: hn.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(m4.v, {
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
                                      className: hn.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eh.intl.string(em.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(le.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(lt.ChevronSmallRightIcon, {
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
                                          className: hn.dF,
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
function hr(e) {
    let { projectId: t } = e,
        n = (0, h.bG)([fH.A], () => fH.A.getLogs(t), [t]),
        l = (0, h.bG)([fH.A], () => fH.A.getHistoryState(t, "logs")),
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
                f0.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fJ(e);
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
        className: hn.$F,
        children: [
            (0, u.jsxs)("div", {
                className: hn.y4,
                children: [
                    (0, u.jsx)(m7.I, {
                        look: "pill",
                        "aria-label": eh.intl.string(em.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: hn.KT,
                        children: (0, u.jsx)(mh.I, {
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
            n.length > 0 && (0, u.jsx)(m9, { state: l }),
            (0, u.jsxs)(nJ.Ch, {
                ref: d,
                onScroll: m,
                overflow: "auto",
                className: hn.sx,
                children: [
                    (0, u.jsx)(ht, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(he, {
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
                          : c.map((e) => (0, u.jsx)(hl, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var hi = n(592465);
function ha(e) {
    let { projectId: t, onClose: n } = e,
        l = e$(),
        [r, i] = o.useState(() => (l && eL?.projectId === t ? "trace" : "logs")),
        a = (0, h.bG)([d2.A], () => d2.A.getStatus(t), [t]),
        s = (0, h.bG)([d2.A], () => d2.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, mm.R7)(t), (0, mm.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, eM.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eL || eL.projectId !== e) return null;
            let { traceId: t } = eL;
            return ((eL = null), t);
        })(t);
        return null != e && (mN(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        eD(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, dR.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: d2.A.getStatus(t),
                        last_turn_usage: d2.A.getLastTurnUsage(t),
                        last_compaction: d2.A.getLastCompaction(t),
                        last_compaction_decline: d2.A.getLastCompactionDecline(t),
                        timing_traces: d2.A.getTimingTraces(t),
                        logs: fH.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, g.P0)({ text: eh.intl.string(em.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        m = eh.intl.string(em.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: hi.nd,
        "aria-label": m,
        children: [
            (0, u.jsxs)(ne.Ay, {
                "aria-label": m,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(ne.Ay.Icon, {
                            icon: d_.CopyIcon,
                            tooltip: eh.intl.string(em.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(ne.Ay.Icon, {
                            icon: n1.XSmallIcon,
                            tooltip: eh.intl.string(eh.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(ne.Ay.ChannelIcon, { icon: dM.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(ne.Ay.Title, { children: m }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: hi.rf,
                children: [
                    (0, u.jsxs)(fW.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eh.intl.string(em.default.RvvWIh),
                        className: hi.vR,
                        children: [
                            (0, u.jsx)(fW.V.Item, { id: "logs", children: eh.intl.string(em.default["+VRYCm"]) }),
                            (0, u.jsx)(fW.V.Item, { id: "worker", children: eh.intl.string(em.default["50D0FZ"]) }),
                            (0, u.jsx)(fW.V.Item, { id: "agent", children: eh.intl.string(em.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(fW.V.Item, { id: "trace", children: eh.intl.string(em.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(hr, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(mf, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(mP, { projectId: t })
                            : (0, u.jsx)(m5, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var hs = n(365912),
    hu = n(873715);
n(884868);
let ho = Object.freeze({ x: -1, y: -1 });
function hc(e) {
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
var hd = n(192888);
function hf(e, t) {
    return (0, hd.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(hc, () => ({ status: "failed" }));
}
var hm = n(108308);
function hh(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function hg(e) {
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
function hp(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        a = null != n && n === l ? t : null,
        { active: s } = O(a),
        c = (0, eq.Zv)(a),
        d = (0, nr.Rv)(),
        [f, m] = o.useState(null),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(!1),
        [b, j] = o.useState(null),
        [y, w] = o.useState(!1),
        A = o.useRef(null),
        I = o.useRef(null),
        S = o.useRef(null),
        [C, N] = o.useState(null),
        [E, _] = o.useState(!1),
        [P, M] = o.useState(null),
        [R, T] = o.useState(null),
        D = o.useRef(!1),
        [$, q] = o.useState(!1),
        G = (0, h.bG)([na.A], () => na.A.hasLayers()),
        F = s && !c && !d && !G;
    null == P || (F && P.projectId === a) || M(null);
    let U = P?.projectId ?? null;
    o.useEffect(() => {
        if (null != U) return () => (0, lZ.xJ)(U, "design");
    }, [U]);
    let z = ng(r, F);
    o.useEffect(() => {
        if (!F || null == a) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (p(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, hu.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    p(!1);
                    let n = "completed" === t.status ? hg(t.response) : null;
                    null == n ? v(!0) : m(n);
                },
                () => {
                    e && (p(!1), v(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [F, r, a]);
    let B = o.useRef(null);
    (o.useEffect(() => {
        if (!F || null == z || null == a) return;
        if (null == f) {
            B.current = z;
            return;
        }
        if (nh(B.current, z)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((B.current = z),
                (0, hu.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !V.current) return;
                    let t = hg(e.response);
                    null != t && m(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [F, z, f, a, r]),
        o.useEffect(() => {
            if (!F)
                return () => {
                    (j(null), M(null), m(null));
                };
        }, [F]));
    let K = o.useRef(null),
        W = o.useRef(null),
        H = o.useRef(!1),
        V = o.useRef(!1);
    o.useEffect(() => {
        ((V.current = F), F || ((K.current = null), (W.current = null), (S.current = null), w(!1)));
    }, [F]);
    let X = o.useCallback(
            function e() {
                if (H.current) return;
                let t = K.current;
                if (null == t) return;
                K.current = null;
                let n = r();
                null != n &&
                    ((H.current = !0),
                    hf(n, t).then((t) => {
                        if (((H.current = !1), V.current)) {
                            if ("picked" !== t.status || hj(t.target, et.current.rect, et.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? j(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = dj(t.target);
                                (N((t) => (hb(t, e) ? t : e)),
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
            (T({ at: P.at, label: P.label, draft: P.draft, instant: e }), q(e), M(null));
        }, [P]);
    (o.useEffect(() => {
        if (!$) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => q(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [$]),
        o.useEffect(() => {
            if (null == R) return;
            let e = setTimeout(() => T(null), hx);
            return () => clearTimeout(e);
        }, [R]));
    let Z = null == f || null == z || f.viewport.width < 1 ? 1 : z.width / f.viewport.width,
        Q = null != f || x,
        ee = o.useMemo(() => f?.elements ?? [], [f]),
        et = o.useRef({ rect: null, scale: 1 });
    o.useLayoutEffect(() => {
        et.current = { rect: z, scale: Z };
    }, [z, Z]);
    let en = o.useCallback(
            (e, t, n) => {
                null != a &&
                    ((0, lZ.xJ)(a, "design"),
                    (D.current = !1),
                    M({ projectId: a, target: e, anchor: t, draft: "", at: n, label: dj(e) }));
            },
            [a],
        ),
        er = o.useCallback((e, t) => ({ x: (e.clientX - t.left) / Z, y: (e.clientY - t.top) / Z }), [Z]),
        ei = o.useCallback(() => {
            let e = S.current;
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
                if (((S.current = { x: e.clientX, y: e.clientY }), ei(), w(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > hv || Math.abs(e.clientY - P.at.y) > hv) && (D.current = !0);
                    return;
                }
                if (!Q) return void j(null);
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
                        n = null != e && hj(e, z, Z) ? null : e;
                    if (null != n) {
                        let e = dj(n);
                        N((t) => (hb(t, e) ? t : e));
                    }
                    j((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = W.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((W.current = n), (K.current = n), X());
            },
            [z, Z, Q, er, E, ee, P, ei, X],
        ),
        es = F && (y || P?.target.marker != null);
    o.useEffect(() => {
        if (es)
            return () => {
                let e = r();
                null != e && hf(e, ho);
            };
    }, [es, r]);
    let eu = o.useCallback(() => {
        (w(!1), j(null), (W.current = null), (K.current = null));
    }, []);
    o.useEffect(() => {
        if (!F || !y || !Q || E || null != P) return;
        let e = S.current,
            { rect: t, scale: n } = et.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((W.current = l), (K.current = l), X());
    }, [F, y, Q, E, P, X]);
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
                            ? dv
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(b, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [b, z, er, P, en, Y],
        ),
        ec = o.useCallback(() => {
            null != a && (j(null), J(a)?.active === !0 ? el(a) : L(a));
        }, [a]),
        ed = o.useCallback(() => {
            null != a && (null != P ? Y() : ec());
        }, [a, P, Y, ec]),
        ef = o.useRef(ed),
        eg = o.useRef(a),
        ep = o.useRef(ec);
    o.useLayoutEffect(() => {
        ((ef.current = ed), (eg.current = a), (ep.current = ec));
    });
    let ex = o.useRef(null);
    o.useEffect(() => {
        if (F)
            return (
                ni.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        ni.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ef.current());
        }
        function t(e) {
            let t = e.target;
            !(0, nl.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, hs.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == eg.current || J(eg.current)?.active !== !0) && ep.current());
        }
    }, [F, i]);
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
                    en(b, dv, { x: (z?.left ?? 0) + b.rect.x * Z, y: (z?.top ?? 0) + b.rect.y * Z }));
            },
            [a, P, ee, b, en, ed, z, Z],
        ),
        eb = o.useCallback(
            (e) => {
                null == a ||
                    null == P ||
                    ((db(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eM.dv)(
                            a,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = dj(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${dy}${a}${dw}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        Y(),
                        j(null)));
            },
            [a, P, Y],
        ),
        ej = o.useCallback((e) => (null == a ? Promise.reject(Error("no project")) : (0, ns.vX)(a, e)), [a]),
        ey = s
            ? g
                ? eh.intl.string(em.default["Eb/YV9"])
                : x
                  ? eh.intl.string(em.default.FD30bh)
                  : eh.intl.string(em.default.dTSqLF)
            : "",
        ew = F && null != z,
        ek = P?.target ?? null,
        eA = P ?? R,
        eI = P ?? (R?.instant === !0 ? null : R);
    return (0, nn.createPortal)(
        (0, u.jsxs)("div", {
            ref: ex,
            className: hm.Li,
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
                                  className: hm.MT,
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
                              null != b && null == b.marker && null == P ? (0, u.jsx)(hy, { box: hh(b, z, Z) }) : null,
                              (0, u.jsx)("div", {
                                  ref: A,
                                  className: hm.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: hm.xz,
                                      "data-shown": null != b && null == P ? "" : void 0,
                                      "data-instant": $ ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: hm.Ux,
                                          children: [
                                              null == C
                                                  ? null
                                                  : (0, u.jsx)("span", { className: hm.Tl, children: C.kind }),
                                              null == C || "" === C.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: hm.kh, children: [" ", C.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: I,
                                  className: hm.Y,
                                  children: y ? (0, u.jsx)("div", { className: hm.u }) : null,
                              }),
                              null == eI
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: hm.aZ,
                                        style: { transform: `translate3d(${eI.at.x + 20}px, ${eI.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: hm.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: hm.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: hm.Tl, children: eI.label.kind }),
                                                    "" === eI.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: hm.kh,
                                                              children: [" ", eI.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, u.jsx)("div", { className: hm.D0, style: hh(ek, z, Z), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == a
                                  ? null
                                  : (0, u.jsx)(nf, {
                                        projectId: a,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: z,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != P && db(eA.draft),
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
let hx = 300,
    hv = 2;
function hb(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function hj(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function hy(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: hm.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var hw = n(318774),
    hk = n(91242),
    hA = n(251363),
    hI = n(697744),
    hS = n(944142),
    hC = n(532247),
    hN = n(501628);
function hE(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, hI.c)(),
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
            let l = (0, n3.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = eO.Q_.useSetting();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, u.jsx)("div", {
                className: hN.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, u.jsx)(
                        "span",
                        {
                            className: hN.PM,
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
function h_(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, h.bG)([hS.A], () => (i ? hS.A.getLiveReload(t) : null), [i, t]),
        s = (0, tH.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, hC.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, hC.QP)(e, a)));
            let d = (0, h.bG)(
                    [hk.A],
                    () => {
                        let e = hk.A.getFrame(n);
                        return (0, tX.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, hA.ow)(null, n) && e();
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
        m = d ? null : (0, hC.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(tp.A, { tag: "div", role: "status", "aria-live": "polite", children: m?.title ?? "" }),
            null != m
                ? (0, u.jsx)("div", {
                      className: hN.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(hE, { progress: m }),
                  })
                : null,
        ],
    });
}
let hP = 0;
var hM = n(782134),
    hR = n(878014),
    hT = n(357858),
    hL = n(343030),
    hD = n(759829),
    hO = n(11411),
    h$ = n(206600),
    hq = n(240666),
    hG = n(306788),
    hF = n(798556);
let hU = [
        [em.default["3eDPxr"], em.default["9roTln"]],
        [em.default.swzUJ3, em.default.h9rT1n],
        [em.default["UNrBO+"], em.default["S/2dV7"]],
        [em.default["5BJABd"], em.default.jJEtPS],
        [em.default.UIr83d, em.default["3MFXfs"]],
    ],
    hz =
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
function hB(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, n3.j)(),
        a = (0, h.bG)([sM.Ay], () => sM.Ay.useReducedMotion),
        s = (0, h.bG)(
            [iQ.A, eM.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = iQ.A.getMessages(r);
                return e.length > 0
                    ? null != iG(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        ac({
                            historyLoaded: iQ.A.hasLoadedHistory(r),
                            historyUnavailable: iQ.A.isHistoryUnavailable(r),
                            connState: eM.Ay.getConnState(r),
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
            let [t] = o.useState(hz.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * hU.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => hz.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), hz.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), hz.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % hU.length, previous: e.index })));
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
        className: d()(t, hF.zr, { [tx.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(hF.Qs, { [hF.Gc]: p }),
                      onAnimationEnd: () => g(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: hF.L0,
                              children: (0, u.jsx)(hG.TopicsIcon, {
                                  size: "md",
                                  color: nk.A.colors.ICON_SUBTLE,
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
                      className: d()(hF.Qs, hF.Xq, { [hF.Hu]: !I && !c, [hF.dv]: p }),
                      inert: c,
                      "aria-hidden": c,
                      "aria-label": eh.intl.string(em.default.apJvcn),
                      "aria-live": y ? "polite" : "off",
                      tabIndex: c ? -1 : 0,
                      onMouseOver: () => v(!0),
                      onMouseLeave: () => v(!1),
                      onFocus: C,
                      onBlur: () => j(!1),
                      children: [
                          (0, u.jsx)(k.E, {
                              className: hF.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eh.intl.string(em.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: hF.t$,
                              children: hU.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: hF.uN,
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
let hK = { width: 1 / 0, height: 1 / 0 };
function hW(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hK;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var hH = n(685364),
    hV = n(944100);
function hX(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let hY = { opacity: "", visibility: "", clipPath: "" };
var hZ = n(924464);
function hQ(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1 } = e,
        { mobile: a, landscape: s } = (0, h.cf)([tV.A], () => ({
            mobile: tV.A.isBuilderPreviewMobile(),
            landscape: tV.A.isBuilderPreviewLandscape(),
        })),
        c = o.useRef(null),
        f = o.useRef(null),
        m = o.useRef(null),
        g = o.useRef(null),
        p = o.useRef(null),
        [x, v] = o.useState(null),
        [b, j] = o.useState({ mobile: a, landscape: s });
    o.useLayoutEffect(() => {
        let e = f.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = hY;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, hY), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = hV.A.getFrameEntry(n)?.container ?? null,
                        u = hV.A.getWinningTarget(n),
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
                                        null != l && ((n *= hX(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, hX(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = hV.A.subscribe(s);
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
                    i || (p.current = (0, hH.Tr)(e)),
                    () => {
                        e.classList.contains(tx.I0) || (0, hH.jp)(e);
                    }
                );
        }, [i]),
        o.useLayoutEffect(() => {
            if (!w) return;
            let e = f.current,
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
                ((p.current = e), j({ mobile: a, landscape: s }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, hH.eh)(e) });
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
                t = p.current;
            null != e && null != t && null != x && ((p.current = null), (0, hH.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        I = b.mobile
            ? hW(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        S = null == I ? void 0 : { width: I.width + (A?.borderWidth ?? 0), height: I.height + (A?.borderHeight ?? 0) };
    return (0, u.jsx)("div", {
        ref: c,
        className: hZ.dw,
        children: (0, u.jsx)("div", {
            ref: f,
            className: d()(hZ.hq, { [tx.Gt]: l, [tx.kH]: !i, [tx.I0]: r, [tx.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: S,
            children: (0, u.jsx)("div", { ref: g, className: d()(hZ.R9, tx.hv), children: t }),
        }),
    });
}
var hJ = n(347927);
function h0(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(hJ.Bf, l && hJ.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: hJ.Ux,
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
var h1 = n(332383),
    h2 = n(957272);
let h3 = d()(h2.qs, tx.Gt);
function h5(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(h4, { ...e, onRetry: l }, i) : (0, u.jsx)(h7, { ...e, onRetry: l }, i);
}
function h4(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tX.VA)(t, n),
        c = null != (0, hD.A)(s),
        { data: d, isLoading: f } = (0, ts.YY)(t),
        m = null != d && !(0, hR.D)(d),
        h = m || (null == d && f),
        [g, p] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tB.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != hk.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tW.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, u.jsx)(h7, { ...e })
        : m
          ? (0, u.jsx)(h8, { state: h$.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(h8, { state: g ? h$.n.Error : h$.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function h7(e) {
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
        { frame: m, state: h } = (0, h$.A)({ applicationId: t, surface: n, launch: l }),
        [g, p] = o.useState(!1),
        x = o.useCallback(async () => {
            p(!0);
            let e = !1;
            try {
                (await (0, tB.$N)(t), (e = !0));
            } catch {}
            (p(!1), e && f());
        }, [t, f]);
    if (((0, hq.A)(t, n), h === h$.n.Launched)) {
        let e = (0, u.jsx)(hO.A, { frameId: m.id, level: hL.A.WithinAppContent, className: h2.Z7, overlay: r });
        return (0, tf.Q5)(n) || (0, tf.UT)(m)
            ? (0, u.jsx)(h6, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === h$.n.DoesNotSupportSurface
        ? (0, u.jsx)(h8, { state: h$.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: g })
        : (0, u.jsx)(h8, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function h6(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, h1.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tz.Sl, {}) : null, r] });
    return (0, tf.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: h2.bX, children: (0, u.jsx)(tv, { plain: l || !n }) }),
                  (0, u.jsx)(hQ, { frameId: t.id, framed: n, hidden: !o, instant: s, children: c }),
              ],
          });
}
function h8(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? h3 : h2.qs;
    switch (t) {
        case h$.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(h0, {
                    title: eh.intl.string(em.default["9kpdo7"]),
                    body: eh.intl.string(em.default.iIA8Nj),
                }),
            });
        case h$.n.NoApplication:
            return (0, u.jsx)(hB, { className: h2.qs, framed: n, projectId: l ? null : i });
        case h$.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tz.Sl, {}) : null,
                    (0, u.jsx)(h0, {
                        wide: r,
                        title: eh.intl.string(r ? em.default.JZvIcM : em.default["7k4GyN"]),
                        body: eh.intl.string(r ? em.default.VXcQmF : em.default.zdIy3R),
                    }),
                ],
            });
        case h$.n.Error:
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
                        className: h2.tj,
                        children: eh.intl.string(em.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: h2.pb,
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
        case h$.n.AwaitingLaunch:
        case h$.n.Loading:
            return (0, u.jsx)(tv, { plain: l || !n });
    }
}
var h9 = n(308528),
    ge = n(334738),
    gt = n(5206),
    gn = n(365971);
let gl = null,
    gr = new Map();
var gi = n(703462);
function ga(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(gi.fB, tx.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(tI.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function gs(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, hH.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(gi.gK, tx.Gt, tx.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(gi.$w, tx.hv),
                children: [
                    (0, u.jsx)(tz.Sl, {}),
                    (0, u.jsx)(gt.A, { channel: t, guild: null, chatInputType: oX.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function gu(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = (0, eG.f)("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, h.bG)(
            [rd.A, tc.default],
            () =>
                null != c
                    ? rd.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== gl) return null;
                            let l = gr.get(`${t}:${n}`),
                                r = null != l ? rd.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tc.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && h9.A.preload(tr.ME, t);
        }, [t]),
        (n = (0, h.bG)([dx.A], () => dx.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, gn.Xg)();
            return (
                (0, ge.yl)(t, e),
                () => {
                    (0, ge.dm)(t, e);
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
                      let n = tc.default.getId(),
                          l = await (0, eY.CN)(e);
                      if (null == n || tc.default.getId() !== n) return l;
                      gl !== n && (gr.clear(), (gl = n));
                      let r = `${e}:${t}`;
                      (gr.delete(r), gr.set(r, l));
                      let i = gr.keys().next();
                      return (gr.size > 8 && !0 !== i.done && gr.delete(i.value), l);
                  })(l, r)
                : (0, eY.CN)(l)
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
        ? (0, u.jsx)(ga, { message: eh.intl.string(em.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(gi.fB, tx.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(tg.y, {}),
            })
          : (0, u.jsx)(gs, { channel: f });
}
var go = n(765671),
    gc = n(596977),
    gd = n(582063);
function gf(e) {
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
        className: gd.aF,
        children: [
            (0, u.jsx)(ex.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(tk.K, {
                    icon: rE.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: gd.Dn,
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
                children: (0, u.jsx)(tk.K, {
                    icon: lt.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
let gm = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function gh() {
    (0, g.P0)({ text: eh.intl.string(em.default.jj3abP), variant: "critical" });
}
function gg(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eh.intl.string(em.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(tw.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(gp, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: gd.m2,
                        children: (0, u.jsx)(ex.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(tk.K, {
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
                accept: gm.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (gm.includes(n.type)
                                ? n.size > lu.aI
                                    ? (0, g.P0)({ text: eh.intl.string(em.default.T8Spiu), variant: "critical" })
                                    : (0, lp.M$)(t, n).catch(gh)
                                : (0, g.P0)({ text: eh.intl.string(em.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function gp(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, h.bG)([a0.A], () => a0.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(tj.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eh.intl.string(em.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(ty.rX, {
                children: [
                    (0, u.jsx)(ty.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eh.intl.string(em.default.uQpDky),
                        icon: is.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(ty.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eh.intl.string(em.default.AiAz8J),
                        icon: mU.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, lp.Og)(t).catch(gh));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(ty.rX, {
                children: (0, u.jsx)(ty.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eh.intl.string(em.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, lp.Y1)(t, !i) || gh();
                    },
                }),
            }),
        ],
    });
}
function gx(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, go.Ay)(),
        { captures: c, selected: f } = aJ(n),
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
        (0, hH.Tf)(h),
        o.useEffect(() => (0, gc.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(gd.JH, tx.Gt),
            children: [
                (0, u.jsx)(a2, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: gd.dw,
                    children: (0, u.jsx)("div", {
                        className: gd.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(h5, {
                            applicationId: t,
                            surface: tf.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(gg, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(gf, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var gv = n(869146),
    gb = n(187645);
let gj = [],
    gy = d()(gb.t, gb.L);
function gw(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = gj } = e;
    !(function (e, t, n) {
        let l = (0, h.yK)([hk.A], () => (0, tf.Mm)(e, hk.A.getAllFrames()), [e]),
            r = (0, h1.Fh)(l, t),
            i = (0, h.bG)([gv.A], () => gv.A.getWindowOpen(tr.MLl.ACTIVITY_POPOUT)),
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
                        await tW.A.launchFrame({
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
        [hk.A],
        () =>
            (0, tf.Mm)(t, hk.A.getAllFrames())
                .filter((e) => (0, tX.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, nn.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(hO.A, { frameId: e, level: hL.A.Backstage, className: gy }, e)),
        }),
        document.body,
    );
}
function gk(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(h0, {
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
var gA = n(187097),
    gI = n(388664),
    gS = n(384739);
function gC(e) {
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
                        await (0, tB.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, gI.A)(await (0, gS.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(h0, {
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
var gN = n(652227);
let gE = d()(gN.qs, tx.Gt);
function g_(e) {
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
            overlayWidgetSize: g = eJ,
            projectId: p,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, h.bG)([iV.A], () => null != p && null != iV.A.getSetupStartedAt(p), [p]),
        w = (0, h.bG)([iV.A], () => null != p && iV.A.isStarting(p), [p]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, ts.YY)(n ? t : null),
                i = null != l && (0, hR.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && l1.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            l1.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => l1.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tB.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(p, t, (y || w) && "frame" === f && A),
        S = (0, h.bG)(
            [te.Ay, tZ.A],
            () => {
                if (null == p) return !1;
                let e = tZ.A.getPublishStatus(p)?.surface;
                return null != e
                    ? "automod" === e
                    : te.Ay.getProject(p)?.preview_supported_surfaces?.includes(eQ.q7.AUTOMOD) === !0;
            },
            [p],
        ),
        C = (0, u2.ss)(p),
        N = "settling" === C;
    if (s?.type === "checking") return (0, u.jsx)(tv, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: gE,
            children: (0, u.jsx)(gk, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tv, { plain: !0 })
            : (0, u.jsx)(hB, { className: gN.qs, framed: !0, loading: y, projectId: p });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(gE, gN.Lk),
            role: "status",
            children: [
                (0, u.jsx)(tg.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eh.intl.string(em.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tv, { plain: j });
    let E = (0, e5.yf)(c, f);
    return (0, u.jsxs)(gP, {
        children: [
            (0, tf.Q5)(l) && !v
                ? (0, u.jsx)(gw, {
                      applicationId: t,
                      shownFrameId: E ? (0, tX.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(gM, { projectId: p, onResume: b })
                    : (0, u.jsx)(h5, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: A,
                          moved: "settled" === C && A,
                          isAutomod: S,
                          projectId: p,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != m
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, u.jsx)("div", {
                          className: gE,
                          children: (0, u.jsx)(h0, {
                              wide: !0,
                              title: eh.intl.string(em.default["08U+YO"]),
                              body: eh.intl.string(em.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != p
                      ? (0, u.jsx)("div", {
                            className: gN.qs,
                            children: (0, u.jsx)(gC, { projectId: p, applicationId: m }),
                        })
                      : (0, u.jsx)(gA.A, { applicationId: m })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? (0, u.jsx)(gx, { applicationId: t, projectId: p, size: g, frameOverlay: x?.(tX.ZN) })
                : null,
            "bot" === f && null != n && null != p ? (0, u.jsx)(gu, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function gP(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == hz.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(gN.RG, { [gN.Lj]: n }), children: t });
}
function gM(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, hT.Pu)(t),
        (0, u.jsx)("div", {
            className: gE,
            children: (0, u.jsx)(h0, {
                wide: !0,
                title: eh.intl.string(em.default.MMWEH2),
                body: eh.intl.string(em.default.iKSu55),
                children:
                    null != n
                        ? (0, u.jsx)(b.$, {
                              size: "sm",
                              variant: "primary",
                              icon: hM.PlayIcon,
                              text: eh.intl.string(em.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var gR = n(175841),
    gT = n(156548),
    gL = n(750506),
    gD = n(867193),
    gO = n(539197),
    g$ = n(977020);
function gq(e) {
    let { projectId: t } = e,
        n = (0, gO.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gO.Ie)(e);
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
        className: g$.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [gO.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(g$.hN, g$.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(g$.hN, g$.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(g$.UE, { [g$.SP]: n.shown, [g$.Vq]: n.pressed, [g$.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gG = n(417760);
function gF(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, h.bG)([iQ.A], () => null != e && iQ.A.isThinking(e)),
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
        a = (0, eq.CU)(n),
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
              className: d()(gG.M0, gG.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(fp.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(gR.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: gG.ID, children: c }),
                  s ? (0, u.jsx)(tp.A, { children: eh.intl.string(em.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: gG.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: gG.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: gG.sp,
                      children: [
                          (0, u.jsx)(gR.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(fp.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: gG.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gG.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gG.Rb,
                                            children: eh.intl.string(em.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: gG.lC, children: f }) : null,
              ],
          });
}
function gU(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, eq.Zv)(null != n && n === l ? t : null),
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
        c = (0, nr.Rv)(),
        d = (0, gT.cR)(i);
    o.useEffect(() => {
        a && d && null != i && (0, gT.BL)(i);
    }, [a, d, i]);
    let [f, m] = o.useState(null),
        [h, g] = o.useState(null),
        [p, x] = o.useState(null),
        v = "idle" !== s;
    o.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nm(r());
            m((t) => (nh(t, e) ? t : e));
            let t = null == h ? null : nm(h);
            (x((e) => (nh(e, t) ? e : t)), null != h && (0, gD.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, gD.C)(0));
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
            let [e] = o.useContext(gL.uY),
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
                      className: gG.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: gG.QF,
                          children: (0, u.jsx)(gF, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, nn.createPortal)(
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
                ? (0, nn.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gG.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(oP, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: gG.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(gq, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gz = n(621884),
    gB = n(853555),
    gK = n(327152);
let gW = { width: 1280, height: 720 },
    gH = new Map(),
    gV = !1;
function gX() {
    let e = new Map();
    for (let t of new Set([...iQ.A.getActivityOrderedProjectIds(), ...(0, eq.T7)()])) {
        if (!(iQ.A.isThinking(t) || (0, eq.wK)(t)) || eZ.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = te.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tf.Rc)(t), (0, tf.Th)(t)].find(tX.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...gH]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            gH.delete(t),
            n.unregisterLookup(),
            hV.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, gK.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        gH.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = gb.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gY(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gH.set(e, l),
                    (l.unregisterLookup = (0, gB.Ng)(e, () => (0, hA.n5)(n, t))),
                    hV.A.registerFrameTarget(t, n, hL.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gH) gY(t.element, e, t.frameId);
}
function gY(e, t, n) {
    if (hk.A.getFrame(n)?.surface.type === m.U.OVERLAY) {
        let l = e2(te.Ay.getProject(t));
        (e.classList.remove(gb.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, gK.Pn)(n, l));
        return;
    }
    let l = tV.A.isBuilderPreviewMobile();
    e.classList.toggle(gb.L, !l);
    let r = l ? hW(tV.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, gK.Pn)(n, r ?? gW));
}
var gZ = n(873727),
    gQ = n(47671),
    gJ = n(418842),
    g0 = n(413599);
let g1 = 0;
var g2 = n(487887);
let g3 = null;
var g5 = n(780338),
    g4 = n(782603),
    g7 = n(189714);
function g6(e) {
    let { projectId: t } = e,
        n = (0, g7.iI)(t),
        l = o.useRef(null),
        r = eh.intl.string(eh.t.h850Ss);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: l,
        animation: tw.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(tj.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(ty.rX, {
                    children: (0, u.jsx)(ty.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eh.intl.string(n ? em.default.s9rCuH : em.default["a+i/As"]),
                        action: () => (0, g7.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(ne.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? g5.BellSlashIcon : g4.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var g8 = n(541940);
function g9(e) {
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
            connectBuilder: g,
            previewPanelId: p,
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
        let n = (0, h.bG)([g0.A], () => (0, gZ.x4)(g0.A.theme)),
            l = (0, h.bG)([gQ.A], () => gQ.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, h.cf)([sM.Ay], () => ({
                reducedMotion: sM.Ay.useReducedMotion,
                fontScale: (0, gZ.U0)(),
                highContrast: sM.Ay.isHighContrastModeEnabled,
                forcedColors: sM.Ay.useForcedColors,
                underlineLinks: sM.Ay.alwaysShowLinkDecorations,
            })),
            c = eO.hH.useSetting(),
            d = (0, h.bG)([oU.A], () => oU.A.hidePersonalInformation),
            f = (0, gJ.C)(),
            m = (0, h.bG)(
                [hk.A, tV.A],
                () =>
                    tV.A.isBuilderPreviewMobile() &&
                    hk.A.getFrame(t)?.applicationId === tV.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = o.useRef(!1),
            p = o.useRef(!1),
            x = o.useRef(null),
            v = o.useCallback(() => {
                let l = (0, hA.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let o = {
                    revision: ++g1,
                    baseTheme: n,
                    customTheme: (0, gZ.Lq)(),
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
                (0, hd.W)(l, "set-env", o, {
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
            g.current ||
                ((g.current = !0),
                queueMicrotask(() => {
                    ((g.current = !1), p.current || b.current());
                }));
        }, []);
        (o.useEffect(
            () => (
                (p.current = !1),
                () => {
                    p.current = !0;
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
                let n = (0, hA.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, hA.n5)(e, t) && ((x.current = null), j());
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
            if (null != t && g) return (0, gB.Ng)(t, () => (0, hA.n5)(w, I));
        }, [t, g, w, I]));
    let S = o.useCallback(() => (0, hA.ow)(w, I), [w, I]),
        C = o.useCallback(() => (j ? (0, hA.ow)(w, I) : w), [j, w, I]),
        N = f || m,
        E = null == c ? null : (0, u.jsx)("div", { className: g8.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(g8.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: g8.dw,
                        children: [
                            f ? E : null,
                            (0, u.jsxs)("div", {
                                className: d()(g8.Ji, { [g8.g3]: N }),
                                "data-conjure-full-bleed-canvas": N ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: g8.qj }),
                                    m
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: g8.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: g8.q3,
                                                      children: (0, u.jsx)("div", { className: g8.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : E,
                                    (0, u.jsxs)("div", {
                                        className: g8.jN,
                                        children: [
                                            y || !g
                                                ? null
                                                : (0, u.jsx)(gU, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: C,
                                                      frameId: I,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: k,
                                                id: p,
                                                role: null == p ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                className: g8.fm,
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
            y || !g
                ? null
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hp, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: S,
                              toggleRef: n,
                          }),
                          (0, u.jsx)(nY, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: S }),
                      ],
                  }),
        ],
    });
}
function pe(e) {
    var t, n, l;
    let r,
        i,
        {
            projectId: a,
            designFeedbackToggleRef: s,
            applicationId: c,
            previewApplicationId: f,
            surface: g,
            frameLaunchParams: p,
            backgroundPreviewSurfaces: x,
            header: v,
            controlBar: b,
            solidToolbar: j = !1,
            fullBleedApp: y = !1,
            connectBuilder: w = !0,
            previewPanelId: k,
            previewPanelLabelledBy: A,
            chatOpen: I,
            onCloseChat: S,
            onRestoreVersion: C,
            onImportProject: N,
            debugOpen: E = !1,
            onCloseDebug: _,
            restoreState: P,
            previewReady: M,
            previewGate: R,
            availability: T,
            activeMode: L,
            widgetApplicationId: D,
            overlayWidgetSize: O,
            previewPaused: $ = !1,
            onResumePreview: q,
        } = e;
    (0, gz.k)(w ? a : null, w ? D : null);
    let G = g.type === m.U.MAIN || (0, tf.Q5)(g);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, h.cf)([tV.A], () => ({
            mobile: tV.A.isBuilderPreviewMobile(),
            landscape: tV.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? g2.aX.LANDSCAPE : g2.aX.PORTRAIT), (g3 = e));
                else {
                    if (g3 !== e) return;
                    ((l = g2.aX.UNHANDLED), (g3 = null));
                }
                l1.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(G ? c : null);
    let F = o.useRef(null),
        [U, z] = o.useState(0);
    ((t = w ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, nQ.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nQ.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let B = (0, e5.yf)(T, L),
        K = null != c && (0, tf.Q5)(g);
    ((n = K ? c : null),
        (l = K && B ? (0, tX.VA)(c, g) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, tf.Mm)(n)) e.id !== r.current && (0, tu.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            G && ((i.current = ++hP), (0, eY.HV)(c));
        }, [c, G]),
        o.useEffect(() => {
            if (!G) return;
            let e = i.current;
            return () => {
                e === hP && (0, eY.HV)(null);
            };
        }, [c, G]),
        o.useEffect(() => {
            if (null != a && w)
                return (
                    gV ||
                        ((gV = !0),
                        iQ.A.addChangeListener(gX),
                        te.Ay.addChangeListener(gX),
                        hk.A.addChangeListener(gX),
                        tV.A.addChangeListener(gX),
                        eZ.A.addChangeListener(gX),
                        (0, eq.W3)(gX),
                        gX()),
                    (0, eM.y5)(a)
                );
        }, [a, w]),
        o.useLayoutEffect(() => {
            let e = F.current;
            if (null == e) return;
            function t() {
                null != e && z(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let W = Math.max(450, U - 320),
        H = (0, nt.P)({ maxWidth: W, minWidth: 450 }),
        V = w && (I || G);
    return (0, u.jsx)("div", {
        className: g8.cL,
        children: (0, u.jsx)("div", {
            ref: F,
            className: g8.LB,
            children: (0, u.jsx)(g9, {
                projectId: a,
                designFeedbackToggleRef: s,
                applicationId: c,
                previewApplicationId: f,
                surface: g,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: k,
                previewPanelLabelledBy: A,
                showsFrame: B,
                paused: $,
                mainClassName: null == v ? void 0 : d()(g8.ez, { [g8.zt]: I }),
                content: (0, u.jsx)(g_, {
                    applicationId: c,
                    previewApplicationId: f,
                    surface: g,
                    frameLaunchParams: p,
                    backgroundPreviewSurfaces: x,
                    previewReady: M,
                    previewGate: R,
                    availability: T,
                    activeMode: L,
                    widgetApplicationId: D,
                    overlayWidgetSize: O,
                    projectId: a,
                    paused: $,
                    onResume: q,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, u.jsx)(h_, { projectId: a, applicationId: c, previewApplicationId: f, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != a && V
                        ? (0, u.jsx)("div", {
                              className: I ? d()(g8.v7, { [g8.z4]: H, [g8.iu]: H && null != b }) : g8.LL,
                              children: (0, u.jsx)(t9.A, {
                                  sidebarType: t9.X.CallChatSidebar,
                                  maxWidth: W,
                                  capturePointer: !0,
                                  children: (0, u.jsx)("div", {
                                      className: g8.cO,
                                      children: E
                                          ? (0, u.jsx)(ha, { projectId: a, onClose: _ ?? (() => {}) }, a)
                                          : (0, u.jsxs)(u.Fragment, {
                                                children: [
                                                    (0, u.jsx)(hw.Ay, { projectId: a }),
                                                    (0, u.jsx)(pt, { projectId: a, onClose: S }),
                                                    (0, u.jsx)("div", {
                                                        className: g8.cb,
                                                        children: (0, u.jsx)(
                                                            fz,
                                                            {
                                                                projectId: a,
                                                                restoreState: P,
                                                                onRestoreVersion: C,
                                                                onImportProject: N,
                                                                escapeScopeRef: F,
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
function pt(e) {
    let { projectId: t, onClose: n } = e,
        l = eh.intl.string(em.default.vLoFRs),
        r = eh.intl.string(em.default.JD6Oit);
    return (0, u.jsx)(ne.Ay, {
        "aria-label": l,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(fK, { projectId: t }),
                (0, u.jsx)(g6, { projectId: t }),
                (0, u.jsx)(ne.Ay.Icon, { icon: t8.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, u.jsx)(ne.Ay.Title, { children: l }),
    });
}
var pn = n(609731),
    pl = n(788120),
    pr = n(473935),
    pi = n(785389),
    pa = n(421682),
    ps = n(860402);
let pu = new Set();
var po = n(530165),
    pc = n(127139),
    pd = n(167483),
    pf = n(256616),
    pm = n(719588),
    ph = n(273569);
function pg(e) {
    (0, g.P0)({ text: e, variant: "critical" });
}
function pp(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: i,
            onHistory: a,
            onConnectTool: s,
            onToggleDebug: c,
            debugOpen: d,
            onRemix: f,
            canPinToRail: m = !1,
            pinnedToRail: g = !1,
            onPinToRail: p,
            onUnpinFromRail: x,
            onCloseMenu: v,
        } = e,
        b = (0, pm.A)(t, n),
        j = (0, u0.CU)(t),
        y = (0, u0.nO)(t),
        w = (0, po.UC)(t),
        { pending: k, connect: A } = (function (e, t) {
            let [n, l] = o.useState(pu),
                r = o.useRef(pu),
                i = o.useCallback((e) => {
                    ((r.current = (0, pi.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: o.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, pi.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, ps.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, pa.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, pi.rq)(l.error)
                                              ? eh.intl.string(em.default["jCQ/1B"])
                                              : eh.intl.string(em.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, pg),
        I = (0, h.bG)([iZ.A], () => iZ.A.getDeclaredConnections(t), [t]),
        S = (function (e) {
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
        })({ canRefresh: !1, refreshPending: !1, offers: o.useMemo(() => (0, pi.Xl)(I), [I]), connectPending: k }),
        C = o.useMemo(() => new Map(I.map((e) => [e.type, e])), [I]);
    return (0, u.jsxs)(tj.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: v,
        onSelect: v,
        children: [
            m && (null != p || null != x)
                ? (0, u.jsx)(ty.rX, {
                      children:
                          g && null != x
                              ? (0, u.jsx)(ty.Dr, {
                                    id: "unpin-from-rail",
                                    label: eh.intl.string(em.default.fQk4Zq),
                                    icon: pn.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: pn.PinUprightSlashIcon },
                                    action: x,
                                })
                              : g || null == p
                                ? null
                                : (0, u.jsx)(ty.Dr, {
                                      id: "pin-to-rail",
                                      label: eh.intl.string(em.default.ACVCM1),
                                      icon: pl.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: pl.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != f
                ? (0, u.jsx)(ty.rX, {
                      children: (0, u.jsx)(ty.Dr, { id: "remix", label: eh.intl.string(em.default.SKQZHi), action: f }),
                  })
                : null,
            (0, u.jsxs)(ty.rX, {
                children: [
                    r
                        ? (0, u.jsx)(ty.Dr, {
                              id: "move",
                              label: eh.intl.string(em.default.J9OF2X),
                              action: () => (0, ph.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(ty.Dr, { id: "export", label: eh.intl.string(em.default.WsEEP7), action: i }),
                    (0, u.jsx)(ty.Dr, { id: "history", label: eh.intl.string(em.default["3hIVou"]), action: a }),
                ],
            }),
            dR.p5 || null != c
                ? (0, u.jsxs)(ty.rX, {
                      children: [
                          dR.p5
                              ? (0, u.jsx)(ty.Dr, {
                                    id: "copy-project-id",
                                    label: eh.intl.string(em.default["nm/zuU"]),
                                    icon: pr.IdIcon,
                                    leadingAccessory: { type: "icon", icon: pr.IdIcon },
                                    action: () => (0, pc.o)(t),
                                })
                              : null,
                          null != c
                              ? (0, u.jsx)(ty.sL, {
                                    id: "debug",
                                    label: eh.intl.string(em.default.Mt5k9d),
                                    leftIcon: dM.BugIcon,
                                    leadingAccessory: { type: "icon", icon: dM.BugIcon },
                                    checked: d,
                                    action: c,
                                })
                              : null,
                      ],
                  })
                : null,
            null != s || S.length > 0
                ? (0, u.jsxs)(ty.rX, {
                      children: [
                          null != s
                              ? (0, u.jsx)(ty.Dr, {
                                    id: "connect-tool",
                                    label: eh.intl.string(em.default.yOIql5),
                                    action: s,
                                })
                              : null,
                          S.map((e) =>
                              (0, u.jsx)(
                                  ty.Dr,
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
                      ],
                  })
                : null,
            r
                ? (0, u.jsxs)(ty.rX, {
                      children: [
                          j
                              ? (0, u.jsx)(ty.Dr, {
                                    id: "unpublish",
                                    label: eh.intl.string(em.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = te.Ay.getProject(t);
                                        null != e && (0, pf.A)({ project: e });
                                    },
                                })
                              : null,
                          y
                              ? (0, u.jsx)(ty.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eh.intl.string(em.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = te.Ay.getProject(t);
                                        null != e && (0, pf.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(ty.Dr, {
                              id: "delete",
                              label: eh.intl.string(eh.t.oyYWHE),
                              color: "danger",
                              action: b,
                          }),
                      ],
                  })
                : null,
            null != w
                ? (0, u.jsx)(ty.rX, {
                      children: (0, u.jsx)(ty.Dr, {
                          id: "unpublish-from-server",
                          label: eh.intl.string(em.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = te.Ay.getProject(t);
                              null != e && (0, pd.A)({ project: e, target: w, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function px(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(pp, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(S.A.Icon, {
                ref: t,
                icon: sJ.MoreHorizontalIcon,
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
var pv = n(31300),
    pb = n(646270),
    pj = n(831453),
    py = n(358618),
    pw = n(80291),
    pk = n(152916),
    pA = n(533835),
    pI = n(65051),
    pS = n(51906),
    pC = n(851767),
    pN = n(555755),
    pE = n(150981),
    p_ = n(113494),
    pP = n(86147),
    pM = n(729475),
    pR = n(12470),
    pT = n(811893),
    pL = n(387758),
    pD = n(715482),
    pO = n(429582),
    p$ = n(475815);
function pq(e) {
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
            let n = (0, gT.cR)(e?.id ?? null),
                l = (0, eq.Zv)(t),
                r = (0, h.bG)(
                    [gv.A, hk.A],
                    () => null != e && gv.A.getWindowOpen(tr.MLl.ACTIVITY_POPOUT) && hk.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tX.x1)(e) || r || l) return null;
            let i = (0, gT.fl)(e.id);
            return null != i && (0, p$.Ub)(i) ? { active: n, toggle: () => (0, gT.U8)(e.id) } : null;
        })(a, t),
        f = n ? hM.PlayIcon : p_.PauseIcon,
        m = d?.active === !0 ? pP.FullscreenExitIcon : pM.FullscreenEnterIcon,
        g = o ? pR.WindowReturnIcon : pT.WindowLaunchIcon,
        p = eh.intl.string(em.default.WjdaFw),
        x = (0, gB.UJ)(t),
        v = null != x ? (0, pO.FO)(x) : null;
    return (0, u.jsx)(tj.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eh.intl.string(eh.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, u.jsxs)(ty.rX, {
            children: [
                (0, u.jsx)(ty.Dr, {
                    id: "toggle-pause",
                    icon: f,
                    leadingAccessory: { type: "icon", icon: f },
                    label: eh.intl.string(n ? em.default.ZKd2Cw : em.default.VHxerm),
                    subtext: i ? p : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != d
                    ? (0, u.jsx)(ty.Dr, {
                          id: "toggle-fullscreen",
                          icon: m,
                          leadingAccessory: { type: "icon", icon: m },
                          label: eh.intl.string(d.active ? eh.t.Z7MyNB : eh.t.OIDkcp),
                          action: d.toggle,
                      })
                    : null,
                null != s
                    ? (0, u.jsx)(ty.Dr, {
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
                    ? (0, u.jsx)(ty.Dr, {
                          id: "open-devtools",
                          icon: pL.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: pL.AngleBracketsIcon },
                          label: eh.intl.string(em.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function pG(e) {
    let t = o.useRef(null),
        n = eh.intl.string(eh.t["UKOtz+"]);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(pq, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: a } = r;
            return (0, u.jsx)(ne.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? le.ChevronSmallDownIcon : pD.ChevronLargeDownIcon,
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
var pF = n(705609);
function pU(e) {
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
function pz(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(ne.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function pB(e) {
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
        S,
        C,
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
            onTogglePreviewPaused: O,
            onTogglePopout: $,
            poppedOut: q,
            agentDrivingPreview: G,
            previewControlsBlocked: F,
            blockedPreviewControlLabel: U,
            previewPanelId: z,
            editToggle: B,
            solid: K = !1,
            hidePinnedAppOpen: W = !1,
            animateEntrance: H = !1,
        } = e,
        {
            previewTargetOptions: V,
            handleSelectPreviewTarget: X,
            previewFrame: Y,
            refreshFrame: Z,
            isRefreshing: Q,
            handleRefresh: J,
            mobilePreview: ee,
            mobilePreviewLabel: et,
            handleToggleMobilePreview: en,
            landscapePreview: el,
            rotatePreviewLabel: er,
            handleRotatePreview: ei,
        } = _,
        ea = "frame" === P,
        es = (0, A.A)(Y?.id),
        { pending: eo, refresh: ec } = (0, pw.A)(L),
        ed = eu(E.id) && !D,
        ef =
            ((n = (0, pA.A)(E)),
            (l = (0, uV.fL)(E)),
            (r = E?.application_id ?? null),
            (i = E?.id ?? null),
            (s = null != (a = M?.mode === "frame" && M.surface === m.U.APP_CHANNEL ? M : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (v = (0, h.bG)(
                [rd.A, e9.A, ek.default, rf.A, tZ.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tZ.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(rd.A.getMutableGuildChannelsForGuild(l))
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
                                    return e.id === n || (0, rc.m1)(e, ek.default, rf.A) === (0, pI.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, pI.A)(f);
                        return t.find((t) => (0, rc.m1)(t, ek.default, rf.A) === e)?.id ?? null;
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
        eg =
            ((t = M?.mode === "widget"),
            (y = (0, pA.A)(E)),
            (w = (0, h.bG)([tc.default], () => tc.default.getId())),
            (k = t && ("guild" === E.install_scope || E.owner_user_id === w)),
            (I = y && E.supported_surfaces?.includes(eQ.q7.PROFILE_WIDGET) === !0),
            (S = (0, h.bG)(
                [te.Ay, tK.A],
                () =>
                    "user" === E.install_scope &&
                    (te.Ay.getIntegrationStatus(E.id) ?? tK.A.getIntegrationStatus(E.id))
                        ?.owner_authorization_revoked === !0,
                [E.id, E.install_scope],
            )),
            (C = k && I && !S),
            o.useEffect(() => {
                C && (0, pS.yO)((0, sy.eO)(w));
            }, [C, w]),
            (N = (0, h.bG)(
                [pC.A],
                () => {
                    if (!C) return !1;
                    let e = pC.A.getUserProfile(w);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, uj.E)(e, E.application_id));
                },
                [C, w, E.application_id],
            )),
            t ? (k && !C ? "publish_first" : y && null != N ? (N ? "add" : "open") : null) : null),
        ep = o.useCallback(
            () =>
                (0, c5.D5)({
                    type: "profile_widget",
                    guildId: "guild" === E.install_scope ? (E.guild_id ?? void 0) : void 0,
                    applicationId: E.application_id,
                }),
            [E.application_id, E.guild_id, E.install_scope],
        ),
        ev = (0, pN.A)(E, ep, { showToast: g.P0, turnOnServerWidget: pE.A }),
        eb = ea ? (0, pk.A)(Y) : null,
        ej = (0, h.bG)([t0.A], () => t0.A.isPinned(E.id), [E.id]),
        ey = ea && (0, t2._)(E, !0),
        ew = eh.intl.string(em.default.B6hJQC),
        eA = null;
    if ("publish_first" === eg) {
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
        "add" === eg
            ? (eA = (0, u.jsx)(b.$, {
                  variant: "primary",
                  size: "sm",
                  text: ew,
                  loading: ev.adding,
                  disabled: ev.disabled,
                  onClick: ev.add,
              }))
            : "open" === eg
              ? (eA = (0, u.jsx)(b.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eh.intl.string(em.default["+W6q0F"]),
                    onClick: ep,
                }))
              : ef?.type === "app_channel"
                ? (eA = (0, u.jsx)(b.$, {
                      variant: "secondary",
                      size: "sm",
                      text: eh.intl.string(em.default.BNaTA3),
                      onClick: () => (0, c5.D5)(ef),
                  }))
                : ey &&
                  (ej
                      ? W ||
                        (eA = (0, u.jsx)(b.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eh.intl.string(em.default.g9lhyb),
                            onClick: () => (0, t3.gD)(E.id),
                        }))
                      : (eA = (0, u.jsx)(b.$, {
                            variant: "primary",
                            size: "sm",
                            icon: pl.PinUprightIcon,
                            text: eh.intl.string(em.default.srLfk0),
                            onClick: () => (0, t3.x9)(E.id, E.name),
                        })));
    let eI = null;
    "widget" === P
        ? null != L &&
          (eI = (0, u.jsx)(pz, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default["/nOi5n"]),
              disabled: eo,
              onClick: ec,
          }))
        : (0, tX.x1)(Z) &&
          (eI = (0, u.jsx)(pz, {
              icon: p.RefreshIcon,
              label: eh.intl.string(em.default.FZIHQN),
              disabled: Q,
              onClick: J,
          }));
    let eS = U(et),
        eC = U(er),
        eN =
            null != B || null != eI || ea || es
                ? (0, u.jsxs)("div", {
                      className: K ? pF.RL : pF.Io,
                      children: [
                          B,
                          ea
                              ? (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(pz, {
                                            icon: ee ? pv.ScreenIcon : pb.MobilePhoneIcon,
                                            label: eS,
                                            disabled: F,
                                            onClick: en,
                                        }),
                                        ee
                                            ? (0, u.jsx)(ne.Ay.Icon, {
                                                  icon: pj.RotateIcon,
                                                  tooltip: eC,
                                                  "aria-label": eC,
                                                  role: "switch",
                                                  "aria-checked": el,
                                                  selected: el,
                                                  disabled: F,
                                                  onClick: ei,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eI,
                          null != eb
                              ? (0, u.jsx)(pz, {
                                    icon: eb.muted ? py.VoiceXIcon : tS.VoiceNormalIcon,
                                    label: eb.label,
                                    onClick: eb.toggle,
                                })
                              : null,
                          es
                              ? (0, u.jsx)(pz, {
                                    icon: x.DoorExitIcon,
                                    label: eh.intl.string(em.default["/TlGcK"]),
                                    onClick: R,
                                })
                              : null,
                          ea
                              ? (0, u.jsx)(pG, {
                                    projectId: E.id,
                                    previewPaused: D,
                                    pauseDisabled: !D && G,
                                    onTogglePreviewPaused: O,
                                    drawing: ed,
                                    fullscreenFrame: D ? null : Y,
                                    onTogglePopout: $,
                                    poppedOut: q,
                                    smallChevron: K,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": H ? "" : void 0,
        className: d()(pF.M0, { [pF.fR]: K, [t7.CI]: H }),
        onFocus: K ? pU : void 0,
        children: [
            (0, u.jsx)(tF, {
                targets: V,
                activeTarget: M,
                projectName: E.name,
                onSelect: X,
                onAdd: T,
                panelId: z,
                solid: K,
            }),
            (0, u.jsxs)("div", { className: pF.o1, children: [K ? null : eA, eN, K ? eA : null] }),
        ],
    });
}
function pK(e) {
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
        h = c ? pR.WindowReturnIcon : pT.WindowLaunchIcon;
    return (0, u.jsx)(tw.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: tw.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(tj.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eh.intl.string(eh.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    null != s || null != d
                        ? (0, u.jsxs)(ty.rX, {
                              children: [
                                  null != s
                                      ? (0, u.jsx)(ty.Dr, {
                                            id: "toggle-popout",
                                            label: eh.intl.string(c ? eh.t["NKV/MO"] : eh.t["3Zypbv"]),
                                            icon: h,
                                            leadingAccessory: { type: "icon", icon: h },
                                            action: s,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(ty.Dr, {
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
                        ? (0, u.jsxs)(ty.rX, {
                              children: [
                                  null != i
                                      ? (0, u.jsx)(ty.Dr, {
                                            id: "edit-app",
                                            label: eh.intl.string(em.default.jMMrDM),
                                            icon: u8.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: u8.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != a
                                      ? (0, u.jsx)(ty.Dr, {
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
                    (0, u.jsx)(ty.rX, {
                        children: n
                            ? (0, u.jsx)(ty.Dr, {
                                  id: "unpin",
                                  label: eh.intl.string(em.default.fQk4Zq),
                                  icon: pn.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: pn.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(ty.Dr, {
                                  id: "pin",
                                  label: eh.intl.string(em.default.ACVCM1),
                                  icon: pl.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: pl.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(S.A.Icon, {
                ref: f,
                icon: sJ.MoreHorizontalIcon,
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
var pW = n(962998),
    pH = n(278416),
    pV = n(456106),
    pX = n(995273),
    pY = n(580342),
    pZ = n(134431),
    pQ = n(435558),
    pJ = n(29790),
    p0 = n(782909),
    p1 = n(47031),
    p2 = n(118512),
    p3 = n(78921),
    p5 = n(98329);
let p4 = {
        ...p3.P,
        name: pH.TagIcon,
        description: fC.CircleInformationIcon,
        icon: oI.ImageIcon,
        cover: pV.ImageTextIcon,
        permission: ua.ShieldIcon,
    },
    p7 = [
        { group: "added", label: () => eh.intl.string(em.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eh.intl.string(em.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eh.intl.string(em.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eh.intl.string(em.default.TK2mQq), color: "text-feedback-warning" },
    ];
function p6(e) {
    let { change: t } = e,
        n = p4[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: p5.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: p5.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: p5.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: p5.qn,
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
        className: p5.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: p5.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? p5.Ep : p5.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: p5.qn,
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
function p8(e) {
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
            removedAppChannelIds: p,
        } = (0, pZ._k)(l),
        x = (function (e, t, n, l) {
            let r = (0, h.bG)(
                    [te.Ay, e8.A, rQ.A, e9.A, ek.default, rf.A],
                    () =>
                        (function (e) {
                            let t = te.Ay.getProject(e);
                            if (t?.install_scope !== "guild" || null == t.guild_id) return null;
                            let n = e8.A.getGuild(t.guild_id);
                            return null != n && (0, te.PV)(t) && e9.A.can(tr.xBc.MANAGE_CHANNELS, n)
                                ? (0, r1.xI)(n.id, t.application_id)
                                      .filter(
                                          (e) =>
                                              !e.isObfuscated() &&
                                              e9.A.can(tr.xBc.VIEW_CHANNEL, e) &&
                                              e9.A.can(tr.xBc.MANAGE_CHANNELS, e),
                                      )
                                      .map((e) => ({ id: e.id, name: (0, rc.m1)(e, ek.default, rf.A) }))
                                : null;
                        })(e),
                    [e],
                    pQ.isEqual,
                ),
                [i, a] = o.useState({}),
                s = t?.views,
                u =
                    null == n
                        ? null
                        : new Set(
                              n.app_channels.map((e) => {
                                  let { name: t } = e;
                                  return (0, pI.A)(t);
                              }),
                          ),
                c =
                    s?.mounts.appChannels.filter((e) => {
                        let { id: t, name: n } = e;
                        return (
                            !l.includes(t) &&
                            (null != u ? u.has((0, pI.A)(n)) : s.placed || s.renamableAppChannelIds?.includes(t))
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
                    l = (0, pI.A)(n.trim());
                return { key: e, value: n, slug: l, changed: n !== t && l !== t };
            }
            let g = d.map((e) => {
                    let { id: t, name: n } = e;
                    return { id: t, ...m(t, n) };
                }),
                p = f.map((e) => ({ proposedName: e, ...m(`added:${e}`, e) })),
                x = [...g, ...p],
                v = c
                    .filter((e) => {
                        let { id: t } = e;
                        return !g.some((e) => e.id === t);
                    })
                    .map((e) => {
                        let { name: t } = e;
                        return (0, pI.A)(t);
                    }),
                b = new Map();
            for (let e of x) {
                if (!e.changed) continue;
                let t = new Set(v);
                for (let n of x) n.key !== e.key && t.add(n.slug);
                let n = (0, p0.xj)((0, pJ.sr)(e.value.trim(), t));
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
                existing: g.map((e) => ({ id: e.id, input: j(e) })),
                added: new Map(p.map((e) => [e.proposedName, j(e)])),
                blocked: b.size > 0,
                changed: y.length > 0,
                viewPlacement: n,
                renames: y.length > 0 ? y : void 0,
            };
        })(l, i?.status ?? null, f, p),
        v = s.length > 0 || c,
        j = x.changed || s.length > 0 || a.some((e) => "cant_add" !== e.group),
        y = j || (i?.state !== "up_to_date" && i?.state !== "auto_synced"),
        A = o.useId(),
        I = `${A}-summary`,
        S = o.useRef(null);
    ((0, pY.A)(l),
        o.useEffect(() => {
            S.current?.focus({ preventScroll: !0 });
        }, []));
    let C = i?.status?.publishedAt,
        N = null == C ? 0 / 0 : Date.parse(C);
    return (0, u.jsxs)("div", {
        ref: S,
        className: p5.SW,
        role: "dialog",
        "aria-labelledby": A,
        tabIndex: -1,
        children: [
            (0, u.jsxs)("div", {
                className: p5.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: p5.wx,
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
                              className: p5.TN,
                              children: [
                                  v
                                      ? (0, u.jsxs)("section", {
                                            className: p5.Os,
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
                                                          className: p5.QW,
                                                          children: s.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: p5.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: p5.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: p5.g5,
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
                                                          className: p5.rD,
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
                                  p7.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = a.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${A}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: p5.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: p5.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? x.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: p5.nM,
                                                                        children: (0, u.jsx)(p1.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(p6, { change: e }, e.key);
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
                              className: p5.Os,
                              "aria-labelledby": `${A}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${A}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eh.intl.string(em.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: p5.Ge,
                                      children: x.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: p5.nM,
                                                  children: [
                                                      (0, u.jsx)(p1.A, { ...n }),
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
                className: p5.qr,
                children: [
                    (0, u.jsx)("div", {
                        className: p5.Ub,
                        children: Number.isNaN(N)
                            ? null
                            : (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: eh.intl.formatToPlainString(em.default.NuKw7I, { time: (0, pX.jb)(N) }),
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
                                    (0, p2.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tB.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, g.P0)({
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
                                        (0, p2.zv)(r, !1);
                                    }
                                })(t, d, x, p));
                        },
                    }),
                ],
            }),
        ],
    });
}
function p9(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, p2.d8)(t),
        i = o.useCallback(() => {
            ((0, p2.GC)(), n.current?.focus());
        }, [n]);
    return (0, u.jsx)(tw.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? i()
                : ((0, nl.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, p2.GC)();
        },
        renderPopout: () => (null == r ? null : (0, u.jsx)(p8, { request: r, onClose: i })),
        children: () => l(null != r),
    });
}
var xe = n(323140);
function xt() {
    return (0, u.jsx)(tg.y, { type: tg.t.SPINNING_CIRCLE_SIMPLE, className: xe.Hv, itemClassName: xe.C5 });
}
function xn(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: i, variant: a, text: s, hint: c } = n,
        f = (0, uO.A)(t.id, r, l),
        m = (function (e, t) {
            let { changes: n, listed: l } = (0, pZ._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, a),
        h = (0, p2.sB)(t.id),
        g = (0, p2.ZJ)(t.id),
        p = (0, po.UC)(t.id),
        x = o.useRef(null),
        v = h || "publishing" === i,
        j = c ?? ("up_to_date" === i ? eh.intl.string(em.default.fkonYz) : null),
        y = null != r && !("guild" !== t.install_scope && "secondary" === m && !v && !g),
        [w] = o.useState(y);
    return y
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: d()(xe.As, { [t7.CI]: !w }),
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, pW.dx)(t.id);
                        },
              onContextMenu:
                  null == p
                      ? void 0
                      : (e) => {
                            (0, d1.jA)(e, () =>
                                (0, u.jsx)(tj.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eh.intl.string(eh.t.ogxXGq),
                                    onClose: d1.Z_,
                                    onSelect: d1.Z_,
                                    children: (0, u.jsx)(ty.Dr, {
                                        id: "unpublish-from-server",
                                        label: eh.intl.string(em.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, pd.A)({ project: t, target: p, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, u.jsx)(p9, {
                  projectId: t.id,
                  buttonRef: x,
                  children: (e) =>
                      (0, u.jsx)(ex.m, {
                          text: e ? null : j,
                          targetElementRef: x,
                          children: (0, u.jsx)(b.$, {
                              buttonRef: x,
                              size: "sm",
                              variant: v ? "primary" : m,
                              icon: v ? xt : void 0,
                              text:
                                  h && "publishing" !== i
                                      ? eh.intl.string(em.default.Rhx0rn)
                                      : "secondary" === a
                                        ? eh.intl.string(em.default["120EFN"])
                                        : s,
                              "aria-expanded": !!e || void 0,
                              "aria-busy": !!v || void 0,
                              "aria-disabled": !!v || void 0,
                              onClick: v ? void 0 : () => f("header"),
                          }),
                      }),
              }),
          })
        : null;
}
var xl = n(631417);
function xr(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: a = !1 } = e,
        s = eh.intl.string(em.default.FzfmQ8);
    return (0, u.jsx)(S.A, {
        hideSearch: !0,
        toolbar: n,
        className: xl.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: xl.QF,
            children: [
                null == r
                    ? (0, u.jsx)(u8.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nk.A.colors.ICON_STRONG,
                          className: xl.Kk,
                      })
                    : null,
                null != l
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)(S.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, u.jsx)(S.A.Caret, {}),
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
                                  className: xl.FF,
                                  onClick: i,
                                  "aria-label": s,
                                  children: (0, u.jsx)(ra.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(ra.A, { project: r, size: "title", className: xl.VJ })
                    : null,
                (0, u.jsx)(S.A.Title, { className: xl.Qw, wrapperClassName: xl.DD, children: t }),
                a
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: xl.qY,
                          children: [
                              (0, u.jsx)(rS.PencilIcon, {
                                  size: "xxs",
                                  color: nk.A.colors.ICON_SUBTLE,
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
function xi(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        N = "pinned" === c,
        [E, _] = o.useState(!1),
        P = N && !E,
        M = o.useContext(eH.A),
        [R] = o.useState(() => (null != M ? eX.A.getProjectView(M) : null)),
        [D, $] = o.useState(!N && (R?.chatOpen ?? !0)),
        [q, G] = o.useState(!N && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != M && (0, eV.g7)(M, { chatOpen: D, debugOpen: q });
    }, [M, D, q]);
    let F = o.useCallback(
            (e) => {
                null != M && (0, eV.g7)(M, { previewSelection: e });
            },
            [M],
        ),
        U = e$(),
        z = (0, eG.f)("ConjureSelectedProjectScreen"),
        B = o.useCallback(() => $(!0), []),
        K = o.useCallback(() => {
            (G(!1), $(!0));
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
                                (0, eK.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, g.P0)({
                                                        text: eh.intl.formatToPlainString(em.default.Z4n6LX, {
                                                            title: (0, eB.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eW.c)(o, r);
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
                    [te.Ay, tK.A],
                    () => (null == l ? null : (te.Ay.getIntegrationStatus(l) ?? tK.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, ts.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                m = a?.bot_permissions_changed === !0,
                g = (0, e5.Qg)({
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
                            await (0, ts.TA)(e);
                        } catch {}
                    })(s);
            }, [m, c, g, s]);
            let p = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tB.CG)(l)?.catch(() => (0, tB.U1)(l, e.signal)) ?? (0, tB.U1)(l, e.signal));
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
        es = (0, h.bG)([tZ.A], () => (null == V ? null : tZ.A.getPublishStatus(V)), [V]),
        ep = (0, h.bG)([tY.A], () => (null == V ? null : tY.A.getPublishStatus(V)), [V]),
        ex = (0, tQ.YF)(es, ep, r, X),
        { showControls: ev, onPreviewShown: eb } = (0, tz.Sr)(r, X, ex),
        ej = es?.previewAppChannels ?? X?.preview_app_channels ?? ep?.previewAppChannels,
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
                [tZ.A],
                () => {
                    let t = null == e ? null : tZ.A.getPublishStatus(e);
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
        eS = (0, eR.A)(V),
        {
            availability: eC,
            activeMode: eN,
            setMode: e_,
            frameSurface: eP,
            frameSurfaceOptions: eT,
            setFrameSurface: eL,
            appChannel: eO,
            setAppChannel: eJ,
            view: e0,
            setView: e1,
            frameLaunchParams: e4,
            widgetApplicationId: e7,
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
                    previewAppChannels: d = tm,
                    previewViews: f = th,
                    initialSelection: g,
                    onSelectionChange: p,
                } = e,
                [x, v] = o.useState(g?.mode ?? null),
                [b, j] = o.useState(g?.frameSurface ?? null),
                [y, w] = o.useState(g?.appChannel ?? null),
                [k, A] = o.useState(g?.view ?? null),
                [I, S] = o.useState(t);
            I !== t && (S(t), null != I && (v(null), j(null), w(null), A(null)));
            let C = o.useRef(p);
            (o.useLayoutEffect(() => {
                C.current = p;
            }),
                o.useEffect(() => {
                    C.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, h.bG)([tc.default], () => tc.default.getId()),
                { applicationWidgetConfig: _ } = (0, ta.A)(E, N ?? void 0),
                P = _?.surfaces,
                M = (0, e5.yZ)({
                    widgetTop: P?.[ti.m.WIDGET_TOP] != null,
                    widgetBottom: P?.[ti.m.WIDGET_BOTTOM] != null,
                    miniProfile: P?.[ti.m.MINI_PROFILE] != null,
                }),
                R = null != N && (u ? M.hasMainCard : M.hasAny),
                { data: T } = (0, ts.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: O } = (0, ts.YY)(t ?? void 0),
                $ = l || (0, to.X)(D),
                q = null != t && O && null == D,
                G = (0, e5.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                F = f.length > 0,
                U = (0, e5.Xm)({
                    installScope: i,
                    ...G,
                    hasFrame: G.hasFrame || F,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                z = o.useMemo(() => (0, td.ku)(r, f), [r, f]),
                {
                    frameSurface: B,
                    view: K,
                    appChannel: W,
                } = (0, td.hv)({ frameSurface: b, appChannel: y, view: k }, z, d, f),
                H = K?.id ?? W,
                V = o.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                o.useEffect(() => {
                    null != t && (0, tf.sY)(t, B, H);
                }, [t, B, H]),
                o.useEffect(() => {
                    if (null == t) return;
                    let e = F
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = z.map(td.BR),
                        l = !F && (0 === e.length || z.includes(m.U.MAIN));
                    for (let r of (0, tf.Mm)(t)) {
                        let t = (0, tf._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === m.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tu.r)(r.id);
                    }
                }, [t, F, f, d, z]),
                {
                    availability: U,
                    isResolving: q,
                    activeMode: q ? null : (0, e5.Qs)(x, U),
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
            supportsOverlay: r?.preview_supported_surfaces?.includes(eQ.q7.OVERLAY) === !0,
            previewAppChannels: ej,
            previewViews: ey,
            initialSelection: R?.previewSelection,
            onSelectionChange: F,
        }),
        e6 = e2(r);
    ((0, e3.x)(V, (e) => {
        eC.modes.includes(e) && e_(e);
    }),
        eD(V, () => {
            ($(!0), G(!0));
        }));
    let tg = eC.modes.includes("frame"),
        tp = (0, h.bG)([eZ.A], () => eZ.A.isPaused(V), [V]),
        tx = (function (e) {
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
                v = (0, h.bG)([tV.A], () => tV.A.isBuilderPreviewMobile()),
                b = eh.intl.string(v ? em.default.tKGF0Q : em.default.peqEOY),
                j = o.useCallback(() => (0, eY.GG)(!v), [v]),
                y = (0, h.bG)([tV.A], () => tV.A.isBuilderPreviewLandscape()),
                w = eh.intl.string(y ? em.default.tunI2l : em.default.DoNdjA),
                k = o.useCallback(() => (0, eY.Lw)(!y), [y]),
                A = (0, tf.jS)(t),
                I = u?.customId,
                S = o.useMemo(() => (0, tf.Op)(A, r, I), [A, r, I]),
                C = o.useMemo(
                    () =>
                        p.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === I ? [] : [(0, tf.Op)(A, e.surface, t)];
                        }),
                    [p, A, I],
                ),
                N = (0, tH.A)(t?.preview_application_id ?? null, S),
                E = (0, tH.A)(t?.preview_application_id ?? null, tX.ZN),
                _ = "overlay" === l ? E : N,
                P = (0, tX.x1)(_) && _.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != _ && !P)
                        for (let e of "overlay" === l ? [_] : (0, tf.Mm)(_.applicationId))
                            (0, tX.x1)(e) && !e.data.proxyTicketRefreshing && tW.A.refreshProxyTicket(e.id);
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
                previewSurface: S,
                backgroundPreviewSurfaces: C,
                previewFrame: N,
                refreshFrame: _,
                isRefreshing: P,
                handleRefresh: M,
            };
        })({
            project: r,
            modes: eC.modes,
            activeMode: eN,
            frameSurface: eP,
            frameSurfaceOptions: eT,
            previewAppChannels: ej,
            previewViews: ey,
            frameLaunchParams: e4,
            setMode: e_,
            setFrameSurface: eL,
            setAppChannel: eJ,
            setView: e1,
        }),
        { previewSurface: tv, backgroundPreviewSurfaces: tb, previewFrame: tj } = tx,
        ty = (0, A.A)(tj?.id),
        tw = (0, I.A)(tj),
        tk = tg && !tp,
        tA = eu(V),
        tI = tw.isPoppedOut ? em.default.pmkK8i : tp ? em.default.Yet11p : null,
        tS = null != tI;
    function tC(e) {
        return null == tI ? e : eh.intl.formatToPlainString(tI, { label: e });
    }
    let tN = o.useCallback(() => $(!1), []),
        tE = o.useCallback(() => {
            (_(!0), $(!0));
        }, []);
    o.useEffect(() => {
        if (N) return (0, t1._9)(V, tE);
    }, [N, V, tE]);
    let t_ = o.useCallback(() => {
            (null != V && er(V),
                tx.mobilePreview && tx.handleToggleMobilePreview(),
                eC.modes.includes("frame") &&
                    (e_("frame"), eP !== m.U.APP_CHANNEL && eT.includes(m.U.APP_CHANNEL) && eL(m.U.APP_CHANNEL)),
                _(!1),
                $(!1),
                G(!1));
        }, [V, tx, eC.modes, e_, eP, eT, eL]),
        tP = (0, h.bG)([t0.A], () => t0.A.isPinned(V), [V]),
        tM = (0, t2._)(r, tg),
        tR = o.useCallback(() => {
            null != r && (0, t3.x9)(r.id, r.name);
        }, [r]),
        tT = o.useCallback(() => {
            null != r && (0, t3.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: tL,
            designFeedbackToggleRef: tD,
            agentDrivingPreview: tO,
            designFeedbackLabel: t$,
            handleToggleDesignFeedback: tG,
        } = (function (e, t, n) {
            let { active: l } = O(e);
            o.useEffect(() => {
                null != e && l && !t && L(e);
            }, [e, l, t]);
            let r = o.useRef(null),
                i = (0, eq.Zv)(e),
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
        })(V, tk && (!tw.isPoppedOut || tA), K),
        [tF] = o.useState(() => C.isPlatformEmbedded && (0, tU.qM)());
    o.useEffect(() => {
        null != V && tA && !tk && er(V);
    }, [V, tA, tk]);
    let t8 = o.useCallback(() => {
            null != V &&
                (K(),
                (function (e) {
                    let t = J(e);
                    if (null != t) {
                        t.active || ee(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = Z.getState();
                    Z.setState({ byProject: { ...n, [e]: Q } });
                })(V),
                ei(V, "marker"));
        }, [V, K]),
        t9 = o.useCallback(
            (e) => {
                null != V && (K(), (0, eg.MP)(V, e));
            },
            [V, K],
        ),
        ne = o.useCallback(() => {
            null != V && el(V);
        }, [V]),
        nt =
            tS && !tA
                ? tC(eh.intl.string(em.default["XWU+XF"]))
                : eh.intl.string(tA ? em.default.tuQ5f3 : tO ? em.default.agwlrD : em.default["XWU+XF"]),
        nn = tS ? tC(eh.intl.string(em.default["cl/Jyl"])) : t$,
        nl = o.useCallback(() => {
            G((e) => !e && ($(!0), !0));
        }, []),
        nr = o.useCallback(() => G(!1), []),
        ni = o.useCallback(() => {
            null != V && (0, eY._j)(V);
        }, [V]),
        na = o.useCallback(() => {
            null != V && (tp ? (0, eY._j)(V) : (0, eY.di)(V, tj?.id));
        }, [V, tp, tj?.id]),
        ns = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tj?.id), (0, eM.Bn)(e), (0, tu.r)(t), (0, eY.rO)(e)), a());
        }, [r, tj?.id, a]),
        nu =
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
        no = o.useCallback(async () => {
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
                (0, g.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? te.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? e8.A.getGuild(e)
                                    : null) && e9.A.can(tr.xBc.MANAGE_GUILD, t)
                            ? eh.intl.string(em.default.omAJZf)
                            : eh.intl.string(em.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        nc = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eQ._7)(e),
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
            ? (0, e5.aN)(eN, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: no, loading: Y }
                : et && null == X && !(null != ew ? "nothing_built" === ew : "create" === ek || "remix" === ek)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nd = (0, h.bG)([te.Ay], () => null != V && te.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || nd) && a();
    }, [r, i, nd, a]);
    let nf = (0, tJ.A)(V, s, et || Y),
        { publishOptions: nm, pendingChanges: nh } = nf,
        ng = o.useCallback(() => {
            null != r && (0, t5.A)(r, s);
        }, [r, s]),
        np = "frame" === eN && !tp && (0, tX.x1)(tj) && (tw.isPoppedOut || tw.canPopout),
        nx = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, ez.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: W?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, W?.status, H],
        );
    (0, eU.z)(V, nx);
    let nv =
            null == r || eS
                ? void 0
                : () =>
                      (0, t4.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => nx("database"),
                      }),
        nb = eC.modes.includes("widget") && "available" === eC.profileState ? e7 : null,
        nj = null != eI,
        ny = eh.intl.string(em.default.FzfmQ8),
        nw = eh.intl.string(em.default.xjJAQm),
        nk = eh.intl.string(em.default.FZIHQN),
        nA = eh.intl.string(em.default["/TlGcK"]),
        nI = (0, u.jsx)(xr, {
            title: r?.name ?? eh.intl.string(em.default.G1WwgK),
            project: r,
            onOpenProjectSettings: P ? void 0 : nv,
            draft: !P && nh && !nj,
            actions:
                null == r
                    ? null
                    : P
                      ? (0, u.jsxs)("div", {
                            className: xe.FO,
                            children: [
                                (0, tX.x1)(tx.refreshFrame)
                                    ? (0, u.jsx)(S.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: nk,
                                          "aria-label": nk,
                                          disabled: tx.isRefreshing,
                                          onClick: tx.handleRefresh,
                                      })
                                    : null,
                                ty
                                    ? (0, u.jsx)(S.A.Icon, {
                                          icon: x.DoorExitIcon,
                                          tooltip: nA,
                                          "aria-label": nA,
                                          onClick: ns,
                                      })
                                    : null,
                                (0, u.jsx)(pK, {
                                    projectId: r.id,
                                    pinned: tP,
                                    onPin: tR,
                                    onUnpin: tT,
                                    onEdit: eS ? void 0 : tE,
                                    onOpenSettings: nv,
                                    onTogglePopout: np ? (tw.isPoppedOut ? tw.popIn : tw.popOut) : void 0,
                                    poppedOut: tw.isPoppedOut,
                                    onCloseApp: (0, tX.x1)(tj) ? ns : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: xe.FO,
                            children: [
                                (0, u.jsx)(eE, { projectId: r.id, guildId: s }),
                                null != nv
                                    ? (0, u.jsx)(S.A.Icon, {
                                          icon: v.SettingsIcon,
                                          tooltip: ny,
                                          "aria-label": ny,
                                          onClick: nv,
                                      })
                                    : null,
                                (0, u.jsx)(px, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, te.PV)(r),
                                    onExport: nu.onExport,
                                    onHistory: () => nx(),
                                    onConnectTool: z ? () => (0, eF.A)(r.id) : void 0,
                                    onToggleDebug: U ? nl : void 0,
                                    debugOpen: q,
                                    onRemix: (0, te.H_)(r) ? ng : void 0,
                                    canPinToRail: tM,
                                    pinnedToRail: tP,
                                    onPinToRail: tR,
                                    onUnpinFromRail: tT,
                                }),
                                (0, u.jsxs)("div", {
                                    className: xe.Cl,
                                    children: [
                                        ev
                                            ? (0, u.jsxs)(
                                                  o.Fragment,
                                                  {
                                                      children: [
                                                          (0, u.jsx)(t6, { projectId: r.id }),
                                                          nj ? null : (0, u.jsx)(xn, { project: r, button: nf }),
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
                                                  onClick: t_,
                                              })
                                            : null,
                                    ],
                                }),
                                D || eS
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: xe.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(S.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nw,
                                                  "aria-label": nw,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nS = o.useId(),
        nC = (function (e, t) {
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
        })(eN, eP, eO, e0),
        nN = tg
            ? tF
                ? (0, u.jsx)(S.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: nt,
                      "aria-label": nt,
                      role: "switch",
                      "aria-checked": tA,
                      selected: tA,
                      disabled: (tS || tO) && !tA,
                      onClick: tA ? ne : t8,
                  })
                : (0, u.jsx)(S.A.Icon, {
                      ref: tD,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: nn,
                      "aria-label": nn,
                      role: "switch",
                      "aria-checked": tL,
                      selected: tL,
                      disabled: tS || tO,
                      onClick: tG,
                  })
            : null,
        nE = ev && !P && null != r && ((null == es && !!eA) || (null != ew && "nothing_built" !== ew)),
        [n_, nP] = o.useState(() => ({ projectId: V, shown: nE }));
    n_.projectId !== V && nP({ projectId: V, shown: nE });
    let nM = n_.projectId === V ? n_.shown : nE,
        nR = nE
            ? (0, u.jsx)(pB, {
                  solid: z,
                  editToggle: nN,
                  project: r,
                  toolbar: tx,
                  activeMode: eN,
                  activeTarget: nC,
                  onCloseApp: ns,
                  onAdd: t9,
                  widgetRefreshApplicationId: nb,
                  previewPaused: tp,
                  onTogglePreviewPaused: na,
                  onTogglePopout: np ? (tw.isPoppedOut ? tw.popIn : tw.popOut) : void 0,
                  poppedOut: tw.isPoppedOut,
                  agentDrivingPreview: tO,
                  previewControlsBlocked: tS,
                  blockedPreviewControlLabel: tC,
                  previewPanelId: nS,
                  hidePinnedAppOpen: N,
                  animateEntrance: !nM,
              })
            : null,
        nT = (0, u.jsxs)("div", {
            className: d()(xe.nj, t7.TU),
            children: [
                nu.importInput,
                (0, u.jsx)("main", {
                    className: xe.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: xe.j5,
                                  children: [
                                      nI,
                                      (0, u.jsxs)("div", {
                                          className: xe.sD,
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
                                                  onClick: () => (0, tB.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : eS
                              ? (0, u.jsxs)("div", {
                                    className: xe.j5,
                                    children: [
                                        nI,
                                        (0, u.jsx)("div", {
                                            className: xe.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eh.intl.string(em.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != eI
                                ? (0, u.jsx)(tn.bI.Provider, {
                                      value: nm,
                                      children: (0, u.jsxs)("div", {
                                          className: xe.j5,
                                          children: [
                                              nI,
                                              (0, u.jsxs)("div", {
                                                  className: xe.$b,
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
                                      value: nm,
                                      children: (0, u.jsx)(
                                          pe,
                                          {
                                              projectId: r.id,
                                              designFeedbackToggleRef: tD,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tv,
                                              frameLaunchParams: e4,
                                              backgroundPreviewSurfaces: tb,
                                              header: nI,
                                              controlBar: nR,
                                              solidToolbar: z,
                                              fullBleedApp: P,
                                              connectBuilder: !P,
                                              previewPanelId: null == nR ? void 0 : nS,
                                              previewPanelLabelledBy: null == nR || null == nC ? void 0 : tq(nS, nC),
                                              chatOpen: !P && D,
                                              onCloseChat: tN,
                                              debugOpen: U && q,
                                              onCloseDebug: nr,
                                              onRestoreVersion: H,
                                              onImportProject: (0, te.PV)(r) ? nu.onImport : void 0,
                                              restoreState: W,
                                              previewReady: en,
                                              previewGate: nc,
                                              availability: eC,
                                              activeMode: eN,
                                              widgetApplicationId: e7,
                                              overlayWidgetSize: e6,
                                              previewPaused: tp,
                                              onResumePreview: ni,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tz.gH.Provider, { value: eb, children: nT });
}
