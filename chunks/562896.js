let l;
n.d(t, { A: () => pg });
var r,
    i,
    a = n(477900),
    s = n(582128),
    u = n.t(s, 2),
    o = n(503698),
    c = n.n(o),
    d = n(855986),
    f = n(858899),
    m = n(625903),
    h = n(259730),
    g = n(604525),
    p = n(534514),
    x = n(834730),
    v = n(43990),
    b = n(646973),
    j = n(742589),
    y = n(287809),
    w = n(723702),
    k = n(839214);
let A = Object.freeze({ active: !1 }),
    S = Object.freeze({ active: !0 }),
    C = new Map(),
    I = new Set();
function N() {
    for (let e of [...I])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function E(e) {
    C.has(e) || (C.set(e, S), N());
}
function _(e) {
    C.delete(e) && N();
}
function M(e) {
    return (
        I.add(e),
        () => {
            I.delete(e);
        }
    );
}
function P(e) {
    let t = s.useCallback(() => (null == e ? A : (C.get(e) ?? A)), [e]);
    return s.useSyncExternalStore(M, t, t);
}
(n(134528), n(947204));
let R = { past: [], present: [], future: [] };
function T(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function L(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function D(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => L(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: L(e.from, t, n), to: L(e.to, t, n) };
        case "text":
            return { ...e, at: L(e.at, t, n) };
    }
}
function $(e) {
    return e.some((e) => "erase" !== e.kind);
}
function O(e, t) {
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
function q(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function F(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function G(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => F(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = F(e.from, t),
                l = F(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = F(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function U(e) {
    return $(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let B = [3, 6, 12],
    z = [10, 20, 40],
    K = new Map(),
    W = (0, k.D)(() => ({ byProject: {} })),
    H = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: R,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function V(e) {
    return W.getState().byProject[e] ?? null;
}
function X(e, t) {
    let n = V(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = W.getState();
    W.setState({ byProject: { ...r, [e]: l } });
}
function Y(e, t) {
    null == t ? K.delete(e) : K.set(e, t);
}
function Z(e) {
    return K.get(e)?.() ?? Promise.resolve(null);
}
function J(e) {
    let t = V(e);
    if (null != t) {
        if (!U(t)) return void Q(e);
        (t.active && X(e, (t) => ({ ...t, active: !1, keptStill: Z(e) })), _(e));
    }
}
function Q(e) {
    if (null == V(e)) return;
    let { [e]: t, ...n } = W.getState().byProject;
    (W.setState({ byProject: n }), _(e));
}
function ee(e, t) {
    null != V(e) &&
        (X(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? E(e) : _(e));
}
function et(e, t) {
    X(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return T(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return T(
                        e,
                        e.present.map((e) => (e.id === t.id ? D(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : T(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : T(e, []);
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
function en(e) {
    X(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function el(e) {
    return W.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var er = n(314116),
    ei = n(716594),
    ea = n(949757),
    es = n(800202),
    eu = n(258576),
    eo = n(146587);
let ec = null,
    ed = new Set();
function ef(e) {
    return (
        ed.add(e),
        () => {
            ed.delete(e);
        }
    );
}
var em = n(778712),
    eh = n(866665),
    eg = n(939249),
    ep = n(97808),
    ex = n(573435),
    ev = n(342296),
    eb = n(427262),
    ej = n(503275),
    ey = n(315780),
    ew = n(497147);
let ek = em._3.SIZE_24,
    eA = (0, em.FT)(ek);
function eS(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, d.bG)([ey.A], () => ey.A.getActiveUserIds(t), [t]),
        r = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id);
    s.useEffect(() => {
        for (let e of l) e !== r && (0, ej.Y_)(e);
    }, [l, r]);
    let i = (0, d.yK)(
        [y.default],
        () =>
            l
                .filter((e) => e !== r)
                .map((e) => y.default.getUser(e))
                .filter((e) => null != e),
        [l, r],
    );
    if (0 === i.length) return null;
    let u = i.length > 4 ? i.slice(0, 3) : i,
        o = i.length - u.length;
    return (0, a.jsxs)("div", {
        className: ew.WM,
        role: "group",
        "aria-label": eo.intl.string(eu.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, a.jsx)(
                    ex.Ay,
                    {
                        className: l ? ew.RO : void 0,
                        width: eA,
                        height: eA,
                        mask: l ? ex.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, a.jsx)(eC, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, a.jsxs)(x.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: ew.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function eC(e) {
    let { user: t, guildId: n } = e,
        l = s.useRef(null);
    return (0, a.jsx)(ev.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: i } = r;
            return (0, a.jsx)(eI, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: i });
        },
    });
}
function eI(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i } = e,
        s = (0, eb.mG)(t);
    return (0, a.jsx)(eh.m, {
        text: i ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, a.jsx)(eg.D, {
            ...r,
            innerRef: l,
            className: ew.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, a.jsx)(ep.eu, { src: t.getAvatarURL(n, (0, em.FT)(ek)), size: ek, "aria-hidden": !0 }),
        }),
    });
}
var eN = n(596556);
let eE = new Set(),
    e_ = null;
function eM(e, t) {
    let n = s.useRef(t);
    (s.useLayoutEffect(() => {
        n.current = t;
    }),
        s.useEffect(() => {
            if (null == e) return;
            let t = (t) => {
                t === e && n.current();
            };
            return (
                eE.add(t),
                () => {
                    eE.delete(t);
                }
            );
        }, [e]));
}
var eP = n(400421),
    eR = n(573083),
    eT = n(971079),
    eL = n(61577),
    eD = n(686507),
    e$ = n(192308),
    eO = n(128761),
    eq = n(503922),
    eF = n(967008),
    eG = n(777847),
    eU = n(227007),
    eB = n(398773),
    ez = n(735769),
    eK = n(513845),
    eW = n(802905),
    eH = n(951178);
let eV = { width: 320, height: 240 };
function eX(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eV;
}
function eY(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eZ(e) {
    return eX(e?.preview_overlay_widget ?? null);
}
var eJ = n(855859),
    eQ = n(238490),
    e0 = n(991690);
function e1(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e2 = n(696645);
function e3(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e5 = n(260498),
    e4 = n(814662),
    e7 = n(738604),
    e8 = n(378749),
    e6 = n(598748),
    e9 = n(294323),
    te = n(627363),
    tt = n(457827),
    tn = n(25451),
    tl = n(46653),
    tr = n(373677),
    ti = n(754027);
let ta = [],
    ts = [];
var tu = n(52724),
    to = n(165862),
    tc = n(477782),
    td = n(265872),
    tf = n(408278),
    tm = n(499373),
    th = n(323384),
    tg = n(983851),
    tp = n(794083),
    tx = n(861004),
    tv = n(687966),
    tb = n(430392);
let tj = { [e0.U.APP_CHANNEL]: th.AppsIcon, [e0.U.VOICE_CHANNEL]: tg.VoiceNormalIcon, [e0.U.MAIN]: tp.ActivitiesIcon };
function ty(e) {
    switch (e.mode) {
        case "frame":
            return tj[e.surface];
        case "widget":
            return tx.UserSquareIcon;
        case "overlay":
            return tv.GameControllerIcon;
        case "bot":
            return tb.RobotIcon;
    }
}
var tw = n(989171);
let tk = [
    {
        id: "app-channel",
        icon: ty({ mode: "frame", surface: e0.U.APP_CHANNEL }),
        label: eu.default.giV2I7,
        prompt: eu.default.cmSEup,
    },
    { id: "bot", icon: ty({ mode: "bot" }), label: eu.default.hPEQqZ, prompt: eu.default.we48he },
    { id: "profile-widget", icon: ty({ mode: "widget" }), label: eu.default.UZRBAV, prompt: eu.default.fQjSfg },
    { id: "overlay-widget", icon: ty({ mode: "overlay" }), label: eu.default.SvQFfA, prompt: eu.default["2mTz98"] },
];
function tA(e) {
    return eo.intl.string(!0 === e ? eu.default.SWSZlt : eu.default.h2z6Lc);
}
function tS(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, a.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tA(l),
        onClose: r,
        onSelect: r,
        children: (0, a.jsx)(tc.rX, {
            children: tk.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, a.jsx)(
                    tc.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eo.intl.string(r),
                        action: () => t(`${eo.intl.string(i)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tC(e) {
    let t = s.useRef(null),
        n = tA(e.solid);
    return (0, a.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(tS, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)("div", {
                ref: t,
                className: tw.W,
                children: (0, a.jsx)(eh.m, {
                    text: i ? null : n,
                    children: (0, a.jsx)(tf.K, {
                        icon: tm.PlusMediumIcon,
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
var tI = n(388155);
function tN(e, t) {
    return `${e}-tab-${e3(t).replace(/\s+/g, "-")}`;
}
function tE(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function t_(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: i, panelId: u, solid: o = !1 } = e,
        d = null == n ? null : e3(n),
        f = t.some((e) => e3(e) === d) ? d : t.length > 0 ? e3(t[0]) : null,
        m = s.useRef(null),
        h = s.useRef(null),
        g = s.useRef(null);
    s.useEffect(() => {
        let e = m.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [m]);
    let p = (function (e, t) {
        let [n, l] = s.useState(!1),
            [r, i] = s.useState(!1);
        return (
            s.useLayoutEffect(() => {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tI.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(m, t);
    async function v(e) {
        let t,
            n = h.current;
        if (null == n) return;
        let l = (0, tu.C)({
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
        let t = m.current,
            n = e.currentTarget.closest(`.${tI.Mf}`);
        null != t && null != n && tE(t, n);
    }
    return (
        s.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && tE(e, t);
        }, [d]),
        (0, a.jsxs)("div", {
            className: c()(tI.Os, { [tI.F$]: o }),
            children: [
                (0, a.jsx)("div", {
                    ref: m,
                    className: c()(tI.vR, { [tI.e$]: p.left, [tI.Rh]: p.right }),
                    children: (0, a.jsx)("div", {
                        ref: h,
                        className: tI.gj,
                        role: "tablist",
                        "aria-label": eo.intl.string(eu.default.I2ucou),
                        children: t.map((e) => {
                            let t = e3(e),
                                n = t === d,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return eo.intl.string(eu.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === e0.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e1(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e2.X)(e.surface)
                                                : eo.intl.formatToPlainString(eu.default["6xVl+N"], {
                                                      surface: (0, e2.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return eo.intl.string(eu.default.y5GiL1);
                                        case "overlay":
                                            return eo.intl.string(eu.default["2940LX"]);
                                        case "bot":
                                            return eo.intl.string(eu.default.tjpaGN);
                                    }
                                })(e, l),
                                s = ty(e);
                            return (0, a.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: c()(tI.Mf, { [tI.yR]: n, [tI.Vh]: o }),
                                    children: (0, a.jsxs)(eg.D, {
                                        id: tN(u, e),
                                        className: tI.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? u : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, a.jsx)(s, { size: "xs", color: "currentColor", className: tI.Ll }),
                                            (0, a.jsx)(x.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tI.Gn,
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
                (0, a.jsx)(tC, { onAdd: i, panelId: u, solid: o }),
            ],
        })
    );
}
var tM = n(27184),
    tP = n(233470),
    tR = n(153207),
    tT = n(625180),
    tL = n(672929),
    tD = n(111534),
    t$ = n(165610),
    tO = n(722701),
    tq = n(533835),
    tF = n(719593),
    tG = n(95264),
    tU = n(616334),
    tB = n(811587);
function tz(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, d.cf)(
            [e5.Ay, tO.A],
            () => {
                let e = e5.Ay.getProject(t),
                    n = tO.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, e5.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tB.lE)(n)) };
            },
            [t],
        ),
        r = s.useRef(null);
    return l
        ? (0, a.jsx)(td.Q, {
              targetElementRef: r,
              position: "bottom",
              animationPosition: "top",
              align: "right",
              ignoreModalClicks: !0,
              renderPopout: async () => {
                  let { default: e } = await Promise.all([
                      n.e(137881),
                      n.e(155326),
                      n.e(921799),
                      n.e(909915),
                      n.e(751977),
                  ]).then(n.bind(n, 159312));
                  return () => (0, a.jsx)(e, { projectId: t });
              },
              children: (e) =>
                  (0, a.jsx)(v.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: eo.intl.string(eo.t.RDE0Sc),
                  }),
          })
        : null;
}
var tK = n(450030),
    tW = n(812771),
    tH = n(58736),
    tV = n(743898),
    tX = n(333007),
    tY = n(621466),
    tZ = n(775121),
    tJ = n(989145),
    tQ = n(81369),
    t0 = n(826745),
    t1 = n(34595),
    t2 = n(470779);
function t3(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: i,
            onChange: u,
            onSubmit: o,
            onDismiss: d,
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
        } = (0, t1.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        S = s.useRef(null),
        C = (f || b.length > 0) && k && !m,
        I = s.useCallback(() => {
            if (!C) return;
            let e = A();
            o(e.length > 0 ? e : void 0);
        }, [C, A, o]),
        [N, E] = s.useState(!1);
    s.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => E(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let _ = s.useRef(null),
        [M, P] = s.useState(null);
    s.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        D = Math.max(n.x, T),
        $ = Math.min(Math.max("point" === g ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, a.jsxs)("div", {
        ref: _,
        className: c()(t2.M0, { [t2.ho]: N && !m, [t2.ET]: m }),
        style: { left: D, top: $ },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)("input", {
                              ref: S,
                              type: "file",
                              multiple: !0,
                              className: t2.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, a.jsx)(eh.m, {
                              position: "bottom",
                              text: eo.intl.string(eu.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, a.jsx)("button", {
                                  type: "button",
                                  className: t2.tY,
                                  onClick: () => S.current?.click(),
                                  "aria-label": eo.intl.string(eu.default.lgvqSB),
                                  children: (0, a.jsx)(tQ.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t2.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, a.jsx)(t0.y, {
                autoFocus: !0,
                rows: 1,
                className: t2.hF,
                value: i,
                placeholder: x ?? ("" === r ? eo.intl.string(eu.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eo.intl.string(eu.default.KCYqWL),
                onChange: (e) => u(e.target.value),
                onPaste: m || !p ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), d());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), I());
                },
            }),
            b.length > 0
                ? (0, a.jsx)("div", {
                      className: t2.ZO,
                      children: b.map((e) => (0, a.jsx)(t1.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function t5(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function t4(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function t7(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = s.useState(() => (t ? t5(e()) : null));
    return (
        s.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t5(e());
                l((e) => (t4(e, t) ? e : t));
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
var t8 = n(876798),
    t6 = n(48507),
    t9 = n(193885),
    ne = n(744898),
    nt = n(803656),
    nn = n(241326),
    nl = n(972213),
    nr = n(646514);
function ni(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function na(e, t, n) {
    return {
        id: e,
        value: t,
        label: n,
        icon: function (e) {
            let { colorClass: n } = e;
            return (0, a.jsx)("svg", {
                className: n,
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                "aria-hidden": !0,
                children: (0, a.jsx)("circle", {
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
let ns = na("red", ni(nr.A.unsafe_rawColors.RED_400), () => eo.intl.string(eu.default.tvXfjt)),
    nu = [
        ns,
        na("yellow", ni(nr.A.unsafe_rawColors.YELLOW_300), () => eo.intl.string(eu.default.FYuaJ1)),
        na("green", ni(nr.A.unsafe_rawColors.GREEN_360), () => eo.intl.string(eu.default["Vv+paS"])),
        na("blue", ni(nr.A.unsafe_rawColors.BLUE_345), () => eo.intl.string(eu.default.k9b1QJ)),
        na("white", ni(nr.A.unsafe_rawColors.WHITE), () => eo.intl.string(eu.default["1sOXwH"])),
    ];
function no(e) {
    return nu.find((t) => t.id === e) ?? ns;
}
var nc = n(39416);
function nd(e) {
    let { colorClass: t } = e;
    return (0, a.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, a.jsx)("path", {
            d: "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinecap: "round",
            strokeLinejoin: "round",
        }),
    });
}
function nf(e) {
    let { colorClass: t } = e;
    return (0, a.jsxs)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: [
            (0, a.jsx)("path", {
                d: "M10 4H5.5A1.5 1.5 0 0 0 4 5.5V10M4 14v4.5A1.5 1.5 0 0 0 5.5 20H10M14 4h4.5A1.5 1.5 0 0 1 20 5.5V10",
                stroke: "currentColor",
                strokeWidth: 1.8,
                strokeLinecap: "round",
            }),
            (0, a.jsx)("path", { d: "M13 13v8l2.3-2.2 1.6 3.2 1.6-.8-1.6-3.1 3.1-.1L13 13Z", fill: "currentColor" }),
        ],
    });
}
function nm(e) {
    let { colorClass: t } = e;
    return (0, a.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, a.jsx)("path", {
            d: "M14.5 4.5 20 10l-8.5 8.5H7L4 15.5a1.5 1.5 0 0 1 0-2.1L14.5 4.5ZM9.5 9.5l5.5 5.5M7 18.5h13",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinejoin: "round",
        }),
    });
}
function nh(e) {
    return function (t) {
        let { colorClass: n } = t;
        return (0, a.jsx)("svg", {
            className: n,
            width: 20,
            height: 20,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: (0, a.jsx)("circle", { cx: 12, cy: 12, r: e / 2, fill: "currentColor" }),
        });
    };
}
let ng = B.map((e) => nh(Math.min(16, e + 3))),
    np = z.map((e) => nh(Math.min(16, e / 2.5))),
    nx = [eu.default.jZtZUr, eu.default.cTQdD0, eu.default.J3ucEg],
    nv = {
        circle: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, a.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, a.jsx)("circle", { cx: 12, cy: 12, r: 8, stroke: "currentColor", strokeWidth: 2 }),
                });
            },
            label: () => eo.intl.string(eu.default.oIZQbm),
        },
        square: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, a.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, a.jsx)("rect", {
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
            label: () => eo.intl.string(eu.default.ARNVr7),
        },
    };
function nb(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, a.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)("span", {
            className: nc.z6,
            "data-active": l ? "" : void 0,
            children: (0, a.jsx)(t8.k, {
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
function nj(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)(tf.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function ny(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, u] = s.useState(!1),
        o = s.useCallback(() => u(!1), []),
        c = s.useCallback(() => u((e) => !e), []);
    return (0, a.jsxs)("div", {
        className: nc.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            i
                ? (0, a.jsx)("div", {
                      className: nc.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nw(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = no(n.colorId),
        h = nv[o],
        g = eo.intl.string(eu.default.hUm825),
        p = eo.intl.string(eu.default.n5IA3a),
        x = eo.intl.string(eu.default.r5dX6t),
        v = eo.intl.string(eu.default.VfYqDq);
    return (0, a.jsxs)("div", {
        className: nc.t$,
        children: [
            (0, a.jsx)("div", {
                className: nc.NT,
                children: (0, a.jsx)(nb, {
                    icon: nf,
                    label: eo.intl.string(eu.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ee(t, "pick"),
                }),
            }),
            (0, a.jsxs)("div", {
                className: nc.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eo.intl.string(eu.default["0IAEFf"]),
                children: [
                    (0, a.jsx)(nb, {
                        icon: nd,
                        label: eo.intl.string(eu.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ee(t, "move"),
                    }),
                    (0, a.jsx)(nb, {
                        icon: t6.LettersIcon,
                        label: eo.intl.string(eu.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ee(t, "text"),
                    }),
                    (0, a.jsx)(ny, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nb, {
                                icon: t9.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ee(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            ng.map((n, l) =>
                                (0, a.jsx)(
                                    nb,
                                    {
                                        icon: n,
                                        label: eo.intl.string(nx[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (X(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), _(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(ny, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, a.jsx)(nb, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ee(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nv).map((n) =>
                                (0, a.jsx)(
                                    nb,
                                    {
                                        icon: nv[n].icon,
                                        label: nv[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ee(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, a.jsx)(ny, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nb, {
                                icon: nm,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ee(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            np.map((n, l) =>
                                (0, a.jsx)(
                                    nb,
                                    {
                                        icon: n,
                                        label: eo.intl.string(nx[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (X(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), _(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(ny, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, a.jsx)(nj, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nu.map((n) =>
                                (0, a.jsx)(
                                    nb,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                X(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, a.jsx)("div", { className: nc.Gz, role: "separator" }),
                    (0, a.jsx)(nj, {
                        icon: ne.UndoIcon,
                        label: eo.intl.string((0, w.cX)() ? eu.default["j/XmBQ"] : eu.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, a.jsx)(nj, {
                        icon: nt.RedoIcon,
                        label: eo.intl.string((0, w.cX)() ? eu.default.C7jhpn : eu.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, a.jsx)(nj, {
                        icon: nn.TrashIcon,
                        label: eo.intl.string(eu.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, a.jsx)("div", { className: nc.Gz, role: "separator" }),
                    (0, a.jsx)(nj, { icon: nl.XLargeIcon, label: eo.intl.string(eu.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nk = nr.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nA = nr.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nS = nr.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nC(e, t, n) {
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
                    (e.strokeStyle = nS),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nI(e) {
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
let nN = { dx: 0, dy: 0 },
    nE = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    n_ = 1;
function nM(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        u = W.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: o } = P(i),
        c = (0, e$.Rv)(),
        [d, f] = s.useState(!1);
    s.useEffect(() => {
        if (null != i)
            return () => {
                V(i)?.active === !0 && Q(i);
            };
    }, [i]);
    let m = u?.active === !0 && "pick" === u.tool;
    s.useEffect(() => {
        null != i && m && !o && E(i);
    }, [i, m, o]);
    let h = s.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tM.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, tX.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tM.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (s.useEffect(() => {
        if (null != i) return (Y(i, h), () => Y(i, null));
    }, [i, h]),
    null == i || null == u || !u.active || c)
        ? null
        : (0, a.jsx)(nP, { projectId: i, state: u, capturing: d, resolveIframe: r });
}
function nP(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = t7(r),
        [u, o] = s.useState(null),
        [c, d] = s.useState(0),
        [f, m] = s.useState(null),
        [h, g] = s.useState(nN),
        p = s.useRef(null),
        x = s.useRef(null),
        v = s.useRef(null),
        b = s.useRef(null),
        j = s.useRef(null),
        { tool: y, history: w } = n,
        k = no(n.colorId),
        A = "pick" !== y,
        S = "marker" === n.tool ? B[n.markerSize] : "eraser" === n.tool ? z[n.eraserSize] : null,
        C = "eraser" === y ? null : k.value,
        I = s.useMemo(
            () =>
                null == S
                    ? void 0
                    : (function (e, t) {
                          let n = Math.ceil(Math.max(e, 24) / 2),
                              l = 2 * n + 4;
                          if (l > 128) return "crosshair";
                          let r = l / 2,
                              i = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              a = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  i(n, `fill="none" stroke="${nA}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nk}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nk}" stroke="${nA}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(S, C),
            [S, C],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E = null != i;
    (s.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        s.useLayoutEffect(() => {
            j.current = u;
        }, [u]));
    let _ = s.useCallback(() => {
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
            s = null == a ? w.present : w.present.map((e) => (e.id === a.id ? D(e, h.dx, h.dy) : e)),
            u = v.current;
        nC(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
    }, [i, w.present, h]);
    s.useLayoutEffect(_, [_]);
    let M = s.useCallback(
            (e) =>
                null == i ? { x: 0, y: 0 } : { x: (e.clientX - i.left) / i.width, y: (e.clientY - i.top) / i.height },
            [i],
        ),
        P = s.useCallback(() => {
            let e = j.current;
            if (null == e || null == i) return;
            j.current = null;
            let n = {
                id: `mark-${n_++}`,
                kind: "text",
                color: k.value,
                size: 20 / i.width,
                at: e.at,
                text: e.value.trim(),
            };
            (O(n, i) && et(t, { type: "commit", shape: n }), o(null), en(t));
        }, [t, k, i]),
        R = s.useCallback(() => {
            ((j.current = null), o(null), en(t));
        }, [t]),
        T = s.useCallback(
            (e) => {
                if (0 !== e.button || null == i) return;
                if (null != j.current) return void P();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * i.width, y: t.y * i.height },
                            l = null == N ? null : G(N, i),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = F(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => F(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (q(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = F(e.from, n),
                                                                  r = F(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => q(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = F(e.from, n),
                                                                  r = F(e.to, n),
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
                                                              let t = G(e, n);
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
                        o({ at: t, value: "" });
                        return;
                    case "eraser":
                        if (!$(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${n_++}`,
                                kind: "erase",
                                width: z[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${n_++}`,
                                kind: "marker",
                                color: k.value,
                                width: B[n.markerSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${n_++}`,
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
        L = s.useCallback(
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
        U = s.useCallback(() => {
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nN), et(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && O(n, i) ? (et(t, { type: "commit", shape: n }), en(t)) : _());
        }, [t, i, h, _]),
        K = s.useCallback(() => J(t), [t]),
        W = s.useCallback(() => et(t, { type: "undo" }), [t]),
        H = s.useCallback(() => et(t, { type: "redo" }), [t]),
        V = s.useCallback(() => et(t, { type: "clear" }), [t]),
        X = s.useRef({ tool: y, selected: N, exit: K, undo: W, redo: H });
    if (
        (s.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: K, undo: W, redo: H };
        }),
        s.useEffect(() => {
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, tY.Cw)((0, tY.vq)(e.target, HTMLElement) ? e.target : null) ||
                    null != j.current
                )
                    return;
                let { tool: n, selected: l, exit: r, undo: i, redo: a } = X.current,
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
                    (e.preventDefault(), et(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nE[s];
                null != u && (e.preventDefault(), ee(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        s.useEffect(() => {
            if (A) return (tZ.A.disable(), () => tZ.A.enable());
        }, [A]),
        null == i)
    )
        return null;
    let Y = Math.max(8, i.left - c - 8),
        Z = null == N ? null : G(null == b.current ? N : D(N, h.dx, h.dy), i);
    return (0, tX.createPortal)(
        (0, a.jsxs)("div", {
            children: [
                (0, a.jsx)("div", {
                    className: nc.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, a.jsxs)("div", {
                    className: nc.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, a.jsx)("canvas", {
                            ref: p,
                            className: nc.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eo.intl.string(eu.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : I },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: U,
                            onPointerCancel: U,
                        }),
                        null == Z
                            ? null
                            : (0, a.jsxs)("div", {
                                  className: nc.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, a.jsx)("span", { className: nc.p$, "data-corner": "nw" }),
                                      (0, a.jsx)("span", { className: nc.p$, "data-corner": "ne" }),
                                      (0, a.jsx)("span", { className: nc.p$, "data-corner": "sw" }),
                                      (0, a.jsx)("span", { className: nc.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, a.jsx)(t3, {
                          projectId: t,
                          anchor: "point",
                          at: { x: i.left + u.at.x * i.width, y: i.top + u.at.y * i.height },
                          bounds: i,
                          kind: "",
                          placeholder: eo.intl.string(eu.default["8gX1lw"]),
                          label: eo.intl.string(eu.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, tJ.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, a.jsx)("div", {
                    ref: x,
                    className: nc.ej,
                    style: { left: Y, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, a.jsx)(nw, { projectId: t, state: n, onExit: K, onUndo: W, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nR = n(308081),
    nT = n(516521),
    nL = n(683071),
    nD = n(789645),
    n$ = n(65593),
    nO = n(218394),
    nq = n(115982),
    nF = n(886540);
function nG(e) {
    return !(0, nF.BL)(e) && !0 !== e.stopRequested;
}
var nU = n(104317),
    nB = n(643278),
    nz = n(566424),
    nK = n(289873),
    nW = n(683063),
    nH = n(140735),
    nV = n(320448),
    nX = n(138212);
function nY(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: s, ...u } = e,
        o = c()(nX.wx, null != n && nX.o5, i),
        d = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(x.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, a.jsxs)("section", {
        className: c()(nX.Nr, r),
        ...u,
        children: [
            null != s
                ? (0, a.jsx)(eg.D, { className: o, ...s, children: d })
                : (0, a.jsx)("header", { className: o, children: d }),
            l,
        ],
    });
}
var nZ = n(148590);
function nJ(e) {
    let { children: t } = e;
    return (0, a.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function nQ(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: u, ...o } = e,
        d = s.useId(),
        [f, m] = s.useState(!l),
        [h, g] = s.useState(l);
    h !== l && (g(l), m(!l));
    let p = s.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, a.jsxs)(nY, {
        ...o,
        title: t,
        trailing: x
            ? (0, a.jsxs)("span", {
                  className: nZ.ZY,
                  children: [
                      n,
                      l
                          ? (0, a.jsx)(nV.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: c()(nZ.vg, f && nZ.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: c()(l && nZ.y6, !f && nZ.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, a.jsx)("div", {
                id: d,
                className: c()(l && nZ.PH, !f && nZ.yB),
                inert: !f,
                children: (0, a.jsx)("div", {
                    className: nZ.p7,
                    children: (0, a.jsx)("div", { className: r, children: u }),
                }),
            }),
        ],
    });
}
n(321073);
var n0 = n(883646);
let n1 = [];
function n2(e) {
    let { status: t } = e;
    return (0, a.jsxs)("span", {
        className: c()(n0.xL, {
            [n0.Vb]: "in_progress" === t,
            [n0.cT]: "completed" === t,
            [n0.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return eo.intl.string(eu.default.KvBdun);
                case "in_progress":
                    return eo.intl.string(eu.default["m5G9+S"]);
                case "unfinished":
                    return eo.intl.string(eu.default.lRpwhD);
                default:
                    return eo.intl.string(eu.default.sPGeWi);
            }
        })(t),
        children: [
            (0, a.jsx)(nK.y, {
                type: nK.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: n0.Qd,
                itemClassName: n0.xB,
                "aria-hidden": !0,
            }),
            (0, a.jsx)("svg", {
                className: n0.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, a.jsx)("path", { className: n0.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function n3(e) {
    let { agents: t, active: n } = e,
        l = s.useMemo(() => (n ? t : n1), [n, t]),
        r = s.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        i = l.map((e) => e.key).join("\0"),
        [u, o] = s.useState(l),
        [c, d] = s.useState(i),
        [f, m] = s.useState(!1);
    c !== i && (d(i), o([...l, ...u.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
    let h = u.some((e) => !r.has(e.key));
    if (
        (s.useEffect(() => {
            if (!h) return;
            let e = setTimeout(() => o(l), n ? 200 : 250);
            return () => clearTimeout(e);
        }, [h, l, n]),
        s.useEffect(() => {
            if (!n || 0 === u.length) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => m(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [n, u.length]),
        0 === u.length)
    )
        return null;
    let g = u.slice(0, 3),
        p = u.length - g.length;
    return (0, a.jsxs)("span", {
        className: n0.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: s } = n;
                return (0, a.jsx)(
                    nW.u,
                    {
                        asset: (0, a.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, a.jsx)("span", {
                            className: n0.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, a.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            p > 0
                ? (0, a.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: n0.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function n5(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: i = !0 } = e,
        u = (function (e) {
            let t = e.join("\0"),
                [n, l] = s.useState(() => new Set(e)),
                [r, i] = s.useState(t),
                [a, u] = s.useState(() => new Set());
            return (
                r !== t && (i(t), l(new Set(e)), u(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                s.useEffect(() => {
                    if (0 === a.size) return;
                    let e = 0,
                        t = requestAnimationFrame(() => {
                            e = requestAnimationFrame(() => u(new Set()));
                        });
                    return () => {
                        (cancelAnimationFrame(t), cancelAnimationFrame(e));
                    };
                }, [a]),
                a
            );
        })(s.useMemo(() => n.map((e) => e.id), [n])),
        o =
            ((t = (r ?? n1).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
            s.useMemo(
                () =>
                    (function (e) {
                        let t = new Map();
                        for (let n of e) {
                            if (null == n.todoId || "" === n.todoId) continue;
                            let e = t.get(n.todoId);
                            null != e ? e.push(n) : t.set(n.todoId, [n]);
                        }
                        return t;
                    })(r ?? n1),
                [t],
            ));
    return (0, a.jsxs)("ul", {
        className: n0.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, a.jsxs)(
                    "li",
                    {
                        className: c()(n0.AS, { [n0.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, a.jsx)(n2, { status: n }),
                            (0, a.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: n0.iV,
                                selectable: !0,
                                children: (0, a.jsx)("span", {
                                    className: n0.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, a.jsx)(n3, { agents: o.get(e.id) ?? n1, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, a.jsxs)("li", {
                      className: n0.AS,
                      "data-provisional": !0,
                      children: [
                          (0, a.jsx)(n2, { status: "pending" }),
                          (0, a.jsx)(x.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: n0.iV,
                              selectable: !0,
                              children: (0, a.jsx)("span", { className: n0.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function n4(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eo.intl.formatToPlainString(eu.default["P/I+JW"], { completed: u, total: o }),
        d = eo.intl.formatToPlainString(eu.default["7tzwKB"], { completed: u, total: o });
    return (0, a.jsx)(nQ, {
        title: eo.intl.string(eu.default.RtzECX),
        meta: (0, a.jsx)(nJ, { children: c }),
        superseded: s,
        className: n0.Nr,
        bodyClassName: n0.rf,
        beforeBody: r && !s ? (0, a.jsx)(nH.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, a.jsx)(n5, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var n7 = n(308665),
    n8 = n(59678),
    n6 = n(903847);
function n9(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: i, agents: u, onJumpToActivity: o } = e,
        d = null != n,
        [f, m] = s.useState(n ?? "top"),
        [h, g] = s.useState(d),
        [p, x] = s.useState(!1),
        [v, b] = s.useState(!1),
        [j, y] = s.useState(d);
    (j !== d && (y(d), null != n ? (m(n), g(!0)) : (x(!1), b(!1))),
        s.useEffect(() => {
            if (d || !h) return;
            let e = setTimeout(() => g(!1), 150);
            return () => clearTimeout(e);
        }, [d, h]),
        s.useEffect(() => {
            if (!h || !d) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => x(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [h, d]));
    let [w, k] = s.useState(!1),
        [A, S] = s.useState(!1),
        [C, I] = s.useState(v);
    (C !== v && (I(v), v ? k(!0) : S(!1)),
        s.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        s.useEffect(() => {
            if (!w || !v) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => S(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [w, v]));
    let N = null != l && l.length > 0,
        E = s.useCallback(() => b((e) => !e), []);
    return h
        ? (0, a.jsxs)("div", {
              className: n6.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, a.jsxs)("div", {
                      className: c()(n6.vK, { [n6.ho]: p && d, [n6.ET]: !d }),
                      children: [
                          null == o
                              ? (0, a.jsx)("ol", {
                                    className: c()(n6.Rk, n8.pj),
                                    "data-live": "true",
                                    children: (0, a.jsx)(nz.A, {
                                        glyph: (0, a.jsx)(n7.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, a.jsx)(eg.D, {
                                    className: n6.pZ,
                                    onClick: o,
                                    "aria-label": eo.intl.string(eu.default.hEK6qu),
                                    children: (0, a.jsx)("ol", {
                                        className: c()(n6.Rk, n8.pj),
                                        "data-live": "true",
                                        children: (0, a.jsx)(nz.A, {
                                            glyph: (0, a.jsx)(n7.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, a.jsx)(eh.m, {
                                    text: eo.intl.string(eu.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, a.jsx)(eg.D, {
                                        className: n6.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eo.intl.string(eu.default.RtzECX),
                                        children: (0, a.jsx)(nB.ClipboardListIcon, {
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
                      ? (0, a.jsx)("div", {
                            className: c()(n6.vB, { [n6.pg]: v && A, [n6.ui]: !v }),
                            children: (0, a.jsx)(n4, {
                                todos: l,
                                provisional: i,
                                agents: u,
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
let le = new Map(),
    lt = (0, k.D)(() => ({ byMessageKey: {} }));
function ln(e, t) {
    let { [e]: n, ...l } = lt.getState().byMessageKey;
    lt.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var ll = n(195880),
    lr = n(287111),
    li = n(16619);
function la(e) {
    let t = (0, li.qh)("ConjureClarificationProjectPicker");
    return s.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var ls = n(337232),
    lu = n(890497),
    lo = n(103557),
    lc = n(29073),
    ld = n(590077);
function lf(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: i } = e,
        u = (function (e, t, n, l, r) {
            let i = la(e),
                [a, u] = s.useState(null),
                [o, c] = s.useState([]),
                [d, f] = s.useState(t.prompt),
                [m, h] = s.useState(!1),
                [g, p] = s.useState(!1),
                x = s.useRef(new Map()),
                v = s.useRef(!1),
                b = s.useRef(!1),
                j = s.useMemo(() => i.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [i, o]),
                y = s.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                w = s.useMemo(() => {
                    let e = a ?? y;
                    return j.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [a, y, j]),
                k = s.useMemo(() => j.filter((e) => w.includes(e.projectId)), [j, w]),
                A = s.useCallback((e) => {
                    u(e.slice(0, 10));
                }, []),
                S = d.trim(),
                C = n && !m && (k.length > 0 ? "" !== S : o.length > 0),
                I = s.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, lr.RQ)(
                                      e,
                                      (function (e) {
                                          let t = new Map();
                                          for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                          return Array.from(t, (e) => {
                                              let [t, n] = e,
                                                  l = n
                                                      .map((e) =>
                                                          eo.intl.formatToPlainString(eu.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = eo.intl.formatToPlainString(eu.default.jZlNst, { targets: l });
                                              return `${r}

${t}`;
                                          }).join("\n\n");
                                      })(t),
                                  ));
                    },
                    [r, e],
                ),
                N = s.useCallback(() => {
                    let t, n;
                    if (!C) return;
                    if (0 === k.length) return void I(o);
                    (h(!0), p(!1));
                    let l =
                        ((t = e5.Ay.getProject(e)?.name ?? e),
                        (n = eo.intl.formatToPlainString(eu.default.ScoZLp, { name: t, projectId: e })),
                        `${S}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, ll.m)() }), x.current.set(e.projectId, t)),
                                (0, ls.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = k.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: S }))];
                        if (t.length === k.length || v.current) {
                            n.length > 0 && I(n);
                            return;
                        }
                        (c(n), u(k.filter((e) => !t.includes(e)).map((e) => e.projectId)), h(!1), p(!0));
                    });
                }, [C, I, o, e, k, S]),
                E = s.useCallback(() => {
                    ((v.current = !0), o.length > 0 && !m && I(o), l());
                }, [I, o, l, m]);
            return {
                projects: j,
                targetIds: w,
                setTargetIds: A,
                prompt: d,
                setPrompt: f,
                sending: m,
                failed: g,
                canSubmit: C,
                submit: N,
                dismiss: E,
            };
        })(t, n, l, r, i),
        o = s.useMemo(
            () =>
                u.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [u.projects],
        ),
        d = `${n.id}-heading`;
    return (0, a.jsxs)("section", {
        className: c()(lc.nd, lc.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, a.jsxs)("div", {
                className: lc.wx,
                children: [
                    (0, a.jsx)(x.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lc.TK,
                        children: n.summary,
                    }),
                    (0, a.jsx)(tf.K, {
                        icon: nD.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": eo.intl.string(eu.default.KQUuAZ),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: ld.r,
                children: [
                    0 === o.length
                        ? (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.TbbzW5),
                          })
                        : (0, a.jsx)(lu.Z, {
                              label: eo.intl.string(eu.default["29gr8j"]),
                              placeholder: eo.intl.string(eu.default.twlOb6),
                              options: o,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...u.targetIds],
                              onSelectionChange: u.setTargetIds,
                              disabled: u.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, a.jsx)(lo.f, {
                        label: eo.intl.string(eu.default.XZNsDA),
                        value: u.prompt,
                        onChange: u.setPrompt,
                        maxLength: 4e3,
                        disabled: u.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: u.failed ? eo.intl.string(eu.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: lc.qr,
                children: (0, a.jsx)("div", {
                    className: lc.zt,
                    children: (0, a.jsx)(v.$, {
                        variant: "primary",
                        size: "sm",
                        text: eo.intl.string(eu.default.gG4j6o),
                        disabled: !u.canSubmit,
                        loading: u.sending,
                        onClick: u.submit,
                    }),
                }),
            }),
        ],
    });
}
var lm = n(47167),
    lh = n(734057),
    lg = n(994500),
    lp = n(360047);
function lx(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lv = n(652215);
function lb(e) {
    return 0 === e.options.length && null == e.input;
}
function lj(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function ly(e, t, n) {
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
function lw(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lk(e, t, n, l) {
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
let lA = {
    [lv.rbe.GUILD_TEXT]: "text",
    [lv.rbe.GUILD_VOICE]: "voice",
    [lv.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lv.rbe.GUILD_STAGE_VOICE]: "stage",
    [lv.rbe.GUILD_FORUM]: "forum",
    [lv.rbe.GUILD_MEDIA]: "media",
};
function lS(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lh.A.getChannel(t)?.type) ? void 0 : lA[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = y.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let lC = { channel: "#", role: "@", user: "@", project: "", server: "" },
    lI = {
        channel: [eu.default["9+dfPT"], eu.default.pGSJqE],
        role: [eu.default["2VkCoD"], eu.default.c8YlX8],
        user: [eu.default.GZIAxl, eu.default["4bptbQ"]],
        project: [eu.default.twlOb6, eu.default.twlOb6],
        server: [eu.default.ZWXDeI, eu.default.ZWXDeI],
    };
function lN(e, t) {
    return eo.intl.string(lI[e][+!!t]);
}
var lE = n(658675),
    l_ = n(22231),
    lM = n(123292),
    lP = n(900797),
    lR = n(847374),
    lT = n(331322),
    lL = n(771871),
    lD = n(700915),
    l$ = n(985965),
    lO = n(831819);
function lq(e) {
    let { link: t, disabled: n } = e,
        l = s.useId(),
        [r, i] = s.useState(!1),
        u = s.useRef(null),
        { sentence: o, options: c } = t.data,
        d = c.length > 1,
        f = s.useMemo(() => c.map((e) => ({ name: e.label, value: e.build })), [c]);
    return (
        s.useEffect(() => {
            r && u.current?.querySelector("input:checked")?.focus();
        }, [r]),
        (0, a.jsx)("div", {
            className: lO.Nz,
            children: (0, a.jsxs)(lT.B, {
                gap: 4,
                children: [
                    (0, a.jsx)(lD.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, a.jsx)(l$.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, a.jsxs)("div", {
                              className: lO.em,
                              children: [
                                  (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(x.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, a.jsx)(lM.Q, {
                                                    text: eo.intl.string(eu.default.I5F6YX),
                                                    textVariant: "body-sm/medium",
                                                    disabled: n,
                                                    onClick: () => i(!0),
                                                }),
                                            ],
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    r && d
                        ? (0, a.jsxs)("div", {
                              ref: u,
                              className: lO.zM,
                              children: [
                                  (0, a.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, a.jsx)(lL.z, {
                                      "aria-labelledby": l,
                                      options: f,
                                      value: t.value,
                                      disabled: n,
                                      onChange: t.onChange,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
        })
    );
}
var lF = n(344587),
    lG = n(155078);
function lU(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lB = [];
function lz(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eo.intl.string(eu.default.ZZ641e)
          : eo.intl.string(1 === e.options.length ? eu.default["2g3gk9"] : eu.default.dkzChE);
}
var lK = n(762026);
function lW(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function lH(e, t) {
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
var lV = n(682163),
    lX = n(300344),
    lY = n(614733),
    lZ = n(904363),
    lJ = n(950902),
    lQ = n(136722),
    l0 = n(778858),
    l1 = n(808728),
    l2 = n(696451),
    l3 = n(71393),
    l5 = n(488926),
    l4 = n(426035),
    l7 = n(246338);
let l8 = lQ.kg(lv.xBc.VIEW_CHANNEL, lv.xBc.SEND_MESSAGES);
var l6 = n(384017);
function l9(e) {
    let {
            guildId: t,
            question: n,
            value: l,
            disabled: r,
            onChange: i,
            onFocus: s,
            onBlur: u,
            options: o,
            placeholder: c,
            onQueryChange: d,
            matchSorterOptions: f,
        } = e,
        m = !0 === n.multi_select,
        h = l.map((e) => e.id);
    function g(e) {
        return lS(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
    }
    let p = {
        options: o,
        placeholder: c,
        disabled: r,
        onQueryChange: d,
        matchSorterOptions: f,
        onFocus: s,
        onBlur: u,
        fullWidth: !0,
        maxOptionsVisible: 4,
        label: n.question,
        hideLabel: !0,
    };
    return (0, a.jsx)("div", {
        className: l6.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, a.jsx)(lu.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(g(e), t),
              })
            : (0, a.jsx)(lu.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : g([e]), t),
              }),
    });
}
function re(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, lX.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: u, onChange: o } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, d.bG)(
                    [e5.Ay],
                    () => {
                        let e = t ? e5.Ay.getProject(l) : null;
                        return null == e ? null : (0, l4.ug)(e);
                    },
                    [l, t],
                )),
                s.useEffect(() => {
                    null == r || null == n || l2.Ay.isMember(r, n) || l0.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, d.bG)(
                    [l1.A, l2.Ay, l3.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = l3.A.getGuild(r)?.safetyAlertsChannelId,
                            l = l1.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, l7.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && l2.Ay.isMember(r, n))
                            return l5.$3({ permission: l8, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? lQ.BY;
                        return lQ.X8(s, l8) ? null : a;
                    },
                    [r, n, t, i.channel_filter],
                )),
            f = s.useRef(null),
            m = s.useRef(!1);
        s.useEffect(() => {
            if (!m.current && !u && null != r) {
                if (null == f.current) {
                    if (a.length > 0) m.current = !0;
                    else if (null != c) {
                        var e;
                        ((f.current = c.id),
                            o(((e = []), lS("channel", [c.id], () => (0, lm.m1)(c, y.default, lg.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== f.current ? (m.current = !0) : null == c && ((m.current = !0), o([], r));
            }
        }, [c, u, r, o, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, a.jsx)(l9, { ...r, guildId: n, options: i, placeholder: lN("channel", !0 === r.question.multi_select) });
}
function rt(e) {
    let { guildId: t, ...n } = e,
        l = (0, lZ.A)(t);
    return (0, a.jsx)(l9, { ...n, guildId: t, options: l, placeholder: lN("role", !0 === n.question.multi_select) });
}
function rn(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, lY.A)(t);
    return (0, a.jsx)(l9, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: lN("user", !0 === n.question.multi_select),
    });
}
function rl(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = la(t),
        i = s.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === i.length ? n : (0, a.jsx)(l9, { ...l, options: i, placeholder: lN("project", !1) });
}
function rr(e) {
    let t = e.target;
    (0, tY.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function ri(e) {
    let { fallback: t, ...n } = e,
        l = (0, li.z9)("ConjureClarificationEntityPicker"),
        r = s.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(lV.Ay, { guild: e, size: lV.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, a.jsx)("div", {
              onFocus: rr,
              onMouseUp: rr,
              children: (0, a.jsx)(l9, { ...n, options: r, placeholder: lN("server", !1) }),
          });
}
function ra(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, lJ.Tj)(t, !0);
    if ("project" === l.question.input) return (0, a.jsx)(rl, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, a.jsx)(ri, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, a.jsx)(re, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, a.jsx)(rt, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, a.jsx)(rn, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rs = n(87221),
    ru = n(26430),
    ro = n(750943),
    rc = n(173936),
    rd = n(95477),
    rf = n(256905),
    rm = n(490707),
    rh = n(800284),
    rg = n(907702);
function rp(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: u, handleError: o } = (0, rm._)(t, n),
        [d, f] = s.useState(null),
        m = null != i && d === i;
    return u
        ? (0, a.jsxs)("span", {
              className: c()(rg.Gt, rg.b6),
              children: [
                  (0, a.jsx)(rs.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, a.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eo.intl.string(eu.default.lhgD88),
                  }),
              ],
          })
        : (0, a.jsx)("span", {
              className: c()(rg.Gt, { [rg.iP]: !m }),
              children:
                  null != i
                      ? (0, a.jsx)("img", {
                            src: i,
                            alt: l,
                            className: rg.Sl,
                            onLoad: (e) => {
                                f(i);
                                let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
                                t > 0 && n > 0 && r({ width: t, height: n });
                            },
                            onError: o,
                            draggable: !1,
                        })
                      : null,
          });
}
function rx(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: i,
            selected: s,
            disabled: u,
            reachable: o,
            tabbable: d,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: g,
            onRemove: p,
        } = e,
        v = eo.intl.formatToPlainString(eu.default.JGjZMs, { answer: r.label });
    return (0, a.jsxs)("div", {
        className: c()(rg.Vs, { [rg.Q9]: s, [rg.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, a.jsxs)(eg.D, {
                className: c()(rg.Up, { [rg.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": eo.intl.formatToPlainString(eu.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: o && d ? 0 : -1,
                children: [
                    (0, a.jsxs)("span", {
                        className: rg.$_,
                        children: [
                            null != r.image
                                ? (0, a.jsx)(rp, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, a.jsx)("span", { className: rg.Gt }),
                            (0, a.jsx)("span", {
                                className: rg.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, a.jsx)(lE.P, { checked: s, disabled: u })
                                    : (0, a.jsx)(lL.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, a.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rg.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lG.E)(t) : "")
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
                ? (0, a.jsx)("span", {
                      className: rg.B4,
                      children: (0, a.jsx)(eh.m, {
                          text: eo.intl.string(eu.default.HQEXJM),
                          children: (0, a.jsx)(tf.K, {
                              icon: nn.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: p,
                              disabled: u,
                              "aria-label": eo.intl.string(eu.default.HQEXJM),
                              tabIndex: o ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, a.jsx)("span", {
                        className: rg.B4,
                        children: (0, a.jsx)(eh.m, {
                            text: eo.intl.string(eu.default["4/eeDD"]),
                            children: (0, a.jsx)(tf.K, {
                                icon: ru.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => m(r),
                                "aria-label": v,
                                tabIndex: o && d ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function rv(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i = !0, onPick: u, own: o } = e,
        d = !0 === n.multi_select,
        { options: f } = n,
        m = f.length > 4 ? "gallery" : "row",
        h = s.useRef(null),
        g = s.useRef(new Map()),
        [p, x] = s.useState(null),
        v = null != p && f.some((e) => e.id === p) ? p : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = s.useMemo(() => {
            var e;
            return null == o.image
                ? null
                : ((e = o.image),
                  {
                      id: `own:${e.attachment.id}`,
                      label: eo.intl.string(eu.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [o.image]),
        j = s.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, tJ.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rf.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rh.B)(t, n[l].image.attachment_id),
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
        y = s.useCallback(
            (e, t) => {
                let n = (f.findIndex((t) => t.id === e.id) + t + f.length) % f.length,
                    l = f[n];
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), d || r || u(l));
            },
            [r, d, u, f],
        );
    return (0, a.jsxs)("div", {
        className: rg.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, a.jsxs)("div", {
                      ref: h,
                      className: c()(rg.fF, "gallery" === m ? rg.nV : rg.nM, { [rg.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, a.jsx)(
                                  rx,
                                  {
                                      projectId: t,
                                      option: e,
                                      multi: d,
                                      selected: l.includes(e.id),
                                      disabled: r,
                                      reachable: i,
                                      tabbable: d || e.id === v,
                                      onPick: (e) => {
                                          (x(e.id), u(e));
                                      },
                                      onView: j,
                                      onArrow: y,
                                      onMeasured: (t) => g.current.set(e.id, t),
                                  },
                                  e.id,
                              ),
                          ),
                          null != b
                              ? (0, a.jsx)(
                                    rx,
                                    {
                                        projectId: t,
                                        option: b,
                                        multi: d,
                                        selected: o.selected,
                                        disabled: r,
                                        reachable: i,
                                        tabbable: !0,
                                        onPick: o.onPick,
                                        onView: j,
                                        onArrow: () => void 0,
                                        onMeasured: (e) => g.current.set(b.id, e),
                                        onRemove: o.onRemove,
                                    },
                                    b.id,
                                )
                              : null,
                      ],
                  }),
            (0, a.jsx)(rb, {
                projectId: t,
                own: o,
                disabled: r,
                reachable: i,
                uploadText: eo.intl.string(/\bicons?\b/i.test(n.question) ? eu.default.qU4WN6 : eu.default.cbMDDB),
            }),
        ],
    });
}
function rb(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: i } = e,
        u = s.useRef(null),
        [o, c] = s.useState(!1),
        [d, f] = s.useState(""),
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
    return (0, a.jsxs)("div", {
        className: rg.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, a.jsxs)("div", {
                className: rg.QJ,
                children: [
                    (0, a.jsx)(v.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: ro.ImagePlusIcon,
                        text: i,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, a.jsx)(v.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: rc.LinkIcon,
                              text: eo.intl.string(eu.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, a.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rg.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lr.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, a.jsxs)("div", {
                      className: rg.vG,
                      children: [
                          (0, a.jsx)("div", {
                              className: rg.Hs,
                              children: (0, a.jsx)(rd.k, {
                                  label: eo.intl.string(eu.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eo.intl.string(eu.default.AVhvn8),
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
                          (0, a.jsxs)("div", {
                              className: rg.gd,
                              children: [
                                  (0, a.jsx)(v.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eo.intl.string(eu.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, a.jsx)(lM.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eo.intl.string(eu.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, a.jsx)(x.E, {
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
function rj(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: u } = e,
        o = s.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, a.jsxs)(eg.D, {
        className: c()(l6.uK, { [l6.ue]: l, [l6.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eo.intl.formatToPlainString(d ? eu.default["2p6UFz"] : eu.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? o : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: i ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, a.jsx)("span", { className: l6.dy, children: (0, a.jsx)(lE.P, { checked: u, disabled: l }) })
                : (0, a.jsx)("span", { className: l6.Gy, "aria-hidden": !0, children: n }),
            (0, a.jsxs)("span", {
                className: l6.qO,
                children: [
                    (0, a.jsx)("span", {
                        className: l6.l8,
                        children: (0, a.jsx)(x.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: l6.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, a.jsx)(x.E, {
                              tag: "span",
                              id: o,
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: t.detail,
                          })
                        : null,
                ],
            }),
            d
                ? (0, a.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: l6.rM,
                      children: eo.intl.string(eu.default.zku6r1),
                  })
                : null,
        ],
    });
}
function ry(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lU(n)
        ? (0, a.jsx)(rv, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: s, own: u })
        : (0, a.jsx)(a.Fragment, {
              children: n.options.map((e, t) =>
                  (0, a.jsx)(
                      rj,
                      {
                          option: e,
                          position: t + 1,
                          disabled: r,
                          selected: o ? l.includes(e.id) : void 0,
                          onPick: s,
                          reachable: i,
                      },
                      e.id,
                  ),
              ),
          });
}
let rw = [],
    rk = [];
function rA(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: i,
            disabled: s,
            ownImage: u,
            ownSelected: o,
        } = e,
        d = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? eo.intl.string(eu.default.tE8qbz) : lz(n);
    return (0, a.jsxs)("div", {
        className: c()(l6.Ge, l6.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, a.jsx)(x.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: l6.aK,
                      children: f,
                  }),
            (0, a.jsx)(ry, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: lH(u, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lU(n))
                ? null
                : (0, a.jsxs)("div", {
                      className: l6.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: l6.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(l_.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, a.jsx)("span", { className: c()(l6.Pu, l6.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, a.jsx)("div", {
                      className: l6.$0,
                      children: (0, a.jsx)(lM.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eo.intl.string(eu.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function rS(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: i } = e,
        [u, o] = s.useState({}),
        [f, m] = s.useState({}),
        [h, g] = s.useState({}),
        [p, b] = s.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [j, y] = s.useState({}),
        { builds: w, linkFor: k } = (function (e, t, n) {
            let l = s.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lx(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, i] = s.useState({}),
                [a, u] = s.useState({}),
                o = s.useRef(new Set());
            s.useEffect(() => {
                for (let e of Object.values(l))
                    o.current.has(e.key) ||
                        (o.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, lp.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let c = (0, d.cf)(
                [e5.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e5.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: s.useMemo(
                    () =>
                        Object.fromEntries(
                            Object.entries(l).flatMap((e) => {
                                let [t, n] = e,
                                    l = a[n.key];
                                return null == l ? [] : [[t, l]];
                            }),
                        ),
                    [a, l],
                ),
                linkFor: s.useCallback(
                    (i) => {
                        let s = l[i],
                            o = null == s ? null : r[s.key],
                            d = n[i]?.[0]?.name,
                            f = c[e]?.name;
                        if (null == s || null == o || null == d || null == f) return null;
                        let m = s.caller === e,
                            h = c[s.caller],
                            g = {
                                caller: m ? f : d,
                                target: m ? d : f,
                                targetLive: o.live,
                                targetHasPreview: o.hasPreview,
                                callerHasPreview: null == h || (0, eH._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = a[s.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: c[s.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, lK.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, lK.Bw)(g, p),
                            value: p,
                            aria: (0, lK.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [s.key]: e })),
                        };
                    },
                    [a, t, n, l, e, c, r],
                ),
            };
        })(n, l, p),
        [A, S] = s.useState(!1),
        [C, I] = s.useState(0),
        [N, E] = s.useState(null),
        [_, M] = s.useState(null),
        [P, R] = s.useState(null),
        [T, L] = s.useState(!1),
        D = s.useRef(null),
        [$, O] = s.useState(null),
        q = s.useRef(null),
        F = s.useRef(0),
        G = null == r,
        U = l.questions.length,
        B = Math.min(C, U - 1),
        z = l.questions[B],
        [K, W] = s.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = s.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        J = lU(z),
        Q = Z ? eo.intl.string(eu.default.tE8qbz) : lz(z),
        ee = Z
            ? (h[z.id] ?? rw)
            : ((t = u[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lB),
        et = (function (e, t, n) {
            let [l, r] = s.useState({}),
                [i, a] = s.useState({}),
                [u, o] = s.useState({}),
                c = eo.intl.string(eu.default.wTsP5l),
                d = s.useCallback((e) => l[e] ?? null, [l]),
                f = s.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : lW(t[e.id])),
                    [t, l, u],
                ),
                m = s.useCallback(
                    (e) => {
                        let t = l[e.id];
                        return null != t && !0 === u[e.id] ? { attachment: t.attachment, text: c } : void 0;
                    },
                    [c, l, u],
                ),
                h = s.useCallback(
                    (s, u) => {
                        let d = s.id,
                            m = !0 === s.multi_select,
                            h = l[d] ?? null;
                        if (u) return lH(h, f(s));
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
                                    null != l && (0, tJ.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
                                );
                            }),
                                g({ busy: null, error: null }),
                                m ? o((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: p(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(s),
                            busy: i[d]?.busy ?? null,
                            error: i[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? o((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: p(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, tJ.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !lW(e[d])) return e;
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
                                                error: { source: "upload", text: eo.intl.string(eu.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, tJ.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eo.intl.string(eu.default.l79PMc),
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
        })(n, u, o),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ei } = (0, lF.Q)(z.question),
        ea = er === z.question,
        es = ea && V?.id === z.id && V.truncated;
    s.useLayoutEffect(() => {
        if (null == $ || H || !ea) return;
        function e() {
            if (null == $) return;
            let e = $.scrollHeight > $.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe($), () => t.disconnect());
    }, [ea, $, z.id, H]);
    let ec = eo.intl.string(H ? eo.t.iTcuma : eo.t.dcl9MQ),
        ed = s.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = lw(t, n);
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
                                              let r = lx(e, t, [n]);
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
                                              return (0, lp.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, w, r);
            },
            [l, w, r, n],
        ),
        ef = s.useCallback(
            (e, t) => {
                F.current += 1;
                let n = F.current;
                (E({ direction: t, moves: n }),
                    M({ question: z, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    I(e));
            },
            [Y, en, el, z, ee],
        ),
        em = s.useCallback(() => {
            let e = D.current,
                t = q.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    s.useLayoutEffect(() => {
        let e = D.current,
            t = q.current;
        if (null == e || null == t) return;
        em();
        let n = new ResizeObserver(em);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [em]);
    let ep = N?.moves;
    s.useEffect(() => {
        if (null == ep) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ep]);
    let ex = s.useCallback(
            (e) => {
                let t = ly(l, e, B);
                null == t ? ed(e) : ef(t, t < B ? "back" : "forward");
            },
            [l, B, ed, ef],
        ),
        ev = s.useCallback(
            (e) => {
                if (G) return;
                let t = { ...u, [z.id]: e };
                (o(t), ex(t));
            },
            [ex, u, G, z.id],
        ),
        eb = s.useCallback(() => {
            G || 0 === B || ef(B - 1, "back");
        }, [G, B, ef]),
        ej = B > 0 && !G,
        ey = s.useCallback(
            (e) => {
                m((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                J ? G || o((e) => ({ ...e, [z.id]: t })) : ev(t);
            },
            [G, J, z.id, ev],
        ),
        ew = s.useCallback(() => {
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: eo.intl.string(eu.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = s.useMemo(() => (Z ? lk(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eS = p[z.id] ?? rk,
        eC = k(z.id),
        eI = s.useMemo(() => {
            var e, t;
            let n;
            return null != z.input
                ? ((e = z.input),
                  (t = j[z.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: eS,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...eS.map((t) => (t.name.startsWith(lC[e]) ? t.name : `${lC[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eS, z.id, z.input]),
        eN = s.useCallback(
            (e, t) => {
                (b((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = s.useCallback(() => S(!0), []),
        e_ = s.useCallback(() => S(!1), []),
        eM = et.controlsFor(z, G),
        eP = s.useMemo(() => {
            var e;
            let t;
            return (
                (e = u[z.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: eo.intl.string(eu.default.wTsP5l) };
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
                        ? lk(z, [t.optionId], Y)
                        : lk(z, [], Y, t)
            );
        }, [u, Y, z]),
        eR = s.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, eA ?? eP, Y),
            [Y, eA, eP, eI],
        ),
        eT = s.useCallback(() => {
            null != eR && ev(eR);
        }, [eR, ev]),
        [eL, eD] = s.useState(!1),
        [e$, eO] = s.useState(!1);
    s.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eD(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eq = s.useCallback(() => {
            null != i && (eO(!0), setTimeout(i, 150));
        }, [i]),
        eF = eR ?? (null == eI && null == eA ? (u[z.id] ?? null) : null),
        eG = s.useMemo(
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
                          return null == ly(e, r, n) && "" === lw(e, r) ? null : r;
                      })(l, u, B)
                    : null,
            [u, l, B, eF],
        ),
        eU = null != eG,
        eB = (null != eF || eU) && !G,
        ez = B === U - 1,
        eK = s.useCallback(() => {
            G || (null != eF ? ev(eF) : null != eG && (o(eG), ex(eG)));
        }, [ex, G, eF, ev, eG]),
        eW = s.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, tY.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tY.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tY.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && eB && (e.preventDefault(), eK())));
            },
            [ej, eB, eb, eK],
        ),
        eV =
            J && !0 !== z.upload
                ? null
                : (0, a.jsxs)("div", {
                      className: l6.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: l6.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(l_.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, a.jsx)(t0.y, {
                              value: Y,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  m((e) => ({ ...e, [z.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eT());
                              },
                              placeholder: eo.intl.string(lb(z) ? eu.default.yLN1x6 : eu.default["tOC+tn"]),
                              "aria-label": eo.intl.formatToPlainString(eu.default["4JeYPB"], { question: z.question }),
                              disabled: G,
                              rows: 1,
                              className: l6.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, a.jsxs)("section", {
        className: c()(l6.$O, { [l6.fI]: eL && !e$, [l6.Oh]: e$ }),
        role: "dialog",
        "aria-label": z.question,
        "data-conjure-clarification": l.id,
        "data-state": G ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": B,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, a.jsxs)("div", {
                className: l6.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, a.jsxs)("div", {
                        ref: D,
                        className: l6.wx,
                        children: [
                            (0, a.jsx)(x.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: c()(lc.TK, l6.R_, { [l6.TB]: "exit" === ei, [l6.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, a.jsx)("div", {
                                      className: lc.Q7,
                                      children: (0, a.jsx)(eh.m, {
                                          text: ec,
                                          children: (0, a.jsx)(tf.K, {
                                              icon: H ? lP.ChevronSmallUpIcon : lR.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => W({ id: z.id, expanded: !H }),
                                              "aria-label": ec,
                                              "aria-controls": `${z.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, a.jsx)(eg.D, {
                                      className: c()(lc.gb, lc.Q7),
                                      onClick: eq,
                                      "aria-label": eo.intl.string(eu.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, a.jsx)(nD.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: l6.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, a.jsxs)("div", {
                            className: l6.I,
                            children: [
                                (0, a.jsxs)("div", {
                                    ref: q,
                                    className: l6.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == Q
                                            ? null
                                            : (0, a.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: l6.aK,
                                                  children: Q,
                                              }),
                                        (0, a.jsx)(ry, {
                                            projectId: n,
                                            question: z,
                                            selected: ee,
                                            disabled: G,
                                            onPick: (e) =>
                                                Z
                                                    ? g((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [z.id]:
                                                                  ((n = t[z.id] ?? rw),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  z.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : ey(e),
                                            own: eM,
                                        }),
                                        null != z.input
                                            ? (0, a.jsx)(ra, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eS,
                                                  disabled: G,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: lj(z) ? null : eV,
                                              })
                                            : null,
                                        null != eC ? (0, a.jsx)(lq, { link: eC, disabled: G }) : null,
                                        null != z.note
                                            ? (0, a.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: l6.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        lj(z) ? eV : null,
                                        !0 === z.upload
                                            ? (0, a.jsx)("div", {
                                                  className: l6.$0,
                                                  children: (0, a.jsx)(lM.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eo.intl.string(eu.default.zxSq2q),
                                                      disabled: G,
                                                      onClick: ew,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == _
                                    ? null
                                    : (0, a.jsx)(
                                          rA,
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
            U > 1 || Z || J || null != z.input || !0 === z.optional || lb(z)
                ? (0, a.jsxs)("div", {
                      className: lc.qr,
                      children: [
                          (0, a.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  U > 1
                                      ? eo.intl.formatToPlainString(eu.default.yzYUjq, { index: B + 1, total: U })
                                      : null,
                          }),
                          (0, a.jsxs)("div", {
                              className: lc.zt,
                              children: [
                                  ej
                                      ? (0, a.jsx)(lM.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eo.intl.string(eu.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, a.jsx)(v.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? eo.intl.string(eo.t.geKm7t)
                                          : eo.intl.string(eU ? eu.default.ZcrbKz : eu.default.w1nRmT),
                                      disabled: !eB,
                                      onClick: eK,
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
var rC = n(557744),
    rI = n(223347),
    rN = n(611599);
n(205816);
var rE = n(155718),
    r_ = n(886094);
function rM(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let rP = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function rR(e) {
    let t = Object.hasOwn(rP, e) ? rP[e] : e;
    return Object.hasOwn(lv.xBc, t) ? lv.xBc[t] : null;
}
function rT(e) {
    return e.type === rE.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === rE.kc.USER || e.type === rE.kc.MESSAGE
          ? ""
          : "/";
}
let rL = new rN.Vy("allowConjurePlanPermissions"),
    rD = new Map();
async function r$(e, t) {
    if (rD.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e5.Ay.getProject(e);
        if (null != n && null == n.guild_id) return;
        if (null == e5.Ay.getIntegrationStatus(e))
            try {
                await (0, tP.U1)(e);
            } catch (e) {
                rL.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e5.Ay.getProject(e),
                r = l?.guild_id == null ? null : l3.A.getGuild(l.guild_id),
                i = e5.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e4.Qq)(i)) return null;
            let a = lQ.WQ(lQ.iu(i?.approved_bot_permissions ?? "0"), lQ.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = rR(t);
                    return null == n || lQ.aI(n, lv.xBc.ADMINISTRATOR) || lQ.X8(a, n) ? e : lQ.WQ(e, n);
                }, lQ.BY);
            return lQ.aI(s, lQ.BY) ? null : (0, l4.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tP.rj)(e, l);
            } catch (e) {
                rL.warn("Could not allow the plan permissions", e);
            }
    })();
    rD.set(e, n);
    try {
        return (await n, !0);
    } finally {
        rD.get(e) === n && rD.delete(e);
    }
}
function rO(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nF.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var rq = n(890698),
    rF = n(27232),
    rG = n(505930);
let rU = [1, 2, 3, 4, 5];
n(786986);
var rB = n(693654);
function rz(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = s.useId(),
        u = s.useId();
    return (0, a.jsxs)("div", {
        className: rB.zm,
        children: [
            (0, a.jsx)(x.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, rq.wy)(t) }),
            (0, a.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: rB.uf,
                children: rU.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? rF.StarIcon : rG.StarOutlineIcon;
                    return (0, a.jsxs)(
                        "label",
                        {
                            className: rB.uK,
                            children: [
                                (0, a.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rB.hF,
                                    "aria-label": (0, rq.MF)(t, e),
                                }),
                                (0, a.jsx)("span", {
                                    className: c()(rB.d4, { [rB.cO]: i }),
                                    children: (0, a.jsx)(s, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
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
function rK(e) {
    let { pending: t } = e,
        n = (0, rq.PM)(t),
        l = s.useId();
    return (0, a.jsxs)("section", {
        className: rB.Nr,
        "aria-labelledby": l,
        children: [
            (0, a.jsx)("div", {
                className: rB.X8,
                children: (0, a.jsx)(eh.m, {
                    text: eo.intl.string(eo.t.WAI6xu),
                    asContainer: !0,
                    children: (0, a.jsx)(tf.K, {
                        "aria-label": eo.intl.string(eo.t.WAI6xu),
                        icon: nD.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, a.jsxs)(lT.B, {
                gap: 12,
                children: [
                    (0, a.jsxs)(lT.B, {
                        gap: 4,
                        className: rB.wx,
                        children: [
                            (0, a.jsx)(p.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eo.intl.string(eu.default.GVLtfq),
                            }),
                            (0, a.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, a.jsxs)(lT.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, a.jsx)(
                                    rz,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, a.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, a.jsx)(lo.f, {
                        label: eo.intl.string(eu.default.d28g0o),
                        placeholder: eo.intl.string(eu.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, a.jsx)(lT.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, a.jsx)(v.$, {
                            variant: "primary",
                            size: "sm",
                            text: eo.intl.string(eu.default.CYQood),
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
var rW = n(894443),
    rH = n(525530),
    rV = n(564963),
    rX = n(442331),
    rY = n(513425);
function rZ(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eo.intl.string(eu.default.F2yVHg) };
}
var rJ = n(512976),
    rQ = n(661095);
let r0 = new Set(),
    r1 = new Set();
function r2(e) {
    return (
        r1.add(e),
        () => {
            r1.delete(e);
        }
    );
}
function r3(e) {
    if (!r0.has(e)) for (let t of ((r0 = new Set([...r0, e])), r1)) t();
}
function r5() {
    return s.useSyncExternalStore(r2, () => r0);
}
function r4(e) {
    if ("assistant" !== e.role) return null;
    let t = rZ(e.projectEvent);
    return null != t ? t : (0, nF.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function r7(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? r4(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function r8(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eo.intl.string(eu.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != r4(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let r6 = [];
function r9(e, t, n) {
    let l = r5(),
        r = (0, d.bG)([rY.A], () => null != n && r8(n, rY.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, d.bG)([rY.A], () => null != n && r7(rY.A.getMessages(e)).has(n), [e, n]),
        summary: (0, d.yK)(
            [rX.A, lh.A],
            () => {
                var n;
                let l = rX.A.getSettings(e);
                return null == t || null == l
                    ? r6
                    : ((n = (e) => lh.A.getChannel(e)?.name ?? null),
                      (0, rJ.f8)(t, l).flatMap((e) => {
                          let t = (0, rJ.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eo.intl.formatToPlainString(eu.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eo.intl.string(eu.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eo.intl.string(
                                                                      !0 === t
                                                                          ? eu.default.nXtpn3
                                                                          : eu.default["0vfaMW"],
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
                                                                              : eo.intl.string(eu.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eo.intl.string(eu.default.nEv677)
                                                                      : eo.intl.string(eu.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eo.intl.string(eu.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, rQ.MQ)(l, t.def), n),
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
function ie(e, t) {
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
            let l = (0, rJ.f8)(e, t);
            return l.length > 0 && 0 === (0, rJ.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, rJ.xn)(n, t),
        needed: (0, rJ.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let it = new Set();
function il(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, e$.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, a.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tU.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => r3(i) : void 0,
    });
}
var ir = n(694264);
function ii(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = s.useCallback(() => il(t, n.form), [n, t]),
        i = eo.intl.string(eu.default.DLw3tf);
    return (0, a.jsxs)("section", {
        className: ir.M,
        "aria-label": i,
        children: [
            (0, a.jsxs)("div", {
                className: ir.P,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: i }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eo.intl.formatToPlainString(eu.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, a.jsx)(v.$, { variant: "primary", size: "sm", text: eo.intl.string(eu.default.OCzOAI), onClick: r }),
            (0, a.jsx)(eh.m, {
                text: eo.intl.string(eu.default["920tul"]),
                asContainer: !0,
                children: (0, a.jsx)(tf.K, {
                    "aria-label": eo.intl.string(eu.default["920tul"]),
                    icon: nD.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var ia = n(975571),
    is = n(427123);
let iu = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var io = n(874421),
    ic = n(932111),
    id = n(940874),
    im = n(404373),
    ih = n(89222);
function ig(e) {
    return "" !== ih.A.getDraft(e).trim();
}
var ip = n(29080);
function ix(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nq.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nq.Lf)(r) }),
    };
}
var iv = n(62617),
    ib = n(182368);
let ij = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    iy = {
        snail: () => eu.default.ABeVsS,
        goat: () => eu.default.dhXay8,
        frog: () => eu.default.SHeweG,
        bunny: () => eu.default.FytFE1,
        cat: () => eu.default["5c+sHs"],
        caterpillar: () => eu.default["/FYcne"],
        butterfly: () => eu.default["Ib/AxK"],
        dog: () => eu.default.zDjBR1,
        spider: () => eu.default["6sxyrN"],
        bee: () => eu.default.cVtefg,
        bot: () => eu.default.MjCw0v,
    },
    iw = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, iv.Z)(),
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
                    u = s.useMemo(
                        () => (0, iv.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [i],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, iv.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: ib.u, tint: "var(--illo-purple-40)" },
    };
function ik(e) {
    return { ...iw[e], name: eo.intl.string(iy[e]()) };
}
function iA(e) {
    return ij.includes(e) ? ik(e) : void 0;
}
function iS(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % ij.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, ij[(t + n) % ij.length]);
            }),
            l
        );
    })(e))
        t.set(n, ik(l));
    return t;
}
var iC = n(615839);
function iI(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eo.intl.string(eu.default.KcFvbo);
}
var iN = n(60160),
    iE = n(101147);
function i_(e) {
    let t = (0, nq.SY)(e.steps);
    return null != t ? (0, nq.WQ)(t) : iI(e.task);
}
function iM(e) {
    let t = iS(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? iA(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: iI(e.task),
                      todoId: e.task.todoId,
                      line: i_(e),
                  },
              ];
    });
}
function iP(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nq.SY)(n.steps),
        d = o
            ? i_(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(iI(e));
                  switch (e.status) {
                      case "failed":
                          return eo.intl.formatToPlainString(eu.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eo.intl.formatToPlainString(eu.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eo.intl.formatToPlainString(eu.default["++9woZ"], {
                                  task: t,
                                  duration: (0, iC.MB)(e.durationMs),
                              });
                          return eo.intl.formatToPlainString(eu.default.nmI9Uh, { task: t });
                      default:
                          return eo.intl.formatToPlainString(eu.default.nmI9Uh, { task: t });
                  }
              })(u),
        f = o ? c : void 0,
        m =
            u.detail.length > 0 ||
            n.steps.some((e) => {
                var t;
                return e !== f || (t = e).detail.length > 0 || t.screenshots.length > 0 || t.attachments.length > 0;
            })
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          n.steps.length > 0
                              ? (0, a.jsx)("ol", {
                                    className: n8.dO,
                                    children: n.steps.map((e) =>
                                        (0, a.jsx)(iE.A, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, a.jsx)(
                                  "div",
                                  {
                                      className: n8.iq,
                                      children: (0, a.jsx)(iN.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, a.jsx)(nz.A, {
        glyph: (0, a.jsx)(nW.u, {
            asset: (0, a.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: iI(u),
            position: "left",
            children: (0, a.jsx)("span", {
                className: n8.nC,
                children: (0, a.jsx)(l, { size: 24, alt: "", ariaHidden: !0 }),
            }),
        }),
        line: d,
        live: o,
        settled: !o,
        tint: r,
        detail: m,
        connected: !0,
        connectsDown: s,
    });
}
var iR = n(998445),
    iT = n(643210),
    iL = n(648127),
    iD = n(372795),
    i$ = n(163897);
let iO = "conjure-browser-viewer";
function iq(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, d.yK)(
            [iT.A],
            () =>
                n.flatMap((e) => {
                    let n = iT.A.getTab(t, e);
                    return null == n ? [] : [n];
                }),
            [t, n],
        );
    if (0 === l.length) return null;
    let r = l.map((e) => {
        let { session: t } = e;
        return t.id;
    });
    return (0, a.jsx)("ul", {
        className: i$.kR,
        "aria-label": eo.intl.string(eu.default.Uvkr1G),
        children: l.map((e) =>
            (0, a.jsx)("li", { children: (0, a.jsx)(iF, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iF(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [i, u] = (function () {
            let [e, t] = s.useState(null),
                [n, l] = s.useState(!1);
            return (
                s.useEffect(() => {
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
        o = (0, e$.Ry)(iO),
        [d, f] = s.useState(!1),
        m = s.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iL.i)(l.session);
    return (0, a.jsxs)(eg.D, {
        innerRef: i,
        className: c()(i$.Nr, h && i$.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, e$.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, a.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iO },
                )
            );
        },
        "aria-label": eo.intl.formatToPlainString(eu.default.G3a822, { title: g }),
        children: [
            (0, a.jsxs)("div", {
                className: i$.Gt,
                children: [
                    (0, a.jsx)(iD.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || o || h,
                        className: i$.Ji,
                        "aria-label": eo.intl.formatToPlainString(eu.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, a.jsx)("div", {
                              className: i$.qf,
                              children: (0, a.jsx)(iR.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, a.jsx)("div", {
                              className: i$.HS,
                              children: (0, a.jsx)(x.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eo.intl.string(eu.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, a.jsxs)("span", {
                className: i$.pG,
                children: [
                    (0, a.jsx)("span", { className: c()(i$.W9, h && i$.oM) }),
                    (0, a.jsx)(x.E, {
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
var iG = n(268409);
let iU = new WeakMap(),
    iB = new WeakMap();
function iz(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        i = s.useMemo(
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
        u = (0, d.yK)(
            [rY.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = iU.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iB.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iB.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iU.set(e, n), n);
                })(rY.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === u.length
        ? null
        : (0, a.jsx)("li", { className: iG.h, children: (0, a.jsx)(iq, { projectId: t, sessionIds: u }) });
}
var iK = n(765178),
    iW = n(413334);
function iH(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: i,
            actions: u,
            ownerOnly: o,
            error: c,
        } = (function (e, t, n, l) {
            let r = (0, d.bG)(
                    [e5.Ay],
                    () => {
                        let t = e5.Ay.getProject(e);
                        return null != t && (0, e5.PV)(t);
                    },
                    [e],
                ),
                i = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, d.bG)(
                    [rY.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eo.intl.string(eu.default.Mt9ElY),
                                i = eo.intl.string(eu.default.peWVwI),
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
                        })(rY.A.getMessages(e), t, i),
                    [e, t, i],
                ),
                [u, o] = s.useState(null),
                c = a ?? u,
                f = s.useRef(!1),
                [m, h] = s.useState(!1),
                [g, p] = s.useState(null),
                x = n && null == c,
                v = s.useCallback(async () => {
                    if (null != l && !f.current) {
                        ((f.current = !0), h(!0), p(null));
                        try {
                            await (0, tP.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = eo.intl.string(eu.default["xSbZZ/"]);
                            (p(e), iK.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            iK.O.announce(eo.intl.string(eu.default["3uwqln"]), "polite"),
                            l(eo.intl.string(eu.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = s.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        iK.O.announce(eo.intl.string(eu.default["7xEld5"]), "polite"),
                        l(eo.intl.string(eu.default.peWVwI)));
                }, [l]);
            return {
                answer: c,
                actions: x && r && null != l ? { allow: v, decline: b, pending: m } : null,
                ownerOnly: x && !r,
                error: x ? g : null,
            };
        })(t, n, l, r),
        f = s.useRef(null),
        m = s.useRef(!1);
    s.useEffect(() => {
        null != i && m.current && f.current?.focus();
    }, [i]);
    let h = null;
    return (
        "allowed" === i
            ? (h = eo.intl.string(eu.default["3uwqln"]))
            : "declined" === i
              ? (h = eo.intl.string(eu.default["7xEld5"]))
              : o && (h = eo.intl.string(eu.default.h9mXYY)),
        (0, a.jsx)(nY, {
            title: eo.intl.string(eu.default["6dsBR+"]),
            children: (0, a.jsx)("div", {
                className: iW.r,
                children: (0, a.jsxs)(lT.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, a.jsx)(x.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, a.jsx)(x.E, { variant: "body-sm/normal", children: eo.intl.string(eu.default.VKVKOD) }),
                        (0, a.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eo.intl.string(eu.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, a.jsxs)(lT.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, a.jsx)(v.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eo.intl.string(eu.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, a.jsx)(v.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: eo.intl.string(eu.default["2z/MBc"]),
                                          disabled: u.pending,
                                          onClick: () => {
                                              ((m.current = !0), u.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != c
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: c,
                              })
                            : null,
                        null != h
                            ? (0, a.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, a.jsx)(x.E, {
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
var iV = n(469393);
function iX(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eO.lG)(t.authored_at);
    return (0, a.jsx)(nY, {
        title: eo.intl.string(eu.default["t+b0rz"]),
        children: (0, a.jsxs)("div", {
            className: iV.r,
            children: [
                (0, a.jsxs)("div", {
                    className: iV.z,
                    children: [
                        (0, a.jsx)(x.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, a.jsx)(v.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eo.intl.string(eu.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var iY = n(288610),
    iZ = n(493490),
    iJ = n(17742);
let iQ = [];
function i0(e) {
    let t = (0, d.bG)([iZ.A], () => (null != e ? iZ.A.getCaptures(e) : iQ)),
        n = (0, d.bG)([iZ.A], () => (null != e ? iZ.A.getSelectedCapture(e) : null)),
        [l, r] = s.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        s.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iJ._F)(e, n);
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
var i1 = n(714917),
    i2 = n(463660),
    i3 = n(970211);
function i5(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, d.bG)([i1.A], () => (null != e ? i1.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, i] = s.useState(null),
                [a, u] = s.useState(null),
                [o, c] = s.useState(!1);
            (s.useEffect(() => {
                if (null != n) return;
                let e = setTimeout(() => c(!0), 2e3);
                return () => clearTimeout(e);
            }, [n]),
                s.useEffect(() => {
                    if (null == e || null == l) return;
                    let n = !1;
                    return (
                        !(async function (e, l) {
                            let r;
                            try {
                                r = await (0, i2.Mg)(e, l);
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
            let f = null != l ? r : null,
                m = null == l || (null != f && f === a) ? t : f,
                h = s.useCallback(() => {
                    m === f && u(f);
                }, [m, f]);
            return { src: null == e || null != n || o ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        u = i0(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, a.jsx)("img", { className: i3.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, a.jsx)("img", {
                className: c()(i3.LO, { [i3.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
function i4(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let i7 = ["command", "user_command", "message_command", "message"],
    i8 = new Set([rE.kc.CHAT, rE.kc.USER, rE.kc.MESSAGE]);
function i6(e) {
    return e.type ?? rE.kc.CHAT;
}
function i9(e) {
    return i8.has(i6(e));
}
function ae(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function at(e, t) {
    let n = i7.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !ae(e)), ...n.filter(ae)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || ae(r) || l.push(r);
    }
    return i7.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function an(e, t, n) {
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
    let s = e.commands.filter(i9).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (i6(e)) {
                    case rE.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case rE.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(ae),
        o = i.length > 0 ? at([...i, ...u], !0) : at("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var al = n(377941),
    ar = n.n(al);
let ai = {
        [eH.q7.APP_CHANNEL]: eu.default["3/aHX6"],
        [eH.q7.VOICE_CHANNEL]: eu.default["3/aHX6"],
        [eH.q7.ACTIVITY]: eu.default["3/aHX6"],
        [eH.q7.OVERLAY]: eu.default["rPpf5/"],
        [eH.q7.PROFILE_WIDGET]: null,
        [eH.q7.AUTOMOD]: null,
        [eH.q7.BOT]: null,
        [eH.q7.APPLICATION_COMMANDS]: null,
    },
    aa = [eH.q7.ACTIVITY, eH.q7.APP_CHANNEL, eH.q7.VOICE_CHANNEL, eH.q7.OVERLAY];
function as(e) {
    return aa.find((t) => i4(e, t)) ?? null;
}
let au = 1920 / 1018;
function ao(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let ac = ao(24, 1018),
    ad = ao(24, 1920);
function af(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var am = n(90947),
    ah = (((r = {}).IMAGE = "image"), r),
    ag = (((i = {}).PRIVATE = "private"), (i.PUBLIC = "public"), i),
    ap = n(773669);
let ax = [],
    av = {},
    ab = {};
function aj(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function ay(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: ah.IMAGE,
        visibility: ag.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var aw = n(127258),
    ak = n(803306),
    aA = n(587895),
    aS = n(432005),
    aC = n(963852),
    aI = n(95701),
    aN = n(619019);
let aE = new aI.nA({ id: "1337", guild_id: "1337", type: lv.rbe.GUILD_TEXT, name: "preview" });
function a_(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, d.bG)([y.default], () => y.default.getUser(e), [e]);
    return (
        s.useEffect(() => {
            r && i?.username !== t && (0, ak.nj)(new aN.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let aM = /^@\S+/;
var aP = n(775602);
let aR = [eu.default["3eTjcV"], eu.default.l3j5nS];
var aT = n(486020),
    aL = n(46054),
    aD = n(200700);
let a$ = {
        alert: { label: () => eo.intl.string(eu.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eo.intl.string(eu.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eo.intl.string(eu.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eo.intl.string(eu.default.RGzFNK), blockedStyle: !1 },
    },
    aO = {
        blocked: { label: () => eo.intl.string(eu.default.YdnZ8q), tone: "red" },
        alert: { label: () => eo.intl.string(eu.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eo.intl.string(eu.default.RGzFNK), tone: "green" },
    },
    aq = ["blocked", "alert", "allowed"],
    aF = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aG(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eo.intl.formatToPlainString(eo.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aD.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? eo.intl.formatToPlainString(eo.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? eo.intl.formatToPlainString(eo.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? eo.intl.formatToPlainString(eo.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? eo.intl.formatToPlainString(eo.t.opVZ9q, { mins: n / 60 })
                                      : eo.intl.formatToPlainString(eo.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var aU = n(984097),
    aB = n(13673);
let az = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aK(e) {
    let { example: t } = e,
        n = aG(t);
    return null == n
        ? null
        : (0, a.jsx)(x.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let aW = ["glazedgamer", "sprinkles", "donutking"];
function aH(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: s } = a$[n.outcome];
    return (0, a.jsxs)("li", {
        className: c()(aU.nM, { [c()(aU.HV, aB.DX)]: s }),
        children: [
            (0, a.jsx)(nH.A, { children: `${i()}: ` }),
            (0, a.jsx)("span", {
                className: aU.my,
                children: (0, a.jsx)(ep.eu, {
                    src: (0, aT.AE)(void 0, void 0),
                    size: em._3.SIZE_24,
                    "aria-label": eo.intl.string(eu.default["1yI0xV"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: aU.fw,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aL.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, a.jsx)(aK, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aV(e) {
    let { group: t, firstIndex: n } = e,
        l = s.useId(),
        r = aO[t.section],
        i = new Set(t.examples.map(aG)),
        u = 1 === i.size ? t.examples.map(aG)[0] : null;
    return (0, a.jsxs)("div", {
        className: aU.UO,
        children: [
            (0, a.jsxs)("div", {
                className: aU.RZ,
                children: [
                    (0, a.jsx)(x.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: az[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(x.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: aU.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, a.jsx)(x.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: u,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, a.jsx)("ul", {
                className: aU.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, a.jsx)(aH, { example: e, username: aW[(n + t) % aW.length], showReason: i.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aX(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aq
                .map((e) => ({ section: e, examples: t.filter((t) => aF[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, a.jsxs)("div", {
        className: aU.Nr,
        children: [
            "" !== r
                ? (0, a.jsx)("div", {
                      className: aU.hk,
                      children: (0, a.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, a.jsx)(
                    aV,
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
var aY = n(276293),
    aZ = n(460905),
    aJ = n(110384),
    aQ = n(365199),
    a0 = n(633018),
    a1 = n(763754),
    a2 = n(267508),
    a3 = n(194085),
    a5 = n(20851),
    a4 = n(692508),
    a7 = n(798819);
function a8(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, a.jsxs)("div", {
        className: c()(a7.item, a7.labelContainer, a7.colorDefault, {
            [a7.focused]: !0 === t.highlighted,
            [a7.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, a.jsx)("div", {
                      className: a7.iconContainerLeft,
                      children: (0, a.jsx)(n, { color: "currentColor", className: a7.icon }),
                  })
                : null,
            (0, a.jsx)("div", { className: c()(a7.label, a4.Gy), children: t.label }),
            null != l
                ? (0, a.jsx)("div", {
                      className: a7.iconContainer,
                      children: (0, a.jsx)(l, { color: "currentColor", className: a7.icon }),
                  })
                : null,
        ],
    });
}
function a6(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = s.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, a.jsx)("img", { src: l, alt: "", className: c()(t, a4.ak) });
                      }
                    : void 0,
            [l],
        ),
        i =
            "message" === t
                ? { label: eo.intl.string(eo.t["5IEsGx"]), icon: aJ.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eo.intl.string(eo.t.LYju5J), muted: !0 };
    return (0, a.jsx)("div", {
        className: c()(a7.menu, a4.MK),
        "aria-hidden": !0,
        children: (0, a.jsxs)("div", {
            className: a7.scroller,
            children: [
                (0, a.jsx)(a8, { item: i }),
                (0, a.jsx)("div", { className: a7.separator }),
                (0, a.jsx)(a8, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function a9() {}
function se(e) {
    let t,
        n,
        l,
        r,
        i,
        u,
        o,
        f,
        m,
        h,
        g,
        { projectId: p, exchanges: v } = e,
        {
            items: b,
            botIcon: j,
            appIconSrc: w,
        } = ((t = (0, d.bG)([y.default], () => y.default.getCurrentUser())),
        (n = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, d.bG)([aA.A], () => aA.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (i = n?.name ?? eo.intl.string(eu.default.JEYq8M)),
        (u = (0, d.bG)([y.default], () => (null != l ? y.default.getUser(l) : void 0), [l])),
        (f = a_("31337", i, { bot: !0, enabled: !(o = u?.bot === !0) })),
        (m = o ? u : f),
        (h = a_("31338", eo.intl.string(eu.default["9iAOsw"]), { discriminator: "0003" })),
        (g = a_("31339", (0, eb.mG)(t) ?? "", { enabled: null != t })),
        {
            items: s.useMemo(
                () =>
                    null == t || null == g || null == m || null == h
                        ? []
                        : (function (e, t, n) {
                              var l, r, i;
                              let { bot: a, currentUser: s, viewer: u, member: o } = t,
                                  c = [];
                              function d(e, t) {
                                  let {
                                          interactionName: n,
                                          messageType: l,
                                          menu: r,
                                      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                      i = String(c.length + 1),
                                      a = (0, aS.rh)({
                                          ...(0, aC.Ay)({
                                              channelId: aE.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lv.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: lv.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: aw.G.APPLICATION_COMMAND,
                                                        user: (0, aC.Vi)(s),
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
                                              messageType: lv.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lv.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(aM, `<@${a.id}>`)), s),
                                              d(((r = t.bot), r.includes("<@") ? r : `<@${u.id}> ${r}`), a));
                                          break;
                                      case "event":
                                          d(((i = t.bot), i.split(`@${o.username}`).join(`<@${o.id}>`)), a);
                                  }
                              return c;
                          })(
                              v,
                              { bot: m, currentUser: t, viewer: g, member: h },
                              {
                                  targetMessage: eo.intl.string(eu.default["y+QYes"]),
                                  memberMessage: eo.intl.string(eu.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = aE.name;
    return (0, a.jsxs)("div", {
        className: a4.Ix,
        children: [
            (0, a.jsxs)("div", {
                className: a4.ZO,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(aY.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, a.jsx)("ol", {
                className: c()(a4.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, a.jsxs)(
                        "li",
                        {
                            className: null != r ? a4.Rz : void 0,
                            children: [
                                (0, a.jsx)(a5.A, {
                                    message: n,
                                    channel: aE,
                                    author: (0, a1.FT)(n.author, aE),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, a.jsx)(a2.A, { message: n, channel: aE }) : void 0,
                                    usernameClassName: r?.target === "user" ? a4.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, a.jsx)("div", {
                                          className: a4.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, a.jsxs)(a3.Ay, {
                                              children: [
                                                  (0, a.jsx)(a3.qv, {
                                                      label: eo.intl.string(eo.t.lfIHs4),
                                                      icon: aZ.ReactionIcon,
                                                      onClick: a9,
                                                  }),
                                                  (0, a.jsx)(a3.qv, {
                                                      label: eo.intl.string(eo.t["5IEsGx"]),
                                                      icon: aJ.ArrowAngleLeftUpIcon,
                                                      onClick: a9,
                                                  }),
                                                  (0, a.jsx)(a3.qv, {
                                                      label: eo.intl.string(eo.t["UKOtz+"]),
                                                      icon: aQ.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: a9,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, a.jsx)("div", {
                                          className: "user" === r.target ? a4.ET : a4.je,
                                          inert: !0,
                                          children: (0, a.jsx)(a6, {
                                              target: r.target,
                                              commandName: r.commandName,
                                              appIconSrc: w,
                                          }),
                                      })
                                    : null,
                            ],
                        },
                        t,
                    );
                }),
            }),
            (0, a.jsxs)("div", {
                className: a4.DA,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(a0.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: eo.intl.formatToPlainString(eo.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var st = n(332173);
function sn(e) {
    let { name: t } = e;
    return (0, a.jsxs)(st.A, { children: ["/", t] });
}
function sl(e) {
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
            s.useMemo(
                () =>
                    (function (e) {
                        if (0 === e.length) return null;
                        let t = [...e].sort((e, t) => t.length - e.length).map(ar());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, a.jsx)(sn, { name: e.name }, e.start) : e.text));
}
n(827669);
var sr = n(757789),
    si = n(26137),
    sa = n(231483),
    ss = n(558393);
let su = { frame: eu.default.Z2bt4u, bot: eu.default.EbvC13, commands: eu.default.EbvC13, automod: eu.default.tiMvei },
    so = {
        user_widget: { server: eu.default.VlI3et, personal: eu.default.njJ4YL },
        overlay_widget: { server: eu.default.nUcjJ1, personal: eu.default.RDpKqP },
    };
function sc(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sd = n(573634);
let sf = {
    frame: tv.GameControllerIcon,
    overlay_widget: sr.WindowTopIcon,
    user_widget: si.UserCircleIcon,
    bot: tb.RobotIcon,
    commands: tb.RobotIcon,
    automod: sa.ShieldIcon,
};
function sm(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, a.jsxs)("div", {
        className: c()(sd.e7, l),
        children: [(0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sh(e) {
    let { labels: t } = e;
    return (0, a.jsx)("ul", {
        className: sd.Ip,
        children: t.map((e) =>
            (0, a.jsx)(
                "li",
                {
                    className: sd.jw,
                    children: (0, a.jsx)(x.E, {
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
function sg(e) {
    let { name: t, description: n } = e;
    return (0, a.jsxs)("li", {
        className: sd.lj,
        children: [
            (0, a.jsx)("span", {
                className: c()(sd.Vo, sd.G),
                children: (0, a.jsx)(th.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, a.jsxs)("div", {
                className: sd.aV,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sp(e) {
    let { commands: t } = e;
    return (0, a.jsx)("ul", {
        className: sd.wZ,
        children: t.map((e, t) => {
            let n = rT(e),
                l = e.description?.trim() ?? "";
            return (0, a.jsx)(
                "li",
                {
                    children: (0, a.jsxs)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, a.jsx)(sn, { name: e.name })
                                : (0, a.jsx)(st.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sx(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, a.jsx)("ul", {
        className: sd.p_,
        children: t.map((e, t) =>
            (0, a.jsx)(
                "li",
                {
                    className: sd.Aw,
                    children: (0, a.jsx)(x.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, a.jsx)(sl, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sv(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: s } = e,
        u = sc(t) ? th.AppsIcon : sf[t.kind],
        o = (function (e, t) {
            if (sc(e)) return eo.intl.string(eu.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = so[e.kind];
                return eo.intl.string(t ? n.server : n.personal);
            }
            return eo.intl.string(su[e.kind]);
        })(t, n),
        c = n && t.kind in so ? eo.intl.string(eu.default.UXJCSG) : null;
    return (0, a.jsxs)("section", {
        className: sd.s9,
        "aria-label": o,
        children: [
            (0, a.jsxs)("div", {
                className: sd.JQ,
                children: [
                    (0, a.jsx)("span", {
                        className: sd.Vo,
                        children: (0, a.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, a.jsx)(x.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, a.jsx)("div", { className: sd.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, a.jsx)(x.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, a.jsx)(sl, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, a.jsx)(sx, { bullets: l, commandNames: s })
                  : null,
            i.length > 0 ? (0, a.jsx)("div", { className: sd.PG, children: i }) : null,
        ],
    });
}
function sb(e) {
    var t;
    let n,
        l,
        r,
        { appName: i, inServer: u, guild: o, intro: c, proposal: d, renderPreview: f, commandNames: m } = e,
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
                                let n = t.map(ar()).join("|");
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
    return (0, a.jsxs)("div", {
        className: sd.aN,
        children: [
            (0, a.jsxs)("div", {
                className: sd.Lv,
                children: [(0, a.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, a.jsxs)(
                    s.Fragment,
                    {
                        children: [
                            (0, a.jsx)("div", { className: sd.yF, role: "separator" }),
                            (0, a.jsx)(sv, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? ss.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eu.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = rR(e)) ? (0, r_.A)(t, r) : rM(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eu.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: rM,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eo.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, a.jsx)(
                                                      sm,
                                                      { caption: n, children: (0, a.jsx)(sh, { labels: l }) },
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
                                                        let n = eo.intl.string(eu.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eH.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: e1(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eH.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eH.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, a.jsx)(
                                                                sm,
                                                                {
                                                                    className: sd.Iw,
                                                                    caption: eo.intl.formatToPlainString(
                                                                        eu.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, a.jsx)("ul", {
                                                                        className: sd.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, a.jsx)(
                                                                                sg,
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
                                                            ? [eo.intl.string(eu.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eo.intl.string(eu.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, a.jsx)(
                                                                    sm,
                                                                    {
                                                                        caption: eo.intl.string(eu.default.MY6UGJ),
                                                                        children: (0, a.jsx)(sh, { labels: r }),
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
                                                          (0, a.jsx)(
                                                              sm,
                                                              {
                                                                  caption: eo.intl.string(eo.t["0hKkS+"]),
                                                                  children: (0, a.jsx)(sp, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...i,
                                            ];
                                        default:
                                            return i;
                                    }
                                })(d, t, t.id === g, o),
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
var sj = n(633075),
    sy = n(591410),
    sw = n(27399);
function sk(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, d.bG)([y.default], () => y.default.getCurrentUser()),
        r = s.useMemo(() => new sj.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, a.jsx)("div", {
              className: sw.H,
              children: (0, a.jsx)(sy.A, {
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
var sA = n(443863);
function sS(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: ao(i.width * t, 1920), height: ao(i.height * t, 1018) });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(i5, { projectId: n }),
            (0, a.jsx)("div", {
                className: sA.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": ac,
                    "--custom-conjure-plan-overlay-widget-end": ad,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, a.jsx)("img", { src: l, alt: r, className: sA.M7, onError: s }),
            }),
        ],
    });
}
function sC(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, tJ.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rf.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rh.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sI(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sN(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: i } = e,
        u = s.useRef(null);
    return (
        s.useEffect(() => {
            let e = u.current;
            if (null == e) return;
            let t = !1,
                n = [];
            return (
                !(async function (e) {
                    (await (async function (e) {
                        let t = Date.now() + 3e3;
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sI(50);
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
        (0, a.jsx)("div", {
            ref: u,
            className: c()(sA.nj, sA.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(au) },
            children: (0, a.jsx)(sS, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sE(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: s, handleError: u } = (0, rm._)(t, r);
    return s
        ? null
        : (0, a.jsx)(eg.D, {
              className: sA.xX,
              onClick: () => sC(t, [{ id: r, alt: l }], 0),
              "aria-label": eo.intl.string(eu.default.TvAPIm),
              children: null == i ? null : (0, a.jsx)("img", { src: i, alt: l, className: sA.sN, onError: u }),
          });
}
function s_(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: u, handleError: o } = (0, rm._)(t, r),
        [f, m] = s.useState(!1),
        [h, g] = s.useState(!1),
        {
            slide: p,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, d.bG)([aP.Ay], () => aP.Ay.useReducedMotion),
                [r, i] = s.useState(0),
                [a, u] = s.useState(!1),
                o = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            s.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aR.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = s.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = s.useCallback(() => f(c), [f, c]);
            return { slide: c, labels: aR.map((e) => eo.intl.string(e)), pick: f, hold: m };
        })({ ready: null != i, paused: f || h }),
        j = eo.intl.string(eu.default.mjryK4),
        y = eo.intl.string(eu.default["rPpf5/"]),
        { generateImage: w } = (0, iY.R)({
            renderComponent: (e) =>
                null == i ? null : (0, a.jsx)(sN, { ...e, projectId: t, src: i, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, a.jsxs)("div", {
              className: sA.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, a.jsx)(eg.D, {
                      className: c()(sA.xX, sA.nj, { [sA.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(au) },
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
                                  t = await (0, tJ.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sI(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, rf.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rh.B)(n, l) },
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
                              widgetAlt: j,
                              sceneAlt: y,
                              startingIndex: p,
                              captureScene: null == i ? null : w,
                          }),
                      "aria-label": eo.intl.string(eu.default.TvAPIm),
                      children:
                          null == i
                              ? null
                              : 0 === p
                                ? (0, a.jsx)("img", { src: i, alt: j, className: sA.Ac, onError: o })
                                : (0, a.jsx)(sS, { projectId: t, src: i, alt: y, size: l, onError: o }),
                  }),
                  (0, a.jsx)("div", {
                      className: sA._4,
                      role: "group",
                      "aria-label": eo.intl.string(eu.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, a.jsx)(
                              eg.D,
                              {
                                  className: c()(sA.c, { [sA.Cw]: p === t }),
                                  "aria-pressed": p === t,
                                  onClick: () => b(t),
                                  children: (0, a.jsx)(x.E, {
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
function sM(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: s, handleError: u } = (0, rm._)(t, n);
    return s
        ? null
        : (0, a.jsx)("li", {
              children: (0, a.jsx)(eg.D, {
                  className: sA.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, a.jsx)("img", { src: i, alt: "", className: sA.rA, onError: u }),
              }),
          });
}
function sP(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eo.intl.formatToPlainString(eu.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, a.jsx)("section", {
              className: sA.Op,
              children: (0, a.jsxs)("div", {
                  className: sA.uW,
                  children: [
                      (0, a.jsx)(x.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eo.intl.string(eu.default.ubBJcy),
                      }),
                      (0, a.jsx)("ul", {
                          className: sA.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, a.jsx)(sM, { projectId: t, id: r, alt: i, onOpen: () => sC(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sR(e) {
    var t;
    let n,
        l,
        r,
        i,
        u,
        o,
        c,
        f,
        m,
        h,
        { projectId: g, proposal: p, version: b, onApprove: j } = e,
        [y, w] = s.useState(!1),
        k = s.useRef(!1),
        A = s.useRef(!1),
        S = s.useRef(!0);
    s.useEffect(
        () => (
            (S.current = !0),
            () => {
                S.current = !1;
            }
        ),
        [],
    );
    let C = null != j;
    (s.useEffect(() => {
        C || ((A.current = !1), (k.current = !1), w(!1));
    }, [C]),
        s.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [g, p]));
    let { botExchanges: I } =
            ((n = i4(p, eH.q7.APPLICATION_COMMANDS)),
            (l =
                i4(p, eH.q7.BOT) || n
                    ? null != p.bot
                        ? p.bot.interaction
                        : n && p.commands.some(i9)
                          ? "commands"
                          : null
                    : null),
            (r = s.useMemo(
                () =>
                    null == l
                        ? []
                        : an(p, l, {
                              message: eo.intl.string(eu.default.J7qggf),
                              reply: eo.intl.string(eu.default.nqYtiy),
                              event: eo.intl.string(eu.default["05lU9W"]),
                          }),
                [p, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = ab } = t,
                r = (0, d.bG)([ap.default], () => ap.default.locale),
                i = (0, d.bG)([e5.Ay], () => {
                    let t = e5.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = s.useState(av);
                    return (
                        s.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, tJ.PK)(e, l.id).then(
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
                u = s.useMemo(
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
                                                          ...aj(n),
                                                          ...(null != n.fallback ? { fallback: aj(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = am.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[e6.m.WIDGET_TOP] || null == a[e6.m.WIDGET_BOTTOM]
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
                                                                    type: am.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: am.oG.NUMBER, value: i })
                                                                : (r[e] = { type: am.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(ay),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: ax,
                                            },
                                        };
                              })(n, l, a, r),
                    [n, l, a, r],
                );
            return s.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(g, p),
        E = b?.superseded === !0,
        _ = s.useRef({ projectId: g, proposal: p, superseded: E, onApprove: j });
    _.current = { projectId: g, proposal: p, superseded: E, onApprove: j };
    let M = p.what_changed?.trim() ?? "",
        P =
            ((t = p.commands),
            s.useMemo(
                () =>
                    t
                        .filter((e) => "/" === rT(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((u =
                null == (i = as(p))
                    ? null
                    : (p.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(i);
                      })?.id ?? null)),
            (c = null != (o = p.design_image) && o.id !== af(p)?.id ? o : null),
            (f = af(p)),
            (m =
                p.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? u),
            (h =
                p.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? u),
            {
                ui: null != c && null != m ? { experienceId: m, design: c } : null,
                overlay:
                    null != f && null != h ? { experienceId: h, design: f, size: eX(p.overlay_widget ?? null) } : null,
            }),
        T = s.useMemo(
            () =>
                p.commands.some(i9)
                    ? an({ ...p, bot: void 0 }, "commands", {
                          message: eo.intl.string(eu.default.J7qggf),
                          reply: eo.intl.string(eu.default.nqYtiy),
                          event: eo.intl.string(eu.default["05lU9W"]),
                      })
                    : [],
            [p],
        ),
        L = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(g)?.name, [g]),
        D = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(g)?.install_scope === "guild", [g]),
        $ = (0, d.bG)(
            [e5.Ay, l3.A],
            () => {
                let e = e5.Ay.getProject(g)?.guild_id;
                return null != e ? (l3.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        O =
            E && null != b
                ? eo.intl.formatToPlainString(eu.default.YZ3qJs, { version: b.version })
                : eo.intl.string(eu.default["3b6e7o"]),
        q = E ? (0, a.jsx)(nJ, { children: eo.intl.string(eu.default.hF2c41) }) : null;
    return (0, a.jsxs)(nQ, {
        title: O,
        meta: q,
        superseded: E,
        bodyClassName: sA.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, a.jsx)("div", {
                className: sA.Qs,
                children: (0, a.jsx)(sb, {
                    appName: L ?? p.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: $,
                    intro: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(x.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, a.jsx)(sl, { text: p.summary, commandNames: P }),
                            }),
                            (0, a.jsx)(sP, { projectId: g, proposal: p }),
                            "" !== M
                                ? (0, a.jsxs)("section", {
                                      className: sA.uW,
                                      children: [
                                          (0, a.jsx)(x.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eo.intl.string(eu.default.iNS4dl),
                                          }),
                                          (0, a.jsx)(x.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, a.jsx)(sl, { text: M, commandNames: P }),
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
                                            ? (0, a.jsx)(sE, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eo.intl.string(
                                                      null == (t = as(p)) ? eu.default["3/aHX6"] : ai[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, a.jsx)(s_, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, a.jsxs)(a.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, a.jsx)(sk, { ...N }) : null;
                            case "automod":
                                return null != p.automod && p.automod.examples.length > 0
                                    ? (0, a.jsx)(aX, { automod: p.automod })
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
                                        (r = l.some((e) => "command" === e.kind || ae(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, I, T);
                                return t.length > 0 ? (0, a.jsx)(se, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == j || E
                ? null
                : (0, a.jsxs)("div", {
                      className: sA.qr,
                      children: [
                          (0, a.jsx)(v.$, {
                              variant: "primary",
                              size: "sm",
                              text: eo.intl.string(eu.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await r$(g, p),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !S.current ||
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
                                              ((k.current = !1), S.current && !A.current && w(!1));
                                      }
                                  }
                              },
                          }),
                          (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: eo.intl.string(eu.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function sT(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sL(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sT(t, e.status);
}
let sD = new WeakMap();
var s$ = n(752605);
function sO(e) {
    let { projectId: t, publish: n } = e,
        l = (0, s$.A)(t, n);
    return (0, a.jsx)(v.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sq(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e7.Ay)(t);
    return null != l && sL(l, n)
        ? (0, a.jsxs)(lT.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, a.jsx)(sO, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, a.jsx)(x.E, {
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
var sF = n(303345),
    sG = n(416473),
    sU = n(289830);
function sB(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, d.bG)(
                    [e5.Ay],
                    () => {
                        let t = e5.Ay.getProject(e);
                        return null != t && (0, e5.jf)(t);
                    },
                    [e],
                ),
                [r, i] = s.useState("idle"),
                [a, u] = s.useState(null),
                o = s.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sG.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sF.A ? e.message : eo.intl.string(eu.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [c] = s.useState(() => Date.now()),
                f =
                    t.next_run_at > c
                        ? eo.intl.formatToPlainString(eu.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eo.intl.formatToPlainString(eu.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eo.intl.formatToPlainString(eu.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eo.intl.formatToPlainString(eu.default["q4AgE/"], { count: t / 60 })
                          : eo.intl.formatToPlainString(eu.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: a,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, a.jsx)(nY, {
        title: eo.intl.string(eu.default.ZtfX9V),
        children: (0, a.jsxs)("div", {
            className: sU.r,
            children: [
                (0, a.jsxs)("div", {
                    className: sU.z,
                    children: [
                        (0, a.jsx)(x.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, a.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eo.intl.string(eu.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eo.intl.string(eu.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, a.jsx)(v.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eo.intl.string(eu.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var sz = n(478016),
    sK = n(989271);
function sW(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = s.useId(),
        i = null == l;
    return (0, a.jsxs)(eg.D, {
        className: c()(sK.nM, { [sK.f1]: i, [sK.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eo.intl.formatToPlainString(eu.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, a.jsxs)("div", {
                className: sK.jo,
                children: [
                    n
                        ? (0, a.jsx)(sz.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sK.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, a.jsx)(x.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sK.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, a.jsx)(x.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function sH(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = s.useState(() => new Set()),
        u = s.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, a.jsx)(nY, {
        title: eo.intl.string(eu.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, a.jsx)(
                sW,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var sV = n(313537),
    sX = n(125372);
let sY = {
        add_to_server: eu.default["7SD3ul"],
        remove_from_server: eu.default.ErhKil,
        change_server: eu.default["1E5/ay"],
    },
    sZ = {
        add_to_server: eu.default["Wy+mGW"],
        remove_from_server: eu.default.vUWHZe,
        change_server: eu.default.MfnSEe,
    };
var sJ = n(404938),
    sQ = n(733791),
    s0 = n(680032),
    s1 = n(624048),
    s2 = n(947275),
    s3 = n(127062),
    s5 = n(280645),
    s4 = n(177953),
    s7 = n(950305),
    s8 = n(152367),
    s6 = n(664121),
    s9 = n(32924);
let ue = {
    bots: tb.RobotIcon,
    channels: th.AppsIcon,
    test_app: s3.BeakerIcon,
    profile_widget: s5.IdCardIcon,
    overlay: tv.GameControllerIcon,
    automod: sa.ShieldIcon,
    collaboration: s4.GroupIcon,
    only_you: s7.UserIcon,
    location: s8.MagicWandIcon,
    server: s6.ServerIcon,
    settings: m.SettingsIcon,
};
function ut(e) {
    let { rows: t } = e;
    return (0, a.jsxs)(lT.B, {
        gap: 8,
        children: [
            (0, a.jsx)(x.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eo.intl.string(eu.default["kG/2e8"]),
            }),
            (0, a.jsx)("div", {
                className: s9.aP,
                children: t.map((e) => {
                    let t = ue[e.key];
                    return (0, a.jsxs)(
                        "div",
                        {
                            className: s9.nM,
                            children: [
                                (0, a.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: s9.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, a.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function un(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = s.useState(!1),
                [l, r] = s.useState(null);
            s.useEffect(() => (0, tP.GO)(e.id), [e.id]);
            let i = (0, sQ.Bs)(e.id),
                a = (0, d.bG)(
                    [e5.Ay, tO.A],
                    () => {
                        let t = tO.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e5.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
                                (e.preview_supported_surfaces?.length ?? 0) > 0 ||
                                (e.supported_surfaces?.length ?? 0) > 0)
                        );
                    },
                    [e.id, e.preview_supported_surfaces, e.supported_surfaces],
                ),
                [u, o] = s.useState(null),
                c = null == u ? i : u.target,
                f = null == u ? a : u.hasPreviewBuild,
                m = null != c || f,
                h = c?.appName ?? e.name,
                g = s.useMemo(() => (0, s0.wJ)(e, c, f), [e, c, f]),
                p = s.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: a }), (0, s1.u6)(e.id));
                    try {
                        await (0, tP.kY)(e.id);
                    } catch {
                        return ((0, s1.MX)(e.id), r(eo.intl.string(eu.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, s2.Ay)(e, "removed"));
                    let t = e5.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eo.intl.formatToPlainString(t ? eu.default.tOu7uv : eu.default.TWYUzf, { app: h });
                }, [h, a, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == c ? null : (0, sQ.Mi)(c),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: i, rows: u, destructive: o, keptChannels: c, pending: m, error: h } = r;
    return (0, a.jsx)(sJ.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eo.intl.formatToPlainString(eu.default.cAxBIL, { app: i }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: eo.intl.string(eo.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eo.intl.string(eu.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, f.P0)({ text: e, variant: "success" }),
                        (0, e$.s7)(),
                        (0, eG.n0)(t.id, i, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, a.jsxs)(lT.B, {
            gap: 12,
            children: [
                (0, a.jsx)(ut, { rows: u }),
                null != c ? (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var ul = n(691885);
function ur(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, sX.Ay)(t),
        { appName: i, moving: u, guilds: o, guild: c, rows: d, pending: m, error: h } = r,
        g = s.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(lV.Ay, { guild: e, size: lV.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, a.jsx)(sJ.a, {
        transitionState: n,
        onClose: l,
        title: eo.intl.formatToPlainString(u ? eu.default.M4jq44 : eu.default.PE4egI, { app: i }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: eo.intl.string(eo.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eo.intl.string(u ? eu.default.MHSKBb : eu.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, f.P0)({ text: e, variant: "success" }),
                        (0, e$.s7)(),
                        (0, eG.n0)(t, i, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, a.jsxs)(lT.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, a.jsx)(ul.l, {
                          label: eo.intl.string(eu.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, a.jsx)(ut, { rows: d }) : null,
            ],
        }),
    });
}
function ui(e) {
    var t;
    let n,
        l,
        r,
        i,
        s,
        u,
        o,
        c,
        f,
        m,
        h,
        g,
        p,
        { projectId: b, change: j, current: y, onReply: w } = e,
        {
            project: k,
            action: A,
            latest: S,
            done: C,
            note: I,
        } = ((n = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(b), [b])),
        (l = (0, sV.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (i = (0, d.bG)([l3.A], () => l3.A.getGuild(t)?.name, [t]) ?? eo.intl.string(eu.default["6bhivN"])),
        (s = (0, sX.Y3)(b).length > 0),
        (u = (0, d.bG)(
            [rY.A],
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
                })(rY.A.getMessages(b), j),
            [b, j],
        )),
        (o =
            (0, d.bG)(
                [rY.A],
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
                    })(rY.A.getMessages(b), j, l),
                [b, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (c = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && c && !o),
        (m = null != n && (0, e5.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (g = f && m ? { kind: j.action, label: eo.intl.string(sY[j.action]), disabled: h && !s } : null),
        (p = null),
        f && !m
            ? (p = eo.intl.string(eu.default.Kt9exT))
            : g?.disabled === !0 && (p = eo.intl.string(eu.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: u,
            done: o ? eo.intl.formatToPlainString(sZ[j.action], { server: i }) : null,
            note: p,
        }),
        N = j.keep_label,
        E = y || S,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        P = C ?? (E ? I : null);
    return null != P || _
        ? (0, a.jsxs)(lT.B, {
              gap: 8,
              children: [
                  _
                      ? (0, a.jsxs)(lT.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, a.jsx)(v.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, e$.qf)((t) => (0, a.jsx)(un, { ...t, ...e })))
                                                : ((t = { projectId: b }),
                                                  (0, e$.qf)((e) => (0, a.jsx)(ur, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, a.jsx)(v.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var ua = n(431527),
    us = n(530557),
    uu = n(628284),
    uo = n(290713),
    uc = n(383668),
    ud = n(782973),
    uf = n(971824),
    um = n(162052),
    uh = n(114339);
function ug(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, d.bG)([rX.A], () => rX.A.getSettings(e), [e]),
                i = r9(e, l?.request ?? null, l?.askId),
                a =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: eo.intl.string(eu.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eo.intl.formatToPlainString(eu.default["Z+FC3j"], {
                                              label: e,
                                              value: eo.intl.string(eu.default["w0Pnu+"]),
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
                                  body: eo.intl.string(eu.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = ie(a.ask, r),
                o = (0, rV.bB)(a.transitionId ?? "", null != a.transitionId ? u.status : "open"),
                c = l?.askId,
                f = s.useCallback(() => {
                    null != c && r3(c);
                }, [c]),
                { keys: m } = a,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === ud.B;
            return {
                state: u,
                copy: {
                    title: eo.intl.string(eu.default["jZjP+I"]),
                    open: eo.intl.string(eu.default.d49riY),
                    saved: eo.intl.string(eu.default.AxBLLy),
                    superseded: eo.intl.string(eu.default["+uXDk+"]),
                },
                awaiting: a.awaiting,
                note: h ?? (g ? null : a.body),
                tags: a.tags,
                summary: a.summary,
                editForm: { kind: "settings", request: { keys: m } },
                entering: o && "open" !== u.status && "pending" !== u.status,
                transitionId: a.transitionId,
                markSaved: f,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: i, form: u } = l.state,
        { copy: o } = l,
        f = c()(uh.Nr, um.XR, { [uf.O]: l.awaiting }),
        m = c()(f, { [uh.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, a.jsx)(ua.C, {
                      label: o.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: us.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, a.jsx)(
            "article",
            {
                className: m,
                children: (0, a.jsx)(x.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: o.superseded,
                }),
            },
            r,
        );
    if ("inactive" === r)
        return (0, a.jsxs)(
            "article",
            {
                className: m,
                children: [
                    (0, a.jsx)(x.E, {
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        tag: "span",
                        children: o.title,
                    }),
                    h,
                ],
            },
            r,
        );
    if ("pending" === r) return (0, a.jsx)("article", { className: f, children: h }, r);
    if ("saved" === r)
        return (0, a.jsxs)(
            "article",
            {
                className: m,
                children: [
                    (0, a.jsxs)("div", {
                        className: uh.Ol,
                        children: [
                            (0, a.jsx)("span", {
                                className: uh.bG,
                                "aria-hidden": !0,
                                children: (0, a.jsx)(uu.CircleCheckIcon, {
                                    size: "xs",
                                    color: nr.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, a.jsx)(x.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: o.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, a.jsx)("div", {
                        className: uh.o1,
                        children: (0, a.jsx)(v.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eo.intl.string(eo.t.bt75uw),
                            onClick: () => il(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let g = (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(x.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: o.title,
            }),
            null != l.note
                ? (0, a.jsx)(uc.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === i
        ? (0, a.jsxs)("article", {
              className: f,
              children: [
                  g,
                  (0, a.jsx)("div", {
                      className: uh.o1,
                      children: (0, a.jsx)(v.$, {
                          variant: "primary",
                          size: "sm",
                          text: o.open,
                          onClick: () => il(t, u),
                      }),
                  }),
              ],
          })
        : (0, a.jsx)(uo.A, {
              projectId: t,
              scopeKeys: u.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, saveError: r, submit: i } = e;
                  return (0, a.jsxs)("form", {
                      className: f,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await i());
                      },
                      children: [
                          g,
                          t,
                          null != r
                              ? (0, a.jsx)(x.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, a.jsx)("div", {
                              className: uh.o1,
                              children: (0, a.jsx)(v.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: eo.intl.string(eu.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var up = n(919790),
    ux = n(908492),
    uv = n(165648);
function ub(e) {
    let {
            projectId: t,
            steps: n,
            active: l = !1,
            turnActive: r = l,
            checklistSuperseded: i = !1,
            durationMs: u,
            interrupted: o = !1,
            todos: c,
            provisionalTodo: d,
            segment: f,
            hostsChecklist: m = !0,
            reportsDuration: h = !0,
            closed: g = !1,
            segmentDurationMs: p,
        } = e,
        x = s.useMemo(() => (0, nq.Jf)(n, l), [n, l]),
        v = s.useMemo(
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
    if (o)
        return (0, a.jsx)("ol", {
            className: n8.pj,
            "data-live": !1,
            children: (0, a.jsx)(nz.A, {
                glyph: (0, a.jsx)(ip.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eo.intl.string(eu.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nq.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = iS(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        S = iM(w);
    return (0, a.jsxs)("ol", {
        className: n8.pj,
        "data-live": A,
        children: [
            (0, a.jsx)(nU.Ay, {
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
                let l = null != e.task.helperMark ? iA(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, a.jsx)(
                          iP,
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
            (0, a.jsx)(iz, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, a.jsx)("li", {
                      className: n8.YO,
                      children: (0, a.jsx)(n4, { todos: j, provisional: d, agents: S, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function uj(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: i,
            ideas: u,
            attachments: o,
            secretRequest: f,
            secretRequestId: m,
            secretRequestAwaiting: h,
            secretRequestStatus: g = "open",
            settingsRequest: p,
            settingsAskId: v,
            publishCta: b,
            onPickIdea: j,
            pickedIdeaIds: y,
            onApprovePlan: w,
            sideReply: k = !1,
            sideReplyAcknowledges: A,
            hoistedProse: S = !1,
            hoistedAttachmentsHost: C,
            restoreProposal: I,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: M,
            serverChangeCurrent: P = !1,
            discordAccessRequest: R,
            discordAccessRequestCurrent: T = !1,
            onCardReply: L,
        } = e,
        D = s.useMemo(
            () => ix({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != o && o.length > 0 }),
            [n, l, r, o],
        ),
        { streamed: $, lastStreamedMessage: O, showsClosingMessage: q, closingContent: F } = D,
        G = (0, d.bG)([rX.A], () => null != rX.A.getSettings(t), [t]),
        U = (S ? C : void 0) ?? D.attachmentsHost,
        B = q && !S,
        z = null == o ? null : (0, a.jsx)(up.A, { projectId: t, attachments: o }),
        K = null == z ? null : (0, a.jsx)("div", { className: n8.MT, children: z }),
        W = k
            ? (0, a.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eo.intl.string(eu.default.Mv5OmK);
                          case "queued":
                              return eo.intl.string(eu.default["Po/2mi"]);
                          case "restarting":
                              return eo.intl.string(eu.default.Vj0woh);
                          default:
                              return eo.intl.string(eu.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, a.jsxs)("div", {
        className: n8.ue,
        children: [
            $.length > 0 && !S
                ? (0, a.jsx)("ol", {
                      className: n8.dO,
                      children: $.filter((e) => "todos" !== e.type).map((e) =>
                          (0, a.jsxs)(
                              "li",
                              {
                                  className: n8.DV,
                                  children: [
                                      (0, a.jsx)("div", {
                                          className: uv.PT,
                                          children: (0, ux.U)(e.content, !0, {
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
                ? (0, a.jsx)(sR, { projectId: t, proposal: r, version: i, onApprove: w })
                : B
                  ? (0, a.jsxs)("div", {
                        className: c()(n8.ky, um.XR),
                        children: [
                            (0, a.jsx)("div", {
                                className: c()(uv.PT, n8.cW),
                                children: (0, ux.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, a.jsx)(ug, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && G ? (0, a.jsx)(ug, { projectId: t, kind: "settings", request: p, askId: v ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || B) ? null : z,
            null != b ? (0, a.jsx)(sq, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, a.jsx)(sH, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, a.jsx)(iX, { proposal: I, onRestore: N }) : null,
            null != M ? (0, a.jsx)(ui, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, a.jsx)(iH, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, a.jsx)(sB, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var uy = n(408634),
    uw = n(783977),
    uk = n(140177),
    uA = n(339200),
    uS = n(234320),
    uC = n(191023),
    uI = n(285796),
    uN = n(922329),
    uE = n(153171);
function u_(e) {
    let { projectId: t } = e;
    return (0, a.jsx)(uN.p, {
        name: eo.intl.string(eu.default.xhFsEP),
        thumb: (0, a.jsxs)("span", {
            className: nc.PA,
            "aria-hidden": !0,
            children: [
                (0, a.jsx)(uC.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, a.jsx)("span", {
                    className: nc.OY,
                    children: (0, a.jsx)(l_.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, a.jsx)(x.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: eo.intl.string(eu.default["9y+Dae"]),
        }),
        children: (0, a.jsx)("button", {
            type: "button",
            className: uE.o1,
            onClick: () => {
                V(t)?.active === !1 ? Q(t) : X(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eo.intl.string(eu.default.N852dj),
            children: (0, a.jsx)(uI.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uM(e) {
    let { send: t } = e;
    return (0, a.jsxs)(uN.p, {
        compact: !0,
        name: eo.intl.string(eu.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, a.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eo.intl.string(eu.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, a.jsx)(nK.y, { type: nK.t.SPINNING_CIRCLE_SIMPLE, className: uE.Rk }) : null,
            "failed" === t.status
                ? (0, a.jsx)(lM.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eo.intl.string(eu.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uP = n(495642);
function uR(e) {
    let { onDone: t } = e,
        n = null != t,
        l = s.useRef(t);
    return (
        s.useLayoutEffect(() => {
            l.current = t;
        }),
        s.useEffect(() => {
            if (!n) return;
            let e = setTimeout(() => l.current?.(), 2400);
            return () => clearTimeout(e);
        }, [n]),
        (0, a.jsx)("span", { className: c()(uP.hN, { [uP.Oo]: n }), "aria-hidden": !0 })
    );
}
var uT = n(950189),
    uL = n(347111),
    uD = n(120234),
    u$ = n(901173),
    uO = n(161431),
    uq = n(695184),
    uF = n(661191),
    uG = n(611555);
function uU(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uG.y)(l),
        a = (0, d.bG)([tl.default], () => tl.default.getId()),
        u = null != l && (0, eH.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        s.useEffect(() => {
            n && null != u && null != o && uq.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, d.yK)(
            [l2.Ay, l3.A, y.default],
            () => {
                if (null == o) return [];
                let e = null != u ? l3.A.getGuild(u) : null,
                    t = (t) => (0, u$.mO)(t, o, null != e ? l2.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    s = null != e && n.has(uF.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : l2.Ay.getMemberIds(e.id)
                                  .map((e) => y.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (s ||
                                              (l2.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              l5.$3({ permission: lv.xBc.MANAGE_GUILD, user: l, context: e })),
                                  ),
                    d = new Set();
                return [...[...(null != r ? [r] : []), ...i].filter(t), ...c].filter(
                    (e) => !(e.id === a || e.bot || d.has(e.id)) && (d.add(e.id), !0),
                );
            },
            [l, u, o, r, i, a],
        )
    );
}
var uB = n(957071),
    uz = n(927659),
    uK = n(351906),
    uW = n(407653),
    uH = n(322915);
function uV(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: s } = e,
        u = (0, d.bG)([uK.A], () => uK.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, a.jsx)(
                      uz.Ay.User,
                      {
                          index: t,
                          user: e.user,
                          nick: null,
                          status: null,
                          hidePersonalInformation: u,
                          selected: t === r,
                          onHover: i,
                          onClick: s,
                      },
                      e.user.id,
                  )
                : (0, a.jsx)(
                      uz.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, a.jsx)(uW.A, { projectId: n, file: e.file, className: uH.Vk }),
                          selected: t === r,
                          onHover: i,
                          onClick: s,
                      },
                      e.file.id,
                  ),
        ),
        m = l.findIndex((e) => "file" === e.kind),
        h = -1 === m ? f : f.slice(0, m),
        g = -1 === m ? [] : f.slice(m);
    return (0, a.jsx)(uz.Ay, {
        id: t,
        className: uH.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, a.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eo.intl.string(eu.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, a.jsx)(uX, { titleId: o, title: eo.intl.string(eu.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, a.jsx)(uX, { titleId: c, title: eo.intl.string(eu.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function uX(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, a.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(x.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: uH.Gf, children: n }),
            l,
        ],
    });
}
var uY = n(50583),
    uZ = n(719442),
    uJ = n(355622),
    uQ = n(408018),
    u0 = n(186306),
    u1 = n(323350),
    u2 = n(35277),
    u3 = n(306749),
    u5 = n(267102),
    u4 = n(259691);
let u7 = (0, aI.createChannelRecord)({ id: "1", type: lv.rbe.DM });
function u8(e) {
    let t = uA.VW.end(e, []);
    return { anchor: t, focus: t };
}
function u6(e) {
    return (0, u1.WO)(uA.VW.richValue(e), { mode: "raw" });
}
function u9(e, t) {
    ((e.children = (0, uQ.x7)(t)), (e.selection = u8(e)), e.onChange());
}
function oe(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ic.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, a.jsxs)("span", { ...t, contentEditable: !1, children: [(0, a.jsx)(u4.A, { attachmentId: r }), n] });
}
var ot = n(366811);
function on(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function ol(e) {
    let t = ot.A.getState().path;
    return on(window.location.pathname, e) && (null == t || on(t, e));
}
function or(e, t) {
    return null != t && (0, tY.vq)(e) && t.contains(e);
}
var oi = n(497437),
    oa = n(465410);
let os = null;
function ou(e) {
    let { text: t, typed: n } = e;
    return (0, a.jsx)(uy.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: c()(oi.xM, { [oi.s2]: n }),
    });
}
let oo = s.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: i,
                aiPaused: u = !1,
                running: o,
                restoring: f = !1,
                onSend: m,
                onInterrupt: h,
                escapeScopeRef: g,
                onUploadFile: p,
                onApprove: x,
                onImport: v,
                onSendToOtherProjects: b,
                questionOpen: j = !1,
                secretPending: y = !1,
                onDraftHasTextChange: w,
                modelSettings: k,
                onModelSettingsChange: S,
                visible: I = !0,
            } = e,
            N = i && !u,
            E = (function (e) {
                let t = s.useContext(u5.Ay),
                    [n] = s.useState(() => {
                        let n = (0, uZ.ie)();
                        return (
                            (n.children = (0, uQ.x7)(e)),
                            (n.selection = u8(n)),
                            (0, u3.a)({
                                editor: n,
                                chatInputType: uJ.oU.GENERIC_RICH_TEXTAREA,
                                channel: u7,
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
                                    for (let [t, l] of uA.VW.nodes(e, { at: [], match: uA.l5.isText }))
                                        for (let e of t.text.matchAll(ic.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u0.o.withMergedEntry(e, () =>
                                            uA.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    u2.b.textToVoid(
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
                return (s.useLayoutEffect(() => n.onChange(), [n]), n);
            })(ih.A.getDraft(r)),
            [_, M] = s.useState(() => u6(E));
        (0, uD.N$)(_);
        let P = s.useRef(_),
            [T, L] = s.useState(null),
            D = s.useCallback(() => {
                let e = u6(E);
                (e !== P.current && ((P.current = e), (0, uL.I)(r, e), M(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uA.ZF.isCollapsed(t)) return null;
                            let [n] = uA.VW.node(e, t.anchor.path);
                            return uA.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            $ = s.useCallback((e) => u9(E, e), [E]),
            O = "" !== _.trim();
        s.useEffect(() => w?.(O), [O, w]);
        let q = s.useRef(r);
        s.useLayoutEffect(() => {
            q.current !== r && ((q.current = r), u9(E, ih.A.getDraft(r)));
        }, [E, r]);
        let F = (0, d.bG)([aP.Ay], () => aP.Ay.isSubmitButtonEnabled),
            [G, B] = s.useState(!1),
            [z, K] = s.useState(!1);
        (s.useEffect(() => {
            o ? K(!1) : (G && K(!0), B(!1));
        }, [o, G]),
            s.useEffect(() => {
                if (!z) return;
                let e = setTimeout(() => K(!1), od);
                return () => clearTimeout(e);
            }, [z]));
        let {
                drafts: H,
                addFiles: Y,
                pasteFiles: ee,
                removeDraft: et,
                settled: en,
                takeRefs: el,
            } = (0, t1.FM)({ projectId: r, surface: "chat", onUploadFile: p }),
            er = W.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && U(t);
            }),
            ei = W.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            ea = s.useRef(ei);
        s.useEffect(() => {
            let e = ea.current;
            ((ea.current = ei), N && null != e && null != ei && ei !== e && uA.VW.focus(E));
        }, [ei, N, E]);
        let es = s.useRef(0),
            [ed, em] = s.useState(0),
            eg = s.useRef(0),
            ep = s.useCallback(() => {
                ((eg.current += 1), em(eg.current));
            }, []),
            ex = s.useCallback(() => em(0), []);
        ((t = (e) => {
            var t;
            let n;
            ($(
                ((t = P.current),
                "" === (n = t.trimEnd())
                    ? e
                    : `${n}
${e}`),
            ),
            N)
                ? (cancelAnimationFrame(es.current),
                  (es.current = requestAnimationFrame(() => {
                      (uA.VW.focus(E), (E.selection = u8(E)), E.onChange(), ep());
                  })))
                : ep();
        }),
            (n = s.useSyncExternalStore(ef, () => ec)),
            (l = s.useRef(t)),
            s.useLayoutEffect(() => {
                l.current = t;
            }),
            s.useEffect(() => {
                I && null != n && n === ec && n.projectId === r && ((ec = null), l.current(n.text));
            }, [n, r, I]),
            s.useEffect(() => () => cancelAnimationFrame(es.current), []));
        let ev = "" !== _.trim() || H.length > 0 || er,
            eb = N && ev && en,
            [ej, ey] = s.useState(null);
        s.useEffect(() => {
            if (null == ej) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ey(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ej]);
        let ew = (0, uO.rU)(r),
            [ek, eA] = s.useState(null),
            [eS, eC] = s.useState(0),
            eI = s.useMemo(() => (null != T && N ? (0, u$.OG)(T, T.length) : null), [T, N]),
            eE = eI?.start ?? null;
        s.useEffect(() => {
            null == eE ? eA(null) : (0, uO.IP)(r);
        }, [eE, r]);
        let e_ = eE === ek ? null : eI,
            eM = uU(r, e_?.text ?? null),
            eP = uU(r, _.includes("@") ? "" : null, !1),
            eR = s.useMemo(() => (null == e_ ? [] : (0, u$.l$)(eM, ew, e_.text)), [e_, eM, ew]),
            eT = e_?.text;
        s.useEffect(() => eC(0), [eT]);
        let eL = eR.length > 0,
            eD = Math.min(eS, Math.max(0, eR.length - 1)),
            e$ = s.useId(),
            eO = s.useCallback(
                (e) => {
                    let t = eR[e];
                    null != e_ &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (u2.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                u2.b.insertText(e, `${n} `));
                        })(E, e_.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eR, e_, E],
            ),
            eq = s.useCallback(() => {
                if (!eb) return;
                let e = el(),
                    t = er
                        ? (function (e) {
                              let t = V(e);
                              if (null == t || !U(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? Z(e);
                              return (
                                  V(e)?.active === !1
                                      ? Q(e)
                                      : X(e, (e) => ({ ...e, history: R, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: i, messageKey: a } = (0, eN.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (le.set(a, s),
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
                                              capture: (t) => (0 === t ? l : Z(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = nI(e),
                                                              r = nI(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              nC(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, tJ.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, tJ.n6)(e, t.id),
                                              send: (n) => (0, eN.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      ln(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (le.delete(a),
                                                          window.setTimeout(() => {
                                                              (ln(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, u$.wl)(_, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == os && (os = document.createElement("canvas").getContext("2d"));
                    let a = os;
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
                })(om(eK.current), e0.current, (0, u$.Lj)(_));
                ("" !== n && ey(n), $(""), eA(null));
            }, [eb, er, r, _, eP, m, el, $]),
            eF = s.useCallback(
                (e) => {
                    (e.preventDefault(), eq());
                },
                [eq],
            ),
            eG = s.useCallback(() => {
                null != h && !G && (B(!0), h(), N && uA.VW.focus(E));
            }, [h, G, N, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = s.useRef(r);
            (s.useEffect(() => {
                i.current = r;
            }),
                s.useEffect(() => {
                    if (!t) return;
                    let e = or(document.activeElement, l?.current);
                    function r(t) {
                        e = or(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !ol(n) ||
                            V(n)?.active === !0 ||
                            (C.get(n) ?? A).active ||
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, tY.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!or(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
        })({ active: o && null != h && I, projectId: r, scopeRef: g, onEscape: eG });
        let eU = (o && null != h) || z,
            eB = s.useCallback(
                (e) => {
                    if (eL && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eR.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eC((eD + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eO(eD));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eA(e_?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && V(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), J(r));
                        return;
                    }
                    if ("Escape" === e.key && o && null != h && ol(r)) {
                        (e.preventDefault(), e.stopPropagation(), eG());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != x && (e.preventDefault(), x());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eq());
                },
                [eq, x, o, h, eG, eL, eR.length, eD, eO, e_, r],
            ),
            ez = s.useCallback(
                (e) => {
                    N && ee(e);
                },
                [N, ee],
            );
        (0, uS.Vo)({
            event: lv.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return ez(t);
            },
        });
        let eK = s.useRef(null),
            eW = s.useCallback(() => {
                let e = P.current;
                b?.((0, u$.Lj)(e), () => {
                    P.current === e && $("");
                });
            }, [b, $]),
            [eH, eV] = s.useState(0),
            [eX, eY] = s.useState(!1);
        s.useEffect(() => {
            if (0 === _.length) return void eY(!1);
            let e = om(eK.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eV(t);
            }
            eY(!0);
            let t = setTimeout(() => eY(!1), oc);
            return () => clearTimeout(t);
        }, [_]);
        let eZ = s.useMemo(() => ({ "--custom-glow-x": `${eH}px` }), [eH]),
            eJ = eX ? ` ${oi.EB}` : "",
            eQ = f
                ? eo.intl.string(eu.default.qqlUiW)
                : u
                  ? eo.intl.string(eu.default.Z0hyNL)
                  : N
                    ? er
                        ? eo.intl.string(eu.default["6rXxwa"])
                        : y
                          ? eo.intl.string(eu.default.VxH5vv)
                          : j
                            ? eo.intl.string(eu.default.IevBEw)
                            : eo.intl.string(o ? eu.default["0BJa/0"] : eu.default.TEeU7z)
                    : eo.intl.string(eu.default.zZ9NgM),
            e0 = s.useRef(0),
            e1 = s.useRef(null),
            e2 = s.useCallback((e) => {
                if ((e1.current?.disconnect(), null == e)) return;
                e0.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    e0.current = e.clientWidth;
                });
                (t.observe(e), (e1.current = t));
            }, []),
            e3 = s.useId(),
            e5 = s.useId(),
            e4 = ej ?? eQ,
            e7 = "" === _ && "" !== e4;
        return (0, a.jsxs)("form", {
            onSubmit: eF,
            className: oi.DA,
            children: [
                eL
                    ? (0, a.jsx)(uV, {
                          id: e$,
                          projectId: r,
                          suggestions: eR,
                          selectedIndex: eD,
                          onHover: eC,
                          onSelect: eO,
                      })
                    : null,
                H.length > 0 || er
                    ? (0, a.jsxs)("div", {
                          className: oi.lN,
                          children: [
                              H.map((e) => (0, a.jsx)(t1.Nl, { draft: e, onRemove: et }, e.localId)),
                              er ? (0, a.jsx)(u_, { projectId: r }) : null,
                          ],
                      })
                    : null,
                ed > 0
                    ? (0, a.jsx)("span", {
                          className: oi.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, a.jsx)(uR, { onDone: ex }, ed),
                      })
                    : null,
                (0, a.jsx)("span", { className: `${oi.wg} ${oi.LP}${eJ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsx)("span", { className: `${oi.wg} ${oi.L3}${eJ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsxs)("div", {
                    className: oi.VA,
                    ref: eK,
                    children: [
                        (0, a.jsx)(uB.A, {
                            navId: "conjure-composer-attach",
                            disabled: !N,
                            buttonClassName: `${oi.Y0} ${oi.nu}`,
                            iconClassName: oi.Qu,
                            onAddFiles: Y,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eW : void 0,
                        }),
                        e7
                            ? (0, a.jsx)("div", {
                                  ref: e2,
                                  className: oi.ar,
                                  "aria-hidden": "true",
                                  children: (0, a.jsx)(ou, { text: e4, typed: null != ej }, I ? "visible" : "hidden"),
                              })
                            : null,
                        (0, a.jsx)(nH.A, { id: e5, children: eo.intl.string(eu.default.ldNl9x) }),
                        (0, a.jsx)(ic.Fu.Provider, {
                            value: r,
                            children: (0, a.jsx)(uk.A, {
                                editor: E,
                                containerClassName: c()(oi.sq, oa.dv),
                                className: oi.jp,
                                readOnly: !N,
                                canFocus: N,
                                onChange: D,
                                onBlur: () => L(null),
                                onKeyDown: eB,
                                onPaste: ez,
                                renderExtraElement: oe,
                                "aria-labelledby": e5,
                                "aria-describedby": e7 ? e3 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? e$ : void 0,
                                "aria-activedescendant": eL ? ((0, uz.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e7 ? (0, a.jsx)(nH.A, { id: e3, children: eQ }) : null,
                        (0, a.jsx)("div", {
                            className: oi.Sz,
                            onMouseDown: eU ? of : void 0,
                            children: eU
                                ? (0, a.jsx)(eh.m, {
                                      text: eo.intl.string(eu.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)("button", {
                                          type: "button",
                                          className: `${oi.Y0} ${oi.$E} ${oi.PG}`,
                                          disabled: G || !o,
                                          onClick: eG,
                                          "aria-label": eo.intl.string(eu.default.wiguT0),
                                          children: (0, a.jsx)(ip.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != k && null != S
                                  ? (0, a.jsx)(uT.A, {
                                        settings: k.tierSettings,
                                        tiers: k.tiers,
                                        choices: k.choices,
                                        disabled: !N,
                                        onChange: S,
                                        className: `${oi.Y0} ${oi.$E}`,
                                        icon: (0, a.jsx)(uw.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        F
                            ? (0, a.jsx)("div", {
                                  className: oi.fF,
                                  children: (0, a.jsx)(uY.A, { type: "submit", disabled: !eb }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    oc = 1500,
    od = 1e3;
function of(e) {
    e.preventDefault();
}
function om(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oh = n(772461),
    og = n(825484);
function op(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, a.jsxs)(lT.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eo.intl.string(eu.default.W4DsVo),
        children: [
            (0, a.jsx)(x.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eo.intl.string(eu.default.W4DsVo),
            }),
            (0, a.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eo.intl.format(eu.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, a.jsx)(x.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eo.intl.format(eu.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, a.jsxs)(og.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, a.jsx)(v.$, {
                        variant: "primary",
                        onClick: () => (0, oh.kA)(t, l, "once"),
                        text: eo.intl.string(eu.default.B05C3K),
                    }),
                    (0, a.jsx)(v.$, {
                        variant: "secondary",
                        onClick: () => (0, oh.kA)(t, l, "always"),
                        text: eo.intl.string(eu.default["rGv+om"]),
                    }),
                    (0, a.jsx)(v.$, {
                        variant: "secondary",
                        onClick: () => (0, oh.kA)(t, l, "deny"),
                        text: eo.intl.string(eu.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var ox = n(986109);
let ov = s.createContext(null);
function ob(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: i = !1,
            continuation: u = !1,
            onContextMenu: o,
        } = e,
        d = s.useContext(ov),
        [f, m] = s.useState(() => aP.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
        h = s.useCallback((e) => {
            e.target === e.currentTarget && m(!0);
        }, []);
    return (0, a.jsx)("li", {
        onContextMenu: o,
        onAnimationEnd: f ? void 0 : h,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: c()(ox.xk, { [ox.g5]: f, [ox.Qo]: i, [ox.q3]: u }),
        children: n,
    });
}
function oj(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oy(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oj(e) || r);
}
var ow = n(165963);
let ok = {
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
            if (!t || n || r || i || a || oy(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oA = new Map(),
    oS = "live_behind";
var oC = n(880084),
    oI = n(722268);
function oN(e, t, n) {
    let l = s.useMemo(() => rZ(t), [t]),
        { saved: r, superseded: i } = r9(e, l, n),
        a = (0, d.bG)(
            [rX.A],
            () => {
                let t = rX.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : ie({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return s.useMemo(() => (null == l || null == a ? null : { request: l, open: "open" === a }), [l, a]);
}
var oE = n(985751);
function o_(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oM(e) {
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
function oP(e) {
    return oM(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oR = [6e4, 9e4, 12e4];
var oT = n(292771);
function oL(e) {
    let { presentation: t, render: n } = e,
        l = (0, d.bG)([aP.Ay], () => aP.Ay.useReducedMotion),
        [r, i] = s.useState([{ presentation: t, leaving: !1 }]),
        u = r.find((e) => !e.leaving)?.presentation;
    u !== t &&
        i([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let o = s.useRef(null),
        f = s.useRef(null),
        m = s.useRef(null),
        h = s.useRef(u);
    s.useLayoutEffect(() => {
        let e,
            t,
            n = o.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            i = r?.querySelector("[data-conjure-tip-icon]"),
            a = f.current,
            s = m.current,
            c = r?.offsetHeight ?? 0,
            d =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = d), (m.current = c));
        let g = h.current !== u;
        if (((h.current = u), !g || l || null == s || null == a || null == i || null == d)) return;
        let p = a.width / Math.max(1, d.width);
        (i.animate(
            [
                {
                    transform: `translate(${a.left - d.left}px, ${a.top - d.top}px) scale(${p})`,
                    transformOrigin: "top left",
                },
                { transform: "none", transformOrigin: "top left" },
            ],
            { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        ),
            n.animate([{ height: `${s}px` }, { height: `${c}px` }], {
                duration: 260,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
            }));
    });
    let g = r.some((e) => e.leaving);
    return (
        s.useEffect(() => {
            if (!g) return;
            let e = setTimeout(() => i((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [g, r]),
        (0, a.jsx)("div", {
            ref: o,
            className: oT.wg,
            children: r.map((e) =>
                (0, a.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: c()(oT.qd, e.leaving ? oT.dv : oT.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oD = n(247171);
function o$(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, a.jsxs)("div", {
        className: c()(oD.row, r),
        children: [
            (0, a.jsx)(x.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: c()(oD.gutter, oD[n]),
                "aria-hidden": !0,
                children: (0, a.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, a.jsx)("div", { className: oD.content, children: i }),
        ],
    });
}
var oO = n(830205);
function oq(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o$, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oO.aK,
        children: (0, a.jsxs)("div", {
            className: oO.n8,
            children: [
                (0, a.jsx)(x.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oO.Qq,
                    children: l,
                }),
                null != n
                    ? (0, a.jsx)("div", {
                          className: oO.X8,
                          children: (0, a.jsx)(eh.m, {
                              text: eo.intl.string(eo.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tf.K, {
                                  "aria-label": eo.intl.string(eo.t.WAI6xu),
                                  icon: nD.XSmallIcon,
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
function oF(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = s.useRef(!1),
        u = s.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e4.PR)(o),
        d = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e4.Zu)(await (0, tP.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e4.PR)(n)),
                            r = (0, e4.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eN.dv)(
                                e,
                                eo.intl.formatToPlainString(eu.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, f.P0)({ text: eo.intl.string(eu.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    i.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eN.dv)(
                    t,
                    eo.intl.formatToPlainString(eu.default.tPn7DK, { permissions: (0, e4.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, a.jsx)(oq, {
        icon: sa.ShieldIcon,
        children:
            "turned_off" === r
                ? eo.intl.format(eu.default["R/h9HT"], { permissions: d, count: m, onRemove: g })
                : "remove" === r
                  ? eo.intl.format(eu.default.SKdPYf, { permissions: d, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? eo.intl.format(eu.default.cfst54, { permissions: d, onAllow: h, onRemove: g })
                    : eo.intl.format(eu.default.wROpSg, { permissions: d, onAllow: h }),
    });
}
var oG = n(443865),
    oU = n(716502);
function oB(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o$, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oU.Nr,
        children: (0, a.jsxs)("section", {
            className: oU.Qs,
            children: [
                l,
                null != n
                    ? (0, a.jsx)("div", {
                          className: oU.X8,
                          children: (0, a.jsx)(eh.m, {
                              text: eo.intl.string(eo.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tf.K, {
                                  "aria-label": eo.intl.string(eo.t.WAI6xu),
                                  icon: nD.XSmallIcon,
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
function oz(e) {
    let { children: t } = e;
    return (0, a.jsx)(x.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oU.DD,
        children: t,
    });
}
function oK(e) {
    let { children: t } = e;
    return (0, a.jsx)(x.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oU.rf,
        children: t,
    });
}
function oW(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: oU.o1, children: t });
}
let oH = {
    ...ok,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, a.jsxs)(oB, {
            icon: oG.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, a.jsx)(oz, { children: eo.intl.string(eu.default.OJlbhX) }),
                (0, a.jsx)(oK, { children: eo.intl.string(eu.default["3vJBni"]) }),
                (0, a.jsx)(oW, {
                    children: (0, a.jsx)(v.$, {
                        variant: "primary",
                        size: "sm",
                        text: eo.intl.string(eu.default["U/bLzU"]),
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
var oV = n(95635);
function oX(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, s$.A)(t, n);
    return (0, a.jsx)(oq, {
        icon: oV.UploadIcon,
        onDismiss: l,
        children: eo.intl.format(eu.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let oY = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oy(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, a.jsx)(oF, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oj(n),
                copy: (function (e) {
                    if (!oy(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oj(e);
                    return null != t && null != n && lQ.aI(lQ.iu(t), lQ.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || lQ.aI(lQ.iu(l), lQ.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oS,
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
                (null != n.publishCta && sL(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oS)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, a.jsx)(oX, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    oH,
];
var oZ = n(817921);
function oJ(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, e7.Ay)(e),
                        u = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        c = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oI.Jm)(e),
                        m = null != f ? Math.max(c ?? 0, f) : null,
                        h = Math.max((0, oE.r)(c, r), (0, oE.r)(m, r)),
                        g = null != (0, rq.pL)(e),
                        p = (0, oI.$p)(e),
                        x = (0, d.bG)(
                            [tO.A],
                            () => tO.A.isProjectPublishing(e) || tO.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, d.bG)(
                            [tO.A],
                            () => {
                                let t = tO.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tB.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, d.yK)(
                            [e5.Ay, oC.Ay],
                            () => {
                                if (e5.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e4.Zu)(e5.Ay.getIntegrationStatus(e)),
                                    n = oC.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e4.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = s.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || o_(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nF.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!o_(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nF.BL)(n)) return n;
                                    if (!(0, nF.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != rO(t),
                        S = null == k || oP(k) ? null : k,
                        C = null == k || oM(k) || A ? null : k,
                        I = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = oN(e, I, o?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, d.bG)([rX.A], () => E > 0 && null == rX.A.getSettings(e), [E, e]),
                        M = (0, oh.WT)(e);
                    return {
                        projectId: e,
                        turn: S,
                        settledTurn: C,
                        publish: a,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nF.Ji)(t)) || !!(0, nF.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !oP(k)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != c ? Math.max(0, h - c) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != I,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: w,
                        messagesSinceShown: (n) => {
                            let l = oA.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, ow.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oR);
            ((0, ow.$p)(),
                (i = s.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                s.useEffect(() => {
                    i && (0, ow.qv)(ok, t);
                }, [i, t]));
            let { callout: u, hint: o } = (function (e, t, n) {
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
                c = [u, o].filter((e) => null != e);
            return (
                s.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of c)
                        0 !== a.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oA.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => (0, ow.qv)(e.tip, t) : void 0 },
                }))
            );
        })(oY, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, a.jsx)(ob, {
              role: "assistant",
              continuation: !0,
              children: (0, a.jsx)("div", {
                  className: oZ.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, a.jsx)(oL, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var oQ = n(52133),
    o0 = n(345942),
    o1 = n(727419),
    o2 = n(576705);
function o3(e) {
    let { guildId: t, update: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            " ",
            eo.intl.format(n ? eu.default.esEGL5 : eu.default["XrN+Bg"], {
                onOpen: () => o1.A.open(t, lv.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var o5 = n(976860);
function o4(e) {
    return (0, d.bG)([e5.Ay, aA.A], () => {
        let t = e5.Ay.getProject(e);
        return null == t ? "" : (aA.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var o7 = n(951465),
    o8 = n(591836);
function o6(e) {
    var t, n, l;
    let r,
        i,
        { projectId: s, notice: u } = e,
        o = o4(s),
        c =
            null ==
            (i = (0, d.bG)([e5.Ay, l3.A], () => {
                let e = e5.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (l3.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        f = (0, d.cf)([e5.Ay, tO.A, l3.A, o2.A], () => {
            let e = e5.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eH.q7.AUTOMOD) === !0 ||
                    tO.A.getPublishStatus(s)?.surface === "automod",
                n = l3.A.getGuild(e.guild_id),
                l = null != n && o2.A.can(lv.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, a.jsxs)(x.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eo.intl.format(
                ((t = u),
                (n = c?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? eu.default.ESu5eZ
                        : eu.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? eu.default.ZnQW4S
                          : eu.default.ev23Cw
                      : t.update
                        ? r
                            ? eu.default["LuS8a/"]
                            : eu.default.gQzuLC
                        : l
                          ? eu.default.KORRGl
                          : r
                            ? eu.default["/npn7F"]
                            : eu.default.MOrR29),
                {
                    name: o,
                    server: c?.name ?? "",
                    onOpenServer: () => {
                        null != c && (0, o0.u)(c.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, a.jsx)(o3, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, a.jsx)(o9, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function o9(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = u.useContext(e7.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, d.cf)(
                    [tO.A, e5.Ay],
                    () => {
                        let r = tO.A.getPublishStatus(e),
                            i = e5.Ay.getProject(e);
                        return {
                            sent:
                                null == l ? null : (r?.patchNotesSent?.find((e) => e.publishedRevision === l) ?? null),
                            canOffer:
                                null != l &&
                                t.update &&
                                l === r?.publishedRevision &&
                                null != n &&
                                null != i &&
                                "guild" === i.install_scope &&
                                (0, e5.jf)(i),
                        };
                    },
                    [e, l, t.update, n],
                );
            return null != r
                ? { state: "sent", sent: r }
                : i && null != l && null != n
                  ? { state: "offer", publishedRevision: l, fallbackGuildId: n }
                  : null;
        })(t, n);
    return null == l
        ? null
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eo.intl.format(eu.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, a.jsx)(
                                    eg.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: o8.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, o5.pX)(lv.BVt.CHANNEL(t, n, l));
                                            })(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eo.intl.format(eu.default["6/zJpD"], {
                            onSend: () => {
                                let e = (function (e, t) {
                                    let { publishedRevision: n, fallbackGuildId: l } = t,
                                        r = e5.Ay.getProject(e),
                                        i = null == r ? null : (0, e7.KL)(r, l);
                                    return null == r || null == i
                                        ? null
                                        : {
                                              projectId: e,
                                              guildId: i,
                                              applicationId: r.application_id,
                                              projectName: r.name,
                                              publishedRevision: n,
                                          };
                                })(t, l);
                                null != e && (0, o7.A)(e);
                            },
                        }),
              ],
          });
}
var ce = n(73153),
    ct = n(505527),
    cn = n(367790),
    cl = n(354777),
    cr = n(491182),
    ci = n(74096),
    ca = n(549587),
    cs = n(448368),
    cu = n(21299),
    co = n(538355),
    cc = n(715628),
    cd = n(752636),
    cf = n(9842),
    cm = n(589022),
    ch = n(967198),
    cg = n(531685);
let cp = Object.freeze({ x: 0.5, y: 0.5 });
function cx(e) {
    return "" !== e.trim();
}
function cv(e) {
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
let cb = "[conjure:selected] ",
    cj = " \u2014 ";
function cy(e) {
    if (!e.startsWith(cb)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cb.length),
        i = r.indexOf(cj),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
let cw = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function ck(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cA(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function cS(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cA(e, t),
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
    if (ck(r) && ck(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && ck(cA(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cC(e, t) {
    let { streaming: n } = t,
        l = (0, d.bG)([aP.Ay], () => aP.Ay.useReducedMotion),
        r = n && !l,
        [i, a] = s.useState(() => ({ target: e, length: e.length })),
        u = i;
    (u.target !== e &&
        (u = {
            target: e,
            length: r
                ? (function (e, t, n) {
                      let l = Math.min(Math.max(n, 0), e.length);
                      if (0 === l) return 0;
                      if (t.length >= l && t.startsWith(e.slice(0, l))) return l;
                      let r = Math.min(l, t.length),
                          i = 0;
                      for (; i < r && e.charCodeAt(i) === t.charCodeAt(i);) i++;
                      for (; i > 0 && cS(t, i);) i--;
                      return i;
                  })(u.target, e, u.length)
                : e.length,
        }),
        r || u.length === e.length || (u = { target: e, length: e.length }),
        u !== i && a(u));
    let o = r && u.length < e.length,
        c = s.useRef(u);
    s.useLayoutEffect(() => {
        c.current = u;
    });
    let f = s.useRef(0),
        m = s.useRef(0);
    (s.useEffect(() => {
        if (o)
            return (
                (m.current = 0),
                (f.current = requestAnimationFrame(function e(t) {
                    let n = 0 === m.current ? 32 : t - m.current;
                    if (n >= 32) {
                        m.current = t;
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
                                    for (; l > t + 1 && n - l < 12 && cw.has(e.charAt(l - 1));) l--;
                                    return cw.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cS(t, u);) u++;
                                return u;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && a({ target: e.target, length: l });
                    }
                    f.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(f.current)
            );
    }, [o]),
        s.useEffect(() => {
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
    let h = Math.min(u.length, e.length);
    return { text: h >= e.length ? e : e.slice(0, h), revealing: r && h < e.length };
}
var cI = n(624479),
    cN = n(890377),
    cE = n(92446),
    c_ = n(957565),
    cM = n(180227);
function cP(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, a.jsx)("div", {
              className: c()(cM.QE, { [cM.Rn]: t }),
              children: (0, a.jsx)(a3.Ay, {
                  children: n.map((e) =>
                      (0, a.jsx)(
                          a3.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cR(e) {
    return c_.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: eo.intl.string(eo.t.JrGD7E), icon: cI.CopyIcon, onClick: () => (0, c_.C)(e) }]
        : [];
}
function cT(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eo.intl.string(eu.default.CXtLD2),
                          tooltip: eo.intl.string(eu.default.DOb1HM),
                          icon: cN.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eo.intl.string(eu.default.urZwpN),
                          icon: nD.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, a.jsx)(cP, { groupStart: n, actions: [...r, ...cR(t)] });
}
function cL(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        i =
            null == l
                ? []
                : [{ id: "restore-version", label: eo.intl.string(eu.default.H8Jfhu), icon: ne.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cE.BugIcon, onClick: r }];
    return (0, a.jsx)(cP, { groupStart: n, actions: [...i, ...cR(t), ...s] });
}
var cD = n(767059);
let c$ = (0, aI.createChannelRecord)({ id: "conjure-builder", type: lv.rbe.DM }),
    cO = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cq(e, t) {
    return null == e ? e : (0, a.jsx)("div", { className: c()(cM.Yq, { [cM.x1]: t }), children: e });
}
function cF(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cG = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cU(e, t, n) {
    let { content: l } = (0, co.A)(e, cG),
        r = s.useMemo(() => ((0, ic.aW)(e.content) ? (0, cl.z2)(ux.U, e, cG).content : null), [e]) ?? l,
        i = s.useMemo(() => ({ message: e, channel: c$, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, a.jsx)(ci.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cc.A)(i, r);
}
function cB(e) {
    let [t, n] = s.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = s.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = s.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, cu.m)(e, c$, t.usernameProfile, l),
        u = (0, cu.Jo)(t.avatarProfile, l),
        o = (0, d.bG)([ch.A], () => ch.A.getGuildId()),
        c = (0, d.bG)([y.default], () => y.default.getCurrentUser()),
        f = s.useCallback(
            (t) => {
                let n = y.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, a.jsx)(cm.A, { ...t, user: n, currentUser: c, guildId: o ?? void 0 });
            },
            [c, o, e.author],
        );
    return {
        showAvatarPopout: t.avatarProfile,
        showUsernamePopout: t.usernameProfile,
        onClickAvatar: u,
        onClickUsername: i,
        onPopoutRequestClose: r,
        renderPopout: f,
        guildId: o ?? void 0,
    };
}
let cz = { formatInline: !0, allowGameMentions: !0 };
function cK(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: i } = (0, co.A)(n, cz),
        u = s.useMemo(() => {
            let e = "" === n.content ? null : (0, ic.aW)(n.content) ? (0, cl.z2)(ux.U, n, cz).content : i;
            return null == l
                ? e
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsxs)("span", {
                              className: cM.GV,
                              children: [
                                  (0, a.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cM.Rj,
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
        { isReplyAuthorBlocked: o, isReplyAuthorIgnored: c } = (0, d.cf)(
            [lg.A],
            () => ({
                isReplyAuthorBlocked: lg.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lg.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, a1.X4)(n),
        m = (0, a1.X4)(t),
        h = cB(n);
    return (0, a.jsx)(cs.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: c$,
        referencedMessage: { state: cf.a.LOADED, message: n },
        content: u,
        compact: !1,
        isReplyAuthorBlocked: o,
        isReplyAuthorIgnored: c,
        isReplySpineClickable: null != r,
        showReplySpine: !0,
        renderPopout: h.renderPopout,
        showAvatarPopout: h.showAvatarPopout,
        showUsernamePopout: h.showUsernamePopout,
        onClickAvatar: h.onClickAvatar,
        onClickUsername: h.onClickUsername,
        onClickReply: r,
        onPopoutRequestClose: h.onPopoutRequestClose,
    });
}
function cW(e) {
    let { message: t, author: n } = e,
        l = cB(t);
    return (0, a.jsx)(ca.Ay, {
        message: t,
        channel: c$,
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
function cH(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: i, onQueuedAction: u } = e,
        o = (0, ej.vm)(l),
        c = s.useMemo(() => (0, a1.FT)(o, null), [o]),
        d = s.useMemo(() => cy(t), [t]),
        f = d?.body ?? t,
        m = (0, u$.Qu)(f),
        h = s.useMemo(() => {
            if (null == o) return null;
            let e = (0, aC.Ay)({ channelId: c$.id, content: f, author: o });
            return (0, aS.rh)({ ...e, timestamp: cF(n, e.timestamp), state: lv.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, a.jsx)(
              cV,
              {
                  message: h,
                  author: c,
                  content: f,
                  selected: d?.label,
                  accessories: r,
                  groupStart: i,
                  onQueuedAction: u,
              },
              m,
          );
}
function cV(e) {
    let { message: t, author: n, content: l, selected: r, accessories: i, groupStart: s = !0, onQueuedAction: u } = e,
        o = cU(t, l);
    return (0, a.jsx)(cr.A, {
        className: cM.yE,
        author: n,
        childrenHeader: s ? (0, a.jsx)(cW, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, a.jsxs)("div", {
                      className: cM.zq,
                      children: [
                          (0, a.jsxs)("span", {
                              className: cM.GV,
                              children: [
                                  (0, a.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cM.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, a.jsx)("span", { className: cM.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cq(i, "" !== l),
        childrenButtons: (0, a.jsx)(cT, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cX(e) {
    let {
            content: t,
            createdAt: n,
            accessories: l,
            replyTo: r,
            onJumpToReplied: i,
            groupStart: u = !0,
            streaming: o = !1,
            buttons: c,
        } = e,
        { text: f, revealing: m } = cC(t, { streaming: (0, d.bG)([cg.A], () => o && cg.A.isFocused(), [o]) }),
        h = s.useMemo(() => (0, a1.FT)(null, null), []),
        g = s.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, ej.vm)(p),
        v = s.useMemo(() => (null == r ? null : cy(r.content)), [r]),
        b = s.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, aC.Ay)({ channelId: c$.id, content: v?.body ?? r.content, author: x });
            return (0, aS.rh)({ ...e, id: r.id, timestamp: cF(r.createdAt, e.timestamp), state: lv.cmJ.SENT });
        }, [r, v, x]),
        j = s.useMemo(() => (null == r ? void 0 : { channel_id: c$.id, message_id: r.id }), [r]),
        [y] = s.useState(() => (0, aC.Ay)({ channelId: c$.id, content: "", author: cO })),
        w = s.useMemo(
            () =>
                (0, aS.rh)({
                    ...y,
                    timestamp: cF(n, y.timestamp),
                    state: lv.cmJ.SENT,
                    ...(null != j ? { type: lv.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = s.useMemo(() => w.set("content", f), [w, f]),
        A = s.useMemo(
            () => (0, cd.A)({ message: w, channel: c$, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        S = cU(k, f, cM.OS);
    return (0, a.jsxs)("div", {
        className: cM.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, a.jsx)(cr.A, {
                className: cM.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, a.jsx)(cK, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: i }),
                childrenHeader: A,
                childrenMessageContent: S,
                childrenAccessories: cq(l, "" !== f),
                disableInteraction: !0,
            }),
            c,
            u ? (0, a.jsx)("img", { className: cM.st, src: cD, alt: "" }) : null,
        ],
    });
}
var cY = n(981879);
function cZ(e) {
    let { messageId: t, reaction: n } = e,
        l = s.useMemo(
            () =>
                (0, aS.rh)(
                    { ...(0, aC.Ay)({ channelId: c$.id, content: "" }), id: `conjure:${t}`, state: lv.cmJ.SENT },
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
        s.useEffect(() => {
            let e = { id: n.emojiId, name: n.emoji };
            function t() {
                (ce.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: c$.id,
                    messageId: l.id,
                    users: [cO],
                    emoji: e,
                    reactionType: ct.v6.NORMAL,
                }),
                    ce.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: c$.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: ct.v6.NORMAL,
                    }));
            }
            return (
                t(),
                ce.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    ce.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, a.jsx)("div", {
            className: cY.H,
            children: (0, a.jsx)(cn.A, {
                message: l,
                channel: c$,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var cJ = n(442433);
n(775443);
var cQ = n(990779),
    c0 = n(155899);
function c1(e) {
    let { onSelect: t, onClose: n = cJ.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, a.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onSelect: t,
        children: (0, a.jsxs)(tc.rX, {
            children: [
                null != l
                    ? (0, a.jsx)(tc.Dr, {
                          id: "restore-version",
                          label: eo.intl.string(eu.default.H8Jfhu),
                          icon: ne.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, a.jsx)(tc.Dr, { id: "view-trace", label: "View Trace", icon: cE.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function c2(e) {
    let t,
        {
            row: n,
            projectId: l,
            replyTo: r,
            onJumpTo: i,
            planVersion: s,
            pickedIdeaIds: u,
            secretRequestAwaiting: o,
            secretRequestStatus: c,
            isNewest: f = !1,
            onPickIdea: m,
            onApprovePlan: h,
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
        b = null != v && null != g ? () => c3(v, g) : void 0,
        j =
            ((t =
                (0, eP.BQ)() && "assistant" === x.role && (0, nF.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, d.bG)(
                [cQ.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : cQ.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((e_ = { projectId: e, traceId: t }), [...eE])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, a.jsx)(ob, {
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
                          void (0, cJ.jA)(t, (e) => (0, a.jsx)(c1, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, a.jsx)(cX, {
            groupStart: n.groupStart,
            buttons: (0, a.jsx)(cL, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != i ? () => i(w) : void 0,
            accessories: (0, a.jsx)(uj, {
                projectId: l,
                steps: x.steps,
                content: "",
                proposal: x.proposal,
                planVersion: s,
                interrupted: !0 === x.interrupted,
                hoistedProse: !0,
                hoistedAttachmentsHost: n.attachmentsHost,
                sideReply: n.sideReply,
                sideReplyAcknowledges: x.acknowledges,
                active: n.active,
                ideas: n.active ? void 0 : x.ideas,
                pickedIdeaIds: null == x.ideas ? void 0 : u,
                attachments: x.attachments,
                secretRequest: n.active ? void 0 : x.secretRequest,
                secretRequestId: x.render_id,
                secretRequestAwaiting: o,
                secretRequestStatus: c,
                settingsRequest: n.active ? void 0 : x.settingsRequest,
                settingsAskId: x.id,
                publishCta: n.active ? null : x.publishCta,
                onPickIdea: m,
                onApprovePlan: h,
                restoreProposal: k,
                publishScheduleProposal: x.publishScheduleProposal,
                publishScheduleProposalCurrent: f,
                serverChange: n.active ? void 0 : x.serverChange,
                serverChangeCurrent: f,
                discordAccessRequest: n.active ? void 0 : x.discordAccessRequest,
                discordAccessRequestCurrent: f,
                onCardReply: p,
                onRestoreProposal:
                    null != k && null != g && f
                        ? () =>
                              c3(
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
function c3(e, t) {
    (0, c0.F)({ onConfirm: () => t(e) });
}
var c5 = n(288539),
    c4 = n(677683),
    c7 = n(677690),
    c8 = n(159711);
function c6(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, d.bG)([c4.A], () => c4.A.getOutcome(l))),
            (n = (0, d.bG)(
                [lh.A, y.default, lg.A],
                () => {
                    let e = t?.status === "pinned" ? lh.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lm.m1)(e, y.default, lg.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = eo.intl.string(eu.default.UGAfl9);
    return null != r
        ? (0, a.jsx)(nY, {
              title: s,
              children: (0, a.jsx)(x.E, {
                  className: c8.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eo.intl.formatToPlainString(eu.default.gKe6Lw, { channelName: i ?? "" })
                          : eo.intl.string(eu.default["+kpQ3v"]),
              }),
          })
        : (0, a.jsx)(nY, { title: s, children: (0, a.jsx)(c9, { projectId: l }) });
}
function c9(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: i,
            pinning: u,
            failed: o,
            pin: c,
            skip: f,
        } = (function (e) {
            var t;
            let n = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, d.yK)(
                        [l1.A, o2.A],
                        () =>
                            null == t
                                ? []
                                : l1.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lv.rbe.GUILD_VOICE && o2.A.can(lv.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, i] = s.useState(null),
                [a, u] = s.useState(!1),
                [o, c] = s.useState(!1),
                f = l.find((e) => e.id === r) ?? null,
                m = n?.application_id,
                h = s.useCallback(async () => {
                    if (null == f || null == m) return;
                    (u(!0), c(!1));
                    let t = await (0, c7.pk)(f.id, m);
                    (u(!1), t ? (0, c7.tg)(e, { status: "pinned", channelId: f.id }) : c(!0));
                }, [m, e, f]),
                g = s.useCallback(() => (0, c7.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: f,
                setPicked: i,
                pinning: a,
                failed: o,
                pin: h,
                skip: g,
            };
        })(t),
        m = (0, lX.A)(n, "voice"),
        h = s.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, a.jsx)("div", {
        className: c8.r,
        children: (0, a.jsxs)(lT.B, {
            gap: 12,
            children: [
                (0, a.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eo.intl.string(eu.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, a.jsx)(lu.Z, {
                          selectionMode: "single",
                          label: eo.intl.string(eu.default.peOi1H),
                          placeholder: eo.intl.string(eu.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => i(e),
                          errorMessage: o ? eo.intl.string(eu.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, a.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eo.intl.string(eu.default.JVUsIY),
                      }),
                (0, a.jsxs)("div", {
                    className: c8.o,
                    children: [
                        (0, a.jsx)(v.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eo.intl.string(eu.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, a.jsx)(v.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eo.intl.string(eu.default.FYI3qr),
                                  disabled: null == r,
                                  loading: u,
                                  onClick: c,
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
function de(e, t, n) {
    return (0, a.jsx)(c5.A, { userId: e, content: `@${t}` }, n);
}
function dt(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            s.useEffect(() => {
                (0, ej.Y_)(l);
            }, [l]);
            let r = (0, d.bG)([y.default], () => (null == l ? null : y.default.getUser(l)), [l]),
                i = (0, eb.tx)(r),
                a = o4(e),
                u =
                    (0, d.bG)([l3.A], () => (null == t.guild_id ? null : l3.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eo.intl.string(eu.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, d.bG)([l3.A], () => (null == o ? null : l3.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = c ?? t.moved_to_guild_name ?? eo.intl.string(eu.default.R1tPlP);
                        return null == f
                            ? eo.intl.format(eu.default.NVM0sD, { app: a, server: u, newServer: e })
                            : eo.intl.format(eu.default["/hlliy"], { app: a, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? eo.intl.format(eu.default.Lwsrhg, { app: a, server: u })
                        : eo.intl.format(eu.default.qqePfT, { app: a, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? eo.intl.format(eu.default.mT7EQG, { app: a, server: u })
                        : eo.intl.format(eu.default["lA/crI"], { app: a, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? eo.intl.format(eu.default["4LVIeo"], { app: a, server: u })
                        : eo.intl.format(eu.default.YJOV6D, { app: a, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? eo.intl.format(eu.default["4VQfid"], { channel: e, server: u })
                        : eo.intl.format(eu.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return eo.intl.format(eu.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eo.intl.string(eu.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, de),
        i = oN(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, a.jsx)(c6, { projectId: t });
    let u = (0, a.jsx)(x.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == i
        ? u
        : (0, a.jsxs)(lT.B, {
              gap: 8,
              children: [u, (0, a.jsx)(ug, { projectId: t, kind: "settings", request: i.request, askId: n })],
          });
}
let dn = s.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: i, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    lt.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ic.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(cH, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              null != t ? (0, a.jsx)(up.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, a.jsx)(uM, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, a.jsx)(cZ, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: (function (e, t, n) {
                                if (
                                    "user" === t.role &&
                                    "queued" === t.disposition &&
                                    null != t.user_id &&
                                    t.user_id === n
                                )
                                    return (n) => (0, id.tp)(e, t.id, n);
                            })(l, u, i),
                        }),
                    });
                }
                case "prose":
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(cX, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, a.jsx)(up.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(ub, {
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
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(cX, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, a.jsx)(o6, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(cX, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, a.jsx)(dt, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(ub, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, a.jsx)(ob, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(ub, {
                            projectId: l,
                            steps: dl,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, a.jsx)(c2, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, oQ.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, oQ.A)(e.row, t.row, ["message"]) &&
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
                (0, oQ.A)(e.replyTo, t.replyTo) &&
                (0, oQ.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    dl = [],
    dr = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    di = new WeakMap();
function da(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function ds(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let du = ["wheel", "touchstart", "pointerdown", "keydown"];
function dc(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let dd = s.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: i,
            draftHasText: u,
            onApprovePlan: o,
            liveClarificationId: f,
            onRestoreVersion: m,
            onCardReply: h,
            scrollerRef: g,
            stickToBottomRef: p,
            pinned: v,
            onUnpin: b,
            onPinToBottom: j,
            onScrollToBottom: w,
            handleRef: k,
            onShowsLatestChange: A,
        } = e,
        S = s.useRef(null),
        [C, I] = s.useState(null),
        N = s.useCallback((e) => {
            ((S.current = e), I(e));
        }, []),
        [E, _] = s.useState(null),
        M = s.useRef(0);
    s.useEffect(() => () => window.clearTimeout(M.current), []);
    let P = s.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        R = (0, d.bG)([tO.A], () => tO.A.getPublishStatus(t)),
        T = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id),
        L = s.useMemo(() => {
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
                                        let t = (0, nq.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = di.get(r);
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
                                (0, nF.ST)(e) ||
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
                        let i = !(0, nF.BL)(e),
                            a = ix({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nq.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nq.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && dr.test(n.prose.content)) f = !0;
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
                                        turnActive: nG(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = dr.test(e.content ?? "");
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
                    (di.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return sT(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sD.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sD.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        D = s.useMemo(() => L.map((e) => e.key), [L]),
        [$, O] = s.useState(null),
        q = (function (e, t, n) {
            if (null == t) return da(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : ds(e, t.endKey, t.end - 1) + 1,
                i = ds(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), da(e, i, r));
        })(D, $, v),
        F = s.useRef(q),
        G = s.useRef(D),
        U = s.useRef(L),
        B = s.useRef(null),
        z = s.useRef(null),
        K = s.useRef(new Set()),
        W = s.useRef(null),
        H = s.useRef(!1),
        V = s.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = H.current ? dc(S.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    s.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == C) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of du) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of du) e.removeEventListener(n, t);
        };
    }, [g, C]);
    let X = s.useCallback(() => {
            let e = g.current?.getScrollerNode(),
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
            B.current = null != a && null != s ? { key: s, offset: a.getBoundingClientRect().top - n } : null;
        }, [g]),
        Y = s.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), da(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), da(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? da(e, a, t.end) : null;
            })(G.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, eN.P6)(t) : null != n && O(n);
        }, [g, p, t]);
    s.useImperativeHandle(
        k,
        () => ({
            handleScroll() {
                (X(),
                    O((e) => {
                        let t = F.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    Y());
            },
            recordAnchor: X,
            showLatest(e) {
                if (((H.current = !1), null == F.current.endKey)) {
                    ((z.current = null), O(null), e?.());
                    return;
                }
                ((z.current = e ?? null), O(null));
            },
            snapshot() {
                let e = B.current;
                return null == e ? null : { window: F.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!G.current.includes(n.key)) return !1;
                (b(), (B.current = n));
                let l = F.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = g.current?.getScrollerNode(),
                        t = S.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else O(t);
                return !0;
            },
        }),
        [X, Y, b, g],
    );
    let Z = s.useRef(null),
        J = s.useCallback(
            (e) => {
                var n;
                let l;
                ((Z.current = null), (H.current = !1));
                let r = S.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (b(), O(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let i = U.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eN.P6)(t) && (Z.current = e);
                    return;
                }
                (b(),
                    (z.current = () => {
                        (S.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), da(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [P, b, t],
        );
    s.useEffect(() => {
        let e = Z.current;
        null != e && J(e);
    }, [L, J]);
    let Q = s.useCallback(() => {
        null != w ? w() : g.current?.scrollToBottom();
    }, [w, g]);
    s.useLayoutEffect(() => {
        if (null == C) return;
        let e = C.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), p.current)) return void Q();
                    (V(), X());
                }
            });
        return (t.observe(C), () => t.disconnect());
    }, [C, V, X, Q, p]);
    let ee = null == q.endKey;
    (s.useLayoutEffect(() => A?.(ee), [ee, A]),
        s.useLayoutEffect(() => {
            ((F.current = q), (G.current = D), (U.current = L));
        }),
        s.useLayoutEffect(() => {
            let e = g.current?.getScrollerNode(),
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
                    })(W, t, n);
            if (null != e && null != l) {
                let t = B.current,
                    n = -1;
                for (let e = L.length - 1; e >= 0; e--)
                    if (K.current.has(L[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? L.slice(n + 1) : [],
                    a = null != T && i.some((e) => "user" === e.kind && e.message.user_id === T),
                    s = H.current && i.some((e) => "user" === e.kind);
                if (r && p.current && null != dc(l)) (b(), O(F.current), (H.current = !0), V());
                else if (a || s) ((H.current = !1), j?.(), O(null), Q());
                else if (p.current) Q();
                else if (H.current) V();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = z.current;
                ((z.current = null), u?.(), X(), Y());
            }
            K.current = new Set(D);
        }, [t, n, L, D, q.start, q.end, T, g, Q, p, b, j, V, X, Y]));
    let et = s.useMemo(() => rO(n), [n]),
        en = s.useMemo(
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
        el = s.useMemo(
            () =>
                (function (e) {
                    let t = new Map(),
                        n = new Set();
                    for (let l = e.length - 1; l >= 0; l--) {
                        let r = e[l];
                        if ("user" === r.role) {
                            n.add(r.content.trim());
                            continue;
                        }
                        if (null == r.ideas) continue;
                        let i = new Set();
                        for (let e of r.ideas) n.has(e.implementation_prompt.trim()) && i.add(e.id);
                        t.set(r.render_id, i);
                    }
                    return t;
                })(n),
            [n],
        ),
        er = s.useMemo(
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
                : (0, nF.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        es = (0, d.bG)([rX.A], () => rX.A.getSettings(t)?.secrets, [t]),
        ec = (0, oh.WT)(t),
        ed = s.useMemo(() => (0, rV.Mv)(n, es), [n, es]);
    if (!(0, nF.i_)(n)) {
        if ("loading" === l)
            return (0, a.jsx)("ol", {
                className: c()(ox.x7, ox.jH),
                "aria-busy": !0,
                children: (0, a.jsx)("li", { className: ox.Ub, children: (0, a.jsx)(nK.y, {}) }),
            });
        let e = "unavailable" === l ? eu.default.Td4Sf4 : eu.default.V1QiNz;
        return (0, a.jsx)("ol", {
            className: ox.x7,
            children: (0, a.jsx)(ob, { role: "assistant", children: (0, a.jsx)(cX, { content: eo.intl.string(e) }) }),
        });
    }
    return (0, a.jsx)(ov.Provider, {
        value: K,
        children: (0, a.jsxs)("ol", {
            ref: N,
            className: ox.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, a.jsx)(
                            dn,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && E === n.id,
                                currentUserId: "user" === e.kind ? T : void 0,
                            },
                            e.key,
                        );
                    let l = n === ei;
                    return (0, a.jsx)(
                        dn,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: J,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ea : void 0,
                            secretRequestStatus: ed.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === et ? o : void 0,
                            onRestoreVersion: m,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                ee
                    ? ec.map((e) =>
                          (0, a.jsx)(
                              ob,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, a.jsx)(cX, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, a.jsx)(op, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && ee
                    ? (0, a.jsx)(ob, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, a.jsx)(cX, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, a.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eo.intl.string(eu.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, a.jsx)(oJ, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var df = n(731084),
    dm = n(336288),
    dh = n(187447);
function dg(e) {
    let { activity: t, id: n } = e,
        l = (0, nO.j)(),
        { text: r, revealing: i } = cC(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        u = s.useRef(null),
        o = s.useRef(!0),
        d = s.useRef(0),
        f = s.useCallback(() => {
            let e = u.current,
                t = e?.getScrollerNode();
            if (null != e && null != t) {
                var n, l, r;
                ((n = o.current),
                    (l = e.getDistanceFromBottom()),
                    (r = t.scrollTop < d.current),
                    (o.current = l < 1 || (!r && (n || l < 16))),
                    (d.current = t.scrollTop));
            }
        }, []);
    return (
        s.useLayoutEffect(() => {
            if (!o.current) return;
            let e = u.current;
            e?.scrollToBottom({
                callback: () => {
                    let t = e.getScrollerNode();
                    null != t && (d.current = t.scrollTop);
                },
            });
        }, [r]),
        (0, a.jsx)("div", {
            id: n,
            role: "tooltip",
            className: dh.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, a.jsx)(nT.Ch, {
                ref: u,
                onScroll: f,
                className: dh.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, a.jsx)("div", {
                    className: c()(uv.PT, dh.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: aL.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dp = n(53659);
function dx(e) {
    let {
            activity: t,
            compacting: n = !1,
            saving: l = !1,
            restoring: r = !1,
            remixing: i = !1,
            recalling: u = !1,
            controlling: o = !1,
            publishPending: d = !1,
            publishing: f = !1,
            publishAdds: m = !1,
            spoken: h,
            onSpokenChange: g,
        } = e,
        p = s.useRef(null),
        v = s.useId(),
        [b, j] = s.useState(null),
        y = (0, df.xu)({
            activity: t,
            compacting: n,
            saving: l,
            restoring: r,
            remixing: i,
            recalling: u,
            controlling: o,
            publishPending: d,
            publishing: f,
            publishAdds: m,
        }),
        w = eo.intl.string(y),
        k = y === df.kx["0"],
        [A, S] = s.useState(h ?? w),
        C = (0, nO.j)();
    (l || (0, df.E4)(w, A) || (!C && !k)) && A !== w && S(w);
    let I = s.useRef(w);
    (s.useEffect(() => {
        I.current = w;
    }, [w]),
        s.useEffect(() => {
            g?.(A);
        }, [A, g]));
    let N = s.useRef(null),
        E = s.useRef(A);
    s.useEffect(() => {
        E.current = A;
    }, [A]);
    let _ = s.useRef(k),
        M = s.useRef(0);
    (s.useEffect(() => {
        ((_.current = k), !k && (0, df.E8)(E.current) && S(I.current));
    }, [k]),
        s.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                _.current
                    ? ((M.current = (0, df.E8)(E.current) ? M.current + 1 : 0), S((0, df.Ov)(M.current)))
                    : I.current !== E.current
                      ? S(I.current)
                      : N.current?.play();
            }
            return (
                (e = window.setTimeout(() => {
                    (n(), (t = window.setInterval(n, 2400)));
                }, 1800)),
                () => {
                    (window.clearTimeout(e), window.clearInterval(t));
                }
            );
        }, [C]));
    let P = null != t && "" !== t.text,
        R = t?.session ?? null,
        T = P && null != R && b === R,
        L = s.useCallback(() => {
            P && null != R && j((e) => (e === R ? null : R));
        }, [P, R]),
        D = s.useCallback(() => j(null), []);
    return (0, a.jsx)(td.Y, {
        targetElementRef: p,
        position: "top",
        align: "left",
        shouldShow: T,
        onRequestClose: D,
        renderPopout: () => (0, a.jsx)(dg, { id: v, activity: t }),
        children: () =>
            (0, a.jsxs)(eg.D, {
                innerRef: p,
                className: c()(dp.hF, P && dp.Xd),
                "aria-label": eo.intl.string(
                    r
                        ? eu.default.qqlUiW
                        : y === eu.default.j8tmjK
                          ? eu.default.j8tmjK
                          : k
                            ? df.kx["0"]
                            : eu.default["Uuj/gh"],
                ),
                "aria-expanded": T,
                "aria-describedby": T ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": eo.intl.string(y),
                onClick: L,
                children: [
                    (0, a.jsx)("span", {
                        className: dp.bl,
                        children: (0, a.jsx)(dm.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, a.jsx)("span", {
                        className: dp.xu,
                        "aria-hidden": !!o || !!k || void 0,
                        children: C
                            ? (0, a.jsx)(uy.o, {
                                  ref: N,
                                  text: A,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dp.yE,
                              })
                            : (0, a.jsx)(x.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dp.yE,
                                  children: A,
                              }),
                    }),
                ],
            }),
    });
}
let dv = { second: 1e3, minute: 6e4 };
function db(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = s.useState(() => Date.now());
    return (
        s.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dv[t];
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
var dj = n(719374);
function dy(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = db(t);
    return (0, a.jsx)(x.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dj.$,
        "data-conjure-turn-timer": !0,
        children: (0, iC.C7)(l),
    });
}
function dw(e) {
    let { startedAt: t } = e,
        n = db(t, "minute");
    return (0, a.jsx)(nH.A, { role: "timer", children: (0, iC.Us)(n) });
}
var dk = n(885574),
    dA = n(242779),
    dS = n(436804);
function dC(e) {
    return e.toLocaleString();
}
function dI(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, a.jsxs)("div", {
        className: dS.Q$,
        children: [
            (0, a.jsxs)("div", {
                className: dS.mf,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, a.jsxs)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dC((0, dA.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, a.jsxs)(x.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dC(n.input_tokens),
                    " in \xb7 ",
                    dC(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dC(n.cache_creation_input_tokens)} cache write \xb7 ${dC(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dN(e) {
    let { project: t } = e,
        n = (0, dA.wU)(t.compaction),
        l = (0, dA.wU)(t.classifier),
        r = (0, dA.wU)(t.image),
        i = (0, dA.wV)(t.orchestrator, t.codegen),
        s = (0, dA.wV)(i, n);
    return (0, a.jsxs)("div", {
        className: dS.si,
        role: "dialog",
        "aria-label": eo.intl.string(eu.default.p5EGzq),
        children: [
            (0, a.jsx)("div", {
                className: dS.Q$,
                children: (0, a.jsxs)("div", {
                    className: dS.mf,
                    children: [
                        (0, a.jsxs)(x.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dC((0, dA.a7)(t.cost_usd)), " Mana"],
                        }),
                        (0, a.jsxs)(x.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, a.jsx)(dI, { label: eo.intl.string(eu.default["9Sj3SX"]), usage: i }),
            (0, a.jsx)(dI, { label: eo.intl.string(eu.default.ANCEo3), usage: n }),
            (0, a.jsx)(dI, { label: eo.intl.string(eu.default.ugL6D4), usage: l, cached: !1 }),
            (0, a.jsx)(dI, { label: eo.intl.string(eu.default.DHr5On), usage: r, cached: !1 }),
            (0, a.jsxs)("div", {
                className: dS.mf,
                children: [
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eo.intl.string(eu.default["8OUg09"]),
                    }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dA.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dA.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dE(e) {
    let { project: t } = e,
        n = s.useRef(null);
    return (0, a.jsx)(td.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(dN, { project: t }),
        children: (e) =>
            (0, a.jsx)(eg.D, {
                innerRef: n,
                className: dS.Y$,
                "aria-label": eo.intl.string(eu.default.Z96gxQ),
                ...e,
                children: (0, a.jsx)(dk.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var d_ = n(990250);
function dM(e) {
    let { queued: t } = e,
        n = eo.intl.string(eu.default.hzgPbZ);
    return (0, a.jsxs)("div", {
        className: d_.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, a.jsxs)("div", {
                className: d_.wx,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, a.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, a.jsx)(nT.Ch, {
                className: d_.XG,
                children: (0, a.jsx)("ul", {
                    className: d_.p_,
                    children: t.map((e) => (0, a.jsx)(dP, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function dP(e) {
    let { content: t } = e,
        n = s.useRef(null),
        [l, r] = s.useState(!1),
        [i, u] = s.useState(!1);
    return (s.useLayoutEffect(() => {
        let e = n.current;
        null == e || l || u(e.scrollHeight > e.clientHeight);
    }, [t, l]),
    "" === t)
        ? (0, a.jsx)("li", {
              className: d_.AS,
              children: (0, a.jsx)(x.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: eo.intl.string(eu.default["07XimM"]),
              }),
          })
        : (0, a.jsxs)("li", {
              className: d_.AS,
              children: [
                  (0, a.jsx)(x.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: d_.Qs,
                      children: t,
                  }),
                  i
                      ? (0, a.jsx)(lM.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: eo.intl.string(l ? eu.default.nEMoeN : eu.default["W+la29"]),
                            "aria-expanded": l,
                            onClick: () => r((e) => !e),
                        })
                      : null,
              ],
          });
}
function dR(e) {
    let { queued: t, className: n } = e,
        l = s.useRef(null);
    return (0, a.jsx)(td.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(dM, { queued: t }),
        children: (e) =>
            (0, a.jsx)(eg.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, a.jsx)(x.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: eo.intl.formatToPlainString(eu.default.REnNUn, { count: t.length }),
                }),
            }),
    });
}
var dT = n(997421);
function dL(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: i,
            recalling: u = !1,
            thinkingActivity: o,
            compacting: f,
            saving: m,
            projectUsage: h,
            connState: g,
            queued: p,
        } = e,
        v = (0, eR.Zv)(t),
        b = (0, d.bG)([tO.A], () => tO.A.getPublishStatus(t)?.publishing === !0, [t]),
        j = (0, d.bG)([tO.A], () => (0, tB.fc)(tO.A.getPublishStatus(t), tO.A.getPublishAdds(t)), [t]),
        [y, w] = s.useState(null),
        k = s.useCallback(
            (e) =>
                w(
                    (0, df.E8)(e) || e === eo.intl.string(eu.default.mKK6wB) || e === eo.intl.string(eu.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        A = null == h ? null : (0, df.uc)(h),
        S = null != i,
        C = i ?? (n ? l : void 0),
        I = n || r || S || !0 === m;
    return (0, a.jsxs)("div", {
        className: dT.jf,
        children: [
            (0, a.jsxs)("div", {
                className: dT.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    I || u || v || b
                        ? (0, a.jsx)(dx, {
                              activity: o,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: S,
                              recalling: u,
                              controlling: v,
                              publishPending: b && I,
                              publishing: b,
                              publishAdds: j,
                              spoken: y,
                              onSpokenChange: k,
                          })
                        : null,
                    null != C ? (0, a.jsx)(dy, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, a.jsx)(dw, { startedAt: C }) : null,
            0 === p.length ? null : (0, a.jsx)(dR, { queued: p, className: c()(dT.BP, dT.A1) }),
            null == h || null == A
                ? null
                : (0, a.jsxs)("span", {
                      className: dT.BP,
                      children: [
                          (0, a.jsx)(x.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": A.aria,
                              children: A.text,
                          }),
                          (0, a.jsx)(dE, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, a.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eo.intl.formatToPlainString(eu.default["tCo+ZM"], { status: (0, df.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: dT.XF,
                      children: (0, df.Db)(g),
                  }),
        ],
    });
}
var dD = n(698638),
    d$ = n(608711);
function dO(e) {
    let t,
        n,
        {
            projectId: l,
            restoreState: r,
            onRestoreVersion: i,
            onImportProject: u,
            escapeScopeRef: o,
            visible: c = !0,
        } = e,
        m = (0, d.bG)([rY.A], () => rY.A.getMessages(l), [l]),
        h = (0, d.bG)([eN.Ay], () => eN.Ay.getConnState(l), [l]),
        g = (0, d.bG)([rY.A], () => rY.A.getProjectUsage(l), [l]),
        p = (0, d.bG)([rY.A], () => rY.A.getThinkingActivity(l), [l]),
        x = (0, d.bG)([rY.A], () => rY.A.isCompacting(l), [l]),
        v = (0, d.bG)([rY.A], () => rY.A.isSaving(l), [l]),
        b = (0, d.bG)([rC.A], () => rC.A.getModelSettings(l), [l]),
        j = s.useRef(null),
        y = s.useRef(null),
        w = s.useRef(null),
        k = s.useRef(null),
        {
            stickToBottomRef: A,
            pinned: S,
            atBottom: C,
            unpin: I,
            pinToBottom: N,
            scrollToBottom: E,
            releasePinHold: _,
            showsLatest: M,
            showsLatestRef: P,
            handleShowsLatestChange: R,
            updatePin: T,
        } = (function (e) {
            let t = s.useRef(!0),
                [n, l] = s.useState(!0),
                [r, i] = s.useState(!0),
                a = s.useRef(!1),
                u = s.useRef(!1),
                o = s.useRef(0),
                c = s.useCallback(() => {
                    ((u.current = !1), (a.current = !0), (t.current = !1), l(!1));
                }, []),
                d = s.useCallback(() => {
                    ((a.current = !1), (t.current = !0), i(!0), l(!0));
                }, []),
                f = s.useCallback(() => {
                    ((a.current = !1), (u.current = !1));
                }, []),
                m = s.useCallback(() => {
                    let t = e.current;
                    if (null == t) return;
                    ((u.current = !0), t.scrollToBottom());
                    let n = t.getScrollerNode();
                    null != n && (o.current = n.scrollTop);
                }, [e]),
                [h, g] = s.useState(!0),
                p = s.useRef(!0),
                x = s.useCallback((e) => {
                    ((p.current = e), g(e));
                }, []);
            s.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of du) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of du) t.removeEventListener(e, f);
                    };
                }
            }, [e, f]);
            let v = s.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getScrollerNode(),
                    s = r?.scrollTop ?? 0,
                    c = s < o.current;
                o.current = s;
                let d = n.getDistanceFromBottom();
                if (u.current) {
                    if (!c && t.current && p.current) return;
                    u.current = !1;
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
        })(y),
        L = s.useCallback(() => {
            (N(), w.current?.showLatest(E));
        }, [N, E]),
        D = s.useCallback(() => {
            function e() {
                let e = j.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (_(), P.current ? e() : w.current?.showLatest(e));
        }, [_, P]),
        $ = s.useCallback(() => {
            (T(), w.current?.handleScroll());
            let e = k.current;
            null != e && (e.position = A.current ? null : (w.current?.snapshot() ?? null));
        }, [T, A]),
        O = s.useContext(eU.A) === l;
    s.useLayoutEffect(() => {
        if (!O) return;
        let e = { position: ez.A.getProjectView(l).chatScroll };
        return ((k.current = e), () => (0, eB.g7)(l, { chatScroll: e.position }));
    }, [O, l]);
    let q = s.useRef(!O);
    (s.useLayoutEffect(() => {
        if (q.current || !(0, nF.i_)(m)) return;
        q.current = !0;
        let e = ez.A.getProjectView(l).chatScroll;
        null != e && w.current?.restore(e) !== !0 && null != k.current && (k.current.position = null);
    }, [m, l]),
        s.useLayoutEffect(() => {
            let e = j.current;
            if (null == e) return;
            let t = y.current?.getScrollerNode(),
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
                    r && (A.current ? E() : w.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [E, A]),
        s.useEffect(() => {
            (0, eN.ensureConnection)(l);
        }, [l]),
        (0, im.E1)(l, (0, nO.j)()));
    let F = (function (e) {
            let t = (0, e7.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, d.bG)([l3.A], () => (null == n ? null : (l3.A.getGuild(n)?.name ?? null))),
                [r, i] = s.useState(null),
                a = t?.missingSurface ?? null;
            return null == a || r === e
                ? null
                : {
                      message: eo.intl.format("channel" === a ? eu.default["1cm4fj"] : eu.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(l),
        G = (function (e) {
            let t = (0, d.bG)([is.A], () => is.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : iu.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = ia.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eo.intl.format(eu.default["bw/n4C"], { helpdeskURL: e })
                            : eo.intl.format(eu.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eo.intl.formatToPlainString(eu.default.GHgG2B, { percent: l, limit: n }) };
        })(l),
        U =
            ((t = (0, d.bG)([rW.A], () => rW.A.getFailure(l))),
            (n = s.useCallback(() => (0, rH.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: eo.intl.format(eu.default.Up6Ssw, { reason: t }),
                      retry: { text: eo.intl.string(eu.default["ywA+ET"]), onClick: n },
                  }),
        B = (0, d.bG)([rW.A], () => rW.A.getSetupStartedAt(l), [l]),
        z = s.useCallback(
            (e, t) => {
                (L(), (0, eN.dv)(l, e, t));
            },
            [L, l],
        ),
        K = s.useCallback(
            (e, t, n) => {
                (null != n && L(), (n ?? z)(e, t));
            },
            [L, z],
        ),
        W = s.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of le)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eN.re)(e, l.nonce),
                        (function (e) {
                            let t = le.get(e);
                            (le.delete(e), ln(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                rY.A.isThinking(l)) &&
                (0, eN.fu)(l);
        }, [l]),
        H = s.useCallback(
            (e) => {
                (L(), (0, lr.RQ)(l, e.implementation_prompt));
            },
            [L, l],
        ),
        V = s.useCallback(
            (e) => {
                (L(), (0, lr.RQ)(l, e));
            },
            [L, l],
        ),
        [X, Y] = (function (e) {
            let [t, n] = s.useState(() => ig(e)),
                [l, r] = s.useState(e),
                i = l !== e,
                a = i ? ig(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(l),
        Z = s.useCallback(() => z(eo.intl.string(eu.default["t5CN3+"])), [z]),
        J = s.useCallback(
            (e, t, n) => {
                (L(), (0, lr.RQ)(l, e, { clarificationAnswers: t, attachments: n }));
            },
            [L, l],
        ),
        Q = s.useCallback((e) => (0, rI.X)(l, e), [l]),
        ee = s.useCallback((e) => (0, tJ.vX)(l, e), [l]),
        et = s.useCallback((e) => (0, t1.gn)(l, "chat", Array.from(e), ee), [l, ee]),
        en = r?.status === "restoring",
        el = "open" === h && !en,
        er = m[m.length - 1],
        ei = er?.render_id ?? null,
        ea = null != er && "assistant" === er.role && null != er.proposal,
        es = er?.role === "assistant" ? (er.proposal ?? null) : null,
        ec = null != es ? er.id : null,
        ed = s.useMemo(() => rO(m), [m]),
        ef = s.useRef(!1),
        em = s.useRef(null),
        eg = s.useRef(!0);
    (s.useEffect(
        () => (
            (eg.current = !0),
            () => {
                eg.current = !1;
            }
        ),
        [],
    ),
        s.useEffect(() => {
            em.current = null;
        }, [l]),
        s.useEffect(() => {
            (el && null != ed) || (em.current = null);
        }, [el, ed]));
    let ep = s.useRef({
        canSend: el,
        pendingProposalMessageId: ec,
        pendingPlanId: ed,
        lastMessageKey: ei,
        projectId: l,
    });
    s.useLayoutEffect(() => {
        ep.current = { canSend: el, pendingProposalMessageId: ec, pendingPlanId: ed, lastMessageKey: ei, projectId: l };
    }, [el, ec, ed, ei, l]);
    let ex = s.useCallback(async () => {
            let e = ed ?? ec,
                t = null != e && em.current?.key === e && em.current.lastMessageKey === ei;
            if (!ef.current && el && !t) {
                ef.current = !0;
                try {
                    if ((L(), null != es && !(await r$(l, es)))) return;
                    let e = ep.current;
                    if (!eg.current || !e.canSend || e.projectId !== l || e.pendingProposalMessageId !== ec) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && em.current?.key === t && em.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (em.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lr.RQ)(l, eo.intl.string(eu.default.Zc7gML)));
                } finally {
                    ef.current = !1;
                }
            }
        }, [el, L, l, es, ec, ed, ei]),
        [ev, eb] = s.useState(null),
        ej = s.useMemo(
            () =>
                (function (e) {
                    for (let t = e.length - 1; t >= 0; t--) {
                        let n = e[t];
                        if (null == n.clarification || 0 === n.clarification.questions.length) continue;
                        let l = n.clarificationAt ?? n.settled_at;
                        for (let n = t + 1; n < e.length; n++)
                            if ("user" === e[n].role && (null == l || e[n].created_at > l)) return null;
                        return n.clarification;
                    }
                    return null;
                })(m),
            [m],
        ),
        ey = null != ej && ej.id !== ev ? ej : null,
        ew = s.useCallback(() => {
            null != ey && eb(ey.id);
        }, [ey]),
        [ek, eA] = s.useState(null),
        eS = (function (e) {
            let [t, n] = s.useState(null),
                l = s.useRef(null),
                r = s.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                i = t?.projectId === e ? t : null,
                a = s.useCallback(
                    (t, n) =>
                        r({
                            projectId: e,
                            request: {
                                id: `manual:${e}:${Date.now()}`,
                                summary: eo.intl.string(eu.default["o2++BO"]),
                                prompt: t.trim().slice(0, 4e3),
                            },
                            clearComposer: n,
                        }),
                    [e, r],
                ),
                u = s.useCallback(() => r(null), [r]),
                o = s.useCallback(
                    (e) => {
                        let t = l.current;
                        t?.request.id === e && (t.clearComposer(), r(null));
                    },
                    [r],
                );
            return { request: i?.request ?? null, open: a, close: u, sent: o };
        })(l),
        eC = er?.appBuildRequest != null && (0, nF.BL)(er) && er.appBuildRequest.id !== ek ? er.appBuildRequest : null,
        eI = eS.request ?? (null == ey ? eC : null),
        eE = null == eS.request ? ey : null,
        e_ = null != eI && eI === eS.request,
        { close: eM, sent: eP } = eS,
        eR = eS.request?.id,
        eT = s.useCallback(() => {
            e_ ? eM() : null != eI && eA(eI.id);
        }, [eI, e_, eM]),
        eL = s.useCallback(
            (e) => {
                (null != eR && eP(eR),
                    (0, f.P0)({
                        text: eo.intl.formatToPlainString(eu.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eR, eP],
        ),
        eD = (function (e, t) {
            let n = (0, d.bG)([rX.A], () => rX.A.getSettings(e), [e]),
                l = r5(),
                r = s.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : it;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nF.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, rV.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = r4(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: r8(e.id, t, l),
                                              superseded: r7(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = ie(i, t);
                                return a > 0 ? { id: r.id, needed: a, form: s } : null;
                            }
                            return null;
                        })(t, n, l),
                    [t, n, l],
                ),
                [i, a] = s.useState(null),
                u = r?.id,
                o = s.useCallback(() => {
                    null != u && a(u);
                }, [u]);
            return { ask: null != r && r.id !== i ? r : null, dismiss: o };
        })(l, m),
        [e$, eO] = s.useState(null),
        eq = eE?.id ?? eI?.id,
        eF = null != ey || null != eI;
    s.useLayoutEffect(() => {
        let e = y.current?.getScrollerNode(),
            t = e$?.firstElementChild;
        if (null == e$ || null == e || !(0, tY.vq)(t, HTMLElement) || null == eq) return;
        function n() {
            A.current && E();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - e$.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [e$, eq, y, E, A]);
    let eG = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, d.bG)([rY.A], () => rY.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, d.bG)([rY.A], () => rY.A.isHistoryUnavailable(l), [l]),
            connState: h,
        }),
        eK = !(0, nF.i_)(m),
        eW = "loading" === eG && eK,
        eH = s.useMemo(() => {
            for (let e = m.length - 1; e >= 0; e--) {
                let t = m[e];
                if ("assistant" === t.role && !(0, nF.BL)(t)) return t;
            }
        }, [m]),
        eV = null != eH,
        eX = (0, rq.XY)(l, c, eV, X),
        eY = s.useMemo(() => m.filter((e) => "user" === e.role && "queued" === e.disposition), [m]),
        eZ = null != eH ? (0, io.S)(eH) : void 0,
        eJ = ea && el ? ex : void 0,
        eQ = s.useCallback(() => {
            let e = ep.current;
            eg.current &&
                e.canSend &&
                e.projectId === l &&
                null != e.pendingPlanId &&
                (em.current?.key !== e.pendingPlanId || em.current.lastMessageKey !== e.lastMessageKey) &&
                ((em.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                L(),
                (0, lr.RQ)(l, eo.intl.string(eu.default.EMgIuY)));
        }, [L, l]),
        [e0, e1] = s.useState(null),
        [e2, e3] = s.useState(eV);
    (e2 !== eV && (e3(eV), eV || e1(null)),
        s.useEffect(() => {
            if (!eV) return;
            let e = y.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? e1(null)
                        : e1(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [eV, eH?.steps, M]));
    let e5 = M ? e0 : "bottom",
        e4 = s.useMemo(() => (null != eH ? (0, nU.b9)(eH.steps) : ""), [eH]),
        e8 = s.useMemo(() => (null != eH ? ((0, nq.lt)(eH.steps) ?? eH.todos) : void 0), [eH]),
        e6 = eH?.provisionalTodo,
        e9 = null != eH && nG(eH),
        te = s.useMemo(() => {
            var e;
            return null != eH ? ((e = eH.steps), iM((0, nq.Jf)(e, !0).tasks)) : void 0;
        }, [eH]);
    return (0, a.jsxs)("section", {
        ref: j,
        "data-conjure-chat": !0,
        className: d$.TE,
        children: [
            el
                ? (0, a.jsx)(n$.A, {
                      title: eo.intl.string(eu.default.gy7byi),
                      description: eo.intl.string(eu.default["dkv/WO"]),
                      icons: dD.ir,
                      onDrop: et,
                  })
                : null,
            (0, a.jsx)(n9, {
                onJumpToActivity: D,
                line: e4,
                placement: eV && "top" === e5 ? "top" : null,
                todos: e8,
                todosLive: e9,
                provisionalTodo: e6,
                agents: te,
            }),
            (0, a.jsxs)("div", {
                className: d$.JX,
                children: [
                    (0, a.jsx)(nT.Ch, {
                        ref: y,
                        onScroll: $,
                        scrollbarGutter: eW ? "both-edges" : "stable",
                        className: C ? d$.N$ : `${d$.N$} ${d$.hB}`,
                        children: (0, a.jsx)(ic.Fu.Provider, {
                            value: l,
                            children: (0, a.jsx)(dd, {
                                projectId: l,
                                messages: m,
                                emptyState: eG,
                                liveClarificationId: eE?.id,
                                onPickIdea: el ? H : void 0,
                                onAskForIdeas: el ? Z : void 0,
                                draftHasText: X,
                                onApprovePlan: el ? eQ : void 0,
                                onRestoreVersion: en || eV ? void 0 : i,
                                onCardReply: el ? V : void 0,
                                scrollerRef: y,
                                stickToBottomRef: A,
                                pinned: S,
                                onUnpin: I,
                                onPinToBottom: N,
                                onScrollToBottom: E,
                                handleRef: w,
                                onShowsLatestChange: R,
                            }),
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: d$.NJ,
                        children: (0, a.jsx)(dL, {
                            projectId: l,
                            thinking: eV,
                            turnStartedAt: eZ,
                            restoring: en,
                            remixStartedAt: B,
                            recalling: eW,
                            thinkingActivity: p,
                            compacting: x,
                            saving: v,
                            projectUsage: g,
                            connState: h,
                            queued: eY,
                        }),
                    }),
                    null == eE
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eO,
                              className: d$.B5,
                              children: (0, a.jsx)(
                                  rS,
                                  { projectId: l, clarification: eE, onSubmit: el ? J : void 0, onDismiss: ew },
                                  eE.id,
                              ),
                          }),
                    null == eI
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eO,
                              className: d$.B5,
                              children: (0, a.jsx)(
                                  lf,
                                  { projectId: l, request: eI, canSend: el, onDismiss: eT, onSent: e_ ? eL : void 0 },
                                  eI.id,
                              ),
                          }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: d$.Jx,
                children: [
                    (0, a.jsx)(n9, {
                        onJumpToActivity: D,
                        line: e4,
                        placement: eV && "bottom" === e5 ? "bottom" : null,
                        todos: e8,
                        todosLive: e9,
                        provisionalTodo: e6,
                        agents: te,
                    }),
                    null == eX ? null : (0, a.jsx)(rK, { pending: eX }, eX.publishTurnId),
                    null == U
                        ? null
                        : (0, a.jsx)("div", {
                              className: d$.qB,
                              children: (0, a.jsx)(nL.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: U.message,
                                  action: U.retry,
                              }),
                          }),
                    null == F
                        ? null
                        : (0, a.jsxs)("div", {
                              className: d$.Db,
                              children: [
                                  (0, a.jsx)(nL.w, { type: "warning", role: "status", message: F.message }),
                                  (0, a.jsx)("div", {
                                      className: d$.jU,
                                      children: (0, a.jsx)(eh.m, {
                                          text: eo.intl.string(eo.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, a.jsx)(tf.K, {
                                              "aria-label": eo.intl.string(eo.t.WAI6xu),
                                              icon: nD.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: F.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == G
                        ? null
                        : (0, a.jsx)("div", {
                              className: d$.qB,
                              children: (0, a.jsx)(nL.w, {
                                  type: G.blocked ? "critical" : "warning",
                                  role: G.blocked ? "alert" : "status",
                                  message: G.message,
                              }),
                          }),
                    null == eD.ask ? null : (0, a.jsx)(ii, { projectId: l, ask: eD.ask, onDismiss: eD.dismiss }),
                    (0, a.jsx)(oo, {
                        projectId: l,
                        escapeScopeRef: o,
                        canSend: el,
                        running: eV,
                        restoring: en,
                        onSend: K,
                        onInterrupt: el ? W : void 0,
                        onUploadFile: ee,
                        onImport: u,
                        onSendToOtherProjects: eF ? void 0 : eS.open,
                        onApprove: eJ,
                        questionOpen: eF,
                        secretPending: eD.ask?.form.kind === "keys",
                        modelSettings: b,
                        onModelSettingsChange: Q,
                        onDraftHasTextChange: Y,
                        aiPaused: G?.blocked === !0,
                        visible: c,
                    }),
                ],
            }),
        ],
    });
}
var dq = n(283973);
function dF(e) {
    let { projectId: t } = e,
        l = (0, d.bG)(
            [e5.Ay],
            () => {
                let e = e5.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e5.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = s.useRef(null);
    if (null == l) return null;
    let i = eo.intl.string(eu.default["08CnFY"]);
    return (0, a.jsx)(td.Q, {
        targetElementRef: r,
        position: "bottom",
        align: "right",
        animationPosition: "top",
        ignoreModalClicks: !0,
        renderPopout: async () => {
            let { default: e } = await Promise.all([
                n.e(137881),
                n.e(155326),
                n.e(801342),
                n.e(808375),
                n.e(909915),
                n.e(294468),
            ]).then(n.bind(n, 88495));
            return () => (0, a.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, a.jsx)(tH.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: dq.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var dG = n(761508),
    dU = n(209695);
function dB(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function dz(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function dK(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function dW(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function dH(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function dV(e) {
    return eo.intl.string("preview" === e ? eu.default["2yLYlG"] : eu.default.eiAi57);
}
let dX = ["all", "preview", "stable", "web"];
function dY(e) {
    switch (e.reason) {
        case "local":
            return eo.intl.string(eu.default.mUeKML);
        case "unconfigured":
            return eo.intl.string(eu.default.bGefb5);
        case "unauthorized":
            return eo.intl.string(eu.default.KLx6Bb);
        default:
            return null != e.detail
                ? eo.intl.formatToPlainString(eu.default.t09Q6q, { detail: e.detail })
                : eo.intl.string(eu.default["t+tG59"]);
    }
}
function dZ(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eo.intl.formatToPlainString(eu.default["XO/bN4"], {
              p50: dB(e.memory_p50_bytes ?? 0),
              p999: dB(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let dJ = {
    db: () => eu.default["7l+DFG"],
    db_preview: () => eu.default.FAuffi,
    runtime: () => eu.default["Gkl+ab"],
    runtime_preview: () => eu.default.ynpJzv,
    bot: () => eu.default["5/i0cj"],
    bot_preview: () => eu.default.m2jsnw,
};
var dQ = n(911608),
    d0 = n(177427),
    d1 = n(400154);
function d2(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: d1.Mf, children: t });
}
function d3(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)("div", {
        className: d0.KE,
        children: [
            (0, a.jsx)("div", {
                className: d0.IQ,
                children:
                    "loading" === n
                        ? (0, a.jsx)(nK.y, { type: nK.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, a.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eo.intl.string(eu.default.ZVByPX),
                            })
                          : null != t
                            ? (0, a.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eo.intl.formatToPlainString(eu.default.INVO50, { time: dW(t) }),
                              })
                            : null,
            }),
            (0, a.jsx)(v.$, { variant: "secondary", size: "sm", text: eo.intl.string(eu.default.oKEgiu), onClick: l }),
        ],
    });
}
function d5(e) {
    let { children: t } = e;
    return (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function d4(e) {
    let { title: t, children: n } = e;
    return (0, a.jsxs)("section", {
        className: d0.uW,
        "aria-label": t,
        children: [
            (0, a.jsx)(x.E, { variant: "body-xs/semibold", color: "text-muted", className: d0.Gf, children: t }),
            n,
        ],
    });
}
function d7(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: s } = e;
    return (0, a.jsxs)("div", {
        className: d0.N8,
        children: [
            (0, a.jsxs)("div", {
                className: d0.x7,
                children: [
                    (0, a.jsxs)("span", {
                        className: d0.kS,
                        children: [i, (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, a.jsxs)("span", {
                        className: d0.kS,
                        children: [
                            s,
                            (0, a.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, a.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function d8(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = i >= 0.9;
    return (0, a.jsxs)("div", {
        className: d0.N8,
        children: [
            (0, a.jsxs)("div", {
                className: d0.x7,
                children: [
                    (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, a.jsx)(dQ.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? d0.dh : void 0,
            }),
        ],
    });
}
function d6(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, a.jsx)(d7, {
            label: eo.intl.string(eu.default.SXP7pD),
            value: eo.intl.string(eu.default.E5hKVi),
            hint: dY(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, a.jsx)(d7, {
            label: eo.intl.string(eu.default.SXP7pD),
            value: "\u2014",
            hint: eo.intl.string(eu.default.AGvoMJ),
        });
    let l = dZ(n);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(d7, { label: eo.intl.string(eu.default["H/X+FI"]), value: dz(n.cpu_ms) }),
            null != l ? (0, a.jsx)(d7, { label: eo.intl.string(eu.default.lmFmMO), value: l }) : null,
        ],
    });
}
function d9(e) {
    let { analytics: t } = e,
        n = eo.intl.string(eu.default.LoZwWn);
    if ("ok" !== t.status) return (0, a.jsx)(d4, { title: n, children: (0, a.jsx)(d5, { children: dY(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? dJ[t] : null) ? eo.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, a.jsx)(d4, {
        title: n,
        children:
            0 === l.length
                ? (0, a.jsx)(d5, { children: eo.intl.string(eu.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, a.jsx)(
                          d7,
                          {
                              label: n,
                              value: eo.intl.formatToPlainString(eu.default["w/2voO"], { cpu: dz(t.cpu_ms) }),
                              hint: dZ(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function fe(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, a.jsx)(s.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, a.jsx)(s.Fragment, { children: r("stable", l) }, "stable")),
        (0, a.jsx)(d4, {
            title: t,
            children: i.length > 0 ? i : (0, a.jsx)(d5, { children: eo.intl.string(eu.default.umcjif) }),
        })
    );
}
function ft(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(d7, {
                      label: eo.intl.formatToPlainString(eu.default["01ZMS4"], { env: dV(n) }),
                      value: ((t = l.connected), eo.intl.string(t ? eu.default.Wv025I : eu.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, a.jsx)(d7, {
                      label: eo.intl.string(eu.default["z1dh+F"]),
                      value: dK(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${dW(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, a.jsx)(d7, { label: eo.intl.string(eu.default.Iz5GnJ), value: dK(l.guild_count) }),
                  (0, a.jsx)(d7, {
                      label: eo.intl.string(eu.default["7UqtNv"]),
                      value: dK(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eo.intl.formatToPlainString(eu.default.MasSly, {
                                    code: l.last_close_code,
                                    time: dW(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default["x3+JXJ"]),
                            value: dK(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, a.jsx)(d7, { label: dV(n), value: eo.intl.string(eu.default.lTHQss) });
}
function fn(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, a.jsx)(d7, {
        label: dV(t),
        value: eo.intl.formatToPlainString(eu.default["Xq+wHT"], {
            requests: dK(n.requests),
            failures: dK(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eo.intl.formatToPlainString(eu.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: dW(n.last_failure.at),
                  })
                : eo.intl.formatToPlainString(eu.default["7KlGT6"], { time: dW(n.since) }),
    });
}
function fl(e) {
    let { env: t, runtime: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(d7, {
                label: eo.intl.formatToPlainString(eu.default["92gVTm"], { env: dV(t) }),
                value: dK(n.connections),
            }),
            n.schedules.map((e) =>
                (0, a.jsx)(
                    d7,
                    {
                        label: eo.intl.formatToPlainString(eu.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eo.intl.formatToPlainString(eu.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eo.intl.formatToPlainString(eu.default.wxAWNv, { time: dW(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function fr(e) {
    let { env: t, metrics: n } = e;
    return (0, a.jsx)(d7, {
        label: dV(t),
        value: eo.intl.formatToPlainString(eu.default.suAOj9, { calls: dK(n.calls), errors: dK(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fi(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, a.jsx)(d4, {
            title: t,
            children: (0, a.jsx)(d5, { children: eo.intl.string(eu.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, a.jsxs)(d4, {
        title: t,
        children: [
            (0, a.jsx)(d7, {
                label: eo.intl.string(eu.default.xtD4Zp),
                value: dK(n.requests),
                hint: eo.intl.formatToPlainString(eu.default["7KlGT6"], { time: dW(n.since) }),
            }),
            (0, a.jsx)(d7, { label: eo.intl.string(eu.default.gfRhR3), value: dK(n.errors), critical: n.errors > 0 }),
            r
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(d8, {
                              label: eo.intl.string(eu.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: dz,
                          }),
                          (0, a.jsx)(d7, {
                              label: eo.intl.string(eu.default.mSKImM),
                              value: dz(n.cpu_ms_total / n.requests),
                              hint: eo.intl.formatToPlainString(eu.default.JqMU05, {
                                  total: dz(n.cpu_ms_total),
                                  wall: dz(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, a.jsx)(d7, {
                      label: eo.intl.string(eu.default.LEJ5r3),
                      value: eo.intl.string(eu.default["2Ekb2b"]),
                      hint: eo.intl.string(eu.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, a.jsx)(d7, { label: eo.intl.string(eu.default.xvmL1D), value: dz(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, a.jsx)(d7, {
                      label: eo.intl.string(eu.default["4sQYwH"]),
                      value: dK(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, a.jsx)(d7, {
                label: eo.intl.string(eu.default.bQenOy),
                value: dK(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eo.intl.formatToPlainString(eu.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, a.jsx)(d7, { label: eo.intl.string(eu.default.xgpn4Y), value: dH(n.build) }) : null,
        ],
    });
}
function fa(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        u = r
            ? [{ key: "shared", label: eo.intl.string(eu.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: dV("preview"), metrics: l },
                  { key: "stable", label: dV("stable"), metrics: n },
              ];
    return (0, a.jsx)(d4, {
        title: eo.intl.string(eu.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, a.jsx)(d7, { label: n, value: "\u2014" }, t)
                : (0, a.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, a.jsx)(d7, {
                                  label: eo.intl.formatToPlainString(eu.default.u7kJJ4, { env: n }),
                                  value: dB(l.r2_bytes),
                                  hint: eo.intl.formatToPlainString(
                                      l.r2_truncated ? eu.default.lH0oQw : eu.default.m9h02S,
                                      { count: dK(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, a.jsx)(d8, {
                                        label: eo.intl.formatToPlainString(eu.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: dB,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function fs(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)(d2, {
        children: [
            (0, a.jsx)(d3, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fi, {
                              title: eo.intl.string(eu.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fi, {
                              title: eo.intl.string(eu.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fa, { status: t }),
                          null != t.bot
                              ? (0, a.jsx)(fe, {
                                    title: eo.intl.string(eu.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(ft, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, a.jsx)(fe, {
                                    title: eo.intl.string(eu.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fn, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, a.jsx)(fe, {
                                    title: eo.intl.string(eu.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fl, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, a.jsx)(fe, {
                                    title: eo.intl.string(eu.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fr, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, a.jsx)(d9, { analytics: t.analytics }) : null,
                          (0, a.jsxs)(d4, {
                              title: eo.intl.string(eu.default.fQMpFp),
                              children: [
                                  (0, a.jsx)(d7, {
                                      label: dV("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? dH(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, a.jsx)(d7, {
                                      label: dV("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? dH(t.deployments.stable_build)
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
var fu = n(207438),
    fo = n(683438),
    fc = n(564218),
    fd = n(488412),
    ff = n(667931);
function fm(e, t) {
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
var fh = n(36986),
    fg = n(311540),
    fp = n(747653),
    fx = n(234096);
function fv(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var fb = n(296032),
    fj = n(872892);
let fy = { running: fj.Vf, ok: fj.mo, error: fj.Sr };
function fw(e) {
    let { status: t } = e;
    return (0, a.jsx)("span", { className: `${fj.Om} ${fy[t]}`, role: "img", "aria-label": fd.Pv[t] });
}
function fk(e, t) {
    (0, e$.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, a.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fA(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, a.jsxs)(eg.D, {
        className: fj.nM,
        onClick: n,
        children: [
            (0, a.jsxs)("div", {
                className: fj.sU,
                children: [
                    (0, a.jsx)(fw, { status: (0, ff.lQ)(t) }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: fj._k,
                        children: t.name,
                    }),
                    (0, a.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, fd.LK)(t),
                    }),
                ],
            }),
            (0, a.jsx)(x.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, fd.Tl)(t),
            }),
            null == l
                ? null
                : (0, a.jsx)(x.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fS(e) {
    let { projectId: t, traces: n } = e,
        l = s.useRef(null),
        r = s.useCallback(() => {
            let e = JSON.stringify({
                kind: "conjure.timing_traces",
                version: 1,
                project_id: t,
                exported_at: new Date().toISOString(),
                traces: n,
            });
            (0, fc.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, a.jsx)(td.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(to.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tc.rX, {
                    children: (0, a.jsx)(tc.Dr, {
                        id: "export",
                        label: "Export as JSON",
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, a.jsx)(tf.K, {
                ...e,
                buttonRef: l,
                icon: aQ.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fC(e) {
    let t,
        l,
        r,
        i,
        u,
        o,
        c,
        f,
        { projectId: m } = e,
        [h, g] = s.useState(""),
        p =
            ((t = (0, d.yK)([cQ.A], () => cQ.A.getTimingTraces(m), [m])),
            (l = (0, d.yK)(
                [e5.Ay],
                () => {
                    let e = e5.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, d.bG)([fp.A], () => fp.A.getRecords())),
            (i = s.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, fx.x)(e) })),
                [l, r],
            )),
            (u = s.useMemo(() => fm(t, h), [t, h])),
            (o = s.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        fm(
                            i.map((e) => e.trace),
                            h,
                        ),
                    )),
                    i.filter((t) => e.has(t.trace))
                );
            }, [i, h])),
            (c = s.useMemo(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(fv(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(fv(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = s.useMemo(() => (0, fg.J)(fh.S, u), [u])),
            { entries: c, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === i.length });
    return p.isEmpty
        ? (0, a.jsxs)("div", {
              className: fj.Ie,
              children: [
                  (0, a.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, a.jsx)(x.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: fj.nd,
              children: [
                  (0, a.jsxs)("div", {
                      className: fj.Ko,
                      children: [
                          (0, a.jsx)("div", {
                              className: fj.fH,
                              children: (0, a.jsx)(fo.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, a.jsx)(fS, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, a.jsxs)(nT.Ch, {
                      className: fj.XG,
                      children: [
                          (0, a.jsx)(fb.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, a.jsx)(x.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, a.jsx)("ul", {
                                    className: fj.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, a.jsx)(
                                            "li",
                                            {
                                                children: (0, a.jsx)(fA, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, e$.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, a.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            fk(e, t.trace.id);
                                                        })(m, e),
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
var fI = n(678708),
    fN = n(414499),
    fE = n(714800),
    f_ = n(81466),
    fM = n(424383),
    fP = n(816943),
    fR = n(268791),
    fT = n(514042),
    fL = n(738188),
    fD = n(872351),
    f$ = n(708988),
    fO = n(150934),
    fq = n(417270);
let fF = "Restart Agent",
    fG = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fU(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fB(e, t) {
    return { label: e, value: null != t && "" !== t ? dW(t) : "Unknown", icon: "calendar" };
}
function fz(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fK(e, t, n, l) {
    let [r, i] = fG[n.status];
    return { label: e, value: `${fz(n.bytes)} of ${fz(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fW(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = dW(e.at);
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
let fH = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fV(e) {
    let t = `container ${fU(e.local)} \xb7 remote ${fU(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fH[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${dK(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${dK(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${dK(n)} Ahead, ${dK(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fX = ["main", "wip"],
    fY = {
        checkout: fI.FolderIcon,
        edit: l_.PencilIcon,
        remote: fN.CloudIcon,
        commits: fE.ListNumberedIcon,
        calendar: f_.CalendarIcon,
        save: fM.SaveIcon,
        objects: s6.ServerIcon,
        download: fP.CloudDownloadIcon,
        size: fR.SpeedometerIcon,
        file: fT.FileIcon,
    },
    fZ = {
        ok: [uu.CircleCheckIcon, nr.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fL.WarningIcon, nr.A.colors.ICON_FEEDBACK_WARNING],
        error: [uI.CircleXIcon, nr.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fD.ArrowSmallUpIcon, nr.A.colors.ICON_MUTED],
        behind: [f$.ArrowSmallDownIcon, nr.A.colors.ICON_MUTED],
    };
function fJ(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, d.bG)([cQ.A], () => cQ.A.getGitInfoState(t), [t]),
            load: s.useCallback(() => (0, fu.DK)(t), [t]),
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
                    `Updated ${dW(r)}`,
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
    return (0, a.jsxs)(d4, {
        title: "Git",
        children: [
            (0, a.jsx)("div", {
                className: d1.Lj,
                children:
                    "" !== l.line &&
                    (0, a.jsx)(x.E, {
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
                    if (!e.running || null != e.localError) return [fW(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fW(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : dK(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fX.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fV))
                        : l.push(
                              { label: "Main", value: fU(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fU(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? dK(e.commits) : "Unknown", icon: "commits" },
                            fB("Oldest Commit", e.oldest),
                            fB("Newest Commit", e.newest),
                            fW(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${dK(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${dK(t.loose)} loose (${dB(t.looseBytes)}) \xb7 ${dK(t.packed)} packed in ${n} (${dB(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${dK(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${dK(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fK(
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
                                  fK("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        s = fY[r],
                        [u, o] = null != i ? fZ[i] : [null, void 0];
                    return (0, a.jsx)(
                        d7,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, a.jsx)(s, { size: "xs", color: nr.A.colors.ICON_MUTED }),
                            state: null != u ? (0, a.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fQ(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, d.bG)([cQ.A], () => cQ.A.getRestartAgentState(e), [e]),
                [n, l] = s.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = s.useRef(i);
            (s.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, fu.DK)(e));
            }, [e, i]),
                s.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = cQ.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, fu.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                ce.h.dispatch({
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
            let u = s.useCallback(() => (0, fu.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fF,
                },
                restart: u,
            };
        })(t),
        c = s.useCallback(() => {
            (0, er.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, a.jsxs)("div", {
        className: d1.Lj,
        children: [
            (0, a.jsxs)("div", {
                className: d1.nM,
                children: [
                    (0, a.jsx)(fO.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, a.jsx)(v.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fq.RetryIcon,
                        text: fF,
                        loading: l,
                        disabled: l,
                        onClick: c,
                    }),
                ],
            }),
            (0, a.jsx)(x.E, {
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
                            return `Restarted \xb7 new instance since ${dW(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${dW(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function f0(e, t) {
    return (0, a.jsx)(d7, {
        label: e,
        value: eo.intl.formatToPlainString(eu.default.yHJxuP, { count: dK((0, dA.aM)(t)) }),
        hint: `${dK(t.input_tokens)} in \xb7 ${dK(t.output_tokens)} out \xb7 ${dK(t.cache_read_input_tokens)} cache read`,
    });
}
function f1(e) {
    let t,
        n,
        l,
        r,
        i,
        u,
        o,
        c,
        f,
        m,
        { projectId: h, status: g, fetchState: p, onRefresh: b } = e,
        {
            lastTurn: j,
            lastCompaction: y,
            lastDecline: w,
            forceState: k,
            restartState: A,
            turnRunning: S,
            handleForceCompaction: C,
            handleForceCompactionOverride: I,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, d.bG)([cQ.A], () => cQ.A.getLastTurnUsage(h), [h])),
        (n = (0, d.bG)([cQ.A], () => cQ.A.getLastCompaction(h), [h])),
        (l = (0, d.bG)([cQ.A], () => cQ.A.getLastCompactionDecline(h), [h])),
        (r = (0, d.bG)([cQ.A], () => cQ.A.getForceCompactionState(h), [h])),
        (i = (0, d.bG)([cQ.A], () => cQ.A.getSandboxRestartState(h), [h])),
        (u = (0, d.bG)([rY.A], () => rY.A.isThinking(h), [h])),
        (o = s.useCallback(() => (0, fu.Lj)(h), [h])),
        (c = s.useCallback(() => (0, fu.Lj)(h, !0), [h])),
        (f = s.useCallback(() => (0, fu.bq)(h), [h])),
        (m = g?.agent?.limits ?? null),
        {
            lastTurn: t,
            lastCompaction: n,
            lastDecline: l,
            forceState: r,
            restartState: i,
            turnRunning: u,
            handleForceCompaction: o,
            handleForceCompactionOverride: c,
            handleRestartWorkspace: f,
            lifetime: g?.agent?.lifetime ?? null,
            limits: m,
            session: g?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? m?.context_window_tokens ?? null,
        });
    return (0, a.jsxs)("div", {
        className: d1.Mf,
        children: [
            (0, a.jsx)(d3, { generatedAt: g?.generated_at ?? null, fetchState: p, onRefresh: b }),
            (0, a.jsx)(d4, {
                title: eo.intl.string(eu.default.JghNal),
                children:
                    null == E
                        ? (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.s0U5Fv),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(d7, {
                                      label: eo.intl.string(eu.default["9nqym2"]),
                                      value: dK((0, dA.a7)(E.cost_usd)),
                                      hint: eo.intl.formatToPlainString(eu.default.NCdUIh, { count: dK(E.turns) }),
                                  }),
                                  f0(eo.intl.string(eu.default.xtxP0e), E.orchestrator),
                                  f0(eo.intl.string(eu.default["9Sj3SX"]), E.codegen),
                                  f0(eo.intl.string(eu.default.ANCEo3), (0, dA.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, a.jsx)(d7, {
                                          label: eo.intl.string(eu.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${dK(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, a.jsx)(d4, {
                title: eo.intl.string(eu.default.dZHPE5),
                children:
                    null == j
                        ? (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.DfVjal),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  f0(eo.intl.string(eu.default["7X3i9d"]), j.total),
                                  (0, a.jsx)(d7, {
                                      label: eo.intl.string(eu.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dA.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, a.jsxs)(d4, {
                title: eo.intl.string(eu.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(d8, {
                                      label: eo.intl.string(eu.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: dK,
                                  }),
                                  (0, a.jsx)(d7, {
                                      label: eo.intl.string(eu.default.mRbSns),
                                      value: `${dK(y.tokensBefore)} \u{2192} ${dK(y.tokensAfter)}`,
                                      hint: eo.intl.formatToPlainString(eu.default.Vq3skS, {
                                          count: dK(y.retainedMessages),
                                          time: dW(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, a.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eo.intl.formatToPlainString(eu.default.GMLCNv, { ceiling: dK(P) })
                                      : eo.intl.string(eu.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default["4BX5KK"]),
                            value: `${dK(w.projected)} / ${dK(w.threshold)}`,
                            critical: !0,
                            hint: eo.intl.formatToPlainString(eu.default["6ngCax"], { time: dW(w.observedAt) }),
                        }),
                    (0, a.jsxs)("div", {
                        className: d1.Lj,
                        children: [
                            (0, a.jsx)(v.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eo.intl.string(eu.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: C,
                            }),
                            (0, a.jsx)(x.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eo.intl.string(eu.default.wox6Ev);
                                    if ("pending" === e) return eo.intl.string(eu.default.OcPHQ1);
                                    let t = dW(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eo.intl.formatToPlainString(eu.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? eu.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? eu.default.YZb4hK
                                              : eu.default.ZoUSVK;
                                    return eo.intl.formatToPlainString(n, {
                                        reason: e.reason ?? "no reason given",
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(v.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eo.intl.string(eu.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, a.jsx)(x.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eo.intl.string(eu.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, a.jsxs)("div", {
                        className: d1.Lj,
                        children: [
                            (0, a.jsx)(v.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eo.intl.string(eu.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || S,
                                onClick: N,
                            }),
                            (0, a.jsx)(x.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eo.intl.string(eu.default.mlok8D);
                                    if ("pending" === e) return eo.intl.string(eu.default["1ugSyK"]);
                                    let t = dW(e.observedAt);
                                    return eo.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eu.default["76mfqO"] : eu.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, a.jsx)(fQ, { projectId: h }),
                ],
            }),
            (0, a.jsx)(fJ, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, a.jsxs)(d4, {
                    title: eo.intl.string(eu.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(d7, {
                                        label: eo.intl.string(eu.default.CLXHAs),
                                        value: dW(M.instance_since),
                                        hint: eo.intl.string(eu.default.UCwUEX),
                                    }),
                                    (0, a.jsx)(d7, {
                                        label: eo.intl.string(eu.default["8V8e1Z"]),
                                        value: dK(M.sockets),
                                    }),
                                    (0, a.jsx)(d7, {
                                        label: eo.intl.string(eu.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eo.intl.string(eu.default.Wv025I)
                                            : eo.intl.string(eu.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, a.jsx)(d7, {
                                            label: eo.intl.string(eu.default["3oUYnv"]),
                                            value: dK(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, a.jsx)(d6, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, a.jsxs)(d4, {
                    title: eo.intl.string(eu.default["LEIhp/"]),
                    children: [
                        (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default.IlDBN3),
                            value: dK(_.max_subagent_iterations),
                        }),
                        (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default["ZdzKR+"]),
                            value: eo.intl.formatToPlainString(eu.default.yHJxuP, {
                                count: dK(_.context_window_tokens),
                            }),
                        }),
                        (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default.cIhN2W),
                            value: eo.intl.formatToPlainString(eu.default.yHJxuP, {
                                count: dK(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, a.jsx)(d7, {
                            label: eo.intl.string(eu.default["+fOn/q"]),
                            value: dK(_.max_user_message_chars),
                        }),
                        (0, a.jsx)(d7, { label: eo.intl.string(eu.default.kIHga0), value: dK(_.max_build_attempts) }),
                        (0, a.jsx)(d7, { label: eo.intl.string(eu.default.Iw03yW), value: dK(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var f2 = n(237528),
    f3 = n(629584),
    f5 = n(697361),
    f4 = n(531893);
function f7(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, a.jsx)("div", {
              className: f4.ut,
              children: (0, a.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eo.intl.string(eu.default.h1SE6R),
              }),
          });
}
function f8(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, a.jsxs)("div", {
              className: f4.qf,
              children: [
                  (0, a.jsx)(x.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eo.intl.string(eu.default.h1SE6R),
                  }),
                  (0, a.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eo.intl.string(eu.default["8SErdg"]),
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: f4.qf,
              children: [
                  (0, a.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, a.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function f6(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, a.jsx)("div", {
              className: f4.ps,
              children: (0, a.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eo.intl.string(eu.default.V7Ri8H),
              }),
          })
        : null;
}
var f9 = n(109079);
let me = s.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, i] = s.useState(!1),
        u = s.useId(),
        o = s.useMemo(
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
    return (0, a.jsxs)("div", {
        className: f9.vK,
        children: [
            (0, a.jsx)(x.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: f9.Mt,
                selectable: !0,
                children: (0, f5.R)(n.ts) ?? n.ts,
            }),
            (0, a.jsx)(x.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: f9.dm,
                children: n.level,
            }),
            (0, a.jsxs)("div", {
                className: f9.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, a.jsx)("span", { className: f9.Cq, children: (0, a.jsx)(f2.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, a.jsx)("span", {
                            className: f9.Cq,
                            title: n.build ?? void 0,
                            children: (0, a.jsx)(f2.v, {
                                text: eo.intl.string(eu.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, a.jsxs)(x.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, a.jsxs)(eg.D, {
                                      className: f9.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": eo.intl.string(eu.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, a.jsx)(lR.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, a.jsx)(nV.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, a.jsxs)(x.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  eo.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? eu.default.kUhyUv
                                                          : eu.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, a.jsx)(x.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: f9.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, a.jsx)(x.E, {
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
function mt(e) {
    let { projectId: t } = e,
        n = (0, d.bG)([dU.A], () => dU.A.getLogs(t), [t]),
        l = (0, d.bG)([dU.A], () => dU.A.getHistoryState(t, "logs")),
        [r, i] = s.useState("all"),
        [u, o] = s.useState(""),
        c = s.useMemo(() => {
            let e;
            return (
                (e = u.trim().toLowerCase()),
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
        }, [n, r, u]),
        f = s.useRef(null),
        m = s.useRef(!0);
    s.useEffect(() => {
        m.current && f.current?.scrollToBottom();
    }, [c]);
    let h = s.useCallback(() => {
            let e = f.current;
            null != e && (m.current = 32 > e.getDistanceFromBottom());
        }, []),
        g = s.useMemo(
            () =>
                dX.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return dV(e);
                            case "web":
                                return eo.intl.string(eu.default.IVzfVV);
                            default:
                                return eo.intl.string(eu.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, a.jsxs)("div", {
        className: f9.$F,
        children: [
            (0, a.jsxs)("div", {
                className: f9.y4,
                children: [
                    (0, a.jsx)(f3.I, {
                        look: "pill",
                        "aria-label": eo.intl.string(eu.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, a.jsx)("div", {
                        className: f9.KT,
                        children: (0, a.jsx)(fo.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: eo.intl.string(eu.default["m2+37Y"]),
                            "aria-label": eo.intl.string(eu.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, a.jsx)(f7, { state: l }),
            (0, a.jsxs)(nT.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: f9.sx,
                children: [
                    (0, a.jsx)(f6, { state: l }),
                    0 === n.length
                        ? (0, a.jsx)(f8, {
                              state: l,
                              emptyTitle: eo.intl.string(eu.default.S7qlPG),
                              emptyBody: eo.intl.string(eu.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, a.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, a.jsx)(me, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var mn = n(592465);
function ml(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eP.BQ)(),
        [r, i] = s.useState(() => (l && e_?.projectId === t ? "trace" : "logs")),
        u = (0, d.bG)([cQ.A], () => cQ.A.getStatus(t), [t]),
        o = (0, d.bG)([cQ.A], () => cQ.A.getFetchState(t), [t]),
        c = s.useCallback(() => {
            ((0, fu.R7)(t), (0, fu.DK)(t));
        }, [t]);
    (s.useEffect(() => c(), [c]), s.useEffect(() => (0, eN.Rw)(t), [t]));
    let m = s.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == e_ || e_.projectId !== e) return null;
            let { traceId: t } = e_;
            return ((e_ = null), t);
        })(t);
        return null != e && (fk(t, e), !0);
    }, [t, l]);
    (s.useEffect(() => {
        m();
    }, [m]),
        eM(t, () => {
            m() && i("trace");
        }));
    let h = s.useCallback(() => {
            (0, c_.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: cQ.A.getStatus(t),
                        last_turn_usage: cQ.A.getLastTurnUsage(t),
                        last_compaction: cQ.A.getLastCompaction(t),
                        last_compaction_decline: cQ.A.getLastCompactionDecline(t),
                        timing_traces: cQ.A.getTimingTraces(t),
                        logs: dU.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, f.P0)({ text: eo.intl.string(eu.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = eo.intl.string(eu.default["Q4FN+H"]);
    return (0, a.jsxs)("section", {
        className: mn.nd,
        "aria-label": g,
        children: [
            (0, a.jsxs)(tH.Ay, {
                "aria-label": g,
                toolbar: (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(tH.Ay.Icon, {
                            icon: cI.CopyIcon,
                            tooltip: eo.intl.string(eu.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, a.jsx)(tH.Ay.Icon, {
                            icon: nD.XSmallIcon,
                            tooltip: eo.intl.string(eo.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, a.jsx)(tH.Ay.ChannelIcon, { icon: cE.BugIcon, "aria-hidden": !0 }),
                    (0, a.jsx)(tH.Ay.Title, { children: g }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: mn.rf,
                children: [
                    (0, a.jsxs)(dG.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eo.intl.string(eu.default.RvvWIh),
                        className: mn.vR,
                        children: [
                            (0, a.jsx)(dG.V.Item, { id: "logs", children: eo.intl.string(eu.default["+VRYCm"]) }),
                            (0, a.jsx)(dG.V.Item, { id: "worker", children: eo.intl.string(eu.default["50D0FZ"]) }),
                            (0, a.jsx)(dG.V.Item, { id: "agent", children: eo.intl.string(eu.default.UkbTK1) }),
                            l ? (0, a.jsx)(dG.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, a.jsx)(mt, { projectId: t })
                        : "worker" === r
                          ? (0, a.jsx)(fs, { status: u, fetchState: o, onRefresh: c })
                          : "trace" === r && l
                            ? (0, a.jsx)(fC, { projectId: t })
                            : (0, a.jsx)(f1, { projectId: t, status: u, fetchState: o, onRefresh: c }),
                ],
            }),
        ],
    });
}
var mr = n(365912),
    mi = n(873715);
n(884868);
let ma = Object.freeze({ x: -1, y: -1 });
function ms(e) {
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
var mu = n(192888);
function mo(e, t) {
    return (0, mu.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(ms, () => ({ status: "failed" }));
}
var mc = n(108308);
function md(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mf(e) {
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
function mm(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i } = e,
        u = null != n && n === l ? t : null,
        { active: o } = P(u),
        c = (0, eR.Zv)(u),
        d = (0, e$.Rv)(),
        [f, m] = s.useState(null),
        [h, g] = s.useState(!1),
        [p, v] = s.useState(!1),
        [b, j] = s.useState(null),
        [y, w] = s.useState(!1),
        k = s.useRef(null),
        A = s.useRef(null),
        S = s.useRef(null),
        [C, I] = s.useState(null),
        [N, E] = s.useState(!1),
        [M, R] = s.useState(null),
        [T, L] = s.useState(null),
        D = s.useRef(!1),
        [$, O] = s.useState(!1),
        q = o && !c && !d;
    null == M || (q && M.projectId === u) || R(null);
    let F = M?.projectId ?? null;
    s.useEffect(() => {
        if (null != F) return () => (0, lr.xJ)(F, "design");
    }, [F]);
    let G = t7(r, q);
    s.useEffect(() => {
        if (!q || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (g(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mi.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? mf(t.response) : null;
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
    }, [q, r, u]);
    let U = s.useRef(null);
    (s.useEffect(() => {
        if (!q || null == G || null == u) return;
        if (null == f) {
            U.current = G;
            return;
        }
        if (t4(U.current, G)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((U.current = G),
                (0, mi.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !W.current) return;
                    let t = mf(e.response);
                    null != t && m(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [q, G, f, u, r]),
        s.useEffect(() => {
            if (!q)
                return () => {
                    (j(null), R(null), m(null));
                };
        }, [q]));
    let B = s.useRef(null),
        z = s.useRef(null),
        K = s.useRef(!1),
        W = s.useRef(!1);
    s.useEffect(() => {
        ((W.current = q), q || ((B.current = null), (z.current = null), (S.current = null), w(!1)));
    }, [q]);
    let H = s.useCallback(
            function e() {
                if (K.current) return;
                let t = B.current;
                if (null == t) return;
                B.current = null;
                let n = r();
                null != n &&
                    ((K.current = !0),
                    mo(n, t).then((t) => {
                        if (((K.current = !1), W.current)) {
                            if ("picked" !== t.status || mx(t.target, ee.current.rect, ee.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? j(null)
                                    : "unsupported" === t.status && E(!0);
                            else {
                                let e = cv(t.target);
                                (I((t) => (mp(t, e) ? t : e)),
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
        X = s.useCallback(() => {
            if (null == M) return;
            let e = !D.current;
            (L({ at: M.at, label: M.label, draft: M.draft, instant: e }), O(e), R(null));
        }, [M]);
    (s.useEffect(() => {
        if (!$) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => O(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [$]),
        s.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => L(null), mh);
            return () => clearTimeout(e);
        }, [T]));
    let Y = null == f || null == G || f.viewport.width < 1 ? 1 : G.width / f.viewport.width,
        Z = null != f || p,
        Q = s.useMemo(() => f?.elements ?? [], [f]),
        ee = s.useRef({ rect: null, scale: 1 });
    s.useLayoutEffect(() => {
        ee.current = { rect: G, scale: Y };
    }, [G, Y]);
    let et = s.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lr.xJ)(u, "design"),
                    (D.current = !1),
                    R({ projectId: u, target: e, anchor: t, draft: "", at: n, label: cv(e) }));
            },
            [u],
        ),
        en = s.useCallback((e, t) => ({ x: (e.clientX - t.left) / Y, y: (e.clientY - t.top) / Y }), [Y]),
        el = s.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = k.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = A.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    s.useLayoutEffect(el);
    let er = s.useCallback(
            (e) => {
                if (null == G) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), el(), w(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > mg || Math.abs(e.clientY - M.at.y) > mg) && (D.current = !0);
                    return;
                }
                if (!Z) return void j(null);
                let t = en(e, G);
                if (N) {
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
                        })(Q, t.x, t.y),
                        n = null != e && mx(e, G, Y) ? null : e;
                    if (null != n) {
                        let e = cv(n);
                        I((t) => (mp(t, e) ? t : e));
                    }
                    j((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = z.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((z.current = n), (B.current = n), H());
            },
            [G, Y, Z, en, N, Q, M, el, H],
        ),
        ei = q && (y || M?.target.marker != null);
    s.useEffect(() => {
        if (ei)
            return () => {
                let e = r();
                null != e && mo(e, ma);
            };
    }, [ei, r]);
    let ea = s.useCallback(() => {
        (w(!1), j(null), (z.current = null), (B.current = null));
    }, []);
    s.useEffect(() => {
        if (!q || !y || !Z || N || null != M) return;
        let e = S.current,
            { rect: t, scale: n } = ee.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((z.current = l), (B.current = l), H());
    }, [q, y, Z, N, M, H]);
    let es = s.useCallback(
            (e) => {
                if (null != M) return void X();
                if (null == b || null == G) return;
                let t = en(e, G);
                et(
                    b,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? cp
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(b, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [b, G, en, M, et, X],
        ),
        ec = s.useCallback(() => {
            null != u && (j(null), V(u)?.active === !0 ? J(u) : _(u));
        }, [u]),
        ed = s.useCallback(() => {
            null != u && (null != M ? X() : ec());
        }, [u, M, X, ec]),
        ef = s.useRef(ed),
        em = s.useRef(u),
        eh = s.useRef(ec);
    s.useLayoutEffect(() => {
        ((ef.current = ed), (em.current = u), (eh.current = ec));
    });
    let eg = s.useRef(null);
    s.useEffect(() => {
        if (q)
            return (
                tZ.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        tZ.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ef.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tY.vq)(t) ||
                eg.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, mr.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == em.current || V(em.current)?.active !== !0) && eh.current());
        }
    }, [q, i]);
    let ep = s.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ed());
                    return;
                }
                if (null != M || 0 === Q.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == b ? -1 : Q.findIndex((e) => e.ref === b.ref);
                    j(Q[(n + (t ? 1 : -1) + Q.length) % Q.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != b &&
                    (e.preventDefault(),
                    et(b, cp, { x: (G?.left ?? 0) + b.rect.x * Y, y: (G?.top ?? 0) + b.rect.y * Y }));
            },
            [u, M, Q, b, et, ed, G, Y],
        ),
        ex = s.useCallback(
            (e) => {
                null == u ||
                    null == M ||
                    ((cx(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eN.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = cv(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${cb}${a}${cj}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        X(),
                        j(null)));
            },
            [u, M, X],
        ),
        ev = s.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, tJ.vX)(u, e)), [u]),
        eb = o
            ? h
                ? eo.intl.string(eu.default["Eb/YV9"])
                : p
                  ? eo.intl.string(eu.default.FD30bh)
                  : eo.intl.string(eu.default.dTSqLF)
            : "",
        ej = q && null != G,
        ey = M?.target ?? null,
        ew = M ?? T,
        ek = M ?? (T?.instant === !0 ? null : T);
    return (0, tX.createPortal)(
        (0, a.jsxs)("div", {
            ref: eg,
            className: mc.Li,
            children: [
                (0, a.jsx)(nH.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eb,
                }),
                ej
                    ? (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: mc.MT,
                                  style: { left: G.left, top: G.top, width: G.width, height: G.height },
                                  "data-plain-cursor": y ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eo.intl.string(eu.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: er,
                                  onMouseLeave: ea,
                                  onClick: es,
                                  onKeyDown: ep,
                              }),
                              null != b && null == b.marker && null == M ? (0, a.jsx)(mv, { box: md(b, G, Y) }) : null,
                              (0, a.jsx)("div", {
                                  ref: k,
                                  className: mc.aZ,
                                  children: (0, a.jsx)("div", {
                                      className: mc.xz,
                                      "data-shown": null != b && null == M ? "" : void 0,
                                      "data-instant": $ ? "" : void 0,
                                      children: (0, a.jsxs)(x.E, {
                                          variant: "body-xs/medium",
                                          className: mc.Ux,
                                          children: [
                                              null == C
                                                  ? null
                                                  : (0, a.jsx)("span", { className: mc.Tl, children: C.kind }),
                                              null == C || "" === C.name
                                                  ? null
                                                  : (0, a.jsxs)("span", { className: mc.kh, children: [" ", C.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, a.jsx)("div", {
                                  ref: A,
                                  className: mc.Y,
                                  children: y ? (0, a.jsx)("div", { className: mc.u }) : null,
                              }),
                              null == ek
                                  ? null
                                  : (0, a.jsx)("div", {
                                        className: mc.aZ,
                                        style: { transform: `translate3d(${ek.at.x + 20}px, ${ek.at.y + 20}px, 0)` },
                                        children: (0, a.jsx)("div", {
                                            className: mc.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, a.jsxs)(x.E, {
                                                variant: "body-xs/medium",
                                                className: mc.Ux,
                                                children: [
                                                    (0, a.jsx)("span", { className: mc.Tl, children: ek.label.kind }),
                                                    "" === ek.label.name
                                                        ? null
                                                        : (0, a.jsxs)("span", {
                                                              className: mc.kh,
                                                              children: [" ", ek.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ey && null == ey.marker
                                  ? (0, a.jsx)("div", { className: mc.D0, style: md(ey, G, Y), "aria-hidden": !0 })
                                  : null,
                              null == ew || null == u
                                  ? null
                                  : (0, a.jsx)(t3, {
                                        projectId: u,
                                        at: { x: ew.at.x + 20, y: ew.at.y + 20 },
                                        bounds: G,
                                        kind: ew.label.kind,
                                        value: ew.draft,
                                        canSubmit: null != M && cx(ew.draft),
                                        onChange: (e) => {
                                            null != M && R({ ...M, draft: e });
                                        },
                                        onSubmit: ex,
                                        onDismiss: X,
                                        onUploadFile: ev,
                                        closing: null == M,
                                    }),
                          ],
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let mh = 300,
    mg = 2;
function mp(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mx(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mv(e) {
    let { box: t } = e;
    return (0, a.jsx)("div", { className: mc.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mb = n(318774),
    mj = n(91242),
    my = n(253932),
    mw = n(251363),
    mk = n(697744),
    mA = n(944142),
    mS = n(532247),
    mC = n(501628);
function mI(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, mk.c)(),
                { events: t, getDuration: n } = e;
            s.useEffect(() => {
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
            let l = (0, nO.j)();
            return (
                s.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = my.Q_.useSetting();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, a.jsx)(x.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, a.jsx)("div", {
                className: mC.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, a.jsx)(
                        "span",
                        {
                            className: mC.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, a.jsx)(x.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function mN(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        u = (0, d.bG)([mA.A], () => (i ? mA.A.getLiveReload(t) : null), [i, t]),
        o = (0, tL.A)(n, r)?.id ?? null,
        c = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mS.dv)(e),
                [r, i] = s.useState(null),
                [a, u] = s.useState(l),
                [o, c] = s.useState(t);
            a !== l && (u(l), c(t), i(null != l || o ? null : (0, mS.QP)(e, a)));
            let f = (0, d.bG)(
                    [mj.A],
                    () => {
                        let e = mj.A.getFrame(n);
                        return (0, t$.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                m = s.useRef(f),
                h = s.useRef(!1);
            return (
                s.useEffect(() => {
                    ((m.current = f), f && (h.current = !0));
                }, [f]),
                s.useEffect(() => {
                    if (null == r) return;
                    function e() {
                        return i(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, mw.ow)(null, n) && e();
                    }
                    ((h.current = m.current), document.addEventListener("load", t, !0));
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
        })(c, f, o),
        h = f ? null : (0, mS.h_)(c, u?.step ?? null, m);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(nH.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, a.jsx)("div", {
                      className: mC.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, a.jsx)(mI, { progress: h }),
                  })
                : null,
        ],
    });
}
let mE = 0;
var m_ = n(782134),
    mM = n(878014),
    mP = n(357858),
    mR = n(343030),
    mT = n(759829),
    mL = n(11411),
    mD = n(206600),
    m$ = n(240666);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var mO = n(462887),
    mq = n(38021),
    mF = n(934288);
let mG = [
        "--custom-conjure-halo-base",
        "--custom-conjure-halo-stop-1",
        "--custom-conjure-halo-stop-2",
        "--custom-conjure-halo-stop-3",
    ],
    mU = [mK(1710622), mK(964031), mK(4984032), mK(0xa308a7)],
    mB = [mK(0xf7f7f9), mK(4710635), mK(0xa056f2), mK(0xff4cd2)],
    mz = 1e3 / 30;
function mK(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
function mW(e, t) {
    let n = t ? mU : mB,
        r = getComputedStyle(e),
        i = document.createElement("span");
    ((i.hidden = !0), document.body.appendChild(i));
    try {
        let e = mG.map((e, t) => {
            let a = r.getPropertyValue(e).trim();
            return "" === a || ((i.style.color = ""), (i.style.color = a), "" === i.style.color)
                ? n[t]
                : ((function (e) {
                      let t,
                          n =
                              ((t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e)),
                              null == t ? null : [Number(t[1]) / 255, Number(t[2]) / 255, Number(t[3]) / 255]);
                      if (null != n) return n;
                      if (void 0 === l) {
                          let e = document.createElement("canvas");
                          ((e.width = 1), (e.height = 1), (l = e.getContext("2d", { willReadFrequently: !0 })));
                      }
                      if (null == l) return null;
                      (l.clearRect(0, 0, 1, 1), (l.fillStyle = e), l.fillRect(0, 0, 1, 1));
                      let [r, i, a, s] = l.getImageData(0, 0, 1, 1).data;
                      return 0 === s ? null : [r / 255, i / 255, a / 255];
                  })(getComputedStyle(i).color) ?? n[t]);
        });
        return [e[0], e[1], e[2], e[3]];
    } finally {
        i.remove();
    }
}
let mH = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    mV = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_pixel_ratio;
uniform vec3 u_colors[4];
uniform float u_grain;
uniform float u_light;

out vec4 fragColor;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 chromaAt(float s) {
  s = fract(s) * 4.0;
  if (s < 1.0) return mix(u_colors[1], u_colors[2], s);
  if (s < 2.0) return mix(u_colors[2], u_colors[3], s - 1.0);
  if (s < 3.0) return mix(u_colors[3], u_colors[2], s - 2.0);
  return mix(u_colors[2], u_colors[1], s - 3.0);
}

void main() {
  vec2 p = gl_FragCoord.xy - 0.5 * u_resolution;
  float radius = max(0.36 * min(u_resolution.x, u_resolution.y), 230.0 * u_pixel_ratio);
  float t = u_time;

  float r = length(p) / radius;
  float a = atan(p.y, p.x);
  float breathe = 0.018 * sin(t * 0.8);
  float warp = 0.014 * sin(3.0 * a + t * 0.7) + 0.008 * sin(5.0 * a - t * 0.9) + 0.004 * sin(8.0 * a + t * 1.3);
  float d = r + warp + breathe - 1.0;
  float thickness = 0.11 + 0.035 * sin(2.0 * a - t * 0.6);
  float falloff = d < 0.0 ? thickness * 0.5 : thickness * 1.5;
  float ring = exp(-(d * d) / (falloff * falloff));
  float glowFalloff = d < 0.0 ? thickness * 0.8 : thickness * 3.2;
  float glow = exp(-(d * d) / (glowFalloff * glowFalloff));

  float orbit = 0.5 + 0.5 * cos(a - t * 0.9);
  float sweep = pow(orbit, 5.0);
  float counter = 0.55 * pow(0.5 + 0.5 * cos(a + 2.6 + t * 0.45), 6.0);
  float sheen = clamp(ring * (sweep + counter) + glow * (0.4 * sweep + 0.25 * counter), 0.0, 1.0);
  float peak = ring * ring * pow(orbit, 14.0);

  vec3 chroma = chromaAt(a / 6.2831853 + t * 0.06);
  vec3 sheenColor = u_light > 0.5 ? chroma * 0.92 : mix(chroma, vec3(1.0), 0.18);
  vec3 peakColor = u_light > 0.5 ? chroma * 0.78 : mix(chroma, vec3(1.0), 0.55);

  vec3 color = u_colors[0];
  color = mix(color, chroma, ring * 0.42);
  color = mix(color, sheenColor, sheen);
  color = mix(color, peakColor, peak);

  float grain = (hash(gl_FragCoord.xy + fract(u_time) * 613.0) - 0.5) * u_grain;
  fragColor = vec4(color + grain, 1.0);
}`;
function mX(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function mY(e) {
    let { className: t } = e,
        { theme: n } = (0, mq.wR)(),
        l = (0, mO.M)(n),
        r = (0, d.bG)([aP.Ay], () => aP.Ay.useReducedMotion),
        i = (0, nO.j)() && !r,
        u = s.useRef(null),
        o = s.useRef(7),
        [f, m] = s.useState(!1);
    return (s.useLayoutEffect(() => {
        let e = u.current;
        if (null == e || f) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = mX(t, t.VERTEX_SHADER, mH),
                l = null != n ? mX(t, t.FRAGMENT_SHADER, mV) : null,
                r = null != l ? t.createProgram() : null;
            if (null == n || null == l || null == r)
                return (null != n && t.deleteShader(n), null != l && t.deleteShader(l), null);
            if (
                (t.attachShader(r, n),
                t.attachShader(r, l),
                t.linkProgram(r),
                t.deleteShader(n),
                t.deleteShader(l),
                !0 !== t.getProgramParameter(r, t.LINK_STATUS))
            )
                return (t.deleteProgram(r), null);
            let i = t.createBuffer(),
                a = t.createVertexArray();
            if (null == i || null == a)
                return (null != i && t.deleteBuffer(i), null != a && t.deleteVertexArray(a), t.deleteProgram(r), null);
            (t.bindVertexArray(a),
                t.bindBuffer(t.ARRAY_BUFFER, i),
                t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW));
            let s = t.getAttribLocation(r, "a_position");
            (t.enableVertexAttribArray(s), t.vertexAttribPointer(s, 2, t.FLOAT, !1, 0, 0));
            let u = t.getUniformLocation(r, "u_resolution"),
                o = t.getUniformLocation(r, "u_time"),
                c = t.getUniformLocation(r, "u_pixel_ratio"),
                d = t.getUniformLocation(r, "u_colors"),
                f = t.getUniformLocation(r, "u_grain"),
                m = t.getUniformLocation(r, "u_light");
            return {
                draw(n, l, i) {
                    let s = Math.min(window.devicePixelRatio > 0 ? window.devicePixelRatio : 1, 1.5),
                        h = Math.max(1, Math.round(e.clientWidth * s)),
                        g = Math.max(1, Math.round(e.clientHeight * s));
                    ((e.width !== h || e.height !== g) && ((e.width = h), (e.height = g)),
                        t.viewport(0, 0, h, g),
                        t.useProgram(r),
                        t.uniform2f(u, h, g),
                        t.uniform1f(o, n),
                        t.uniform1f(c, s),
                        t.uniform3fv(d, l.flat()),
                        t.uniform1f(f, i ? 0.035 : 0.022),
                        t.uniform1f(m, +!i),
                        t.bindVertexArray(a),
                        t.drawArrays(t.TRIANGLES, 0, 3));
                },
                dispose() {
                    (t.deleteBuffer(i),
                        t.deleteVertexArray(a),
                        t.deleteProgram(r),
                        queueMicrotask(() => {
                            e.isConnected || t.getExtension("WEBGL_lose_context")?.loseContext();
                        }));
                },
            };
        })(e);
        if (null == t) return void m(!0);
        let n = mW(e, l),
            r = () => t.draw(o.current, n, l),
            a = null,
            s = null;
        (r(),
            i &&
                (a = requestAnimationFrame(function e(t) {
                    ((a = requestAnimationFrame(e)),
                        (null != s && t - s < mz) || (null != s && (o.current += (t - s) / 1e3), (s = t), r()));
                })));
        let c = new ResizeObserver(() => {
            i || r();
        });
        c.observe(e);
        let d = new MutationObserver(() => {
            ((n = mW(e, l)), i || r());
        });
        d.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
        let h = (e) => {
            (e.preventDefault(), m(!0));
        };
        return (
            e.addEventListener("webglcontextlost", h),
            () => {
                (null != a && cancelAnimationFrame(a),
                    c.disconnect(),
                    d.disconnect(),
                    e.removeEventListener("webglcontextlost", h),
                    t.dispose());
            }
        );
    }, [i, l, f]),
    f)
        ? (0, a.jsx)("div", { className: c()(t, mF.Np, { [mF.BB]: !l }), "aria-hidden": !0 })
        : (0, a.jsx)("canvas", { ref: u, className: c()(t, mF.Ji, { [mF.BB]: !l }), "aria-hidden": !0 });
}
var mZ = n(178630),
    mJ = n(798556);
let mQ = [
    [eu.default["3eDPxr"], eu.default["9roTln"]],
    [eu.default.swzUJ3, eu.default.h9rT1n],
    [eu.default["UNrBO+"], eu.default["S/2dV7"]],
    [eu.default["5BJABd"], eu.default.jJEtPS],
    [eu.default.UIr83d, eu.default["3MFXfs"]],
];
function m0(e) {
    let { className: t, framed: n = !1, loading: l = !1 } = e,
        r = (0, nO.j)(),
        [i, u] = s.useState(!1),
        [o, d] = s.useState(!1),
        f = i || o || !r,
        m = (function (e) {
            let [t, n] = s.useState(() => ({ index: Math.floor(Math.random() * mQ.length), previous: null })),
                { index: l } = t;
            return (
                s.useEffect(() => {
                    if (e) return;
                    let t = setTimeout(() => n((e) => ({ index: (e.index + 1) % mQ.length, previous: e.index })), 5e3);
                    return () => clearTimeout(t);
                }, [e, l]),
                t
            );
        })(f),
        h = s.useCallback((e) => {
            e.target.matches(":focus-visible") && d(!0);
        }, []);
    return (0, a.jsxs)("div", {
        className: c()(t, mJ.zr, { [mZ.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, a.jsx)(mY, { className: mJ.Tp }),
            (0, a.jsx)("section", {
                className: mJ.Xq,
                "aria-label": eo.intl.string(eu.default.apJvcn),
                "aria-live": f ? "polite" : "off",
                tabIndex: 0,
                onMouseOver: () => u(!0),
                onMouseLeave: () => u(!1),
                onFocus: h,
                onBlur: () => d(!1),
                children: mQ.map((e, t) => {
                    let [n, l] = e,
                        r = (function (e, t) {
                            let { index: n, previous: l } = t;
                            return e === n ? "active" : e === l ? "leaving" : "waiting";
                        })(t, m);
                    return (0, a.jsxs)(
                        "div",
                        {
                            className: mJ.uN,
                            "data-state": r,
                            "aria-hidden": "active" !== r,
                            children: [
                                (0, a.jsx)(x.E, {
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: eo.intl.string(n),
                                }),
                                (0, a.jsx)(x.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: eo.intl.string(l),
                                }),
                            ],
                        },
                        t,
                    );
                }),
            }),
            l ? (0, a.jsx)(nH.A, { tag: "div", role: "status", children: eo.intl.string(eo.t.ZTNur7) }) : null,
        ],
    });
}
let m1 = { width: 1 / 0, height: 1 / 0 };
function m2(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m1;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var m3 = n(685364),
    m5 = n(944100);
function m4(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let m7 = { opacity: "", visibility: "", clipPath: "" };
var m8 = n(924464);
function m6(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1 } = e,
        { mobile: u, landscape: o } = (0, d.cf)([tD.A], () => ({
            mobile: tD.A.isBuilderPreviewMobile(),
            landscape: tD.A.isBuilderPreviewLandscape(),
        })),
        f = s.useRef(null),
        m = s.useRef(null),
        h = s.useRef(null),
        g = s.useRef(null),
        p = s.useRef(null),
        [x, v] = s.useState(null),
        [b, j] = s.useState({ mobile: u, landscape: o });
    s.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = m7;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, m7), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = m5.A.getFrameEntry(n)?.container ?? null,
                        u = m5.A.getWinningTarget(n),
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
                                        null != l && ((n *= m4(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, m4(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = m5.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, m]);
    let y = b.mobile !== u || b.landscape !== o,
        w = y && !i && !r;
    y && !w && j({ mobile: u, landscape: o });
    let k = l && !b.mobile;
    (s.useLayoutEffect(() => {
        let e = f.current,
            t = m.current;
        if (null == e || null == t) return;
        function n() {
            if (null == e || null == t) return;
            let n = {
                    width: e.clientWidth,
                    height: e.clientHeight,
                    borderWidth: t.offsetWidth - t.clientWidth,
                    borderHeight: t.offsetHeight - t.clientHeight,
                },
                l = h.current;
            (null == l ||
                l.width !== n.width ||
                l.height !== n.height ||
                l.borderWidth !== n.borderWidth ||
                l.borderHeight !== n.borderHeight) &&
                ((h.current = n), v(n));
        }
        n();
        let l = new ResizeObserver(n);
        return (l.observe(e), () => l.disconnect());
    }, [l, k]),
        s.useLayoutEffect(() => {
            let e = m.current;
            if (null != e)
                return (
                    i || (p.current = (0, m3.Tr)(e)),
                    () => {
                        e.classList.contains(mZ.I0) || (0, m3.jp)(e);
                    }
                );
        }, [i]),
        s.useLayoutEffect(() => {
            if (!w) return;
            let e = m.current,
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
                ((p.current = e), j({ mobile: u, landscape: o }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, m3.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function i(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", i);
            let a = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", i), window.clearTimeout(a));
            };
        }, [w, u, o]),
        s.useLayoutEffect(() => {
            let e = m.current,
                t = p.current;
            null != e && null != t && null != x && ((p.current = null), (0, m3.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        S = b.mobile
            ? m2(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        C = null == S ? void 0 : { width: S.width + (A?.borderWidth ?? 0), height: S.height + (A?.borderHeight ?? 0) };
    return (0, a.jsx)("div", {
        ref: f,
        className: m8.dw,
        children: (0, a.jsx)("div", {
            ref: m,
            className: c()(m8.hq, { [mZ.Gt]: l, [mZ.kH]: !i, [mZ.I0]: r, [mZ.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: C,
            children: (0, a.jsx)("div", { ref: g, className: c()(m8.R9, mZ.hv), children: t }),
        }),
    });
}
var m9 = n(347927);
function he(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, a.jsxs)("div", {
        className: c()(m9.Bf, l && m9.Qx),
        children: [
            (0, a.jsxs)("div", {
                className: m9.Ux,
                children: [
                    (0, a.jsx)(p.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, a.jsx)(x.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var ht = n(332383),
    hn = n(957272);
let hl = c()(hn.qs, mZ.Gt);
function hr(e) {
    let [t, n] = s.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.moved ? (0, a.jsx)(hi, { ...e, onRetry: l }, t) : (0, a.jsx)(ha, { ...e, onRetry: l }, t);
}
function hi(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: i } = e,
        u = (0, t$.VA)(t, n),
        o = null != (0, mT.A)(u),
        { data: c, isLoading: d } = (0, te.YY)(t),
        f = null != c && !(0, mM.D)(c),
        m = f || (null == c && d),
        [h, g] = s.useState(!1),
        [p, x] = s.useState(!1),
        v = s.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, tP.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && i());
        }, [t, i]),
        b = s.useRef({ surface: n, launch: l });
    return (s.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    s.useEffect(() => {
        if (m || null != mj.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tT.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
                } catch {
                    e || g(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, u, m]),
    o)
        ? (0, a.jsx)(ha, { ...e })
        : f
          ? (0, a.jsx)(hu, { state: mD.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, a.jsx)(hu, { state: h ? mD.n.Error : mD.n.Loading, framed: r, onRetry: i });
}
function ha(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: i = !0,
            screenExpected: u = !1,
            isAutomod: o = !1,
            onRetry: c,
        } = e,
        { frame: d, state: f } = (0, mD.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = s.useState(!1),
        g = s.useCallback(async () => {
            h(!0);
            let e = !1;
            try {
                (await (0, tP.$N)(t), (e = !0));
            } catch {}
            (h(!1), e && c());
        }, [t, c]);
    if (((0, m$.A)(t, n), f === mD.n.Launched)) {
        let e = (0, a.jsx)(mL.A, { frameId: d.id, level: mR.A.WithinAppContent, className: hn.Z7, overlay: r });
        return (0, ti.Q5)(n) ? (0, a.jsx)(hs, { frame: d, framed: i, children: e }) : e;
    }
    return u && f === mD.n.DoesNotSupportSurface
        ? (0, a.jsx)(hu, { state: mD.n.Error, framed: i, onRetry: g, retrying: m })
        : (0, a.jsx)(hu, { state: f, framed: i, isAutomod: o, onRetry: c });
}
function hs(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: i, nativeView: s } = (0, ht.X7)(t),
        u = r || i;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            u
                ? null
                : (0, a.jsx)("div", {
                      className: hn.bX,
                      children: (0, a.jsx)(m0, { className: hn.qs, framed: n, loading: !0 }),
                  }),
            (0, a.jsx)(m6, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function hu(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: i = !1 } = e,
        s = n ? hl : hn.qs;
    switch (t) {
        case mD.n.RenderingElsewhere:
            return (0, a.jsx)("div", {
                className: s,
                children: (0, a.jsx)(he, {
                    title: eo.intl.string(eu.default["9kpdo7"]),
                    body: eo.intl.string(eu.default.iIA8Nj),
                }),
            });
        case mD.n.NoApplication:
            return (0, a.jsx)(m0, { className: hn.qs, framed: n });
        case mD.n.DoesNotSupportSurface:
            return (0, a.jsx)("div", {
                className: s,
                children: (0, a.jsx)(he, {
                    wide: l,
                    title: eo.intl.string(l ? eu.default.JZvIcM : eu.default["7k4GyN"]),
                    body: eo.intl.string(l ? eu.default.VXcQmF : eu.default.zdIy3R),
                }),
            });
        case mD.n.Error:
            return (0, a.jsxs)("div", {
                className: s,
                children: [
                    (0, a.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eo.intl.string(eu.default.lTPbnG),
                    }),
                    (0, a.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: hn.tj,
                        children: eo.intl.string(eu.default.e6GiAZ),
                    }),
                    (0, a.jsx)("div", {
                        className: hn.pb,
                        children: (0, a.jsx)(v.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eo.intl.string(eu.default["WFJ/vb"]),
                            onClick: r,
                            loading: i,
                        }),
                    }),
                ],
            });
        case mD.n.AwaitingLaunch:
        case mD.n.Loading:
            return n
                ? (0, a.jsx)(m0, { className: hn.qs, framed: !0, loading: !0 })
                : (0, a.jsx)("div", { className: s, children: (0, a.jsx)(nK.y, {}) });
    }
}
var ho = n(308528),
    hc = n(334738),
    hd = n(5206),
    hf = n(365971);
let hm = null,
    hh = new Map();
var hg = n(703462);
function hp(e) {
    let { message: t } = e;
    return (0, a.jsxs)("div", {
        className: c()(hg.fB, mZ.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, a.jsx)(th.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, a.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hx(e) {
    let { channel: t } = e,
        n = s.useRef(null);
    return (
        (0, m3.Ay)(n),
        (0, a.jsx)("div", {
            ref: n,
            className: c()(hg.gK, mZ.Gt, mZ.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, a.jsx)("div", {
                className: c()(hg.$w, mZ.hv),
                children: (0, a.jsx)(hd.A, { channel: t, guild: null, chatInputType: uJ.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hv(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = (0, eT.f)("ConjureDmPreview"),
        [u, o] = s.useState(null),
        c = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, d.bG)(
            [lh.A, tl.default],
            () =>
                null != c
                    ? lh.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== hm) return null;
                            let l = hh.get(`${t}:${n}`),
                                r = null != l ? lh.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tl.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        s.useEffect(() => {
            null != t && ho.A.preload(lv.ME, t);
        }, [t]),
        (n = (0, d.bG)([cg.A], () => cg.A.isFocused())),
        s.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hf.Xg)();
            return (
                (0, hc.yl)(t, e),
                () => {
                    (0, hc.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, h] = s.useState(null),
        g = m === r;
    return (s.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (i
                ? (async function (e, t) {
                      let n = tl.default.getId(),
                          l = await (0, eK.CN)(e);
                      if (null == n || tl.default.getId() !== n) return l;
                      hm !== n && (hh.clear(), (hm = n));
                      let r = `${e}:${t}`;
                      (hh.delete(r), hh.set(r, l));
                      let i = hh.keys().next();
                      return (hh.size > 8 && !0 !== i.done && hh.delete(i.value), l);
                  })(l, r)
                : (0, eK.CN)(l)
            ).then(
                (t) => {
                    e || o({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || h(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, f, g, i]),
    g)
        ? (0, a.jsx)(hp, { message: eo.intl.string(eu.default["VP/O8s"]) })
        : null == f
          ? (0, a.jsx)(m0, { className: hg.fB, framed: !0, loading: !0 })
          : (0, a.jsx)(hx, { channel: f });
}
var hb = n(765671),
    hj = n(596977),
    hy = n(921853),
    hw = n(582063);
function hk(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eK.vX)(t, n?.id ?? null);
    }
    let u = eo.intl.string(eu.default.Gl3XtE),
        o = eo.intl.string(eu.default["3FvcrY"]);
    return (0, a.jsxs)("div", {
        className: hw.aF,
        children: [
            (0, a.jsx)(eh.m, {
                text: u,
                position: "top",
                children: (0, a.jsx)(tf.K, {
                    icon: hy.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, a.jsx)("div", {
                className: hw.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, a.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eo.intl.formatToPlainString(eu.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, a.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eo.intl.string(eu.default.wVJL0P),
                          }),
            }),
            (0, a.jsx)(eh.m, {
                text: o,
                position: "top",
                children: (0, a.jsx)(tf.K, {
                    icon: nV.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
var hA = n(666476);
let hS = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hC() {
    (0, f.P0)({ text: eo.intl.string(eu.default.jj3abP), variant: "critical" });
}
function hI(e) {
    let { projectId: t } = e,
        n = s.useRef(null),
        l = s.useRef(null),
        r = eo.intl.string(eu.default["xd/1IW"]);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(td.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsx)(hN, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, a.jsx)("div", {
                        ref: n,
                        className: hw.m2,
                        children: (0, a.jsx)(eh.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, a.jsx)(tf.K, {
                                "aria-label": r,
                                icon: m.SettingsIcon,
                                variant: "overlay-secondary",
                                size: "sm",
                                onClick: t,
                            }),
                        }),
                    });
                },
            }),
            (0, a.jsx)("input", {
                ref: l,
                type: "file",
                accept: hS.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hS.includes(n.type)
                                ? n.size > hA.aI
                                    ? (0, f.P0)({ text: eo.intl.string(eu.default.T8Spiu), variant: "critical" })
                                    : (0, i2.M$)(t, n).catch(hC)
                                : (0, f.P0)({ text: eo.intl.string(eu.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hN(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, d.bG)([i1.A], () => i1.A.getBackground(t)),
        i = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, a.jsxs)(to.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eo.intl.string(eu.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, a.jsxs)(tc.rX, {
                children: [
                    (0, a.jsx)(tc.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eo.intl.string(eu.default.uQpDky),
                        icon: ro.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, a.jsx)(tc.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eo.intl.string(eu.default.AiAz8J),
                        icon: fq.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i2.Og)(t).catch(hC));
                        },
                    }),
                ],
            }),
            (0, a.jsx)(tc.rX, {
                children: (0, a.jsx)(tc.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eo.intl.string(eu.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, i2.Y1)(t, !i) || hC();
                    },
                }),
            }),
        ],
    });
}
function hE(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: u, height: o } = (0, hb.Ay)(),
        { captures: d, selected: f } = i0(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eY({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eY({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: o }, f, l),
        h = s.useRef(null);
    return (
        (0, m3.Tf)(h),
        s.useEffect(() => (0, hj.L0)(), []),
        (0, a.jsxs)("div", {
            ref: h,
            className: c()(hw.JH, mZ.Gt),
            children: [
                (0, a.jsx)(i5, { projectId: n, gameCaptures: !0 }),
                (0, a.jsx)("div", {
                    ref: i,
                    className: hw.dw,
                    children: (0, a.jsx)("div", {
                        className: hw.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, a.jsx)(hr, {
                            applicationId: t,
                            surface: ti.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                        }),
                    }),
                }),
                null != n ? (0, a.jsx)(hI, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, a.jsx)(hk, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var h_ = n(869146),
    hM = n(187645);
let hP = [],
    hR = c()(hM.t, hM.L);
function hT(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hP } = e;
    !(function (e, t, n) {
        let l = (0, d.yK)([mj.A], () => (0, ti.Mm)(e, mj.A.getAllFrames()), [e]),
            r = (0, ht.Fh)(l, t),
            i = (0, d.bG)([h_.A], () => h_.A.getWindowOpen(lv.MLl.ACTIVITY_POPOUT)),
            [a] = s.useState(() => new Set()),
            u =
                l.some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                r &&
                !i &&
                l.length <= 3
                    ? n.find((t) => {
                          let n = (0, t$.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, t$.VA)(e, u),
            c = s.useRef(u);
        (s.useLayoutEffect(() => {
            c.current = u;
        }),
            s.useEffect(() => {
                if (null == o) return;
                let t = setTimeout(async function () {
                    let t = c.current;
                    if (null == t || null == o) return;
                    a.add(o);
                    let n = "instanceKey" in t ? t.instanceKey : void 0;
                    try {
                        await tT.A.launchFrame({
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
    let r = (0, d.yK)(
        [mj.A],
        () =>
            (0, ti.Mm)(t, mj.A.getAllFrames())
                .filter((e) => (0, t$.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tX.createPortal)(
        (0, a.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, a.jsx)(mL.A, { frameId: e, level: mR.A.Backstage, className: hR }, e)),
        }),
        document.body,
    );
}
function hL(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, a.jsx)(he, {
        title: eo.intl.string(eu.default.xlEjZ8),
        body: eo.intl.string(eu.default["4ByPbd"]),
        children: (0, a.jsx)(v.$, {
            size: "sm",
            variant: "primary",
            text: eo.intl.string(eu.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hD = n(187097),
    h$ = n(388664),
    hO = n(384739);
function hq(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: i,
        } = (function (e, t) {
            let [n, l] = s.useState(!1),
                [r, i] = s.useState(!1),
                a = s.useRef(!0);
            s.useEffect(
                () => (
                    (a.current = !0),
                    () => {
                        a.current = !1;
                    }
                ),
                [],
            );
            let u = s.useCallback(async () => {
                if (!n) {
                    (l(!0), i(!1));
                    try {
                        await (0, tP.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, h$.A)(await (0, hO.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, a.jsxs)(he, {
        wide: !0,
        title: eo.intl.string(eu.default.HSmn1d),
        body: eo.intl.string(eu.default["5ptUPz"]),
        children: [
            (0, a.jsx)(v.$, {
                size: "sm",
                variant: "primary",
                text: eo.intl.string(eu.default.vYIlne),
                loading: l,
                onClick: i,
            }),
            r
                ? (0, a.jsx)("div", {
                      role: "alert",
                      children: (0, a.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eo.intl.string(eu.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hF = n(652227);
let hG = c()(hF.qs, mZ.Gt);
function hU(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: i,
            previewReady: u,
            previewGate: o,
            availability: f,
            activeMode: m,
            widgetApplicationId: h,
            overlayWidgetSize: g = eV,
            projectId: p,
            renderFrameOverlay: v,
            paused: b = !1,
            onResume: j,
        } = e,
        y = (0, d.bG)([rW.A], () => null != p && null != rW.A.getSetupStartedAt(p), [p]),
        w = (0, d.bG)([rW.A], () => null != p && rW.A.isStarting(p), [p]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, te.YY)(n ? t : null),
                i = null != l && (0, mM.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                s.useEffect(() => {
                    i && null != e && ce.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                s.useEffect(() => {
                    if (a && null != t)
                        return (
                            ce.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => ce.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tP.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(p, t, (y || w) && "frame" === m && f.modes.includes("frame")),
        A = (0, d.bG)(
            [e5.Ay, tO.A],
            () => {
                if (null == p) return !1;
                let e = tO.A.getPublishStatus(p)?.surface;
                return null != e
                    ? "automod" === e
                    : e5.Ay.getProject(p)?.preview_supported_surfaces?.includes(eH.q7.AUTOMOD) === !0;
            },
            [p],
        ),
        S = (0, s1.ss)(p),
        C = "settling" === S;
    if (o?.type === "checking") return (0, a.jsx)(m0, { className: hF.qs, framed: !0, loading: !0 });
    if (o?.type === "bot_install" && !C)
        return (0, a.jsx)("div", {
            className: hG,
            children: (0, a.jsx)(hL, { onAddBot: o.onAddBot, loading: o.loading }),
        });
    if (!u) return (0, a.jsx)(m0, { className: hF.qs, framed: !0, loading: y });
    if (null == t) return null;
    if (C)
        return (0, a.jsxs)("div", {
            className: c()(hG, hF.Lk),
            role: "status",
            children: [
                (0, a.jsx)(nK.y, {}),
                (0, a.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eo.intl.string(eu.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, a.jsx)(m0, { className: hF.qs, framed: !0, loading: !0 });
    let I = (0, eQ.yf)(f, m);
    return (0, a.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hF.RG,
        children: [
            (0, ti.Q5)(l) && !b
                ? (0, a.jsx)(hT, {
                      applicationId: t,
                      shownFrameId: I ? (0, t$.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            I
                ? b
                    ? (0, a.jsx)(hB, { projectId: p, onResume: j })
                    : (0, a.jsx)(hr, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: v?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === S && f.modes.includes("frame"),
                          isAutomod: A,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, a.jsx)("div", {
                          className: hG,
                          children: (0, a.jsx)(he, {
                              wide: !0,
                              title: eo.intl.string(eu.default["08U+YO"]),
                              body: eo.intl.string(eu.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != p
                      ? (0, a.jsx)("div", {
                            className: hF.qs,
                            children: (0, a.jsx)(hq, { projectId: p, applicationId: h }),
                        })
                      : (0, a.jsx)(hD.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, a.jsx)(hE, { applicationId: t, projectId: p, size: g, frameOverlay: v?.(t$.ZN) })
                : null,
            "bot" === m && null != n && null != p ? (0, a.jsx)(hv, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function hB(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mP.Pu)(t),
        (0, a.jsx)("div", {
            className: hG,
            children: (0, a.jsx)(he, {
                wide: !0,
                title: eo.intl.string(eu.default.MMWEH2),
                body: eo.intl.string(eu.default.iKSu55),
                children:
                    null != n
                        ? (0, a.jsx)(v.$, {
                              size: "sm",
                              variant: "primary",
                              icon: m_.PlayIcon,
                              text: eo.intl.string(eu.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hz = n(175841),
    hK = n(156548),
    hW = n(750506),
    hH = n(867193),
    hV = n(539197),
    hX = n(977020);
function hY(e) {
    let { projectId: t } = e,
        n = (0, hV.X2)(t),
        l = (function (e) {
            let [t, n] = s.useState(null);
            return (
                s.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hV.Ie)(e);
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
    let { left: r, top: i, width: u, height: o, scale: d } = l;
    function f(e, t) {
        return { "--custom-conjure-cursor-x": `${e * d}px`, "--custom-conjure-cursor-y": `${t * d}px` };
    }
    return (0, a.jsxs)("div", {
        className: hX.$Q,
        style: { left: r, top: i, width: u, height: o, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hV.t$]: "",
        children: [
            n.presses > 0
                ? (0, a.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, a.jsx)("div", { className: c()(hX.hN, hX.vW), style: f(n.pressX, n.pressY) }),
                              (0, a.jsx)("div", { className: c()(hX.hN, hX.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, a.jsx)("svg", {
                className: c()(hX.UE, { [hX.SP]: n.shown, [hX.Vq]: n.pressed, [hX.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, a.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hZ = n(417760);
function hJ(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, d.bG)([rY.A], () => null != e && rY.A.isThinking(e)),
                [n, l] = s.useState(!1),
                [r, i] = s.useState(t);
            (t !== r && (i(t), t || l(!1)),
                s.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = s.useCallback(() => {
                null != e && (l(!0), (0, eN.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        u = (0, eR.CU)(n),
        o = "controlling" === t,
        f = eo.intl.string(o ? (u ? eu.default["VJW/5P"] : eu.default["+hD2Iz"]) : eu.default["h+i1r9"]),
        m =
            null != r
                ? (0, a.jsx)(v.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eo.intl.string(eu.default.oU59sU),
                      loading: i,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, a.jsxs)("div", {
              className: c()(hZ.M0, hZ.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  o
                      ? (0, a.jsx)(dm.i, { size: 12, color: "currentColor" })
                      : (0, a.jsx)(hz.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, a.jsx)(x.E, { variant: "body-sm/semibold", color: "none", className: hZ.ID, children: f }),
                  o ? (0, a.jsx)(nH.A, { children: eo.intl.string(eu.default.fg1sor) }) : null,
                  o ? (0, a.jsx)("div", { className: hZ.lC, children: m }) : null,
              ],
          })
        : (0, a.jsxs)("div", {
              className: hZ.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, a.jsxs)("div", {
                      className: hZ.sp,
                      children: [
                          (0, a.jsx)(hz.SparklesIcon, { size: "sm", color: "currentColor" }),
                          o ? (0, a.jsx)(dm.i, { size: 12, color: "currentColor" }) : null,
                          (0, a.jsxs)("div", {
                              className: hZ.f4,
                              children: [
                                  (0, a.jsx)(x.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hZ.w9,
                                      children: f,
                                  }),
                                  o
                                      ? (0, a.jsx)(x.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hZ.Rb,
                                            children: eo.intl.string(eu.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  o ? (0, a.jsx)("div", { className: hZ.lC, children: m }) : null,
              ],
          });
}
function hQ(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        u = (0, eR.Zv)(null != n && n === l ? t : null),
        o = (function (e) {
            let [t, n] = s.useState(e),
                [l, r] = s.useState(!1);
            return (e !== t && (n(e), r(!e)),
            s.useEffect(() => {
                if (!l) return;
                let e = setTimeout(() => r(!1), 2400);
                return () => clearTimeout(e);
            }, [l]),
            e)
                ? "controlling"
                : l
                  ? "handoff"
                  : "idle";
        })(u),
        c = (0, e$.Rv)(),
        d = (0, hK.cR)(i);
    s.useEffect(() => {
        u && d && null != i && (0, hK.BL)(i);
    }, [u, d, i]);
    let [f, m] = s.useState(null),
        [h, g] = s.useState(null),
        [p, x] = s.useState(null),
        v = "idle" !== o;
    s.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t5(r());
            m((t) => (t4(t, e) ? t : e));
            let t = null == h ? null : t5(h);
            (x((e) => (t4(e, t) ? e : t)), null != h && (0, hH.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hH.C)(0));
            }
        );
    }, [v, r, h]);
    let b = "idle" !== o && null != f,
        j = b && "controlling" === o && !c,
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
            let [e] = s.useContext(hW.uY),
                [t] = s.useState(() => document.createElement("div"));
            return (
                s.useLayoutEffect(() => {
                    if (null != e) return (e.prepend(t), () => t.remove());
                }, [e, t]),
                null == e ? document.body : t
            );
        })();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            b
                ? (0, a.jsx)("div", {
                      ref: g,
                      className: hZ.D,
                      "data-phase": o,
                      children: (0, a.jsx)("div", {
                          className: hZ.QF,
                          children: (0, a.jsx)(hJ, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tX.createPortal)(
                (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(nH.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? eo.intl.string(eu.default.oWcemF)
                                : "handoff" === o
                                  ? eo.intl.string(eu.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, tX.createPortal)(
                      (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: hZ.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, a.jsx)(uR, {}),
                              }),
                              (0, a.jsx)("div", {
                                  className: hZ.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, a.jsx)(hY, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var h0 = n(621884),
    h1 = n(853555),
    h2 = n(327152);
let h3 = { width: 1280, height: 720 },
    h5 = new Map(),
    h4 = !1;
function h7() {
    let e = new Map();
    for (let t of new Set([...rY.A.getActivityOrderedProjectIds(), ...(0, eR.T7)()])) {
        if (!(rY.A.isThinking(t) || (0, eR.wK)(t)) || eW.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e5.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, ti.Rc)(t), (0, ti.Th)(t)].find(t$.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...h5]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            h5.delete(t),
            n.unregisterLookup(),
            m5.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, h2.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        h5.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hM.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    h8(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (h5.set(e, l),
                    (l.unregisterLookup = (0, h1.Ng)(e, () => (0, mw.n5)(n, t))),
                    m5.A.registerFrameTarget(t, n, mR.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of h5) h8(t.element, e, t.frameId);
}
function h8(e, t, n) {
    if (mj.A.getFrame(n)?.surface.type === e0.U.OVERLAY) {
        let l = eZ(e5.Ay.getProject(t));
        (e.classList.remove(hM.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, h2.Pn)(n, l));
        return;
    }
    let l = tD.A.isBuilderPreviewMobile();
    e.classList.toggle(hM.L, !l);
    let r = l ? m2(tD.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, h2.Pn)(n, r ?? h3));
}
var h6 = n(873727),
    h9 = n(47671),
    ge = n(418842),
    gt = n(413599);
let gn = 0;
var gl = n(487887);
let gr = null;
var gi = n(780338),
    ga = n(782603),
    gs = n(189714);
function gu(e) {
    let { projectId: t } = e,
        n = (0, gs.iI)(t),
        l = s.useRef(null),
        r = eo.intl.string(eo.t.h850Ss);
    return (0, a.jsx)(td.Y, {
        targetElementRef: l,
        animation: td.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(to.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tc.rX, {
                    children: (0, a.jsx)(tc.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eo.intl.string(n ? eu.default.s9rCuH : eu.default["a+i/As"]),
                        action: () => (0, gs.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: s } = t;
            return (0, a.jsx)(tH.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: s ? null : r,
                icon: n ? gi.BellSlashIcon : ga.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var go = n(541940);
function gc(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: i,
            mainClassName: u,
            header: o,
            controlBar: f,
            solidToolbar: m,
            previewPanelId: h,
            previewPanelLabelledBy: g,
            content: p,
            sidebar: x,
            showsFrame: v,
            paused: b,
        } = e,
        [j, y] = s.useState(null),
        w = (0, tL.A)(l, i),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, d.bG)([gt.A], () => (0, h6.x4)(gt.A.theme)),
            l = (0, d.bG)([h9.A], () => h9.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: u,
                underlineLinks: o,
            } = (0, d.cf)([aP.Ay], () => ({
                reducedMotion: aP.Ay.useReducedMotion,
                fontScale: (0, h6.U0)(),
                highContrast: aP.Ay.isHighContrastModeEnabled,
                forcedColors: aP.Ay.useForcedColors,
                underlineLinks: aP.Ay.alwaysShowLinkDecorations,
            })),
            c = my.hH.useSetting(),
            f = (0, d.bG)([uK.A], () => uK.A.hidePersonalInformation),
            m = (0, ge.C)(),
            h = (0, d.bG)(
                [mj.A, tD.A],
                () =>
                    tD.A.isBuilderPreviewMobile() &&
                    mj.A.getFrame(t)?.applicationId === tD.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = s.useRef(!1),
            p = s.useRef(!1),
            x = s.useRef(null),
            v = s.useCallback(() => {
                let l = (0, mw.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let s = {
                    revision: ++gn,
                    baseTheme: n,
                    customTheme: (0, h6.Lq)(),
                    uiDensity: m,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: u,
                    underlineLinks: o,
                    formFactor: h,
                    hidePersonalInformation: f,
                };
                (0, mu.W)(l, "set-env", s, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, u, i, h, t, f, a, c, e, r, m, o]),
            b = s.useRef(v);
        s.useLayoutEffect(() => {
            b.current = v;
        });
        let j = s.useCallback(() => {
            g.current ||
                ((g.current = !0),
                queueMicrotask(() => {
                    ((g.current = !1), p.current || b.current());
                }));
        }, []);
        (s.useEffect(
            () => (
                (p.current = !1),
                () => {
                    p.current = !0;
                }
            ),
            [],
        ),
            s.useEffect(() => {
                j();
            }, [l, j]),
            s.useLayoutEffect(() => {
                (v(), j());
            }, [j, v]),
            s.useLayoutEffect(() => {
                let n = (0, mw.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            s.useEffect(() => {
                function n(n) {
                    n.target === (0, mw.n5)(e, t) && ((x.current = null), j());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, j]),
            s.useEffect(() => {
                let e = new MutationObserver(j);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [j]));
    })(j, k),
        s.useEffect(() => {
            if (null != t) return (0, h1.Ng)(t, () => (0, mw.n5)(j, k));
        }, [t, j, k]));
    let A = s.useCallback(() => (0, mw.ow)(j, k), [j, k]),
        S = s.useCallback(() => (v ? (0, mw.ow)(j, k) : j), [v, j, k]),
        C = null == f ? null : (0, a.jsx)("div", { className: go.Fr, children: f });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: c()(go.Mh, u),
                children: [
                    o,
                    (0, a.jsxs)("div", {
                        className: go.dw,
                        children: [
                            m ? C : null,
                            (0, a.jsxs)("div", {
                                className: c()(go.Ji, { [go.g3]: m }),
                                "data-conjure-full-bleed-canvas": m ? "" : void 0,
                                children: [
                                    (0, a.jsx)("div", { className: go.qj }),
                                    (0, a.jsx)("div", { className: go.p0 }),
                                    m ? null : C,
                                    (0, a.jsxs)("div", {
                                        className: go.jN,
                                        children: [
                                            b
                                                ? null
                                                : (0, a.jsx)(hQ, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: S,
                                                      frameId: k,
                                                  }),
                                            (0, a.jsx)("div", {
                                                ref: y,
                                                id: h,
                                                role: null == h ? void 0 : "tabpanel",
                                                "aria-labelledby": g,
                                                className: go.fm,
                                                children: p,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            x,
            b
                ? null
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(mm, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, a.jsx)(nM, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function gd(e) {
    var t, n;
    let l,
        r,
        {
            projectId: i,
            designFeedbackToggleRef: u,
            applicationId: o,
            previewApplicationId: f,
            surface: m,
            frameLaunchParams: h,
            backgroundPreviewSurfaces: g,
            header: p,
            controlBar: x,
            solidToolbar: v = !1,
            previewPanelId: b,
            previewPanelLabelledBy: j,
            chatOpen: y,
            onCloseChat: w,
            onRestoreVersion: k,
            onImportProject: A,
            debugOpen: S = !1,
            onCloseDebug: C,
            restoreState: I,
            previewReady: N,
            previewGate: E,
            availability: _,
            activeMode: M,
            widgetApplicationId: P,
            overlayWidgetSize: R,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, h0.k)(i, P);
    let D = m.type === e0.U.MAIN || (0, ti.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, d.cf)([tD.A], () => ({
            mobile: tD.A.isBuilderPreviewMobile(),
            landscape: tD.A.isBuilderPreviewLandscape(),
        }));
        s.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gl.aX.LANDSCAPE : gl.aX.PORTRAIT), (gr = e));
                else {
                    if (gr !== e) return;
                    ((l = gl.aX.UNHANDLED), (gr = null));
                }
                ce.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(D ? o : null);
    let $ = s.useRef(null),
        [O, q] = s.useState(0);
    s.useEffect(() => {
        if (null == i) return;
        (0, nR.T)(i);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nR.T)(i);
        }, 3e3);
        return () => clearInterval(e);
    }, [i]);
    let F = (0, eQ.yf)(_, M),
        G = null != o && (0, ti.Q5)(m);
    ((t = G ? o : null),
        (n = G && F ? (0, t$.VA)(o, m) : null),
        (l = s.useRef(n)),
        s.useEffect(() => {
            l.current = n;
        }),
        s.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, ti.Mm)(t)) e.id !== l.current && (0, tt.r)(e.id);
                };
        }, [t]),
        (r = s.useRef(0)),
        s.useLayoutEffect(() => {
            D && ((r.current = ++mE), (0, eK.HV)(o));
        }, [o, D]),
        s.useEffect(() => {
            if (!D) return;
            let e = r.current;
            return () => {
                e === mE && (0, eK.HV)(null);
            };
        }, [o, D]),
        s.useEffect(() => {
            if (null != i)
                return (
                    h4 ||
                        ((h4 = !0),
                        rY.A.addChangeListener(h7),
                        e5.Ay.addChangeListener(h7),
                        mj.A.addChangeListener(h7),
                        tD.A.addChangeListener(h7),
                        eW.A.addChangeListener(h7),
                        (0, eR.W3)(h7),
                        h7()),
                    (0, eN.y5)(i)
                );
        }, [i]),
        s.useLayoutEffect(() => {
            let e = $.current;
            if (null == e) return;
            function t() {
                null != e && q(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let U = Math.max(450, O - 320),
        B = (0, tV.P)({ maxWidth: U, minWidth: 450 }),
        z = y || D;
    return (0, a.jsx)("div", {
        className: go.cL,
        children: (0, a.jsx)("div", {
            ref: $,
            className: go.LB,
            children: (0, a.jsx)(gc, {
                projectId: i,
                designFeedbackToggleRef: u,
                applicationId: o,
                previewApplicationId: f,
                surface: m,
                header: p,
                controlBar: x,
                solidToolbar: v,
                previewPanelId: b,
                previewPanelLabelledBy: j,
                showsFrame: F,
                paused: T,
                mainClassName: null == p ? void 0 : c()(go.ez, { [go.zt]: y }),
                content: (0, a.jsx)(hU, {
                    applicationId: o,
                    previewApplicationId: f,
                    surface: m,
                    frameLaunchParams: h,
                    backgroundPreviewSurfaces: g,
                    previewReady: N,
                    previewGate: E,
                    availability: _,
                    activeMode: M,
                    widgetApplicationId: P,
                    overlayWidgetSize: R,
                    projectId: i,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, a.jsx)(mN, { projectId: i, applicationId: o, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != i && z
                        ? (0, a.jsx)("div", {
                              className: y ? c()(go.v7, { [go.z4]: B, [go.iu]: B && null != x }) : go.LL,
                              children: (0, a.jsx)(tW.A, {
                                  sidebarType: tW.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, a.jsx)("div", {
                                      className: go.cO,
                                      children: S
                                          ? (0, a.jsx)(ml, { projectId: i, onClose: C ?? (() => {}) }, i)
                                          : (0, a.jsxs)(a.Fragment, {
                                                children: [
                                                    (0, a.jsx)(mb.Ay, { projectId: i }),
                                                    (0, a.jsx)(gf, { projectId: i, onClose: w }),
                                                    (0, a.jsx)("div", {
                                                        className: go.cb,
                                                        children: (0, a.jsx)(
                                                            dO,
                                                            {
                                                                projectId: i,
                                                                restoreState: I,
                                                                onRestoreVersion: k,
                                                                onImportProject: A,
                                                                escapeScopeRef: $,
                                                                visible: y,
                                                            },
                                                            i,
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
function gf(e) {
    let { projectId: t, onClose: n } = e,
        l = eo.intl.string(eu.default.vLoFRs),
        r = eo.intl.string(eu.default.JD6Oit);
    return (0, a.jsx)(tH.Ay, {
        "aria-label": l,
        toolbar: (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(dF, { projectId: t }),
                (0, a.jsx)(gu, { projectId: t }),
                (0, a.jsx)(tH.Ay.Icon, { icon: tK.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, a.jsx)(tH.Ay.Title, { children: l }),
    });
}
var gm = n(473935),
    gh = n(785389),
    gg = n(889558),
    gp = n(860402);
let gx = new Set();
var gv = n(530165),
    gb = n(127139),
    gj = n(167483),
    gy = n(256616),
    gw = n(719588),
    gk = n(273569);
function gA(e) {
    (0, f.P0)({ text: e, variant: "critical" });
}
function gS(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: i,
            onHistory: u,
            onConnectTool: o,
            onToggleDebug: c,
            debugOpen: f,
            onRemix: m,
            onCloseMenu: h,
        } = e,
        g = (0, gw.A)(t, n),
        p = (0, sQ.CU)(t),
        x = (0, sQ.nO)(t),
        v = (0, gv.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = s.useState(gx),
                r = s.useRef(gx),
                i = s.useCallback((e) => {
                    ((r.current = (0, gh.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: s.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, gh.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, gp.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gg.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gh.rq)(l.error)
                                              ? eo.intl.string(eu.default["jCQ/1B"])
                                              : eo.intl.string(eu.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gA),
        y = (0, d.bG)([rX.A], () => rX.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eo.intl.string(eu.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eo.intl.formatToPlainString(eu.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eo.intl.formatToPlainString(eu.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: s.useMemo(() => (0, gh.Xl)(y), [y]), connectPending: b }),
        k = s.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, a.jsxs)(to.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, a.jsx)(tc.rX, {
                      children: (0, a.jsx)(tc.Dr, { id: "remix", label: eo.intl.string(eu.default.SKQZHi), action: m }),
                  })
                : null,
            (0, a.jsxs)(tc.rX, {
                children: [
                    r
                        ? (0, a.jsx)(tc.Dr, {
                              id: "move",
                              label: eo.intl.string(eu.default.J9OF2X),
                              action: () => (0, gk.A)(t, l),
                          })
                        : null,
                    (0, a.jsx)(tc.Dr, { id: "export", label: eo.intl.string(eu.default.WsEEP7), action: i }),
                    (0, a.jsx)(tc.Dr, { id: "history", label: eo.intl.string(eu.default["3hIVou"]), action: u }),
                ],
            }),
            c_.p5 || null != c
                ? (0, a.jsxs)(tc.rX, {
                      children: [
                          c_.p5
                              ? (0, a.jsx)(tc.Dr, {
                                    id: "copy-link",
                                    label: eo.intl.string(eo.t.WqhZss),
                                    icon: rc.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rc.LinkIcon },
                                    action: () => (0, gb.V)(l, t),
                                })
                              : null,
                          c_.p5
                              ? (0, a.jsx)(tc.Dr, {
                                    id: "copy-project-id",
                                    label: eo.intl.string(eu.default["nm/zuU"]),
                                    icon: gm.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gm.IdIcon },
                                    action: () => (0, gb.o)(t),
                                })
                              : null,
                          null != c
                              ? (0, a.jsx)(tc.sL, {
                                    id: "debug",
                                    label: eo.intl.string(eu.default.Mt5k9d),
                                    leftIcon: cE.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cE.BugIcon },
                                    checked: f,
                                    action: c,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, a.jsxs)(tc.rX, {
                      children: [
                          null != o
                              ? (0, a.jsx)(tc.Dr, {
                                    id: "connect-tool",
                                    label: eo.intl.string(eu.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, a.jsx)(
                                  tc.Dr,
                                  {
                                      id: e.id,
                                      label: e.label,
                                      disabled: e.disabled,
                                      dontCloseOnAction: !0,
                                      action: () => {
                                          let t = null == e.connectionType ? null : k.get(e.connectionType);
                                          null != t && j(t);
                                      },
                                  },
                                  e.id,
                              ),
                          ),
                      ],
                  })
                : null,
            r
                ? (0, a.jsxs)(tc.rX, {
                      children: [
                          p
                              ? (0, a.jsx)(tc.Dr, {
                                    id: "unpublish",
                                    label: eo.intl.string(eu.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gy.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, a.jsx)(tc.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eo.intl.string(eu.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gy.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, a.jsx)(tc.Dr, {
                              id: "delete",
                              label: eo.intl.string(eo.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, a.jsx)(tc.rX, {
                      children: (0, a.jsx)(tc.Dr, {
                          id: "unpublish-from-server",
                          label: eo.intl.string(eu.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e5.Ay.getProject(t);
                              null != e && (0, gj.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gC(e) {
    let t = s.useRef(null),
        n = eo.intl.string(eo.t["UKOtz+"]);
    return (0, a.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gS, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)(j.A.Icon, {
                ref: t,
                icon: aQ.MoreHorizontalIcon,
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
var gI = n(663417),
    gN = n(31300),
    gE = n(646270),
    g_ = n(831453),
    gM = n(358618),
    gP = n(70688),
    gR = n(80291),
    gT = n(64656),
    gL = n(100663),
    gD = n(152916),
    g$ = n(65051),
    gO = n(51906),
    gq = n(851767),
    gF = n(555755),
    gG = n(150981),
    gU = n(113494),
    gB = n(86147),
    gz = n(729475),
    gK = n(12470),
    gW = n(811893),
    gH = n(387758),
    gV = n(715482),
    gX = n(429582),
    gY = n(475815);
function gZ(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: i,
            fullscreenFrame: s,
            onTogglePopout: u,
            poppedOut: o,
            onCloseMenu: c,
        } = e,
        f = (function (e, t) {
            let n = (0, hK.cR)(e?.id ?? null),
                l = (0, eR.Zv)(t),
                r = (0, d.bG)(
                    [h_.A, mj.A],
                    () => null != e && h_.A.getWindowOpen(lv.MLl.ACTIVITY_POPOUT) && mj.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, t$.x1)(e) || r || l) return null;
            let i = (0, hK.fl)(e.id);
            return null != i && (0, gY.Ub)(i) ? { active: n, toggle: () => (0, hK.U8)(e.id) } : null;
        })(s, t),
        m = n ? m_.PlayIcon : gU.PauseIcon,
        h = f?.active === !0 ? gB.FullscreenExitIcon : gz.FullscreenEnterIcon,
        g = o ? gK.WindowReturnIcon : gW.WindowLaunchIcon,
        p = eo.intl.string(eu.default.WjdaFw),
        x = (0, h1.UJ)(t),
        v = null != x ? (0, gX.FO)(x) : null;
    return (0, a.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, a.jsxs)(tc.rX, {
            children: [
                (0, a.jsx)(tc.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: eo.intl.string(n ? eu.default.ZKd2Cw : eu.default.VHxerm),
                    subtext: i ? p : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != f
                    ? (0, a.jsx)(tc.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: eo.intl.string(f.active ? eo.t.Z7MyNB : eo.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, a.jsx)(tc.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: eo.intl.string(o ? eo.t["NKV/MO"] : eo.t["3Zypbv"]),
                          subtext: i && !o ? p : void 0,
                          disabled: i && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, a.jsx)(tc.Dr, {
                          id: "open-devtools",
                          icon: gH.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gH.AngleBracketsIcon },
                          label: eo.intl.string(eu.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gJ(e) {
    let t = s.useRef(null),
        n = eo.intl.string(eo.t["UKOtz+"]);
    return (0, a.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gZ, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: s } = r;
            return (0, a.jsx)(tH.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? lR.ChevronSmallDownIcon : gV.ChevronLargeDownIcon,
                tooltip: s ? null : n,
                "aria-label": n,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
                onClick: i,
            });
        },
    });
}
var gQ = n(705609);
function g0(e) {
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
function g1(e) {
    if ("app_channel" === e.type) return void (0, o5.pX)(lv.BVt.CHANNEL(e.guildId, e.channelId));
    let t = y.default.getCurrentUser()?.id;
    null != t && (0, gL.openUserProfileModal)({ userId: t, appContext: lv.BRT.APP });
}
function g2(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(tH.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function g3(e) {
    var t;
    let n,
        l,
        r,
        i,
        u,
        o,
        m,
        h,
        g,
        p,
        x,
        b,
        j,
        w,
        k,
        A,
        {
            project: S,
            toolbar: C,
            activeMode: I,
            activeTarget: N,
            onCloseApp: E,
            onAdd: _,
            widgetRefreshApplicationId: M,
            previewPaused: P,
            onTogglePreviewPaused: R,
            onTogglePopout: T,
            poppedOut: L,
            agentDrivingPreview: D,
            previewControlsBlocked: $,
            blockedPreviewControlLabel: O,
            previewPanelId: q,
            editToggle: F,
            solid: G = !1,
        } = e,
        {
            previewTargetOptions: U,
            handleSelectPreviewTarget: B,
            previewFrame: z,
            refreshFrame: K,
            isRefreshing: W,
            handleRefresh: H,
            mobilePreview: V,
            mobilePreviewLabel: X,
            handleToggleMobilePreview: Y,
            landscapePreview: Z,
            rotatePreviewLabel: J,
            handleRotatePreview: Q,
        } = C,
        ee = "frame" === I,
        et = (0, gT.A)(z?.id),
        { pending: en, refresh: er } = (0, gR.A)(M),
        ei = el(S.id) && !P,
        ea =
            ((n = (0, tq.A)(S)),
            (l = (0, sV.fL)(S)),
            (r = S?.application_id ?? null),
            (i = S?.id ?? null),
            (o = null != (u = N?.mode === "frame" && N.surface === e0.U.APP_CHANNEL ? N : null)),
            (m = u?.view?.id ?? null),
            (h = u?.appChannel ?? null),
            (g = (0, d.bG)(
                [lh.A, o2.A, y.default, lg.A, tO.A],
                () => {
                    if (!n || !o || null == l || null == r || null == i) return null;
                    let e = tO.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lh.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lv.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    o2.A.can(lv.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lm.m1)(e, y.default, lg.A) === (0, g$.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, g$.A)(h);
                        return t.find((t) => (0, lm.m1)(t, y.default, lg.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, o, l, r, i, m, h],
            )),
            n
                ? N?.mode === "widget"
                    ? { type: "profile" }
                    : null != l && null != g
                      ? { type: "app_channel", guildId: l, channelId: g }
                      : null
                : null),
        es =
            ((t = N?.mode === "widget"),
            (p = (0, tq.A)(S)),
            (x = (0, d.bG)([tl.default], () => tl.default.getId())),
            (b = t && ("guild" === S.install_scope || S.owner_user_id === x)),
            (j = p && S.supported_surfaces?.includes(eH.q7.PROFILE_WIDGET) === !0),
            (w = (0, d.bG)(
                [e5.Ay, tR.A],
                () =>
                    "user" === S.install_scope &&
                    (e5.Ay.getIntegrationStatus(S.id) ?? tR.A.getIntegrationStatus(S.id))
                        ?.owner_authorization_revoked === !0,
                [S.id, S.install_scope],
            )),
            (k = b && j && !w),
            s.useEffect(() => {
                k && (0, gO.yO)((0, ak.eO)(x));
            }, [k, x]),
            (A = (0, d.bG)(
                [gq.A],
                () => {
                    if (!k) return !1;
                    let e = gq.A.getUserProfile(x);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, sj.E)(e, S.application_id));
                },
                [k, x, S.application_id],
            )),
            t ? (b && !k ? "publish_first" : p && null != A ? (A ? "add" : "open") : null) : null),
        ec = (0, gF.A)(S, () => g1({ type: "profile" }), { showToast: f.P0, turnOnServerWidget: gG.A }),
        ed = ee ? (0, gD.A)(z) : null,
        ef = eo.intl.string(eu.default.B6hJQC),
        em = null;
    if ("publish_first" === es) {
        let e = eo.intl.string(eu.default.kDnsfQ);
        em = (0, a.jsx)(eh.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, a.jsx)(v.$, {
                variant: "primary",
                size: "sm",
                text: ef,
                "aria-label": `${ef}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === es
            ? (em = (0, a.jsx)(v.$, {
                  variant: "primary",
                  size: "sm",
                  text: ef,
                  loading: ec.adding,
                  disabled: ec.disabled,
                  onClick: ec.add,
              }))
            : "open" === es
              ? (em = (0, a.jsx)(v.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eo.intl.string(eu.default["+W6q0F"]),
                    onClick: () => g1({ type: "profile" }),
                }))
              : ea?.type === "app_channel" &&
                (em = (0, a.jsx)(v.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eo.intl.string(eu.default.BNaTA3),
                    onClick: () => g1(ea),
                }));
    let eg = null;
    "widget" === I
        ? null != M &&
          (eg = (0, a.jsx)(g2, {
              icon: gI.RefreshIcon,
              label: eo.intl.string(eu.default["/nOi5n"]),
              disabled: en,
              onClick: er,
          }))
        : (0, t$.x1)(K) &&
          (eg = (0, a.jsx)(g2, {
              icon: gI.RefreshIcon,
              label: eo.intl.string(eu.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ep = O(X),
        ex = O(J),
        ev =
            null != F || null != eg || ee || et
                ? (0, a.jsxs)("div", {
                      className: G ? gQ.RL : gQ.Io,
                      children: [
                          F,
                          ee
                              ? (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(g2, {
                                            icon: V ? gN.ScreenIcon : gE.MobilePhoneIcon,
                                            label: ep,
                                            disabled: $,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, a.jsx)(tH.Ay.Icon, {
                                                  icon: g_.RotateIcon,
                                                  tooltip: ex,
                                                  "aria-label": ex,
                                                  role: "switch",
                                                  "aria-checked": Z,
                                                  selected: Z,
                                                  disabled: $,
                                                  onClick: Q,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eg,
                          null != ed
                              ? (0, a.jsx)(g2, {
                                    icon: ed.muted ? gM.VoiceXIcon : tg.VoiceNormalIcon,
                                    label: ed.label,
                                    onClick: ed.toggle,
                                })
                              : null,
                          et
                              ? (0, a.jsx)(g2, {
                                    icon: gP.DoorExitIcon,
                                    label: eo.intl.string(eu.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, a.jsx)(gJ, {
                                    projectId: S.id,
                                    previewPaused: P,
                                    pauseDisabled: !P && D,
                                    onTogglePreviewPaused: R,
                                    drawing: ei,
                                    fullscreenFrame: P ? null : z,
                                    onTogglePopout: T,
                                    poppedOut: L,
                                    smallChevron: G,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, a.jsxs)("div", {
        className: c()(gQ.M0, { [gQ.fR]: G }),
        onFocus: G ? g0 : void 0,
        children: [
            (0, a.jsx)(t_, {
                targets: U,
                activeTarget: N,
                projectName: S.name,
                onSelect: B,
                onAdd: _,
                panelId: q,
                solid: G,
            }),
            (0, a.jsxs)("div", { className: gQ.o1, children: [G ? null : em, ev, G ? em : null] }),
        ],
    });
}
var g5 = n(962998),
    g4 = n(278416),
    g7 = n(456106),
    g8 = n(995273),
    g6 = n(580342),
    g9 = n(134431),
    pe = n(118512),
    pt = n(78921),
    pn = n(98329);
let pl = {
        ...pt.P,
        name: g4.TagIcon,
        description: dk.CircleInformationIcon,
        icon: uC.ImageIcon,
        cover: g7.ImageTextIcon,
        permission: sa.ShieldIcon,
    },
    pr = [
        { group: "added", label: () => eo.intl.string(eu.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eo.intl.string(eu.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eo.intl.string(eu.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eo.intl.string(eu.default.TK2mQq), color: "text-feedback-warning" },
    ];
function pi(e) {
    let { change: t } = e,
        n = pl[t.icon];
    if ("cant_add" === t.group)
        return (0, a.jsxs)("li", {
            className: pn.ml,
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pn.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: pn.xZ,
                    children: (0, a.jsx)(x.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, a.jsx)("div", {
                          className: pn.qn,
                          children: (0, a.jsx)(x.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: t.detail,
                          }),
                      })
                    : null,
            ],
        });
    let l = "removed" === t.group && "app_channel" === t.icon;
    return (0, a.jsxs)("li", {
        className: pn.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pn.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: l ? pn.Ep : pn.xZ,
                children: (0, a.jsx)(x.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, a.jsx)("div", {
                      className: pn.qn,
                      children: (0, a.jsx)(x.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function pa(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        i = (0, e7.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: c,
            pendingBotPermissions: d,
            viewPlacement: m,
            appChannelsLimitCaption: h,
            removedAppChannelIds: g,
        } = (0, g9._k)(l),
        b = o.length > 0 || c,
        j = u.length > 0,
        y = o.length > 0 || u.some((e) => "cant_add" !== e.group),
        w = y || (i?.state !== "up_to_date" && i?.state !== "auto_synced"),
        k = s.useId(),
        A = `${k}-summary`,
        S = s.useRef(null);
    ((0, g6.A)(l),
        s.useEffect(() => {
            S.current?.focus({ preventScroll: !0 });
        }, []));
    let C = i?.status?.publishedAt,
        I = null == C ? 0 / 0 : Date.parse(C);
    return (0, a.jsxs)("div", {
        ref: S,
        className: pn.SW,
        role: "dialog",
        "aria-labelledby": k,
        tabIndex: -1,
        children: [
            (0, a.jsxs)("div", {
                className: pn.Qs,
                children: [
                    (0, a.jsxs)("div", {
                        className: pn.wx,
                        children: [
                            (0, a.jsx)(p.D, {
                                id: k,
                                variant: "heading-md/semibold",
                                children: eo.intl.string(eu.default.XhR1Pu),
                            }),
                            (0, a.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eo.intl.string(y ? eu.default.VkrhaO : eu.default.zujdWF),
                            }),
                        ],
                    }),
                    b || j
                        ? (0, a.jsxs)("div", {
                              className: pn.TN,
                              children: [
                                  b
                                      ? (0, a.jsxs)("section", {
                                            className: pn.Os,
                                            "aria-labelledby": A,
                                            children: [
                                                (0, a.jsx)(x.E, {
                                                    id: A,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eo.intl.string(eu.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, a.jsx)("ul", {
                                                          className: pn.QW,
                                                          children: o.map((e, t) =>
                                                              (0, a.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: pn.lW,
                                                                      children: [
                                                                          (0, a.jsx)("span", {
                                                                              className: pn.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, a.jsx)("div", {
                                                                              className: pn.g5,
                                                                              children: (0, a.jsx)(x.E, {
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
                                                    : (0, a.jsx)("div", {
                                                          className: pn.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, a.jsx)(x.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eo.intl.string(eu.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  pr.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${k}-${t}`;
                                      return (0, a.jsxs)(
                                          "section",
                                          {
                                              className: pn.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, a.jsx)(x.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, a.jsx)("ul", {
                                                      className: pn.Ge,
                                                      children: r.map((e) => (0, a.jsx)(pi, { change: e }, e.key)),
                                                  }),
                                                  "cant_add" === t && null != h
                                                      ? (0, a.jsx)(x.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-feedback-warning",
                                                            children: h,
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
                ],
            }),
            (0, a.jsxs)("div", {
                className: pn.qr,
                children: [
                    (0, a.jsx)("div", {
                        className: pn.Ub,
                        children: Number.isNaN(I)
                            ? null
                            : (0, a.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: eo.intl.formatToPlainString(eu.default.NuKw7I, { time: (0, g8.jb)(I) }),
                              }),
                    }),
                    (0, a.jsx)(v.$, {
                        variant: w ? "primary" : "secondary",
                        text: eo.intl.string(eu.default["120EFN"]),
                        disabled: null == i || i.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: i, entryPoint: a } = e;
                                    (0, pe.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tP.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, f.P0)({
                                                    text: eo.intl.string(eu.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, e7.FZ)(
                                            r,
                                            a,
                                            i,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, pe.zv)(r, !1);
                                    }
                                })(t, d, m, g));
                        },
                    }),
                ],
            }),
        ],
    });
}
function ps(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, pe.d8)(t),
        i = s.useCallback(() => {
            ((0, pe.GC)(), n.current?.focus());
        }, [n]);
    return (0, a.jsx)(td.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? i()
                : ((0, tY.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, pe.GC)();
        },
        renderPopout: () => (null == r ? null : (0, a.jsx)(pa, { request: r, onClose: i })),
        children: () => l(null != r),
    });
}
var pu = n(323140);
function po() {
    return (0, a.jsx)(nK.y, { type: nK.t.SPINNING_CIRCLE_SIMPLE, className: pu.Hv, itemClassName: pu.C5 });
}
function pc(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: i, variant: u, text: o, hint: c } = n,
        d = (0, s$.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, g9._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, pe.sB)(t.id),
        h = (0, pe.ZJ)(t.id),
        g = (0, gv.UC)(t.id),
        p = s.useRef(null),
        x = m || "publishing" === i,
        b = c ?? ("up_to_date" === i ? eo.intl.string(eu.default.fkonYz) : null);
    return null != r && ("guild" === t.install_scope || "secondary" !== f || x || h)
        ? (0, a.jsx)("div", {
              className: pu.As,
              onMouseDown:
                  r.disabled || x
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, g5.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, cJ.jA)(e, () =>
                                (0, a.jsx)(to.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eo.intl.string(eo.t.ogxXGq),
                                    onClose: cJ.Z_,
                                    onSelect: cJ.Z_,
                                    children: (0, a.jsx)(tc.Dr, {
                                        id: "unpublish-from-server",
                                        label: eo.intl.string(eu.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gj.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, a.jsx)(ps, {
                  projectId: t.id,
                  buttonRef: p,
                  children: (e) =>
                      (0, a.jsx)(eh.m, {
                          text: e ? null : b,
                          targetElementRef: p,
                          children: (0, a.jsx)(v.$, {
                              buttonRef: p,
                              size: "sm",
                              variant: x ? "primary" : f,
                              icon: x ? po : void 0,
                              text:
                                  m && "publishing" !== i
                                      ? eo.intl.string(eu.default.Rhx0rn)
                                      : "secondary" === u
                                        ? eo.intl.string(eu.default["120EFN"])
                                        : o,
                              "aria-expanded": !!e || void 0,
                              "aria-busy": !!x || void 0,
                              "aria-disabled": !!x || void 0,
                              onClick: x ? void 0 : () => d("header"),
                          }),
                      }),
              }),
          })
        : null;
}
var pd = n(845079),
    pf = n(631417);
function pm(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: s = !1 } = e,
        u = eo.intl.string(eu.default.FzfmQ8);
    return (0, a.jsx)(j.A, {
        hideSearch: !0,
        toolbar: n,
        className: pf.wx,
        "aria-label": t,
        children: (0, a.jsxs)("div", {
            className: pf.QF,
            children: [
                null == r
                    ? (0, a.jsx)(s8.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nr.A.colors.ICON_STRONG,
                          className: pf.Kk,
                      })
                    : null,
                null != l
                    ? (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)(j.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, a.jsx)(j.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r && null != i
                    ? (0, a.jsx)(eh.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, a.jsx)(eg.D, {
                              className: pf.FF,
                              onClick: i,
                              "aria-label": u,
                              children: (0, a.jsx)(pd.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, a.jsx)(j.A.Title, { className: pf.Qw, wrapperClassName: pf.DD, children: t }),
                s
                    ? (0, a.jsxs)(x.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: pf.qY,
                          children: [
                              (0, a.jsx)(l_.PencilIcon, {
                                  size: "xxs",
                                  color: nr.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eo.intl.string(eu.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var ph = n(606128);
function pg(e) {
    let t,
        l,
        r,
        { project: i, projectsLoaded: u, onBack: o, guildId: k } = e,
        A = s.useContext(eU.A),
        [S] = s.useState(() => (null != A ? ez.A.getProjectView(A) : null)),
        [C, I] = s.useState(S?.chatOpen ?? !0),
        [N, M] = s.useState(S?.debugOpen ?? !1);
    s.useEffect(() => {
        null != A && (0, eB.g7)(A, { chatOpen: C, debugOpen: N });
    }, [A, C, N]);
    let R = s.useCallback(
            (e) => {
                null != A && (0, eB.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        T = (0, eP.Qy)(),
        L = (0, eT.f)("ConjureSelectedProjectScreen"),
        D = s.useCallback(() => I(!0), []),
        $ = s.useCallback(() => {
            (M(!1), I(!0));
        }, []),
        { restoreState: O, handleRestoreVersion: q } = (function (e, t) {
            let [n, l] = s.useState(null),
                r = e?.id ?? null,
                i = s.useRef(r),
                a = s.useRef(!0),
                u = s.useRef(!1);
            return (
                (i.current = r),
                s.useEffect(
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
                    handleRestoreVersion: s.useCallback(
                        function (n) {
                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (null == e || u.current) return;
                            let o = e.id;
                            function c() {
                                return a.current && i.current === o;
                            }
                            ((u.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eq.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (s &&
                                                    c() &&
                                                    (0, f.P0)({
                                                        text: eo.intl.formatToPlainString(eu.default.Z4n6LX, {
                                                            title: (0, eO.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eF.c)(o, r);
                                                null != e && (0, f.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, f.P0)({
                                                    text: eo.intl.string(eu.default["PSdo+w"]),
                                                    variant: "critical",
                                                }));
                                        },
                                    )
                                    .finally(() => {
                                        c() && (u.current = !1);
                                    }));
                        },
                        [e, t],
                    ),
                }
            );
        })(i, $),
        F = i?.id ?? null,
        G = (0, eG.bP)(),
        U = G?.blocking === !0 && G.projectId === F,
        {
            integrationStatus: B,
            isPreviewApplicationLoading: z,
            checkingIntegration: K,
            previewReady: Y,
            hasFrame: Z,
        } = (function (e) {
            let [t, n] = s.useState(null),
                l = e?.id ?? null,
                r = s.useRef(l),
                i = s.useRef(null);
            r.current = l;
            let a = (0, d.bG)(
                    [e5.Ay, tR.A],
                    () => (null == l ? null : (e5.Ay.getIntegrationStatus(l) ?? tR.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, te.YY)(u ?? void 0),
                c = null != l && t !== l,
                f = a?.preview_ready === !0,
                m = a?.has_activity === !0,
                h = a?.bot_permissions_changed === !0,
                g = (0, eQ.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: f,
                    integrationInstalled: a?.integration_installed ?? null,
                    botPermissionsChanged: h,
                });
            s.useEffect(() => {
                g &&
                    !c &&
                    null != u &&
                    (async function (e) {
                        try {
                            await (0, te.TA)(e);
                        } catch {}
                    })(u);
            }, [h, c, g, u]);
            let p = s.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tP.CG)(l)?.catch(() => (0, tP.U1)(l, e.signal)) ?? (0, tP.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || i.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                s.useEffect(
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
                    isPreviewApplicationLoading: o,
                    checkingIntegration: c,
                    previewReady: f,
                    hasFrame: m,
                }
            );
        })(i),
        et =
            (0, d.bG)([tO.A], () => (null == F ? void 0 : tO.A.getPublishStatus(F)?.previewAppChannels), [F]) ??
            B?.preview_app_channels,
        en = (0, d.bG)([tO.A], () => (null == F ? void 0 : tO.A.getPublishStatus(F)?.views?.views), [F]),
        ef = (0, d.bG)([tO.A], () => (null == F ? null : (tO.A.getPublishStatus(F)?.publishState ?? null)), [F]),
        em = (0, d.bG)(
            [eN.Ay],
            () => {
                if (null == F) return !1;
                let e = eN.Ay.getConnState(F);
                return "failed" === e || "closed" === e;
            },
            [F],
        ),
        eh = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id),
        eg = (0, d.bG)([eN.Ay], () => null != F && eN.Ay.isAccessRefused(F, eh), [F, eh]),
        {
            availability: ep,
            activeMode: ex,
            setMode: ev,
            frameSurface: eb,
            frameSurfaceOptions: ej,
            setFrameSurface: ey,
            appChannel: ew,
            setAppChannel: ek,
            view: eA,
            setView: eC,
            frameLaunchParams: eI,
            widgetApplicationId: eE,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: i,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: o = !1,
                    supportsOverlay: c = !1,
                    previewAppChannels: f = ta,
                    previewViews: m = ts,
                    initialSelection: h,
                    onSelectionChange: g,
                } = e,
                [p, x] = s.useState(h?.mode ?? null),
                [v, b] = s.useState(h?.frameSurface ?? null),
                [j, y] = s.useState(h?.appChannel ?? null),
                [w, k] = s.useState(h?.view ?? null),
                [A, S] = s.useState(t);
            A !== t && (S(t), null != A && (x(null), b(null), y(null), k(null)));
            let C = s.useRef(g);
            (s.useLayoutEffect(() => {
                C.current = g;
            }),
                s.useEffect(() => {
                    C.current?.({ mode: p, frameSurface: v, appChannel: j, view: w });
                }, [p, v, j, w]));
            let I = null != n && n === t ? n : null,
                N = (0, d.bG)([tl.default], () => tl.default.getId()),
                { applicationWidgetConfig: E } = (0, e9.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, eQ.yZ)({
                    widgetTop: _?.[e6.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[e6.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[e6.m.MINI_PROFILE] != null,
                }),
                P = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, te.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: D } = (0, te.YY)(t ?? void 0),
                $ = l || (0, tn.X)(L),
                O = null != t && D && null == L,
                q = (0, eQ.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eQ.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: u,
                }),
                U = s.useMemo(() => (0, tr.ku)(r, m), [r, m]),
                {
                    frameSurface: B,
                    view: z,
                    appChannel: K,
                } = (0, tr.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = z?.id ?? K,
                H = s.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                s.useEffect(() => {
                    null != t && (0, ti.sY)(t, B, W);
                }, [t, B, W]),
                s.useEffect(() => {
                    if (null == t) return;
                    let e = F
                            ? m.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : f.length > 1
                              ? f
                              : [],
                        n = U.map(tr.BR),
                        l = !F && (0 === e.length || U.includes(e0.U.MAIN));
                    for (let r of (0, ti.Mm)(t)) {
                        let t = (0, ti._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e0.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tt.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, eQ.Qs)(p, G),
                    setMode: x,
                    frameSurface: B,
                    frameSurfaceOptions: U,
                    setFrameSurface: b,
                    appChannel: K,
                    setAppChannel: y,
                    view: z,
                    setView: k,
                    frameLaunchParams: H,
                    widgetApplicationId: I,
                }
            );
        })({
            applicationId: i?.preview_application_id ?? null,
            previewApplicationId: i?.preview_application_id ?? null,
            declaredActivity: Z,
            previewSupportedSurfaces: i?.preview_supported_surfaces,
            installScope: i?.install_scope ?? null,
            ownerAuthorizationRevoked: B?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: B?.test_app_authorization_missing === !0,
            supportsOverlay: i?.preview_supported_surfaces?.includes(eH.q7.OVERLAY) === !0,
            previewAppChannels: et,
            previewViews: en,
            initialSelection: S?.previewSelection,
            onSelectionChange: R,
        }),
        e_ = eZ(i);
    ((0, eJ.x)(F, (e) => {
        ep.modes.includes(e) && ev(e);
    }),
        eM(F, () => {
            (I(!0), M(!0));
        }));
    let eV = ep.modes.includes("frame"),
        eX = (0, d.bG)([eW.A], () => eW.A.isPaused(F), [F]),
        eY = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: a,
                    previewViews: u,
                    frameLaunchParams: o,
                    setMode: c,
                    setFrameSurface: f,
                    setAppChannel: m,
                    setView: h,
                } = e,
                g = s.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return e.flatMap((e) =>
                                "frame" === e && l.length > 0
                                    ? l.map((t) => ({
                                          mode: e,
                                          surface: e0.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === e0.U.APP_CHANNEL && n.length > 1
                                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                                : [{ mode: e, surface: t }],
                                        )
                                      : [{ mode: e }],
                            );
                        })(n, i, a, u),
                    [n, i, a, u],
                ),
                p = s.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (f(e.surface), null != e.appChannel && m?.(e.appChannel), null != e.view && h?.(e.view.id)),
                            c(e.mode));
                    },
                    [m, f, c, h],
                ),
                x = (0, d.bG)([tD.A], () => tD.A.isBuilderPreviewMobile()),
                v = eo.intl.string(x ? eu.default.tKGF0Q : eu.default.peqEOY),
                b = s.useCallback(() => (0, eK.GG)(!x), [x]),
                j = (0, d.bG)([tD.A], () => tD.A.isBuilderPreviewLandscape()),
                y = eo.intl.string(j ? eu.default.tunI2l : eu.default.DoNdjA),
                w = s.useCallback(() => (0, eK.Lw)(!j), [j]),
                k = (0, ti.jS)(t),
                A = o?.customId,
                S = s.useMemo(() => (0, ti.Op)(k, r, A), [k, r, A]),
                C = s.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, ti.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tL.A)(t?.preview_application_id ?? null, S),
                N = (0, tL.A)(t?.preview_application_id ?? null, t$.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, t$.x1)(E) && E.data.proxyTicketRefreshing,
                M = s.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, ti.Mm)(E.applicationId))
                            (0, t$.x1)(e) && !e.data.proxyTicketRefreshing && tT.A.refreshProxyTicket(e.id);
                }, [l, E, _]);
            return {
                previewTargetOptions: g,
                handleSelectPreviewTarget: p,
                mobilePreview: x,
                mobilePreviewLabel: v,
                handleToggleMobilePreview: b,
                landscapePreview: j,
                rotatePreviewLabel: y,
                handleRotatePreview: w,
                previewSurface: S,
                backgroundPreviewSurfaces: C,
                previewFrame: I,
                refreshFrame: E,
                isRefreshing: _,
                handleRefresh: M,
            };
        })({
            project: i,
            modes: ep.modes,
            activeMode: ex,
            frameSurface: eb,
            frameSurfaceOptions: ej,
            previewAppChannels: et,
            previewViews: en,
            frameLaunchParams: eI,
            setMode: ev,
            setFrameSurface: ey,
            setAppChannel: ek,
            setView: eC,
        }),
        { previewSurface: e1, backgroundPreviewSurfaces: e2, previewFrame: e3 } = eY,
        tu = (0, b.A)(e3),
        to = eV && !eX,
        tc = el(F),
        td = tu.isPoppedOut ? eu.default.pmkK8i : eX ? eu.default.Yet11p : null,
        tf = null != td;
    function tm(e) {
        return null == td ? e : eo.intl.formatToPlainString(td, { label: e });
    }
    let th = s.useCallback(() => I(!1), []),
        {
            designFeedbackActive: tg,
            designFeedbackToggleRef: tp,
            agentDrivingPreview: tx,
            designFeedbackLabel: tv,
            handleToggleDesignFeedback: tb,
        } = (function (e, t, n) {
            let { active: l } = P(e);
            s.useEffect(() => {
                null != e && l && !t && _(e);
            }, [e, l, t]);
            let r = s.useRef(null),
                i = (0, eR.Zv)(e),
                a = eo.intl.string(i ? eu.default.Sme0T0 : l ? eu.default.vn5Rzu : eu.default["cl/Jyl"]),
                u = s.useCallback(() => {
                    if (null != e) {
                        if (l) return void _(e);
                        (n(), E(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: a,
                handleToggleDesignFeedback: u,
            };
        })(F, to && (!tu.isPoppedOut || tc), $),
        [tj] = s.useState(() => w.isPlatformEmbedded && (0, tM.qM)());
    s.useEffect(() => {
        null != F && tc && !to && Q(F);
    }, [F, tc, to]);
    let ty = s.useCallback(() => {
            null != F &&
                ($(),
                (function (e) {
                    let t = V(e);
                    if (null != t) {
                        t.active || X(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = W.getState();
                    W.setState({ byProject: { ...n, [e]: H } });
                })(F),
                ee(F, "marker"));
        }, [F, $]),
        tw = s.useCallback(
            (e) => {
                if (null != F) {
                    $();
                    for (let t of ((ec = { projectId: F, text: e }), ed)) t();
                }
            },
            [F, $],
        ),
        tk = s.useCallback(() => {
            null != F && J(F);
        }, [F]),
        tA =
            tf && !tc
                ? tm(eo.intl.string(eu.default["XWU+XF"]))
                : eo.intl.string(tc ? eu.default.tuQ5f3 : tx ? eu.default.agwlrD : eu.default["XWU+XF"]),
        tS = tf ? tm(eo.intl.string(eu.default["cl/Jyl"])) : tv,
        tC = s.useCallback(() => {
            M((e) => !e && (I(!0), !0));
        }, []),
        tI = s.useCallback(() => M(!1), []),
        tE = s.useCallback(() => {
            null != F && (0, eK._j)(F);
        }, [F]),
        t_ = s.useCallback(() => {
            null != F && (eX ? (0, eK._j)(F) : (0, eK.di)(F, e3?.id));
        }, [F, eX, e3?.id]),
        tB = s.useCallback(() => {
            var e, t;
            (null != i && ((e = i.id), (t = e3?.id), (0, eN.Bn)(e), (0, tt.r)(t), (0, eK.rO)(e)), o());
        }, [i, e3?.id, o]),
        tK =
            ((t = (0, es.z)(i)),
            (l = s.useCallback(
                (e) => {
                    if (null == i) return;
                    let t = i.id,
                        n = (0, ea.vt)(e);
                    null != n
                        ? (0, f.P0)({ text: n, variant: "critical" })
                        : (0, er.A)({
                              title: eo.intl.formatToPlainString(eu.default["Gm+u1+"], { name: i.name }),
                              subtitle: eo.intl.string(eu.default.M7H3sJ),
                              confirmText: eo.intl.string(eu.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  D();
                                  try {
                                      await (0, ei.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, f.P0)({ text: (0, ei.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [i, D],
            )),
            { onExport: t, onImport: (r = (0, ea.yN)(l)).open, importInput: r.input }),
        tW = s.useCallback(async () => {
            null == F ||
                (await (async function (e, t) {
                    return (0, e4.Qq)(e5.Ay.getIntegrationStatus(e))
                        ? (await (0, e8.b)(e), e5.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, e7.vL)(e, t)) !== "failed";
                })(F, k)) ||
                (0, f.P0)({ text: eo.intl.string(eu.default.ThLkCA), variant: "critical" });
        }, [F, k]),
        tH = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eH._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, e4.Qq)(t),
                u = (0, d.bG)([eN.Ay], () => null != l && eN.Ay.isPreviewBotReady(l), [l]),
                [o, c] = s.useState(null);
            u && null != l && o !== l && c(l);
            let f = a && o !== l;
            return (
                s.useEffect(() => {
                    if (!f || null == l) return;
                    let e = setTimeout(() => c(l), 5e3);
                    return () => clearTimeout(e);
                }, [f, l]),
                f
            );
        })(i, B, ex)
            ? (0, eQ.aN)(ex, {
                  installScope: i?.install_scope ?? null,
                  previewReady: Y,
                  integrationInstalled: B?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: tW, loading: z }
                : K && null == B
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        tV = (0, d.bG)([e5.Ay], () => null != F && e5.Ay.isProjectDeleting(F), [F]);
    s.useEffect(() => {
        ((null == i && u) || tV) && o();
    }, [i, u, tV, o]);
    let tX = (0, tF.A)(F, k, K || z),
        { publishOptions: tY, pendingChanges: tZ } = tX,
        tJ = (0, tq.A)(i),
        tQ = s.useCallback(() => {
            null != i && (0, tG.A)(i, k);
        }, [i, k]),
        t0 = "frame" === ex && !eX && (0, t$.x1)(e3) && (tu.isPoppedOut || tu.canPopout),
        t1 = s.useCallback(() => {
            if (null != i) {
                var e;
                ((e = {
                    projectId: i.id,
                    restoreDisabled: O?.status === "restoring",
                    onRestoreVersion: (e, t) => q(e, t, !0),
                }),
                    (0, e$.mM)(async () => {
                        let { default: t } = await Promise.all([
                            n.e(323079),
                            n.e(906887),
                            n.e(420238),
                            n.e(795807),
                            n.e(231782),
                            n.e(587883),
                        ]).then(n.bind(n, 247270));
                        return (n) => (0, a.jsx)(t, { ...n, ...e });
                    }));
            }
        }, [i, O?.status, q]);
    (0, eD.z)(F, t1);
    let t2 = null == i || eg ? void 0 : () => (0, tU.A)(i.id, { guildId: k, isPreview: !0, onOpenChat: D }),
        t3 = ep.modes.includes("widget") && "available" === ep.profileState ? eE : null,
        t5 = null == i ? null : (0, a.jsx)(pc, { project: i, button: tX }),
        t4 = eo.intl.string(eu.default.FzfmQ8),
        t7 = eo.intl.string(eu.default.xjJAQm),
        t8 = (0, a.jsx)(pm, {
            title: i?.name ?? eo.intl.string(eu.default.G1WwgK),
            project: i,
            onOpenProjectSettings: t2,
            draft: tZ,
            actions:
                null == i
                    ? null
                    : (0, a.jsxs)("div", {
                          className: pu.FO,
                          children: [
                              (0, a.jsx)(eS, { projectId: i.id, guildId: k }),
                              null != t2
                                  ? (0, a.jsx)(j.A.Icon, {
                                        icon: m.SettingsIcon,
                                        tooltip: t4,
                                        "aria-label": t4,
                                        onClick: t2,
                                    })
                                  : null,
                              (0, a.jsx)(gC, {
                                  projectId: i.id,
                                  projectName: i.name,
                                  guildId: k,
                                  isOwner: (0, e5.PV)(i),
                                  onExport: tK.onExport,
                                  onHistory: t1,
                                  onConnectTool: L ? () => (0, eL.A)(i.id) : void 0,
                                  onToggleDebug: T ? tC : void 0,
                                  debugOpen: N,
                                  onRemix: tJ && (0, e5.H_)(i) ? tQ : void 0,
                              }),
                              (0, a.jsxs)("div", {
                                  className: pu.Cl,
                                  children: [(0, a.jsx)(tz, { projectId: i.id }), t5],
                              }),
                              C || eg
                                  ? null
                                  : (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            (0, a.jsx)("div", { className: pu.YJ, "aria-hidden": !0 }),
                                            (0, a.jsx)(j.A.Icon, {
                                                icon: h.PanelOpenIcon,
                                                tooltip: t7,
                                                "aria-label": t7,
                                                onClick: D,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        t6 = s.useId(),
        t9 = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: e0.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(ex, eb, ew, eA),
        ne = eV
            ? tj
                ? (0, a.jsx)(j.A.Icon, {
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tA,
                      "aria-label": tA,
                      role: "switch",
                      "aria-checked": tc,
                      selected: tc,
                      disabled: (tf || tx) && !tc,
                      onClick: tc ? tk : ty,
                  })
                : (0, a.jsx)(j.A.Icon, {
                      ref: tp,
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tS,
                      "aria-label": tS,
                      role: "switch",
                      "aria-checked": tg,
                      selected: tg,
                      disabled: tf || tx,
                      onClick: tb,
                  })
            : null,
        nt =
            null != i && (null == ef ? em : "nothing_built" !== ef)
                ? (0, a.jsx)(g3, {
                      solid: L,
                      editToggle: ne,
                      project: i,
                      toolbar: eY,
                      activeMode: ex,
                      activeTarget: t9,
                      onCloseApp: tB,
                      onAdd: tw,
                      widgetRefreshApplicationId: t3,
                      previewPaused: eX,
                      onTogglePreviewPaused: t_,
                      onTogglePopout: t0 ? (tu.isPoppedOut ? tu.popIn : tu.popOut) : void 0,
                      poppedOut: tu.isPoppedOut,
                      agentDrivingPreview: tx,
                      previewControlsBlocked: tf,
                      blockedPreviewControlLabel: tm,
                      previewPanelId: t6,
                  })
                : null;
    return (0, a.jsxs)("div", {
        className: c()(pu.nj, ph.T),
        children: [
            tK.importInput,
            (0, a.jsx)("main", {
                className: pu.JX,
                children: U
                    ? (0, a.jsx)("div", {
                          className: pu.j5,
                          children: (0, a.jsx)("div", {
                              className: pu.sD,
                              children: (0, a.jsx)(p.D, {
                                  variant: "heading-lg/semibold",
                                  children: eo.intl.string(eu.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == i
                      ? (0, a.jsxs)("div", {
                            className: pu.j5,
                            children: [
                                t8,
                                (0, a.jsxs)("div", {
                                    className: pu.sD,
                                    children: [
                                        (0, a.jsx)(p.D, {
                                            variant: "heading-lg/semibold",
                                            children: eo.intl.string(eu.default.G1WwgK),
                                        }),
                                        (0, a.jsx)(x.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: eo.intl.string(eu.default.fINulo),
                                        }),
                                        (0, a.jsx)(v.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: eo.intl.string(eu.default["WFJ/vb"]),
                                            onClick: () => (0, tP.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : eg
                        ? (0, a.jsxs)("div", {
                              className: pu.j5,
                              children: [
                                  t8,
                                  (0, a.jsx)("div", {
                                      className: pu.sD,
                                      children: (0, a.jsx)(p.D, {
                                          variant: "heading-lg/semibold",
                                          children: eo.intl.string(eu.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, a.jsx)(e7.bI.Provider, {
                              value: tY,
                              children: (0, a.jsx)(
                                  gd,
                                  {
                                      projectId: i.id,
                                      designFeedbackToggleRef: tp,
                                      applicationId: i.preview_application_id,
                                      previewApplicationId: i.preview_application_id,
                                      surface: e1,
                                      frameLaunchParams: eI,
                                      backgroundPreviewSurfaces: e2,
                                      header: t8,
                                      controlBar: nt,
                                      solidToolbar: L,
                                      previewPanelId: null == nt ? void 0 : t6,
                                      previewPanelLabelledBy: null == nt || null == t9 ? void 0 : tN(t6, t9),
                                      chatOpen: C,
                                      onCloseChat: th,
                                      debugOpen: T && N,
                                      onCloseDebug: tI,
                                      onRestoreVersion: q,
                                      onImportProject: (0, e5.PV)(i) ? tK.onImport : void 0,
                                      restoreState: O,
                                      previewReady: Y,
                                      previewGate: tH,
                                      availability: ep,
                                      activeMode: ex,
                                      widgetApplicationId: eE,
                                      overlayWidgetSize: e_,
                                      previewPaused: eX,
                                      onResumePreview: tE,
                                  },
                                  i.id,
                              ),
                          }),
            }),
        ],
    });
}
