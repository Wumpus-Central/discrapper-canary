let l;
n.d(t, { A: () => pR });
var r,
    a,
    i = n(477900),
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
        a = l * l + r * r,
        i = 0 === a ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / a));
    return Math.hypot(e.x - (t.x + i * l), e.y - (t.y + i * r));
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
                a = n.map((e) => e.y),
                i = Math.min(...r) - l,
                s = Math.min(...a) - l;
            return { x: i, y: s, width: Math.max(...r) + l - i, height: Math.max(...a) + l - s };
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
function Q(e) {
    let t = V(e);
    if (null != t) {
        if (!U(t)) return void J(e);
        (t.active && X(e, (t) => ({ ...t, active: !1, keptStill: Z(e) })), _(e));
    }
}
function J(e) {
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
    ea = n(716594),
    ei = n(949757),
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
    let a = (0, d.yK)(
        [y.default],
        () =>
            l
                .filter((e) => e !== r)
                .map((e) => y.default.getUser(e))
                .filter((e) => null != e),
        [l, r],
    );
    if (0 === a.length) return null;
    let u = a.length > 4 ? a.slice(0, 3) : a,
        o = a.length - u.length;
    return (0, i.jsxs)("div", {
        className: ew.WM,
        role: "group",
        "aria-label": eo.intl.string(eu.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, i.jsx)(
                    ex.Ay,
                    {
                        className: l ? ew.RO : void 0,
                        width: eA,
                        height: eA,
                        mask: l ? ex.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, i.jsx)(eC, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, i.jsxs)(x.E, {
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
    return (0, i.jsx)(ev.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: a } = r;
            return (0, i.jsx)(eI, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: a });
        },
    });
}
function eI(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: a } = e,
        s = (0, eb.mG)(t);
    return (0, i.jsx)(eh.m, {
        text: a ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, i.jsx)(eg.D, {
            ...r,
            innerRef: l,
            className: ew.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, i.jsx)(ep.eu, { src: t.getAvatarURL(n, (0, em.FT)(ek)), size: ek, "aria-hidden": !0 }),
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
var eQ = n(855859),
    eJ = n(238490),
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
    ta = n(754027);
let ti = [],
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
    return (0, i.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tA(l),
        onClose: r,
        onSelect: r,
        children: (0, i.jsx)(tc.rX, {
            children: tk.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    tc.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eo.intl.string(r),
                        action: () => t(`${eo.intl.string(a)} `),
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
    return (0, i.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tS, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tw.W,
                children: (0, i.jsx)(eh.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(tf.K, {
                        icon: tm.PlusMediumIcon,
                        size: "sm",
                        variant: "icon-only",
                        "aria-label": n,
                        "aria-haspopup": "menu",
                        "aria-expanded": a,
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
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: a, panelId: u, solid: o = !1 } = e,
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
            [r, a] = s.useState(!1);
        return (
            s.useLayoutEffect(() => {
                let t = e.current;
                if (null == t) return;
                let n = "rtl" === getComputedStyle(t).direction;
                function r() {
                    if (null == t) return;
                    let e = Math.abs(t.scrollLeft),
                        r = e > 1,
                        i = e < t.scrollWidth - t.clientWidth - 1;
                    (l(n ? i : r), a(n ? r : i));
                }
                r();
                let i = new ResizeObserver(r);
                for (let e of (i.observe(t), t.querySelectorAll(`.${tI.Mf}`))) i.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (i.disconnect(), t.removeEventListener("scroll", r));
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
        (0, i.jsxs)("div", {
            className: c()(tI.Os, { [tI.F$]: o }),
            children: [
                (0, i.jsx)("div", {
                    ref: m,
                    className: c()(tI.vR, { [tI.e$]: p.left, [tI.Rh]: p.right }),
                    children: (0, i.jsx)("div", {
                        ref: h,
                        className: tI.gj,
                        role: "tablist",
                        "aria-label": eo.intl.string(eu.default.I2ucou),
                        children: t.map((e) => {
                            let t = e3(e),
                                n = t === d,
                                a = (function (e, t) {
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
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: c()(tI.Mf, { [tI.yR]: n, [tI.Vh]: o }),
                                    children: (0, i.jsxs)(eg.D, {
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
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: tI.Ll }),
                                            (0, i.jsx)(x.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tI.Gn,
                                                children: a,
                                            }),
                                        ],
                                    }),
                                },
                                t,
                            );
                        }),
                    }),
                }),
                (0, i.jsx)(tC, { onAdd: a, panelId: u, solid: o }),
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
        ? (0, i.jsx)(td.Q, {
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
                  return () => (0, i.jsx)(e, { projectId: t });
              },
              children: (e) =>
                  (0, i.jsx)(v.$, {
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
    tQ = n(989145),
    tJ = n(81369),
    t0 = n(826745),
    t1 = n(34595),
    t2 = n(470779);
function t3(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: a,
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
    return (0, i.jsxs)("div", {
        ref: _,
        className: c()(t2.M0, { [t2.ho]: N && !m, [t2.ET]: m }),
        style: { left: D, top: $ },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)("input", {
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
                          (0, i.jsx)(eh.m, {
                              position: "bottom",
                              text: eo.intl.string(eu.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: t2.tY,
                                  onClick: () => S.current?.click(),
                                  "aria-label": eo.intl.string(eu.default.lgvqSB),
                                  children: (0, i.jsx)(tJ.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t2.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(t0.y, {
                autoFocus: !0,
                rows: 1,
                className: t2.hF,
                value: a,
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
                ? (0, i.jsx)("div", {
                      className: t2.ZO,
                      children: b.map((e) => (0, i.jsx)(t1.Nl, { draft: e, onRemove: w }, e.localId)),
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
function na(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function ni(e, t, n) {
    return {
        id: e,
        value: t,
        label: n,
        icon: function (e) {
            let { colorClass: n } = e;
            return (0, i.jsx)("svg", {
                className: n,
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                "aria-hidden": !0,
                children: (0, i.jsx)("circle", {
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
let ns = ni("red", na(nr.A.unsafe_rawColors.RED_400), () => eo.intl.string(eu.default.tvXfjt)),
    nu = [
        ns,
        ni("yellow", na(nr.A.unsafe_rawColors.YELLOW_300), () => eo.intl.string(eu.default.FYuaJ1)),
        ni("green", na(nr.A.unsafe_rawColors.GREEN_360), () => eo.intl.string(eu.default["Vv+paS"])),
        ni("blue", na(nr.A.unsafe_rawColors.BLUE_345), () => eo.intl.string(eu.default.k9b1QJ)),
        ni("white", na(nr.A.unsafe_rawColors.WHITE), () => eo.intl.string(eu.default["1sOXwH"])),
    ];
function no(e) {
    return nu.find((t) => t.id === e) ?? ns;
}
var nc = n(39416);
function nd(e) {
    let { colorClass: t } = e;
    return (0, i.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, i.jsx)("path", {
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
    return (0, i.jsxs)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("path", {
                d: "M10 4H5.5A1.5 1.5 0 0 0 4 5.5V10M4 14v4.5A1.5 1.5 0 0 0 5.5 20H10M14 4h4.5A1.5 1.5 0 0 1 20 5.5V10",
                stroke: "currentColor",
                strokeWidth: 1.8,
                strokeLinecap: "round",
            }),
            (0, i.jsx)("path", { d: "M13 13v8l2.3-2.2 1.6 3.2 1.6-.8-1.6-3.1 3.1-.1L13 13Z", fill: "currentColor" }),
        ],
    });
}
function nm(e) {
    let { colorClass: t } = e;
    return (0, i.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, i.jsx)("path", {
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
        return (0, i.jsx)("svg", {
            className: n,
            width: 20,
            height: 20,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: (0, i.jsx)("circle", { cx: 12, cy: 12, r: e / 2, fill: "currentColor" }),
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
                return (0, i.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, i.jsx)("circle", { cx: 12, cy: 12, r: 8, stroke: "currentColor", strokeWidth: 2 }),
                });
            },
            label: () => eo.intl.string(eu.default.oIZQbm),
        },
        square: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, i.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, i.jsx)("rect", {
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
    return (0, i.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nc.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(t8.k, {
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
    return (0, i.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(tf.K, {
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
        [a, u] = s.useState(!1),
        o = s.useCallback(() => u(!1), []),
        c = s.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nc.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            a
                ? (0, i.jsx)("div", {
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
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = no(n.colorId),
        h = nv[o],
        g = eo.intl.string(eu.default.hUm825),
        p = eo.intl.string(eu.default.n5IA3a),
        x = eo.intl.string(eu.default.r5dX6t),
        v = eo.intl.string(eu.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nc.t$,
        children: [
            (0, i.jsx)("div", {
                className: nc.NT,
                children: (0, i.jsx)(nb, {
                    icon: nf,
                    label: eo.intl.string(eu.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ee(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nc.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eo.intl.string(eu.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nb, {
                        icon: nd,
                        label: eo.intl.string(eu.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ee(t, "move"),
                    }),
                    (0, i.jsx)(nb, {
                        icon: t6.LettersIcon,
                        label: eo.intl.string(eu.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ee(t, "text"),
                    }),
                    (0, i.jsx)(ny, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nb, {
                                icon: t9.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ee(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            ng.map((n, l) =>
                                (0, i.jsx)(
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
                    (0, i.jsx)(ny, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nb, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ee(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nv).map((n) =>
                                (0, i.jsx)(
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
                    (0, i.jsx)(ny, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nb, {
                                icon: nm,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ee(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            np.map((n, l) =>
                                (0, i.jsx)(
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
                    (0, i.jsx)(ny, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nj, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nu.map((n) =>
                                (0, i.jsx)(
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
                    (0, i.jsx)("div", { className: nc.Gz, role: "separator" }),
                    (0, i.jsx)(nj, {
                        icon: ne.UndoIcon,
                        label: eo.intl.string((0, w.cX)() ? eu.default["j/XmBQ"] : eu.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nj, {
                        icon: nt.RedoIcon,
                        label: eo.intl.string((0, w.cX)() ? eu.default.C7jhpn : eu.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nj, {
                        icon: nn.TrashIcon,
                        label: eo.intl.string(eu.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nc.Gz, role: "separator" }),
                    (0, i.jsx)(nj, { icon: nl.XLargeIcon, label: eo.intl.string(eu.default.tuQ5f3), onClick: l }),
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
                let [t, ...a] = n.points;
                if (null == t) break;
                for (let i of ((e.lineWidth = l(n.width)),
                e.beginPath(),
                e.moveTo(l(t.x), r(t.y)),
                0 === a.length && e.lineTo(l(t.x), r(t.y)),
                a))
                    e.lineTo(l(i.x), r(i.y));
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
        a = null != n && n === l ? t : null,
        u = W.useState((e) => (null == a ? null : (e.byProject[a] ?? null))),
        { active: o } = P(a),
        c = (0, e$.Rv)(),
        [d, f] = s.useState(!1);
    s.useEffect(() => {
        if (null != a)
            return () => {
                V(a)?.active === !0 && J(a);
            };
    }, [a]);
    let m = u?.active === !0 && "pick" === u.tool;
    s.useEffect(() => {
        null != a && m && !o && E(a);
    }, [a, m, o]);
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
        if (null != a) return (Y(a, h), () => Y(a, null));
    }, [a, h]),
    null == a || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nP, { projectId: a, state: u, capturing: d, resolveIframe: r });
}
function nP(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        a = t7(r),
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
                              a = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              i = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  a(n, `fill="none" stroke="${nA}" stroke-width="4"`),
                                  a(n, `fill="none" stroke="${nk}" stroke-width="2"`),
                                  a(3, `fill="${t ?? nk}" stroke="${nA}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(i)}") ${r} ${r}, crosshair`;
                      })(S, C),
            [S, C],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E = null != a;
    (s.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        s.useLayoutEffect(() => {
            j.current = u;
        }, [u]));
    let _ = s.useCallback(() => {
        let e = p.current;
        if (null == e || null == a) return;
        let t = window.devicePixelRatio,
            n = Math.round(a.width * t),
            l = Math.round(a.height * t);
        (e.width !== n && (e.width = n), e.height !== l && (e.height = l));
        let r = e.getContext("2d");
        if (null == r) return;
        (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, n, l), r.setTransform(t, 0, 0, t, 0, 0));
        let i = b.current,
            s = null == i ? w.present : w.present.map((e) => (e.id === i.id ? D(e, h.dx, h.dy) : e)),
            u = v.current;
        nC(r, null == u ? s : [...s, u], { width: a.width, height: a.height });
    }, [a, w.present, h]);
    s.useLayoutEffect(_, [_]);
    let M = s.useCallback(
            (e) =>
                null == a ? { x: 0, y: 0 } : { x: (e.clientX - a.left) / a.width, y: (e.clientY - a.top) / a.height },
            [a],
        ),
        P = s.useCallback(() => {
            let e = j.current;
            if (null == e || null == a) return;
            j.current = null;
            let n = {
                id: `mark-${n_++}`,
                kind: "text",
                color: k.value,
                size: 20 / a.width,
                at: e.at,
                text: e.value.trim(),
            };
            (O(n, a) && et(t, { type: "commit", shape: n }), o(null), en(t));
        }, [t, k, a]),
        R = s.useCallback(() => {
            ((j.current = null), o(null), en(t));
        }, [t]),
        T = s.useCallback(
            (e) => {
                if (0 !== e.button || null == a) return;
                if (null != j.current) return void P();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * a.width, y: t.y * a.height },
                            l = null == N ? null : G(N, a),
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
                                                                  a = 6 + (e.width * n.width) / 2,
                                                                  i = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return i.some((e, t) => q(l, e, i[(t + 1) % 4]) <= a);
                                                          }
                                                          case "circle": {
                                                              let t = F(e.from, n),
                                                                  r = F(e.to, n),
                                                                  a = Math.abs(r.x - t.x) / 2,
                                                                  i = Math.abs(r.y - t.y) / 2;
                                                              if (0 === a || 0 === i) return !1;
                                                              let s = (t.x + r.x) / 2,
                                                                  u = (t.y + r.y) / 2;
                                                              return (
                                                                  Math.abs(
                                                                      Math.hypot((l.x - s) / a, (l.y - u) / i) - 1,
                                                                  ) <=
                                                                  (6 + (e.width * n.width) / 2) / Math.min(a, i)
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
                                      })(w.present, t, a);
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
                                width: z[n.eraserSize] / a.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${n_++}`,
                                kind: "marker",
                                color: k.value,
                                width: B[n.markerSize] / a.width,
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
                                width: 4 / a.width,
                                from: t,
                                to: t,
                            }));
                }
                _();
            },
            [a, y, k, N, w.present, n.markerSize, n.eraserSize, M, P, _],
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
                null != n && null != a && O(n, a) ? (et(t, { type: "commit", shape: n }), en(t)) : _());
        }, [t, a, h, _]),
        K = s.useCallback(() => Q(t), [t]),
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
                let { tool: n, selected: l, exit: r, undo: a, redo: i } = X.current,
                    s = e.key.toLowerCase();
                if (e.metaKey || e.ctrlKey) {
                    if (e.altKey || ("z" !== s && "y" !== s)) return;
                    (e.preventDefault(), "y" === s || e.shiftKey ? i() : a());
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
        null == a)
    )
        return null;
    let Y = Math.max(8, a.left - c - 8),
        Z = null == N ? null : G(null == b.current ? N : D(N, h.dx, h.dy), a);
    return (0, tX.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nc.qe,
                    style: { left: a.left, top: a.top, width: a.width, height: a.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nc.Pw,
                    style: { left: a.left, top: a.top, width: a.width, height: a.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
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
                            : (0, i.jsxs)("div", {
                                  className: nc.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nc.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nc.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nc.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nc.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(t3, {
                          projectId: t,
                          anchor: "point",
                          at: { x: a.left + u.at.x * a.width, y: a.top + u.at.y * a.height },
                          bounds: a,
                          kind: "",
                          placeholder: eo.intl.string(eu.default["8gX1lw"]),
                          label: eo.intl.string(eu.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, tQ.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nc.ej,
                    style: { left: Y, top: a.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nw, { projectId: t, state: n, onExit: K, onUndo: W, onRedo: H, onClear: V }),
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
var nU = n(683063),
    nB = n(56681),
    nz = n(615839),
    nK = n(847374),
    nW = n(320448),
    nH = n(344587),
    nV = n(59678);
function nX(e) {
    let {
            glyph: t,
            line: n,
            live: l,
            settled: r,
            tint: a,
            detail: u,
            connected: o = !1,
            connectsDown: d = !1,
            anchor: f = !1,
        } = e,
        [m, h] = s.useState(!1),
        g = s.useRef(null);
    s.useLayoutEffect(() => {
        l && g.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let p = s.useId(),
        v = s.useCallback(() => h((e) => !e), []),
        { text: b, phase: j } = (0, nH.Q)(n),
        y = m ? nK.ChevronSmallDownIcon : nW.ChevronSmallRightIcon,
        w = null != u,
        k = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("span", { className: nV.hd, children: t }),
                (0, i.jsx)(x.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: c()(nV.qo, { [nV._q]: "exit" === j, [nV.GD]: "enter" === j }),
                    children: b,
                }),
                w ? (0, i.jsx)(y, { size: "xs", color: "currentColor", className: nV.nD }) : null,
            ],
        }),
        A = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("span", { className: nV.$m, children: k }),
                l
                    ? (0, i.jsx)("span", {
                          className: nV.pw,
                          "aria-hidden": !0,
                          children: (0, i.jsx)("span", { className: c()(nV.$m, nV.Yj), children: k }),
                      })
                    : null,
            ],
        });
    return (0, i.jsxs)("li", {
        ref: g,
        className: nV.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": o,
        "data-connects-down": d,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != a ? { "--custom-conjure-shimmer-tint": a } : void 0,
        children: [
            w
                ? (0, i.jsx)(eg.D, {
                      tag: "div",
                      className: c()(nV.ep, nV.EK),
                      "aria-expanded": m,
                      "aria-controls": p,
                      "aria-label": eo.intl.formatToPlainString(eu.default.yByAPh, { activity: b }),
                      onClick: v,
                      children: A,
                  })
                : (0, i.jsx)("div", { className: nV.ep, children: A }),
            (0, i.jsx)("div", { id: p, hidden: !m, "data-conjure-entrance": !0, className: nV.BA, children: u }),
        ],
    });
}
var nY = n(738188),
    nZ = n(256905),
    nQ = n(922329),
    nJ = n(666476),
    n0 = n(800284),
    n1 = n(986109);
function n2(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(n3),
        [r, a] = s.useState(() => new Set()),
        u = s.useCallback((e) => {
            a((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, i.jsx)("div", {
        className: n1.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, i.jsx)(n5, { name: e.name }, n)
                : n3(e)
                  ? (0, i.jsx)(
                        n7,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: u,
                        },
                        n,
                    )
                  : (0, i.jsx)(n4, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function n3(e) {
    return null != e.id && nJ.XB.has(e.content_type);
}
function n5(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eo.intl.formatToPlainString(eu.default.nd81jR, { name: t }) : t;
    return (0, i.jsx)(nQ.p, { name: l, compact: !0 });
}
function n4(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, a] = s.useState(!1),
        u = s.useCallback(() => {
            (0, n0.c)(t, n).then(
                (e) => {
                    e || a(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, i.jsx)(n5, { name: l, unavailable: !0 })
        : (0, i.jsx)(nQ.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eo.intl.formatToPlainString(eu.default["g5+7Vs"], { name: l }),
              onClick: u,
          });
}
function n7(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: a } = e,
        { id: u, name: o } = n[l],
        [c, d] = s.useState(null),
        f = r.has(u),
        [m, h] = s.useState(0);
    s.useEffect(() => {
        let e = !1;
        return (
            (0, tQ.PK)(t, u).then(
                (t) => {
                    e || d(t);
                },
                () => {},
            ),
            () => {
                e = !0;
            }
        );
    }, [t, u, m]);
    let g = s.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                r.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, tQ.PK)(t, e.id), alt: e.name, onDownload: (0, n0.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, nZ.R)({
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
        ? (0, i.jsx)(n5, { name: o, unavailable: !0 })
        : (0, i.jsx)(nQ.n, {
              name: o,
              thumbSrc: c,
              ariaLabel: eo.intl.formatToPlainString(eu.default.GtNukg, { name: o }),
              onClick: g,
              onThumbError: () => {
                  (d(null),
                      (0, tQ.n6)(t, u).then(
                          (e) => {
                              e ? 0 === m && h(1) : a(u);
                          },
                          () => {},
                      ));
              },
          });
}
var n8 = n(463660),
    n6 = n(730134);
function n9(e) {
    let { userId: t } = e,
        n = (0, d.bG)([y.default], () => y.default.getUser(t), [t]),
        l = (0, eb.tx)(n);
    if (null == n || null == l) return null;
    let r = eo.intl.formatToPlainString(eu.default["664n2O"], { name: l });
    return (0, i.jsx)(eh.m, {
        text: r,
        ariaHidden: !0,
        children: (0, i.jsx)("span", {
            className: nV.jz,
            role: "img",
            "aria-label": r,
            children: (0, i.jsx)(n6.A, { user: n, size: em._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let le = /^(.*?)\s*\(([^()]+)\)$/,
    lt = /^([\s\S]*?)\s\((exit \d+)\)$/,
    ln = /[[\]{}<>`\xab\xbb;$\\=]/,
    ll = /'[^']*'|"[^"]*"/,
    lr = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function la(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, i.jsxs)("span", { className: nV.SS, children: [(0, i.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(x.E, { tag: "span", variant: lr[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function li(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lt : le).exec(t);
    return null == r || ln.test(r[2]) || ll.test(r[2])
        ? la(t, n)
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  la(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? nV.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? nV.eh
                                  : nV.zH),
                            (0, i.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var ls = n(162052);
function lu(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, a] = s.useState(!1),
        u = s.useId(),
        o = s.useCallback(() => a((e) => !e), []),
        d = (0, nq.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        p = c()(nV.iq, { [ls.Hz]: l && h }),
        v = "body-md/normal",
        b = "body-sm/normal",
        j = null != t ? n.screenshots : [],
        y = null != t ? n.attachments : [];
    if (0 === f.length && 0 === j.length && 0 === y.length)
        return (0, i.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: nV.Dx,
            children: (0, i.jsx)(x.E, {
                tag: "div",
                variant: v,
                color: g,
                selectable: !0,
                className: p,
                children: (0, i.jsx)(li, { text: d, variant: v, prose: !0 }),
            }),
        });
    let w = r ? nK.ChevronSmallDownIcon : nW.ChevronSmallRightIcon;
    return (0, i.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: nV.Dx,
        children: [
            (0, i.jsxs)(eg.D, {
                tag: "div",
                className: nV.kG,
                "aria-expanded": r,
                "aria-controls": u,
                "aria-label": eo.intl.formatToPlainString(eu.default["KE1KI+"], { step: d }),
                onClick: o,
                children: [
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        variant: v,
                        color: g,
                        className: p,
                        children: (0, i.jsx)(li, { text: d, variant: v, prose: !0 }),
                    }),
                    (0, i.jsx)(w, { size: "xs", color: "currentColor", className: nV.Ue }),
                ],
            }),
            (0, i.jsxs)("div", {
                id: u,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: nV.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            a = n.detailError[t] ?? null;
                        return (0, i.jsxs)(
                            "div",
                            {
                                className: nV.l6,
                                children: [
                                    (0, i.jsx)(x.E, {
                                        tag: "div",
                                        variant: b,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: c()({ [ls.Hz]: l && h }),
                                        children: (0, i.jsx)(li, { text: e, variant: b }),
                                    }),
                                    null != r ? (0, i.jsx)(n9, { userId: r }) : null,
                                    null != a
                                        ? (0, i.jsx)(eh.m, {
                                              text: a,
                                              ariaHidden: !0,
                                              children: (0, i.jsx)("span", {
                                                  className: nV.n9,
                                                  role: "img",
                                                  "aria-label": a,
                                                  children: (0, i.jsx)(nY.WarningIcon, {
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
                    null != t && j.length > 0
                        ? (0, i.jsx)("div", {
                              className: nV.y8,
                              children: j.map((e) => (0, i.jsx)(lc, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && y.length > 0 ? (0, i.jsx)(n2, { projectId: t, attachments: y }) : null,
                ],
            }),
        ],
    });
}
function lo() {}
function lc(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = s.useState(null),
        [a, u] = s.useState(!1);
    s.useEffect(() => {
        let e = !1;
        return (
            (0, n8.aF)(t, n).then(
                (t) => {
                    e || r(t);
                },
                () => {
                    e || u(!0);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [t, n]);
    let o = eo.intl.string(eu.default["5kjnI/"]),
        c = s.useCallback(() => {
            (0, n8.aF)(t, n).then((e) => {
                (0, nZ.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lo);
        }, [t, n, o]);
    return a ? null : (0, i.jsx)(nQ.n, { name: o, thumbSrc: l, ariaLabel: o, onClick: c, onThumbError: () => u(!0) });
}
var ld = n(895253);
function lf(e) {
    let { className: t, size: n = 20 } = e;
    return (0, i.jsxs)("svg", {
        className: t,
        width: n,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        focusable: !1,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, i.jsx)("path", { fill: "currentColor", d: ld.fy }),
            (0, i.jsx)("path", { fill: "currentColor", d: ld.tE, className: c()(nV.Z$, nV.KH) }),
            (0, i.jsx)("path", { fill: "currentColor", d: ld.tW, className: c()(nV.Z$, nV.Q_) }),
        ],
    });
}
function lm(e) {
    let {
            projectId: t,
            steps: n,
            fallbackLabel: l,
            live: r,
            durationMs: a,
            connectsDown: s = !1,
            closed: u = !1,
            tier: o,
        } = e,
        c = (0, nq.SY)(n),
        d = (0, nB.Q7)(eo.intl.string(eu.default.uk6jhJ), o),
        f = r ? void 0 : a,
        m = null != f ? (0, nz.nY)(f) : null != c ? (0, nq.WQ)(c) : (l ?? eo.intl.string(eu.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, i.jsx)(nX, {
        glyph: (0, i.jsx)(nU.u, {
            asset: (0, i.jsx)(lf, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, i.jsx)("span", { className: nV.nC, children: (0, i.jsx)(lf, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && u),
        connectsDown: s,
        detail: h
            ? (0, i.jsx)("ol", {
                  className: nV.dO,
                  children: n.map((e) => (0, i.jsx)(lu, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lh = n(643278),
    lg = n(289873),
    lp = n(140735),
    lx = n(138212);
function lv(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, headerButtonProps: s, ...u } = e,
        o = c()(lx.wx, null != n && lx.o5, a),
        d = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(x.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, i.jsxs)("section", {
        className: c()(lx.Nr, r),
        ...u,
        children: [
            null != s
                ? (0, i.jsx)(eg.D, { className: o, ...s, children: d })
                : (0, i.jsx)("header", { className: o, children: d }),
            l,
        ],
    });
}
var lb = n(148590);
function lj(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function ly(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: a, children: u, ...o } = e,
        d = s.useId(),
        [f, m] = s.useState(!l),
        [h, g] = s.useState(l);
    h !== l && (g(l), m(!l));
    let p = s.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, i.jsxs)(lv, {
        ...o,
        title: t,
        trailing: x
            ? (0, i.jsxs)("span", {
                  className: lb.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(nW.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: c()(lb.vg, f && lb.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: c()(l && lb.y6, !f && lb.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            a,
            (0, i.jsx)("div", {
                id: d,
                className: c()(l && lb.PH, !f && lb.yB),
                inert: !f,
                children: (0, i.jsx)("div", {
                    className: lb.p7,
                    children: (0, i.jsx)("div", { className: r, children: u }),
                }),
            }),
        ],
    });
}
n(321073);
var lw = n(883646);
let lk = [];
function lA(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: c()(lw.xL, {
            [lw.Vb]: "in_progress" === t,
            [lw.cT]: "completed" === t,
            [lw.GZ]: "unfinished" === t,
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
            (0, i.jsx)(lg.y, {
                type: lg.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lw.Qd,
                itemClassName: lw.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: lw.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: lw.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lS(e) {
    let { agents: t, active: n } = e,
        l = s.useMemo(() => (n ? t : lk), [n, t]),
        r = s.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        a = l.map((e) => e.key).join("\0"),
        [u, o] = s.useState(l),
        [c, d] = s.useState(a),
        [f, m] = s.useState(!1);
    c !== a && (d(a), o([...l, ...u.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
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
    return (0, i.jsxs)("span", {
        className: lw.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    nU.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: lw.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, i.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            p > 0
                ? (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: lw.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function lC(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: a = !0 } = e,
        u = (function (e) {
            let t = e.join("\0"),
                [n, l] = s.useState(() => new Set(e)),
                [r, a] = s.useState(t),
                [i, u] = s.useState(() => new Set());
            return (
                r !== t && (a(t), l(new Set(e)), u(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                s.useEffect(() => {
                    if (0 === i.size) return;
                    let e = 0,
                        t = requestAnimationFrame(() => {
                            e = requestAnimationFrame(() => u(new Set()));
                        });
                    return () => {
                        (cancelAnimationFrame(t), cancelAnimationFrame(e));
                    };
                }, [i]),
                i
            );
        })(s.useMemo(() => n.map((e) => e.id), [n])),
        o =
            ((t = (r ?? lk).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lk),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: lw.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || a ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: c()(lw.AS, { [lw.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(lA, { status: n }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lw.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: lw.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(lS, { agents: o.get(e.id) ?? lk, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: lw.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(lA, { status: "pending" }),
                          (0, i.jsx)(x.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lw.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: lw.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lI(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eo.intl.formatToPlainString(eu.default["P/I+JW"], { completed: u, total: o }),
        d = eo.intl.formatToPlainString(eu.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(ly, {
        title: eo.intl.string(eu.default.RtzECX),
        meta: (0, i.jsx)(lj, { children: c }),
        superseded: s,
        className: lw.Nr,
        bodyClassName: lw.rf,
        beforeBody: r && !s ? (0, i.jsx)(lp.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(lC, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var lN = n(903847);
function lE(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: a, agents: u, onJumpToActivity: o } = e,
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
        ? (0, i.jsxs)("div", {
              className: lN.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: c()(lN.vK, { [lN.ho]: p && d, [lN.ET]: !d }),
                      children: [
                          null == o
                              ? (0, i.jsx)("ol", {
                                    className: c()(lN.Rk, nV.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nX, {
                                        glyph: (0, i.jsx)(lf, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(eg.D, {
                                    className: lN.pZ,
                                    onClick: o,
                                    "aria-label": eo.intl.string(eu.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: c()(lN.Rk, nV.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nX, {
                                            glyph: (0, i.jsx)(lf, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, i.jsx)(eh.m, {
                                    text: eo.intl.string(eu.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(eg.D, {
                                        className: lN.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eo.intl.string(eu.default.RtzECX),
                                        children: (0, i.jsx)(lh.ClipboardListIcon, {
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
                      ? (0, i.jsx)("div", {
                            className: c()(lN.vB, { [lN.pg]: v && A, [lN.ui]: !v }),
                            children: (0, i.jsx)(lI, {
                                todos: l,
                                provisional: a,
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
let l_ = new Map(),
    lM = (0, k.D)(() => ({ byMessageKey: {} }));
function lP(e, t) {
    let { [e]: n, ...l } = lM.getState().byMessageKey;
    lM.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lR = n(195880),
    lT = n(287111),
    lL = n(16619);
function lD(e) {
    let t = (0, lL.qh)("ConjureClarificationProjectPicker");
    return s.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var l$ = n(337232),
    lO = n(890497),
    lq = n(103557),
    lF = n(29073),
    lG = n(590077);
function lU(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: a } = e,
        u = (function (e, t, n, l, r) {
            let a = lD(e),
                [i, u] = s.useState(null),
                [o, c] = s.useState([]),
                [d, f] = s.useState(t.prompt),
                [m, h] = s.useState(!1),
                [g, p] = s.useState(!1),
                x = s.useRef(new Map()),
                v = s.useRef(!1),
                b = s.useRef(!1),
                j = s.useMemo(() => a.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [a, o]),
                y = s.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                w = s.useMemo(() => {
                    let e = i ?? y;
                    return j.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [i, y, j]),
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
                                : (0, lT.RQ)(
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
                                    ((t = { content: l, nonce: (0, lR.m)() }), x.current.set(e.projectId, t)),
                                (0, l$.s)(e.projectId, l, t.nonce)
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
        })(t, n, l, r, a),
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
    return (0, i.jsxs)("section", {
        className: c()(lF.nd, lF.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: lF.wx,
                children: [
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lF.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(tf.K, {
                        icon: nD.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": eo.intl.string(eu.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: lG.r,
                children: [
                    0 === o.length
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.TbbzW5),
                          })
                        : (0, i.jsx)(lO.Z, {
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
                    (0, i.jsx)(lq.f, {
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
            (0, i.jsx)("div", {
                className: lF.qr,
                children: (0, i.jsx)("div", {
                    className: lF.zt,
                    children: (0, i.jsx)(v.$, {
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
var lB = n(47167),
    lz = n(734057),
    lK = n(994500),
    lW = n(360047);
function lH(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lV = n(652215);
function lX(e) {
    return 0 === e.options.length && null == e.input;
}
function lY(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lZ(e, t, n) {
    return n < e.questions.length - 1
        ? n + 1
        : (function (e, t, n) {
              let { questions: l } = e;
              for (let e = 1; e <= l.length; e++) {
                  var r, a;
                  let i = (n + e) % l.length;
                  if (((r = l[i]), (a = t[l[i].id]), !0 !== r.optional && (null == a || "" === a.text.trim())))
                      return i;
              }
              return null;
          })(e, t, n);
}
function lQ(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lJ(e, t, n, l) {
    let r = n.trim(),
        a = e.options.filter((e) => t.includes(e.id)).map((e) => e.label);
    return {
        kind: "multi",
        optionIds: t,
        ...("" === r ? {} : { custom: r }),
        ...(null == l ? {} : { attachment: l.attachment }),
        text: [...a, ...(null == l ? [] : [l.text]), ...("" === r ? [] : [r])].join(", "),
    };
}
let l0 = {
    [lV.rbe.GUILD_TEXT]: "text",
    [lV.rbe.GUILD_VOICE]: "voice",
    [lV.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lV.rbe.GUILD_STAGE_VOICE]: "stage",
    [lV.rbe.GUILD_FORUM]: "forum",
    [lV.rbe.GUILD_MEDIA]: "media",
};
function l1(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lz.A.getChannel(t)?.type) ? void 0 : l0[n];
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
let l2 = { channel: "#", role: "@", user: "@", project: "", server: "" },
    l3 = {
        channel: [eu.default["9+dfPT"], eu.default.pGSJqE],
        role: [eu.default["2VkCoD"], eu.default.c8YlX8],
        user: [eu.default.GZIAxl, eu.default["4bptbQ"]],
        project: [eu.default.twlOb6, eu.default.twlOb6],
        server: [eu.default.ZWXDeI, eu.default.ZWXDeI],
    };
function l5(e, t) {
    return eo.intl.string(l3[e][+!!t]);
}
var l4 = n(658675),
    l7 = n(22231),
    l8 = n(123292),
    l6 = n(900797),
    l9 = n(331322),
    re = n(771871),
    rt = n(700915),
    rn = n(985965),
    rl = n(831819);
function rr(e) {
    let { link: t, disabled: n } = e,
        l = s.useId(),
        [r, a] = s.useState(!1),
        u = s.useRef(null),
        { sentence: o, options: c } = t.data,
        d = c.length > 1,
        f = s.useMemo(() => c.map((e) => ({ name: e.label, value: e.build })), [c]);
    return (
        s.useEffect(() => {
            r && u.current?.querySelector("input:checked")?.focus();
        }, [r]),
        (0, i.jsx)("div", {
            className: rl.Nz,
            children: (0, i.jsxs)(l9.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(rt.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(rn.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: rl.em,
                              children: [
                                  (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(x.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, i.jsx)(l8.Q, {
                                                    text: eo.intl.string(eu.default.I5F6YX),
                                                    textVariant: "body-sm/medium",
                                                    disabled: n,
                                                    onClick: () => a(!0),
                                                }),
                                            ],
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    r && d
                        ? (0, i.jsxs)("div", {
                              ref: u,
                              className: rl.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(re.z, {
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
var ra = n(155078);
function ri(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rs = [];
function ru(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eo.intl.string(eu.default.ZZ641e)
          : eo.intl.string(1 === e.options.length ? eu.default["2g3gk9"] : eu.default.dkzChE);
}
var ro = n(762026);
function rc(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rd(e, t) {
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
var rf = n(682163),
    rm = n(300344),
    rh = n(614733),
    rg = n(904363),
    rp = n(950902),
    rx = n(136722),
    rv = n(778858),
    rb = n(808728),
    rj = n(696451),
    ry = n(71393),
    rw = n(488926),
    rk = n(426035),
    rA = n(246338);
let rS = rx.kg(lV.xBc.VIEW_CHANNEL, lV.xBc.SEND_MESSAGES);
var rC = n(384017);
function rI(e) {
    let {
            guildId: t,
            question: n,
            value: l,
            disabled: r,
            onChange: a,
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
        return l1(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
    return (0, i.jsx)("div", {
        className: rC.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(lO.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(lO.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function rN(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        a = (0, rm.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: a, value: i, disabled: u, onChange: o } = e,
            c =
                ((t = null != r && "channel" === a.input && "safety_alerts_channel" === a.default),
                (n = (0, d.bG)(
                    [e5.Ay],
                    () => {
                        let e = t ? e5.Ay.getProject(l) : null;
                        return null == e ? null : (0, rk.ug)(e);
                    },
                    [l, t],
                )),
                s.useEffect(() => {
                    null == r || null == n || rj.Ay.isMember(r, n) || rv.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, d.bG)(
                    [rb.A, rj.Ay, ry.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = ry.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rb.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let i = (0, rA.Lp)(l, a.channel_filter).find((t) => t.id === e);
                        if (null == i) return null;
                        if (null != n && rj.Ay.isMember(r, n))
                            return rw.$3({ permission: rS, user: n, context: i }) ? i : null;
                        let s = i.permissionOverwrites[r]?.deny ?? rx.BY;
                        return rx.X8(s, rS) ? null : i;
                    },
                    [r, n, t, a.channel_filter],
                )),
            f = s.useRef(null),
            m = s.useRef(!1);
        s.useEffect(() => {
            if (!m.current && !u && null != r) {
                if (null == f.current) {
                    if (i.length > 0) m.current = !0;
                    else if (null != c) {
                        var e;
                        ((f.current = c.id),
                            o(((e = []), l1("channel", [c.id], () => (0, lB.m1)(c, y.default, lK.A), e)), r));
                    }
                    return;
                }
                1 !== i.length || i[0].id !== f.current ? (m.current = !0) : null == c && ((m.current = !0), o([], r));
            }
        }, [c, u, r, o, i]);
    })({ projectId: t, guildId: n, ...r }),
    null == a)
        ? l
        : (0, i.jsx)(rI, { ...r, guildId: n, options: a, placeholder: l5("channel", !0 === r.question.multi_select) });
}
function rE(e) {
    let { guildId: t, ...n } = e,
        l = (0, rg.A)(t);
    return (0, i.jsx)(rI, { ...n, guildId: t, options: l, placeholder: l5("role", !0 === n.question.multi_select) });
}
function r_(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, rh.A)(t);
    return (0, i.jsx)(rI, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: l5("user", !0 === n.question.multi_select),
    });
}
function rM(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lD(t),
        a = s.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === a.length ? n : (0, i.jsx)(rI, { ...l, options: a, placeholder: l5("project", !1) });
}
function rP(e) {
    let t = e.target;
    (0, tY.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rR(e) {
    let { fallback: t, ...n } = e,
        l = (0, lL.z9)("ConjureClarificationEntityPicker"),
        r = s.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(rf.Ay, { guild: e, size: rf.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: rP,
              onMouseUp: rP,
              children: (0, i.jsx)(rI, { ...n, options: r, placeholder: l5("server", !1) }),
          });
}
function rT(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rp.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(rM, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rR, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(rN, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(rE, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(r_, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rL = n(87221),
    rD = n(26430),
    r$ = n(750943),
    rO = n(173936),
    rq = n(95477),
    rF = n(490707),
    rG = n(907702);
function rU(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: a, gone: u, handleError: o } = (0, rF._)(t, n),
        [d, f] = s.useState(null),
        m = null != a && d === a;
    return u
        ? (0, i.jsxs)("span", {
              className: c()(rG.Gt, rG.b6),
              children: [
                  (0, i.jsx)(rL.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eo.intl.string(eu.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: c()(rG.Gt, { [rG.iP]: !m }),
              children:
                  null != a
                      ? (0, i.jsx)("img", {
                            src: a,
                            alt: l,
                            className: rG.Sl,
                            onLoad: (e) => {
                                f(a);
                                let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
                                t > 0 && n > 0 && r({ width: t, height: n });
                            },
                            onError: o,
                            draggable: !1,
                        })
                      : null,
          });
}
function rB(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: a,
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
    return (0, i.jsxs)("div", {
        className: c()(rG.Vs, { [rG.Q9]: s, [rG.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(eg.D, {
                className: c()(rG.Up, { [rG.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": eo.intl.formatToPlainString(eu.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: o && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rG.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rU, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, i.jsx)("span", { className: rG.Gt }),
                            (0, i.jsx)("span", {
                                className: rG.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(l4.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(re.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rG.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, ra.E)(t) : "")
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
                ? (0, i.jsx)("span", {
                      className: rG.B4,
                      children: (0, i.jsx)(eh.m, {
                          text: eo.intl.string(eu.default.HQEXJM),
                          children: (0, i.jsx)(tf.K, {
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
                  ? (0, i.jsx)("span", {
                        className: rG.B4,
                        children: (0, i.jsx)(eh.m, {
                            text: eo.intl.string(eu.default["4/eeDD"]),
                            children: (0, i.jsx)(tf.K, {
                                icon: rD.MaximizeIcon,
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
function rz(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a = !0, onPick: u, own: o } = e,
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
                    Promise.all(n.map((e) => (0, tQ.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, nZ.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        a = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, n0.B)(t, n[l].image.attachment_id),
                                        ...(null != a
                                            ? ((r = Math.max(1, 480 / Math.max(a.width, a.height))),
                                              { width: Math.round(a.width * r), height: Math.round(a.height * r) })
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
    return (0, i.jsxs)("div", {
        className: rG.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: c()(rG.fF, "gallery" === m ? rG.nV : rG.nM, { [rG.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rB,
                                  {
                                      projectId: t,
                                      option: e,
                                      multi: d,
                                      selected: l.includes(e.id),
                                      disabled: r,
                                      reachable: a,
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
                              ? (0, i.jsx)(
                                    rB,
                                    {
                                        projectId: t,
                                        option: b,
                                        multi: d,
                                        selected: o.selected,
                                        disabled: r,
                                        reachable: a,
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
            (0, i.jsx)(rK, {
                projectId: t,
                own: o,
                disabled: r,
                reachable: a,
                uploadText: eo.intl.string(/\bicons?\b/i.test(n.question) ? eu.default.qU4WN6 : eu.default.cbMDDB),
            }),
        ],
    });
}
function rK(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: a } = e,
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
    return (0, i.jsxs)("div", {
        className: rG.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rG.QJ,
                children: [
                    (0, i.jsx)(v.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: r$.ImagePlusIcon,
                        text: a,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, i.jsx)(v.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: rO.LinkIcon,
                              text: eo.intl.string(eu.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rG.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lT.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: rG.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rG.Hs,
                              children: (0, i.jsx)(rq.k, {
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
                          (0, i.jsxs)("div", {
                              className: rG.gd,
                              children: [
                                  (0, i.jsx)(v.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eo.intl.string(eu.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(l8.Q, {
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
                ? (0, i.jsx)(x.E, {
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
function rW(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: a = !0, selected: u } = e,
        o = s.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(eg.D, {
        className: c()(rC.uK, { [rC.ue]: l, [rC.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eo.intl.formatToPlainString(d ? eu.default["2p6UFz"] : eu.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? o : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: a ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, i.jsx)("span", { className: rC.dy, children: (0, i.jsx)(l4.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: rC.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: rC.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: rC.l8,
                        children: (0, i.jsx)(x.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rC.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, i.jsx)(x.E, {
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
                ? (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: rC.rM,
                      children: eo.intl.string(eu.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rH(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return ri(n)
        ? (0, i.jsx)(rz, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rW,
                      {
                          option: e,
                          position: t + 1,
                          disabled: r,
                          selected: o ? l.includes(e.id) : void 0,
                          onPick: s,
                          reachable: a,
                      },
                      e.id,
                  ),
              ),
          });
}
let rV = [],
    rX = [];
function rY(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: a,
            disabled: s,
            ownImage: u,
            ownSelected: o,
        } = e,
        d = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? eo.intl.string(eu.default.tE8qbz) : ru(n);
    return (0, i.jsxs)("div", {
        className: c()(rC.Ge, rC.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rC.aK,
                      children: f,
                  }),
            (0, i.jsx)(rH, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: rd(u, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && ri(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: rC.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rC.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(l7.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: c()(rC.Pu, rC.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: rC.$0,
                      children: (0, i.jsx)(l8.Q, {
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
function rZ(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: a } = e,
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
                                let l = lH(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, a] = s.useState({}),
                [i, u] = s.useState({}),
                o = s.useRef(new Set());
            s.useEffect(() => {
                for (let e of Object.values(l))
                    o.current.has(e.key) ||
                        (o.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, lW.LW)(e, t);
                                a((e) => ({ ...e, [n]: l }));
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
                                    l = i[n.key];
                                return null == l ? [] : [[t, l]];
                            }),
                        ),
                    [i, l],
                ),
                linkFor: s.useCallback(
                    (a) => {
                        let s = l[a],
                            o = null == s ? null : r[s.key],
                            d = n[a]?.[0]?.name,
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
                            p = i[s.key] ?? o.build,
                            x = t.questions.find((e) => e.id === a);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: c[s.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, ro.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, ro.Bw)(g, p),
                            value: p,
                            aria: (0, ro.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [s.key]: e })),
                        };
                    },
                    [i, t, n, l, e, c, r],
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
        Q = ri(z),
        J = Z ? eo.intl.string(eu.default.tE8qbz) : ru(z),
        ee = Z
            ? (h[z.id] ?? rV)
            : ((t = u[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rs),
        et = (function (e, t, n) {
            let [l, r] = s.useState({}),
                [a, i] = s.useState({}),
                [u, o] = s.useState({}),
                c = eo.intl.string(eu.default.wTsP5l),
                d = s.useCallback((e) => l[e] ?? null, [l]),
                f = s.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : rc(t[e.id])),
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
                        if (u) return rd(h, f(s));
                        function g(e) {
                            return i((t) => ({ ...t, [d]: e }));
                        }
                        function p(e) {
                            return { kind: "image", attachment: e.attachment, text: c };
                        }
                        let x = t[d];
                        function v(t) {
                            (r((n) => {
                                let l = n[d];
                                return (
                                    null != l && (0, tQ.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
                                );
                            }),
                                g({ busy: null, error: null }),
                                m ? o((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: p(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(s),
                            busy: a[d]?.busy ?? null,
                            error: a[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? o((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: p(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, tQ.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rc(e[d])) return e;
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
                                (0, tQ.gm)(e, t).then(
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
                    [c, t, l, e, f, n, a],
                );
            return { imageFor: d, selectedFor: f, multiPartFor: m, controlsFor: h };
        })(n, u, o),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ea } = (0, nH.Q)(z.question),
        ei = er === z.question,
        es = ei && V?.id === z.id && V.truncated;
    s.useLayoutEffect(() => {
        if (null == $ || H || !ei) return;
        function e() {
            if (null == $) return;
            let e = $.scrollHeight > $.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe($), () => t.disconnect());
    }, [ei, $, z.id, H]);
    let ec = eo.intl.string(H ? eo.t.iTcuma : eo.t.dcl9MQ),
        ed = s.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let a = lQ(t, n);
                        if ("" !== a) {
                            var i;
                            let s;
                            ((i = () => {
                                let e;
                                return r(
                                    a,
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
                                            a = "entities" === t.kind ? t.entities : [],
                                            i = "entities" === t.kind && a.length > 0 ? t.guildId : void 0,
                                            s = "image" === t.kind || "multi" === t.kind ? t.attachment : void 0;
                                        return [
                                            {
                                                question_id: e.id,
                                                option_ids: l,
                                                ...(null != r && "" !== r ? { custom: r } : {}),
                                                ...(null != s ? { attachment_id: s.id } : {}),
                                                ...(a.length > 0 ? { entities: a } : {}),
                                                ...(null != i ? { guild_id: i } : {}),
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
                                              let r = lH(e, t, [n]);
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
                                    ? i()
                                    : Promise.allSettled(
                                          s.map((e) => {
                                              let { target: t, caller: n, ...l } = e;
                                              return (0, lW.Ol)(t, n, l);
                                          }),
                                      ).then(i));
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
                let t = lZ(l, e, B);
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
                Q ? G || o((e) => ({ ...e, [z.id]: t })) : ev(t);
            },
            [G, Q, z.id, ev],
        ),
        ew = s.useCallback(() => {
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: eo.intl.string(eu.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = s.useMemo(() => (Z ? lJ(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eS = p[z.id] ?? rX,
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
                          ...eS.map((t) => (t.name.startsWith(l2[e]) ? t.name : `${l2[e]}${t.name}`)),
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
                        ? lJ(z, [t.optionId], Y)
                        : lJ(z, [], Y, t)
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
            null != a && (eO(!0), setTimeout(a, 150));
        }, [a]),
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
                          return null == lZ(e, r, n) && "" === lQ(e, r) ? null : r;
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
            Q && !0 !== z.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: rC.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rC.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(l7.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(t0.y, {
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
                              placeholder: eo.intl.string(lX(z) ? eu.default.yLN1x6 : eu.default["tOC+tn"]),
                              "aria-label": eo.intl.formatToPlainString(eu.default["4JeYPB"], { question: z.question }),
                              disabled: G,
                              rows: 1,
                              className: rC.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: c()(rC.$O, { [rC.fI]: eL && !e$, [rC.Oh]: e$ }),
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
            (0, i.jsxs)("div", {
                className: rC.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: D,
                        className: rC.wx,
                        children: [
                            (0, i.jsx)(x.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: c()(lF.TK, rC.R_, { [rC.TB]: "exit" === ea, [rC.JU]: "enter" === ea }),
                                children: er,
                            }),
                            es || H
                                ? (0, i.jsx)("div", {
                                      className: lF.Q7,
                                      children: (0, i.jsx)(eh.m, {
                                          text: ec,
                                          children: (0, i.jsx)(tf.K, {
                                              icon: H ? l6.ChevronSmallUpIcon : nK.ChevronSmallDownIcon,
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
                            null == a
                                ? null
                                : (0, i.jsx)(eg.D, {
                                      className: c()(lF.gb, lF.Q7),
                                      onClick: eq,
                                      "aria-label": eo.intl.string(eu.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(nD.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: rC.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, i.jsxs)("div", {
                            className: rC.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: q,
                                    className: rC.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, i.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rC.aK,
                                                  children: J,
                                              }),
                                        (0, i.jsx)(rH, {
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
                                                                  ((n = t[z.id] ?? rV),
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
                                            ? (0, i.jsx)(rT, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eS,
                                                  disabled: G,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: lY(z) ? null : eV,
                                              })
                                            : null,
                                        null != eC ? (0, i.jsx)(rr, { link: eC, disabled: G }) : null,
                                        null != z.note
                                            ? (0, i.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rC.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        lY(z) ? eV : null,
                                        !0 === z.upload
                                            ? (0, i.jsx)("div", {
                                                  className: rC.$0,
                                                  children: (0, i.jsx)(l8.Q, {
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
                                    : (0, i.jsx)(
                                          rY,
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
            U > 1 || Z || Q || null != z.input || !0 === z.optional || lX(z)
                ? (0, i.jsxs)("div", {
                      className: lF.qr,
                      children: [
                          (0, i.jsx)(x.E, {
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
                          (0, i.jsxs)("div", {
                              className: lF.zt,
                              children: [
                                  ej
                                      ? (0, i.jsx)(l8.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eo.intl.string(eu.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, i.jsx)(v.$, {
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
var rQ = n(557744),
    rJ = n(223347),
    r0 = n(611599);
n(205816);
var r1 = n(155718),
    r2 = n(886094);
function r3(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let r5 = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function r4(e) {
    let t = Object.hasOwn(r5, e) ? r5[e] : e;
    return Object.hasOwn(lV.xBc, t) ? lV.xBc[t] : null;
}
function r7(e) {
    return e.type === r1.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === r1.kc.USER || e.type === r1.kc.MESSAGE
          ? ""
          : "/";
}
let r8 = new r0.Vy("allowConjurePlanPermissions"),
    r6 = new Map();
async function r9(e, t) {
    if (r6.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e5.Ay.getProject(e);
        if (null != n && null == n.guild_id) return;
        if (null == e5.Ay.getIntegrationStatus(e))
            try {
                await (0, tP.U1)(e);
            } catch (e) {
                r8.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e5.Ay.getProject(e),
                r = l?.guild_id == null ? null : ry.A.getGuild(l.guild_id),
                a = e5.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e4.Qq)(a)) return null;
            let i = rx.WQ(rx.iu(a?.approved_bot_permissions ?? "0"), rx.iu(a?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = r4(t);
                    return null == n || rx.aI(n, lV.xBc.ADMINISTRATOR) || rx.X8(i, n) ? e : rx.WQ(e, n);
                }, rx.BY);
            return rx.aI(s, rx.BY) ? null : (0, rk.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tP.rj)(e, l);
            } catch (e) {
                r8.warn("Could not allow the plan permissions", e);
            }
    })();
    r6.set(e, n);
    try {
        return (await n, !0);
    } finally {
        r6.get(e) === n && r6.delete(e);
    }
}
function ae(e) {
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
var at = n(890698),
    an = n(27232),
    al = n(505930);
let ar = [1, 2, 3, 4, 5];
n(786986);
var aa = n(693654);
function ai(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        a = s.useId(),
        u = s.useId();
    return (0, i.jsxs)("div", {
        className: aa.zm,
        children: [
            (0, i.jsx)(x.E, { id: a, variant: "body-sm/medium", color: "text-default", children: (0, at.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": a,
                "aria-required": !0,
                className: aa.uf,
                children: ar.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? an.StarIcon : al.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: aa.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: aa.hF,
                                    "aria-label": (0, at.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: c()(aa.d4, { [aa.cO]: a }),
                                    children: (0, i.jsx)(s, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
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
function as(e) {
    let { pending: t } = e,
        n = (0, at.PM)(t),
        l = s.useId();
    return (0, i.jsxs)("section", {
        className: aa.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: aa.X8,
                children: (0, i.jsx)(eh.m, {
                    text: eo.intl.string(eo.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(tf.K, {
                        "aria-label": eo.intl.string(eo.t.WAI6xu),
                        icon: nD.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(l9.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(l9.B, {
                        gap: 4,
                        className: aa.wx,
                        children: [
                            (0, i.jsx)(p.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eo.intl.string(eu.default.GVLtfq),
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(l9.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    ai,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lq.f, {
                        label: eo.intl.string(eu.default.d28g0o),
                        placeholder: eo.intl.string(eu.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, i.jsx)(l9.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(v.$, {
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
var au = n(894443),
    ao = n(525530),
    ac = n(564963),
    ad = n(442331),
    af = n(513425);
function am(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eo.intl.string(eu.default.F2yVHg) };
}
var ah = n(512976),
    ag = n(661095);
let ap = new Set(),
    ax = new Set();
function av(e) {
    return (
        ax.add(e),
        () => {
            ax.delete(e);
        }
    );
}
function ab(e) {
    if (!ap.has(e)) for (let t of ((ap = new Set([...ap, e])), ax)) t();
}
function aj() {
    return s.useSyncExternalStore(av, () => ap);
}
function ay(e) {
    if ("assistant" !== e.role) return null;
    let t = am(e.projectEvent);
    return null != t ? t : (0, nF.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function aw(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let a = e.length - 1; a >= 0; a--) {
        let i = e[a],
            s = null != i ? ay(i) : null;
        if (null == i || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(i.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ak(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eo.intl.string(eu.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let a = e[r];
                null != a &&
                    ("user" === a.role ? (l = l || a.content.trim() === n) : l && null != ay(a) && t.add(a.id));
            }
            return t;
        })(t).has(e)
    );
}
let aA = [];
function aS(e, t, n) {
    let l = aj(),
        r = (0, d.bG)([af.A], () => null != n && ak(n, af.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, d.bG)([af.A], () => null != n && aw(af.A.getMessages(e)).has(n), [e, n]),
        summary: (0, d.yK)(
            [ad.A, lz.A],
            () => {
                var n;
                let l = ad.A.getSettings(e);
                return null == t || null == l
                    ? aA
                    : ((n = (e) => lz.A.getChannel(e)?.name ?? null),
                      (0, ah.f8)(t, l).flatMap((e) => {
                          let t = (0, ah.Fk)(e, l);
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
                                                      })(t.def, (0, ag.MQ)(l, t.def), n),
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
function aC(e, t) {
    if ("keys" === e.kind) {
        let { request: n, status: l } = e,
            r = new Set((t?.secrets ?? []).filter((e) => e.set).map((e) => e.name)),
            a = n.fields.filter((e) => !r.has(e.name)).length;
        return {
            status: "received" === l ? "saved" : l,
            presentation: "button",
            needed: "open" !== l ? 0 : a > 0 ? a : n.fields.length,
            form: { kind: "keys", request: n },
        };
    }
    let { request: n, askId: l, saved: r, superseded: a } = e;
    return {
        status: !(function (e, t, n) {
            if (!n || null == t) return !1;
            let l = (0, ah.f8)(e, t);
            return l.length > 0 && 0 === (0, ah.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? a
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, ah.xn)(n, t),
        needed: (0, ah.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let aI = new Set();
function aN(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, e$.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tU.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => ab(a) : void 0,
    });
}
var aE = n(694264);
function a_(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = s.useCallback(() => aN(t, n.form), [n, t]),
        a = eo.intl.string(eu.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: aE.M,
        "aria-label": a,
        children: [
            (0, i.jsxs)("div", {
                className: aE.P,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: a }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eo.intl.formatToPlainString(eu.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(v.$, { variant: "primary", size: "sm", text: eo.intl.string(eu.default.OCzOAI), onClick: r }),
            (0, i.jsx)(eh.m, {
                text: eo.intl.string(eu.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(tf.K, {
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
var aM = n(975571),
    aP = n(427123);
let aR = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var aT = n(874421),
    aL = n(932111),
    aD = n(940874);
function a$(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aD.tp)(e, t.id, n);
}
var aO = n(404373),
    aq = n(89222);
function aF(e) {
    return "" !== aq.A.getDraft(e).trim();
}
var aG = n(29080);
function aU(e) {
    var t;
    let n,
        l,
        { steps: r, content: a, hasProposal: i, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nq.B4)(r),
        c = o.filter((e) => "message" === e.type).at(-1),
        d =
            !i &&
            null != c &&
            ((t = c.content),
            (n = t.trim()),
            (l = a.trim()),
            "" !== n && "" !== l && (n === l || (t.length >= 16e3 && l.startsWith(n))))
                ? c
                : null,
        f = o.filter((e) => e !== d),
        m = f.filter((e) => "message" === e.type).at(-1),
        h = !i && !s && "" !== a.trim();
    return {
        streamed: f,
        lastStreamedMessage: m,
        replyKey: d?.key,
        showsClosingMessage: h,
        closingContent: h ? a.trim() : "",
        attachmentsHost: (function (e) {
            let { hasAttachments: t, showsClosingMessage: n, endsOnStreamedMessage: l } = e;
            return t ? (n ? "closing" : l ? "streamed" : "standalone") : "none";
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nq.Lf)(r) }),
    };
}
var aB = n(62617),
    az = n(182368);
let aK = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aW = {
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
    aH = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, aB.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: a = 64 } = e,
                    u = s.useMemo(
                        () => (0, aB.H)({ width: a, height: a, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [a],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, aB.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: az.u, tint: "var(--illo-purple-40)" },
    };
function aV(e) {
    return { ...aH[e], name: eo.intl.string(aW[e]()) };
}
function aX(e) {
    return aK.includes(e) ? aV(e) : void 0;
}
function aY(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aK.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aK[(t + n) % aK.length]);
            }),
            l
        );
    })(e))
        t.set(n, aV(l));
    return t;
}
function aZ(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eo.intl.string(eu.default.KcFvbo);
}
function aQ(e) {
    let t = (0, nq.SY)(e.steps);
    return null != t ? (0, nq.WQ)(t) : aZ(e.task);
}
function aJ(e) {
    let t = aY(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? aX(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aZ(e.task),
                      todoId: e.task.todoId,
                      line: aQ(e),
                  },
              ];
    });
}
function a0(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nq.SY)(n.steps),
        d = o
            ? aQ(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aZ(e));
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
                                  duration: (0, nz.MB)(e.durationMs),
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
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          n.steps.length > 0
                              ? (0, i.jsx)("ol", {
                                    className: nV.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(lu, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, i.jsx)(
                                  "div",
                                  {
                                      className: nV.iq,
                                      children: (0, i.jsx)(li, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nX, {
        glyph: (0, i.jsx)(nU.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: aZ(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: nV.nC,
                children: (0, i.jsx)(l, { size: 24, alt: "", ariaHidden: !0 }),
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
var a1 = n(998445),
    a2 = n(643210),
    a3 = n(648127),
    a5 = n(372795),
    a4 = n(163897);
let a7 = "conjure-browser-viewer";
function a8(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, d.yK)(
            [a2.A],
            () =>
                n.flatMap((e) => {
                    let n = a2.A.getTab(t, e);
                    return null == n ? [] : [n];
                }),
            [t, n],
        );
    if (0 === l.length) return null;
    let r = l.map((e) => {
        let { session: t } = e;
        return t.id;
    });
    return (0, i.jsx)("ul", {
        className: a4.kR,
        "aria-label": eo.intl.string(eu.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(a6, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function a6(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [a, u] = (function () {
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
        o = (0, e$.Ry)(a7),
        [d, f] = s.useState(!1),
        m = s.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, a3.i)(l.session);
    return (0, i.jsxs)(eg.D, {
        innerRef: a,
        className: c()(a4.Nr, h && a4.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, e$.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: a7 },
                )
            );
        },
        "aria-label": eo.intl.formatToPlainString(eu.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: a4.Gt,
                children: [
                    (0, i.jsx)(a5.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || o || h,
                        className: a4.Ji,
                        "aria-label": eo.intl.formatToPlainString(eu.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: a4.qf,
                              children: (0, i.jsx)(a1.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: a4.HS,
                              children: (0, i.jsx)(x.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eo.intl.string(eu.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: a4.pG,
                children: [
                    (0, i.jsx)("span", { className: c()(a4.W9, h && a4.oM) }),
                    (0, i.jsx)(x.E, {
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
var a9 = n(268409);
let ie = new WeakMap(),
    it = new WeakMap();
function il(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        a = s.useMemo(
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
            [af.A],
            () => {
                if (0 === a.length) return a;
                let e = (function (e) {
                    let t = ie.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = it.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), it.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (ie.set(e, n), n);
                })(af.A.getMessages(t));
                return a.filter((t) => e.get(t) === n);
            },
            [a, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: a9.h, children: (0, i.jsx)(a8, { projectId: t, sessionIds: u }) });
}
var ir = n(765178),
    ia = n(413334);
function ii(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: a,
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
                a = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(e)?.owner_user_id, [e]),
                i = (0, d.bG)(
                    [af.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eo.intl.string(eu.default.Mt9ElY),
                                a = eo.intl.string(eu.default.peWVwI),
                                i = !1;
                            for (let t of e.slice(l + 1)) {
                                if ("user" !== t.role) {
                                    if (i) break;
                                    continue;
                                }
                                if (((i = !0), null == n || t.user_id !== n)) continue;
                                let e = t.content.trim();
                                if (e === r) return "allowed";
                                if (e === a) return "declined";
                            }
                            return null;
                        })(af.A.getMessages(e), t, a),
                    [e, t, a],
                ),
                [u, o] = s.useState(null),
                c = i ?? u,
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
                            (p(e), ir.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            ir.O.announce(eo.intl.string(eu.default["3uwqln"]), "polite"),
                            l(eo.intl.string(eu.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = s.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        ir.O.announce(eo.intl.string(eu.default["7xEld5"]), "polite"),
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
        null != a && m.current && f.current?.focus();
    }, [a]);
    let h = null;
    return (
        "allowed" === a
            ? (h = eo.intl.string(eu.default["3uwqln"]))
            : "declined" === a
              ? (h = eo.intl.string(eu.default["7xEld5"]))
              : o && (h = eo.intl.string(eu.default.h9mXYY)),
        (0, i.jsx)(lv, {
            title: eo.intl.string(eu.default["6dsBR+"]),
            children: (0, i.jsx)("div", {
                className: ia.r,
                children: (0, i.jsxs)(l9.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, i.jsx)(x.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, i.jsx)(x.E, { variant: "body-sm/normal", children: eo.intl.string(eu.default.VKVKOD) }),
                        (0, i.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eo.intl.string(eu.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, i.jsxs)(l9.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, i.jsx)(v.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eo.intl.string(eu.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, i.jsx)(v.$, {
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
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: c,
                              })
                            : null,
                        null != h
                            ? (0, i.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, i.jsx)(x.E, {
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
var is = n(469393);
function iu(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eO.lG)(t.authored_at);
    return (0, i.jsx)(lv, {
        title: eo.intl.string(eu.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: is.r,
            children: [
                (0, i.jsxs)("div", {
                    className: is.z,
                    children: [
                        (0, i.jsx)(x.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, i.jsx)(v.$, {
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
var io = n(288610),
    ic = n(493490),
    id = n(17742);
let im = [];
function ih(e) {
    let t = (0, d.bG)([ic.A], () => (null != e ? ic.A.getCaptures(e) : im)),
        n = (0, d.bG)([ic.A], () => (null != e ? ic.A.getSelectedCapture(e) : null)),
        [l, r] = s.useState(null),
        a = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        s.useEffect(() => {
            if (null == e || null == n || null == a) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, id._F)(e, n);
                        t || r({ key: a, url: l });
                    } catch {}
                })(),
                () => {
                    t = !0;
                }
            );
        }, [e, n, a]),
        { captures: t, selected: n, src: null != l && l.key === a ? l.url : null }
    );
}
var ig = n(714917),
    ip = n(970211);
function ix(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: a,
        } = (function (e, t) {
            let n = (0, d.bG)([ig.A], () => (null != e ? ig.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, a] = s.useState(null),
                [i, u] = s.useState(null),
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
                                r = await (0, n8.Mg)(e, l);
                            } catch {
                                r = t;
                            }
                            n || a(r);
                        })(e, l),
                        () => {
                            n = !0;
                        }
                    );
                }, [e, l, t]));
            let f = null != l ? r : null,
                m = null == l || (null != f && f === i) ? t : f,
                h = s.useCallback(() => {
                    m === f && u(f);
                }, [m, f]);
            return { src: null == e || null != n || o ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        u = ih(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: ip.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: c()(ip.LO, { [ip.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: a,
            });
}
function iv(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let ib = ["command", "user_command", "message_command", "message"],
    ij = new Set([r1.kc.CHAT, r1.kc.USER, r1.kc.MESSAGE]);
function iy(e) {
    return e.type ?? r1.kc.CHAT;
}
function iw(e) {
    return ij.has(iy(e));
}
function ik(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function iA(e, t) {
    let n = ib.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !ik(e)), ...n.filter(ik)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || ik(r) || l.push(r);
    }
    return ib.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function iS(e, t, n) {
    let l = e.bot?.example_exchanges ?? [],
        r = { kind: "event", user: "", bot: n.event };
    if ("events" === t) {
        let e = l.slice(0, 3).map((e) => {
            let { bot: t } = e;
            return "" !== t.trim() ? { ...r, bot: t } : r;
        });
        return e.length > 0 ? e : [r];
    }
    let a = l.flatMap((e) => {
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
        i = { kind: "message", user: n.message, bot: n.reply };
    if ("messages" === t && 0 === a.length) return [i];
    let s = e.commands.filter(iw).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (iy(e)) {
                    case r1.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case r1.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(ik),
        o = a.length > 0 ? iA([...a, ...u], !0) : iA("both" === t ? [...s, i] : s, !1);
    return o.length > 0 ? o : [r];
}
var iC = n(377941),
    iI = n.n(iC);
let iN = {
        [eH.q7.APP_CHANNEL]: eu.default["3/aHX6"],
        [eH.q7.VOICE_CHANNEL]: eu.default["3/aHX6"],
        [eH.q7.ACTIVITY]: eu.default["3/aHX6"],
        [eH.q7.OVERLAY]: eu.default["rPpf5/"],
        [eH.q7.PROFILE_WIDGET]: null,
        [eH.q7.AUTOMOD]: null,
        [eH.q7.BOT]: null,
        [eH.q7.APPLICATION_COMMANDS]: null,
    },
    iE = [eH.q7.ACTIVITY, eH.q7.APP_CHANNEL, eH.q7.VOICE_CHANNEL, eH.q7.OVERLAY];
function i_(e) {
    return iE.find((t) => iv(e, t)) ?? null;
}
let iM = 1920 / 1018;
function iP(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let iR = iP(24, 1018),
    iT = iP(24, 1920);
function iL(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var iD = n(90947),
    i$ = (((r = {}).IMAGE = "image"), r),
    iO = (((a = {}).PRIVATE = "private"), (a.PUBLIC = "public"), a),
    iq = n(773669);
let iF = [],
    iG = {},
    iU = {};
function iB(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function iz(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: i$.IMAGE,
        visibility: iO.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var iK = n(127258),
    iW = n(803306),
    iH = n(587895),
    iV = n(432005),
    iX = n(963852),
    iY = n(95701),
    iZ = n(619019);
let iQ = new iY.nA({ id: "1337", guild_id: "1337", type: lV.rbe.GUILD_TEXT, name: "preview" });
function iJ(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        a = (0, d.bG)([y.default], () => y.default.getUser(e), [e]);
    return (
        s.useEffect(() => {
            r && a?.username !== t && (0, iW.nj)(new iZ.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, a, e, t, l, n]),
        a
    );
}
let i0 = /^@\S+/;
var i1 = n(775602);
let i2 = [eu.default["3eTjcV"], eu.default.l3j5nS];
var i3 = n(486020),
    i5 = n(46054),
    i4 = n(200700);
let i7 = {
        alert: { label: () => eo.intl.string(eu.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eo.intl.string(eu.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eo.intl.string(eu.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eo.intl.string(eu.default.RGzFNK), blockedStyle: !1 },
    },
    i8 = {
        blocked: { label: () => eo.intl.string(eu.default.YdnZ8q), tone: "red" },
        alert: { label: () => eo.intl.string(eu.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eo.intl.string(eu.default.RGzFNK), tone: "green" },
    },
    i6 = ["blocked", "alert", "allowed"],
    i9 = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function se(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eo.intl.formatToPlainString(eo.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, i4.getFriendlyDurationString)(n))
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
var st = n(984097),
    sn = n(13673);
let sl = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sr(e) {
    let { example: t } = e,
        n = se(t);
    return null == n
        ? null
        : (0, i.jsx)(x.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let sa = ["glazedgamer", "sprinkles", "donutking"];
function si(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = i7[n.outcome];
    return (0, i.jsxs)("li", {
        className: c()(st.nM, { [c()(st.HV, sn.DX)]: s }),
        children: [
            (0, i.jsx)(lp.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: st.my,
                children: (0, i.jsx)(ep.eu, {
                    src: (0, i3.AE)(void 0, void 0),
                    size: em._3.SIZE_24,
                    "aria-label": eo.intl.string(eu.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: st.fw,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), i5.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(sr, { example: n }) : null,
                ],
            }),
        ],
    });
}
function ss(e) {
    let { group: t, firstIndex: n } = e,
        l = s.useId(),
        r = i8[t.section],
        a = new Set(t.examples.map(se)),
        u = 1 === a.size ? t.examples.map(se)[0] : null;
    return (0, i.jsxs)("div", {
        className: st.UO,
        children: [
            (0, i.jsxs)("div", {
                className: st.RZ,
                children: [
                    (0, i.jsx)(x.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: sl[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(x.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: st.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, i.jsx)(x.E, {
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
            (0, i.jsx)("ul", {
                className: st.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(si, { example: e, username: sa[(n + t) % sa.length], showReason: a.size > 1 }, t),
                ),
            }),
        ],
    });
}
function su(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            i6
                .map((e) => ({ section: e, examples: t.filter((t) => i9[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: st.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: st.hk,
                      children: (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, i.jsx)(
                    ss,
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
var so = n(276293),
    sc = n(460905),
    sd = n(110384),
    sf = n(365199),
    sm = n(633018),
    sh = n(763754),
    sg = n(267508),
    sp = n(194085),
    sx = n(20851),
    sv = n(692508),
    sb = n(798819);
function sj(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: c()(sb.item, sb.labelContainer, sb.colorDefault, {
            [sb.focused]: !0 === t.highlighted,
            [sb.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: sb.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: sb.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: c()(sb.label, sv.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: sb.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: sb.icon }),
                  })
                : null,
        ],
    });
}
function sy(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = s.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: c()(t, sv.ak) });
                      }
                    : void 0,
            [l],
        ),
        a =
            "message" === t
                ? { label: eo.intl.string(eo.t["5IEsGx"]), icon: sd.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eo.intl.string(eo.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: c()(sb.menu, sv.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: sb.scroller,
            children: [
                (0, i.jsx)(sj, { item: a }),
                (0, i.jsx)("div", { className: sb.separator }),
                (0, i.jsx)(sj, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sw() {}
function sk(e) {
    let t,
        n,
        l,
        r,
        a,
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
        (r = (0, d.bG)([iH.A], () => iH.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (a = n?.name ?? eo.intl.string(eu.default.JEYq8M)),
        (u = (0, d.bG)([y.default], () => (null != l ? y.default.getUser(l) : void 0), [l])),
        (f = iJ("31337", a, { bot: !0, enabled: !(o = u?.bot === !0) })),
        (m = o ? u : f),
        (h = iJ("31338", eo.intl.string(eu.default["9iAOsw"]), { discriminator: "0003" })),
        (g = iJ("31339", (0, eb.mG)(t) ?? "", { enabled: null != t })),
        {
            items: s.useMemo(
                () =>
                    null == t || null == g || null == m || null == h
                        ? []
                        : (function (e, t, n) {
                              var l, r, a;
                              let { bot: i, currentUser: s, viewer: u, member: o } = t,
                                  c = [];
                              function d(e, t) {
                                  let {
                                          interactionName: n,
                                          messageType: l,
                                          menu: r,
                                      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                      a = String(c.length + 1),
                                      i = (0, iV.rh)({
                                          ...(0, iX.Ay)({
                                              channelId: iQ.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lV.lAJ.DEFAULT,
                                          }),
                                          id: a,
                                          state: lV.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: a,
                                                        name: n,
                                                        type: iK.G.APPLICATION_COMMAND,
                                                        user: (0, iX.Vi)(s),
                                                    },
                                                }
                                              : {}),
                                      });
                                  c.push({ key: a, record: i, isCommandReply: null != n, menu: r });
                              }
                              for (let t of e)
                                  switch (t.kind) {
                                      case "command":
                                          d(t.bot, i, {
                                              interactionName: t.user.trim().replace(/^\//, "").split(/\s+/)[0] ?? "",
                                              messageType: lV.lAJ.CHAT_INPUT_COMMAND,
                                          });
                                          break;
                                      case "user_command":
                                      case "message_command": {
                                          let e = "user_command" === t.kind;
                                          (d(e ? n.memberMessage : n.targetMessage, e ? o : s, {
                                              menu: { target: e ? "user" : "message", commandName: t.user },
                                          }),
                                              d(t.bot, i, {
                                                  interactionName: t.user,
                                                  messageType: lV.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(i0, `<@${i.id}>`)), s),
                                              d(((r = t.bot), r.includes("<@") ? r : `<@${u.id}> ${r}`), i));
                                          break;
                                      case "event":
                                          d(((a = t.bot), a.split(`@${o.username}`).join(`<@${o.id}>`)), i);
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
    let k = iQ.name;
    return (0, i.jsxs)("div", {
        className: sv.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: sv.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(so.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: c()(sv.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? sv.Rz : void 0,
                            children: [
                                (0, i.jsx)(sx.A, {
                                    message: n,
                                    channel: iQ,
                                    author: (0, sh.FT)(n.author, iQ),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(sg.A, { message: n, channel: iQ }) : void 0,
                                    usernameClassName: r?.target === "user" ? sv.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: sv.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(sp.Ay, {
                                              children: [
                                                  (0, i.jsx)(sp.qv, {
                                                      label: eo.intl.string(eo.t.lfIHs4),
                                                      icon: sc.ReactionIcon,
                                                      onClick: sw,
                                                  }),
                                                  (0, i.jsx)(sp.qv, {
                                                      label: eo.intl.string(eo.t["5IEsGx"]),
                                                      icon: sd.ArrowAngleLeftUpIcon,
                                                      onClick: sw,
                                                  }),
                                                  (0, i.jsx)(sp.qv, {
                                                      label: eo.intl.string(eo.t["UKOtz+"]),
                                                      icon: sf.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sw,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? sv.ET : sv.je,
                                          inert: !0,
                                          children: (0, i.jsx)(sy, {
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
            (0, i.jsxs)("div", {
                className: sv.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(sm.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(x.E, {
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
var sA = n(332173);
function sS(e) {
    let { name: t } = e;
    return (0, i.jsxs)(sA.A, { children: ["/", t] });
}
function sC(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(iI());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(sS, { name: e.name }, e.start) : e.text));
}
n(827669);
var sI = n(757789),
    sN = n(26137),
    sE = n(231483),
    s_ = n(558393);
let sM = { frame: eu.default.Z2bt4u, bot: eu.default.EbvC13, commands: eu.default.EbvC13, automod: eu.default.tiMvei },
    sP = {
        user_widget: { server: eu.default.VlI3et, personal: eu.default.njJ4YL },
        overlay_widget: { server: eu.default.nUcjJ1, personal: eu.default.RDpKqP },
    };
function sR(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sT = n(573634);
let sL = {
    frame: tv.GameControllerIcon,
    overlay_widget: sI.WindowTopIcon,
    user_widget: sN.UserCircleIcon,
    bot: tb.RobotIcon,
    commands: tb.RobotIcon,
    automod: sE.ShieldIcon,
};
function sD(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: c()(sT.e7, l),
        children: [(0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function s$(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: sT.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: sT.jw,
                    children: (0, i.jsx)(x.E, {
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
function sO(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: sT.lj,
        children: [
            (0, i.jsx)("span", {
                className: c()(sT.Vo, sT.G),
                children: (0, i.jsx)(th.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: sT.aV,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sq(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: sT.wZ,
        children: t.map((e, t) => {
            let n = r7(e),
                l = e.description?.trim() ?? "";
            return (0, i.jsx)(
                "li",
                {
                    children: (0, i.jsxs)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, i.jsx)(sS, { name: e.name })
                                : (0, i.jsx)(sA.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sF(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: sT.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: sT.Aw,
                    children: (0, i.jsx)(x.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(sC, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sG(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = sR(t) ? th.AppsIcon : sL[t.kind],
        o = (function (e, t) {
            if (sR(e)) return eo.intl.string(eu.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sP[e.kind];
                return eo.intl.string(t ? n.server : n.personal);
            }
            return eo.intl.string(sM[e.kind]);
        })(t, n),
        c = n && t.kind in sP ? eo.intl.string(eu.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: sT.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: sT.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: sT.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(x.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: sT.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(x.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(sC, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sF, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: sT.PG, children: a }) : null,
        ],
    });
}
function sU(e) {
    var t;
    let n,
        l,
        r,
        { appName: a, inServer: u, guild: o, intro: c, proposal: d, renderPreview: f, commandNames: m } = e,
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
                                let n = t.map(iI()).join("|");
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
    return (0, i.jsxs)("div", {
        className: sT.aN,
        children: [
            (0, i.jsxs)("div", {
                className: sT.Lv,
                children: [(0, i.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: a }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    s.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: sT.yF, role: "separator" }),
                            (0, i.jsx)(sG, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? s_.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eu.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = r4(e)) ? (0, r2.A)(t, r) : r3(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eu.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: r3,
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
                                                  return (0, i.jsx)(
                                                      sD,
                                                      { caption: n, children: (0, i.jsx)(s$, { labels: l }) },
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
                                                            (0, i.jsx)(
                                                                sD,
                                                                {
                                                                    className: sT.Iw,
                                                                    caption: eo.intl.formatToPlainString(
                                                                        eu.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: sT.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sO,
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
                                                                (0, i.jsx)(
                                                                    sD,
                                                                    {
                                                                        caption: eo.intl.string(eu.default.MY6UGJ),
                                                                        children: (0, i.jsx)(s$, { labels: r }),
                                                                    },
                                                                    "features",
                                                                ),
                                                            ),
                                                        l
                                                    );
                                                })(e, t),
                                                ...a,
                                            ];
                                        case "bot":
                                        case "commands":
                                            return [
                                                ...(0 === e.commands.length
                                                    ? []
                                                    : [
                                                          (0, i.jsx)(
                                                              sD,
                                                              {
                                                                  caption: eo.intl.string(eo.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sq, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...a,
                                            ];
                                        default:
                                            return a;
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
var sB = n(633075),
    sz = n(591410),
    sK = n(27399);
function sW(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, d.bG)([y.default], () => y.default.getCurrentUser()),
        r = s.useMemo(() => new sB.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sK.H,
              children: (0, i.jsx)(sz.A, {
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
var sH = n(443863);
function sV(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: iP(a.width * t, 1920), height: iP(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ix, { projectId: n }),
            (0, i.jsx)("div", {
                className: sH.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": iR,
                    "--custom-conjure-plan-overlay-widget-end": iT,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sH.M7, onError: s }),
            }),
        ],
    });
}
function sX(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, tQ.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, nZ.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, n0.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sY(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sZ(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: a } = e,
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sY(50);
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
                        t || a(e));
                })(e),
                () => {
                    ((t = !0), n.forEach((e) => URL.revokeObjectURL(e)));
                }
            );
        }, [a]),
        (0, i.jsx)("div", {
            ref: u,
            className: c()(sH.nj, sH.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(iM) },
            children: (0, i.jsx)(sV, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sQ(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rF._)(t, r);
    return s
        ? null
        : (0, i.jsx)(eg.D, {
              className: sH.xX,
              onClick: () => sX(t, [{ id: r, alt: l }], 0),
              "aria-label": eo.intl.string(eu.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sH.sN, onError: u }),
          });
}
function sJ(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: a, gone: u, handleError: o } = (0, rF._)(t, r),
        [f, m] = s.useState(!1),
        [h, g] = s.useState(!1),
        {
            slide: p,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, d.bG)([i1.Ay], () => i1.Ay.useReducedMotion),
                [r, a] = s.useState(0),
                [i, u] = s.useState(!1),
                o = t && !l && !n && !i,
                c = l && !i ? 0 : r;
            s.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => a((e) => (e + 1) % i2.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = s.useCallback((e) => {
                    (u(!0), a(e));
                }, []),
                m = s.useCallback(() => f(c), [f, c]);
            return { slide: c, labels: i2.map((e) => eo.intl.string(e)), pick: f, hold: m };
        })({ ready: null != a, paused: f || h }),
        j = eo.intl.string(eu.default.mjryK4),
        y = eo.intl.string(eu.default["rPpf5/"]),
        { generateImage: w } = (0, io.R)({
            renderComponent: (e) =>
                null == a ? null : (0, i.jsx)(sZ, { ...e, projectId: t, src: a, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sH.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(eg.D, {
                      className: c()(sH.xX, sH.nj, { [sH.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(iM) },
                      onClick: () =>
                          (async function (e) {
                              let t,
                                  {
                                      projectId: n,
                                      id: l,
                                      widgetAlt: r,
                                      sceneAlt: a,
                                      startingIndex: i,
                                      captureScene: s,
                                  } = e;
                              try {
                                  t = await (0, tQ.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sY(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, nZ.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, n0.B)(n, l) },
                                      ...(null == o ? [] : [{ type: "IMAGE", url: o, alt: a }]),
                                  ],
                                  startingIndex: null == o ? 0 : i,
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
                              captureScene: null == a ? null : w,
                          }),
                      "aria-label": eo.intl.string(eu.default.TvAPIm),
                      children:
                          null == a
                              ? null
                              : 0 === p
                                ? (0, i.jsx)("img", { src: a, alt: j, className: sH.Ac, onError: o })
                                : (0, i.jsx)(sV, { projectId: t, src: a, alt: y, size: l, onError: o }),
                  }),
                  (0, i.jsx)("div", {
                      className: sH._4,
                      role: "group",
                      "aria-label": eo.intl.string(eu.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              eg.D,
                              {
                                  className: c()(sH.c, { [sH.Cw]: p === t }),
                                  "aria-pressed": p === t,
                                  onClick: () => b(t),
                                  children: (0, i.jsx)(x.E, {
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
function s0(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rF._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(eg.D, {
                  className: sH.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sH.rA, onError: u }),
              }),
          });
}
function s1(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eo.intl.formatToPlainString(eu.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sH.Op,
              children: (0, i.jsxs)("div", {
                  className: sH.uW,
                  children: [
                      (0, i.jsx)(x.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eo.intl.string(eu.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sH.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(s0, { projectId: t, id: r, alt: a, onOpen: () => sX(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function s2(e) {
    var t;
    let n,
        l,
        r,
        a,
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
            ((n = iv(p, eH.q7.APPLICATION_COMMANDS)),
            (l =
                iv(p, eH.q7.BOT) || n
                    ? null != p.bot
                        ? p.bot.interaction
                        : n && p.commands.some(iw)
                          ? "commands"
                          : null
                    : null),
            (r = s.useMemo(
                () =>
                    null == l
                        ? []
                        : iS(p, l, {
                              message: eo.intl.string(eu.default.J7qggf),
                              reply: eo.intl.string(eu.default.nqYtiy),
                              event: eo.intl.string(eu.default["05lU9W"]),
                          }),
                [p, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = iU } = t,
                r = (0, d.bG)([iq.default], () => iq.default.locale),
                a = (0, d.bG)([e5.Ay], () => {
                    let t = e5.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                i = (function (e, t) {
                    let [n, l] = s.useState(iG);
                    return (
                        s.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, tQ.PK)(e, l.id).then(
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
                                                          ...iB(n),
                                                          ...(null != n.fallback ? { fallback: iB(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let a = iD.uW.safeParse(r);
                                  if (!a.success) return null;
                                  let i = a.data;
                                  return null == i[e6.m.WIDGET_TOP] || null == i[e6.m.WIDGET_BOTTOM]
                                      ? null
                                      : {
                                            locale: l,
                                            surfaceConfigs: i,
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
                                                    for (let [e, a] of Object.entries(t.sample_data ?? {}))
                                                        if ("image" === l.get(e)) {
                                                            let t = n[String(a)];
                                                            null != t &&
                                                                (r[e] = {
                                                                    type: iD.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof a
                                                                ? (r[e] = { type: iD.oG.NUMBER, value: a })
                                                                : (r[e] = { type: iD.oG.STRING, value: a });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(iz),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: iF,
                                            },
                                        };
                              })(n, l, i, r),
                    [n, l, i, r],
                );
            return s.useMemo(() => (null == a || null == u ? null : { applicationId: a, rendererProps: u }), [a, u]);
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
                        .filter((e) => "/" === r7(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((u =
                null == (a = i_(p))
                    ? null
                    : (p.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(a);
                      })?.id ?? null)),
            (c = null != (o = p.design_image) && o.id !== iL(p)?.id ? o : null),
            (f = iL(p)),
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
                p.commands.some(iw)
                    ? iS({ ...p, bot: void 0 }, "commands", {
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
            [e5.Ay, ry.A],
            () => {
                let e = e5.Ay.getProject(g)?.guild_id;
                return null != e ? (ry.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        O =
            E && null != b
                ? eo.intl.formatToPlainString(eu.default.YZ3qJs, { version: b.version })
                : eo.intl.string(eu.default["3b6e7o"]),
        q = E ? (0, i.jsx)(lj, { children: eo.intl.string(eu.default.hF2c41) }) : null;
    return (0, i.jsxs)(ly, {
        title: O,
        meta: q,
        superseded: E,
        bodyClassName: sH.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sH.Qs,
                children: (0, i.jsx)(sU, {
                    appName: L ?? p.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: $,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(x.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(sC, { text: p.summary, commandNames: P }),
                            }),
                            (0, i.jsx)(s1, { projectId: g, proposal: p }),
                            "" !== M
                                ? (0, i.jsxs)("section", {
                                      className: sH.uW,
                                      children: [
                                          (0, i.jsx)(x.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eo.intl.string(eu.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(x.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(sC, { text: M, commandNames: P }),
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
                                            ? (0, i.jsx)(sQ, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eo.intl.string(
                                                      null == (t = i_(p)) ? eu.default["3/aHX6"] : iN[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, i.jsx)(sJ, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, i.jsx)(sW, { ...N }) : null;
                            case "automod":
                                return null != p.automod && p.automod.examples.length > 0
                                    ? (0, i.jsx)(su, { automod: p.automod })
                                    : null;
                            case "commands":
                            case "bot": {
                                let t = (function (e, t, n) {
                                    var l;
                                    let r;
                                    if ("commands" === e.kind) return n;
                                    let a = (e.example_exchanges ?? [])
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
                                        (l = a.length > 0 ? a : t),
                                        (r = l.some((e) => "command" === e.kind || ik(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, I, T);
                                return t.length > 0 ? (0, i.jsx)(sk, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == j || E
                ? null
                : (0, i.jsxs)("div", {
                      className: sH.qr,
                      children: [
                          (0, i.jsx)(v.$, {
                              variant: "primary",
                              size: "sm",
                              text: eo.intl.string(eu.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await r9(g, p),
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
                          (0, i.jsx)(x.E, {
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
function s3(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function s5(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && s3(t, e.status);
}
let s4 = new WeakMap();
var s7 = n(752605);
function s8(e) {
    let { projectId: t, publish: n } = e,
        l = (0, s7.A)(t, n);
    return (0, i.jsx)(v.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function s6(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e7.Ay)(t);
    return null != l && s5(l, n)
        ? (0, i.jsxs)(l9.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, i.jsx)(s8, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, i.jsx)(x.E, {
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
var s9 = n(303345),
    ue = n(416473),
    ut = n(289830);
function un(e) {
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
                [r, a] = s.useState("idle"),
                [i, u] = s.useState(null),
                o = s.useCallback(async () => {
                    (a("sending"), u(null));
                    try {
                        (await (0, ue.Du)(e, t.trigger), a("on"));
                    } catch (e) {
                        (u(e instanceof s9.A ? e.message : eo.intl.string(eu.default.EXceox)), a("error"));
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
                error: i,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(lv, {
        title: eo.intl.string(eu.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: ut.r,
            children: [
                (0, i.jsxs)("div", {
                    className: ut.z,
                    children: [
                        (0, i.jsx)(x.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, i.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eo.intl.string(eu.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eo.intl.string(eu.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, i.jsx)(v.$, {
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
var ul = n(478016),
    ur = n(989271);
function ua(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = s.useId(),
        a = null == l;
    return (0, i.jsxs)(eg.D, {
        className: c()(ur.nM, { [ur.f1]: a, [ur.CZ]: n }),
        onClick: a ? void 0 : () => l(t),
        "aria-label": eo.intl.formatToPlainString(eu.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": a,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: ur.jo,
                children: [
                    n
                        ? (0, i.jsx)(ul.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: ur.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(x.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: ur.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function ui(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, a] = s.useState(() => new Set()),
        u = s.useCallback(
            (e) => {
                (a((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(lv, {
        title: eo.intl.string(eu.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                ua,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var us = n(313537),
    uu = n(125372);
let uo = {
        add_to_server: eu.default["7SD3ul"],
        remove_from_server: eu.default.ErhKil,
        change_server: eu.default["1E5/ay"],
    },
    uc = {
        add_to_server: eu.default["Wy+mGW"],
        remove_from_server: eu.default.vUWHZe,
        change_server: eu.default.MfnSEe,
    };
var ud = n(404938),
    uf = n(733791),
    um = n(680032),
    uh = n(624048),
    ug = n(947275),
    up = n(127062),
    ux = n(280645),
    uv = n(177953),
    ub = n(950305),
    uj = n(152367),
    uy = n(664121),
    uw = n(32924);
let uk = {
    bots: tb.RobotIcon,
    channels: th.AppsIcon,
    test_app: up.BeakerIcon,
    profile_widget: ux.IdCardIcon,
    overlay: tv.GameControllerIcon,
    automod: sE.ShieldIcon,
    collaboration: uv.GroupIcon,
    only_you: ub.UserIcon,
    location: uj.MagicWandIcon,
    server: uy.ServerIcon,
    settings: m.SettingsIcon,
};
function uA(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(l9.B, {
        gap: 8,
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eo.intl.string(eu.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: uw.aP,
                children: t.map((e) => {
                    let t = uk[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: uw.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: uw.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function uS(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = s.useState(!1),
                [l, r] = s.useState(null);
            s.useEffect(() => (0, tP.GO)(e.id), [e.id]);
            let a = (0, uf.Bs)(e.id),
                i = (0, d.bG)(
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
                c = null == u ? a : u.target,
                f = null == u ? i : u.hasPreviewBuild,
                m = null != c || f,
                h = c?.appName ?? e.name,
                g = s.useMemo(() => (0, um.wJ)(e, c, f), [e, c, f]),
                p = s.useCallback(async () => {
                    (n(!0), r(null), o({ target: a, hasPreviewBuild: i }), (0, uh.u6)(e.id));
                    try {
                        await (0, tP.kY)(e.id);
                    } catch {
                        return ((0, uh.MX)(e.id), r(eo.intl.string(eu.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, ug.Ay)(e, "removed"));
                    let t = e5.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eo.intl.formatToPlainString(t ? eu.default.tOu7uv : eu.default.TWYUzf, { app: h });
                }, [h, i, a, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == c ? null : (0, uf.Mi)(c),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: a, rows: u, destructive: o, keptChannels: c, pending: m, error: h } = r;
    return (0, i.jsx)(ud.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eo.intl.formatToPlainString(eu.default.cAxBIL, { app: a }),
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
                        (0, eG.n0)(t.id, a, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(l9.B, {
            gap: 12,
            children: [
                (0, i.jsx)(uA, { rows: u }),
                null != c ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var uC = n(691885);
function uI(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, uu.Ay)(t),
        { appName: a, moving: u, guilds: o, guild: c, rows: d, pending: m, error: h } = r,
        g = s.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(rf.Ay, { guild: e, size: rf.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(ud.a, {
        transitionState: n,
        onClose: l,
        title: eo.intl.formatToPlainString(u ? eu.default.M4jq44 : eu.default.PE4egI, { app: a }),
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
                        (0, eG.n0)(t, a, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(l9.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(uC.l, {
                          label: eo.intl.string(eu.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, i.jsx)(uA, { rows: d }) : null,
            ],
        }),
    });
}
function uN(e) {
    var t;
    let n,
        l,
        r,
        a,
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
        (l = (0, us.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (a = (0, d.bG)([ry.A], () => ry.A.getGuild(t)?.name, [t]) ?? eo.intl.string(eu.default["6bhivN"])),
        (s = (0, uu.Y3)(b).length > 0),
        (u = (0, d.bG)(
            [af.A],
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
                })(af.A.getMessages(b), j),
            [b, j],
        )),
        (o =
            (0, d.bG)(
                [af.A],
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
                        let [a] = r;
                        return "change_server" === t.action
                            ? null != n &&
                                  a.moved_to_guild_id === n &&
                                  (null == t.guild_id || a.guild_id === t.guild_id)
                            : null == a.moved_to_guild_id && a.guild_id === t.guild_id;
                    })(af.A.getMessages(b), j, l),
                [b, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (c = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && c && !o),
        (m = null != n && (0, e5.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (g = f && m ? { kind: j.action, label: eo.intl.string(uo[j.action]), disabled: h && !s } : null),
        (p = null),
        f && !m
            ? (p = eo.intl.string(eu.default.Kt9exT))
            : g?.disabled === !0 && (p = eo.intl.string(eu.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: u,
            done: o ? eo.intl.formatToPlainString(uc[j.action], { server: a }) : null,
            note: p,
        }),
        N = j.keep_label,
        E = y || S,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        P = C ?? (E ? I : null);
    return null != P || _
        ? (0, i.jsxs)(l9.B, {
              gap: 8,
              children: [
                  _
                      ? (0, i.jsxs)(l9.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(v.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, e$.qf)((t) => (0, i.jsx)(uS, { ...t, ...e })))
                                                : ((t = { projectId: b }),
                                                  (0, e$.qf)((e) => (0, i.jsx)(uI, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, i.jsx)(v.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var uE = n(431527),
    u_ = n(530557),
    uM = n(628284),
    uP = n(290713),
    uR = n(383668),
    uT = n(782973),
    uL = n(971824),
    uD = n(114339);
function u$(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, d.bG)([ad.A], () => ad.A.getSettings(e), [e]),
                a = aS(e, l?.request ?? null, l?.askId),
                i =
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
                                  { saved: r, superseded: a, summary: i } = t;
                              return {
                                  ask: { kind: "settings", request: n, askId: l, saved: r, superseded: a },
                                  body: eo.intl.string(eu.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: i.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, a),
                u = aC(i.ask, r),
                o = (0, ac.bB)(i.transitionId ?? "", null != i.transitionId ? u.status : "open"),
                c = l?.askId,
                f = s.useCallback(() => {
                    null != c && ab(c);
                }, [c]),
                { keys: m } = i,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === uT.B;
            return {
                state: u,
                copy: {
                    title: eo.intl.string(eu.default["jZjP+I"]),
                    open: eo.intl.string(eu.default.d49riY),
                    saved: eo.intl.string(eu.default.AxBLLy),
                    superseded: eo.intl.string(eu.default["+uXDk+"]),
                },
                awaiting: i.awaiting,
                note: h ?? (g ? null : i.body),
                tags: i.tags,
                summary: i.summary,
                editForm: { kind: "settings", request: { keys: m } },
                entering: o && "open" !== u.status && "pending" !== u.status,
                transitionId: i.transitionId,
                markSaved: f,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: a, form: u } = l.state,
        { copy: o } = l,
        f = c()(uD.Nr, ls.XR, { [uL.O]: l.awaiting }),
        m = c()(f, { [uD.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, i.jsx)(uE.C, {
                      label: o.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: u_.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, i.jsx)(
            "article",
            {
                className: m,
                children: (0, i.jsx)(x.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: o.superseded,
                }),
            },
            r,
        );
    if ("inactive" === r)
        return (0, i.jsxs)(
            "article",
            {
                className: m,
                children: [
                    (0, i.jsx)(x.E, {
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
    if ("pending" === r) return (0, i.jsx)("article", { className: f, children: h }, r);
    if ("saved" === r)
        return (0, i.jsxs)(
            "article",
            {
                className: m,
                children: [
                    (0, i.jsxs)("div", {
                        className: uD.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: uD.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(uM.CircleCheckIcon, {
                                    size: "xs",
                                    color: nr.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: o.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: uD.o1,
                        children: (0, i.jsx)(v.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eo.intl.string(eo.t.bt75uw),
                            onClick: () => aN(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let g = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: o.title,
            }),
            null != l.note
                ? (0, i.jsx)(uR.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === a
        ? (0, i.jsxs)("article", {
              className: f,
              children: [
                  g,
                  (0, i.jsx)("div", {
                      className: uD.o1,
                      children: (0, i.jsx)(v.$, {
                          variant: "primary",
                          size: "sm",
                          text: o.open,
                          onClick: () => aN(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(uP.A, {
              projectId: t,
              scopeKeys: u.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, saveError: r, submit: a } = e;
                  return (0, i.jsxs)("form", {
                      className: f,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await a());
                      },
                      children: [
                          g,
                          t,
                          null != r
                              ? (0, i.jsx)(x.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, i.jsx)("div", {
                              className: uD.o1,
                              children: (0, i.jsx)(v.$, {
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
var uO = n(908492),
    uq = n(165648);
function uF(e) {
    let {
            projectId: t,
            steps: n,
            active: l = !1,
            turnActive: r = l,
            checklistSuperseded: a = !1,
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
        return (0, i.jsx)("ol", {
            className: nV.pj,
            "data-live": !1,
            children: (0, i.jsx)(nX, {
                glyph: (0, i.jsx)(aG.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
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
        k = aY(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        S = aJ(w);
    return (0, i.jsxs)("ol", {
        className: nV.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(lm, {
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
                let l = null != e.task.helperMark ? aX(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          a0,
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
            (0, i.jsx)(il, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: nV.YO,
                      children: (0, i.jsx)(lI, { todos: j, provisional: d, agents: S, live: r, superseded: a }),
                  })
                : null,
        ],
    });
}
function uG(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: a,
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
            () => aU({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != o && o.length > 0 }),
            [n, l, r, o],
        ),
        { streamed: $, lastStreamedMessage: O, showsClosingMessage: q, closingContent: F } = D,
        G = (0, d.bG)([ad.A], () => null != ad.A.getSettings(t), [t]),
        U = (S ? C : void 0) ?? D.attachmentsHost,
        B = q && !S,
        z = null == o ? null : (0, i.jsx)(n2, { projectId: t, attachments: o }),
        K = null == z ? null : (0, i.jsx)("div", { className: nV.MT, children: z }),
        W = k
            ? (0, i.jsx)(x.E, {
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
    return (0, i.jsxs)("div", {
        className: nV.ue,
        children: [
            $.length > 0 && !S
                ? (0, i.jsx)("ol", {
                      className: nV.dO,
                      children: $.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: nV.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: uq.PT,
                                          children: (0, uO.U)(e.content, !0, {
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
                ? (0, i.jsx)(s2, { projectId: t, proposal: r, version: a, onApprove: w })
                : B
                  ? (0, i.jsxs)("div", {
                        className: c()(nV.ky, ls.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: c()(uq.PT, nV.cW),
                                children: (0, uO.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(u$, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && G ? (0, i.jsx)(u$, { projectId: t, kind: "settings", request: p, askId: v ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || B) ? null : z,
            null != b ? (0, i.jsx)(s6, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(ui, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(iu, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(uN, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, i.jsx)(ii, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, i.jsx)(un, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var uU = n(408634),
    uB = n(783977),
    uz = n(140177),
    uK = n(339200),
    uW = n(234320),
    uH = n(191023),
    uV = n(285796),
    uX = n(153171);
function uY(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(nQ.p, {
        name: eo.intl.string(eu.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nc.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(uH.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nc.OY,
                    children: (0, i.jsx)(l7.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, i.jsx)(x.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: eo.intl.string(eu.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: uX.o1,
            onClick: () => {
                V(t)?.active === !1 ? J(t) : X(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eo.intl.string(eu.default.N852dj),
            children: (0, i.jsx)(uV.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uZ(e) {
    let { send: t } = e;
    return (0, i.jsxs)(nQ.p, {
        compact: !0,
        name: eo.intl.string(eu.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eo.intl.string(eu.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(lg.y, { type: lg.t.SPINNING_CIRCLE_SIMPLE, className: uX.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(l8.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eo.intl.string(eu.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uQ = n(495642);
function uJ(e) {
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
        (0, i.jsx)("span", { className: c()(uQ.hN, { [uQ.Oo]: n }), "aria-hidden": !0 })
    );
}
var u0 = n(950189),
    u1 = n(347111),
    u2 = n(120234),
    u3 = n(901173),
    u5 = n(161431),
    u4 = n(695184),
    u7 = n(661191),
    u8 = n(611555);
function u6(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, d.bG)([e5.Ay], () => e5.Ay.getProject(e), [e]),
        { creator: r, collaborators: a } = (0, u8.y)(l),
        i = (0, d.bG)([tl.default], () => tl.default.getId()),
        u = null != l && (0, eH.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        s.useEffect(() => {
            n && null != u && null != o && u4.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, d.yK)(
            [rj.Ay, ry.A, y.default],
            () => {
                if (null == o) return [];
                let e = null != u ? ry.A.getGuild(u) : null,
                    t = (t) => (0, u3.mO)(t, o, null != e ? rj.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    s = null != e && n.has(u7.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : rj.Ay.getMemberIds(e.id)
                                  .map((e) => y.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (s ||
                                              (rj.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rw.$3({ permission: lV.xBc.MANAGE_GUILD, user: l, context: e })),
                                  ),
                    d = new Set();
                return [...[...(null != r ? [r] : []), ...a].filter(t), ...c].filter(
                    (e) => !(e.id === i || e.bot || d.has(e.id)) && (d.add(e.id), !0),
                );
            },
            [l, u, o, r, a, i],
        )
    );
}
var u9 = n(957071),
    oe = n(927659),
    ot = n(351906),
    on = n(407653),
    ol = n(322915);
function or(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, d.bG)([ot.A], () => ot.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      oe.Ay.User,
                      {
                          index: t,
                          user: e.user,
                          nick: null,
                          status: null,
                          hidePersonalInformation: u,
                          selected: t === r,
                          onHover: a,
                          onClick: s,
                      },
                      e.user.id,
                  )
                : (0, i.jsx)(
                      oe.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(on.A, { projectId: n, file: e.file, className: ol.Vk }),
                          selected: t === r,
                          onHover: a,
                          onClick: s,
                      },
                      e.file.id,
                  ),
        ),
        m = l.findIndex((e) => "file" === e.kind),
        h = -1 === m ? f : f.slice(0, m),
        g = -1 === m ? [] : f.slice(m);
    return (0, i.jsx)(oe.Ay, {
        id: t,
        className: ol.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eo.intl.string(eu.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(oa, { titleId: o, title: eo.intl.string(eu.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(oa, { titleId: c, title: eo.intl.string(eu.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function oa(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(x.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: ol.Gf, children: n }),
            l,
        ],
    });
}
var oi = n(50583),
    os = n(719442),
    ou = n(355622),
    oo = n(408018),
    oc = n(186306),
    od = n(323350),
    of = n(35277),
    om = n(306749),
    oh = n(267102),
    og = n(259691);
let op = (0, iY.createChannelRecord)({ id: "1", type: lV.rbe.DM });
function ox(e) {
    let t = uK.VW.end(e, []);
    return { anchor: t, focus: t };
}
function ov(e) {
    return (0, od.WO)(uK.VW.richValue(e), { mode: "raw" });
}
function ob(e, t) {
    ((e.children = (0, oo.x7)(t)), (e.selection = ox(e)), e.onChange());
}
function oj(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(aL.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(og.A, { attachmentId: r }), n] });
}
var oy = n(366811);
function ow(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function ok(e) {
    let t = oy.A.getState().path;
    return ow(window.location.pathname, e) && (null == t || ow(t, e));
}
function oA(e, t) {
    return null != t && (0, tY.vq)(e) && t.contains(e);
}
var oS = n(497437),
    oC = n(465410);
let oI = null;
function oN(e) {
    let { text: t, typed: n } = e;
    return (0, i.jsx)(uU.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: c()(oS.xM, { [oS.s2]: n }),
    });
}
let oE = s.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: a,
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
            N = a && !u,
            E = (function (e) {
                let t = s.useContext(oh.Ay),
                    [n] = s.useState(() => {
                        let n = (0, os.ie)();
                        return (
                            (n.children = (0, oo.x7)(e)),
                            (n.selection = ox(n)),
                            (0, om.a)({
                                editor: n,
                                chatInputType: ou.oU.GENERIC_RICH_TEXTAREA,
                                channel: op,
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
                                    for (let [t, l] of uK.VW.nodes(e, { at: [], match: uK.l5.isText }))
                                        for (let e of t.text.matchAll(aL.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        oc.o.withMergedEntry(e, () =>
                                            uK.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: a } of n.reverse())
                                                    of.b.textToVoid(
                                                        e,
                                                        { type: "hostInlineVoid", raw: t, children: [{ text: "" }] },
                                                        {
                                                            anchor: { path: l, offset: r },
                                                            focus: { path: l, offset: a },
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
            })(aq.A.getDraft(r)),
            [_, M] = s.useState(() => ov(E));
        (0, u2.N$)(_);
        let P = s.useRef(_),
            [T, L] = s.useState(null),
            D = s.useCallback(() => {
                let e = ov(E);
                (e !== P.current && ((P.current = e), (0, u1.I)(r, e), M(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uK.ZF.isCollapsed(t)) return null;
                            let [n] = uK.VW.node(e, t.anchor.path);
                            return uK.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            $ = s.useCallback((e) => ob(E, e), [E]),
            O = "" !== _.trim();
        s.useEffect(() => w?.(O), [O, w]);
        let q = s.useRef(r);
        s.useLayoutEffect(() => {
            q.current !== r && ((q.current = r), ob(E, aq.A.getDraft(r)));
        }, [E, r]);
        let F = (0, d.bG)([i1.Ay], () => i1.Ay.isSubmitButtonEnabled),
            [G, B] = s.useState(!1),
            [z, K] = s.useState(!1);
        (s.useEffect(() => {
            o ? K(!1) : (G && K(!0), B(!1));
        }, [o, G]),
            s.useEffect(() => {
                if (!z) return;
                let e = setTimeout(() => K(!1), oM);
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
            ea = W.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            ei = s.useRef(ea);
        s.useEffect(() => {
            let e = ei.current;
            ((ei.current = ea), N && null != e && null != ea && ea !== e && uK.VW.focus(E));
        }, [ea, N, E]);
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
                      (uK.VW.focus(E), (E.selection = ox(E)), E.onChange(), ep());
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
        let ew = (0, u5.rU)(r),
            [ek, eA] = s.useState(null),
            [eS, eC] = s.useState(0),
            eI = s.useMemo(() => (null != T && N ? (0, u3.OG)(T, T.length) : null), [T, N]),
            eE = eI?.start ?? null;
        s.useEffect(() => {
            null == eE ? eA(null) : (0, u5.IP)(r);
        }, [eE, r]);
        let e_ = eE === ek ? null : eI,
            eM = u6(r, e_?.text ?? null),
            eP = u6(r, _.includes("@") ? "" : null, !1),
            eR = s.useMemo(() => (null == e_ ? [] : (0, u3.l$)(eM, ew, e_.text)), [e_, eM, ew]),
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
                            let { path: r, offset: a } = l.anchor;
                            (of.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: a } }),
                                of.b.insertText(e, `${n} `));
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
                                      ? J(e)
                                      : X(e, (e) => ({ ...e, history: R, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: a, messageKey: i } = (0, eN.Wx)(e, t, r),
                                          s = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                      (l_.set(i, s),
                                          (s.job = (function (e) {
                                              let t = 0,
                                                  n = null,
                                                  l = null,
                                                  r = null,
                                                  a = !1,
                                                  i = !1,
                                                  s = !1;
                                              function u() {
                                                  (async function () {
                                                      if (!(a || i || s)) {
                                                          ((a = !0), e.update("uploading", l));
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
                                                              ((i = !0), e.update("sent", l));
                                                          } catch {
                                                              s || e.update("failed", l);
                                                          } finally {
                                                              a = !1;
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
                                                  (0, tQ.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, tQ.n6)(e, t.id),
                                              send: (n) => (0, eN.dv)(e, t, [...r, n], { nonce: a }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lP(i, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (l_.delete(i),
                                                          window.setTimeout(() => {
                                                              (lP(i, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, u3.wl)(_, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        a = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === a) return a;
                    null == oI && (oI = document.createElement("canvas").getContext("2d"));
                    let i = oI;
                    if (null == i) return a;
                    let s = getComputedStyle(e);
                    i.font = "" !== s.font ? s.font : `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
                    let u =
                        t > 0
                            ? t
                            : ((l = parseFloat(s.paddingInlineStart)),
                              (r = parseFloat(s.paddingInlineEnd)),
                              e.clientWidth - (Number.isNaN(l) ? 0 : l) - (Number.isNaN(r) ? 0 : r));
                    if (u <= 0 || i.measureText(a).width <= u) return a;
                    let o = 0,
                        c = a.length;
                    for (; o < c;) {
                        let e = Math.ceil((o + c) / 2);
                        i.measureText(a.slice(0, e)).width <= u ? (o = e) : (c = e - 1);
                    }
                    let d = a.slice(0, o),
                        f = d.lastIndexOf(" ");
                    return (f > 0 ? d.slice(0, f) : d).trimEnd();
                })(oR(eK.current), e0.current, (0, u3.Lj)(_));
                ("" !== n && ey(n), $(""), eA(null));
            }, [eb, er, r, _, eP, m, el, $]),
            eF = s.useCallback(
                (e) => {
                    (e.preventDefault(), eq());
                },
                [eq],
            ),
            eG = s.useCallback(() => {
                null != h && !G && (B(!0), h(), N && uK.VW.focus(E));
            }, [h, G, N, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                a = s.useRef(r);
            (s.useEffect(() => {
                a.current = r;
            }),
                s.useEffect(() => {
                    if (!t) return;
                    let e = oA(document.activeElement, l?.current);
                    function r(t) {
                        e = oA(t.target, l?.current);
                    }
                    function i(t) {
                        var r, i, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !ok(n) ||
                            V(n)?.active === !0 ||
                            (C.get(n) ?? A).active ||
                            ((r = t.target),
                            (i = l?.current),
                            (s = e),
                            ((0, tY.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!oA(r, i) &&
                                  null ==
                                      r.closest(
                                          'input, textarea, [contenteditable="true"], [aria-expanded="true"][aria-haspopup]',
                                      )
                                : s) && (t.preventDefault(), t.stopPropagation(), a.current()));
                    }
                    return (
                        window.addEventListener("keydown", i, !0),
                        window.addEventListener("pointerdown", r, !0),
                        window.addEventListener("focusin", r, !0),
                        () => {
                            (window.removeEventListener("keydown", i, !0),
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
                        (e.preventDefault(), e.stopPropagation(), Q(r));
                        return;
                    }
                    if ("Escape" === e.key && o && null != h && ok(r)) {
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
        (0, uW.Vo)({
            event: lV.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return ez(t);
            },
        });
        let eK = s.useRef(null),
            eW = s.useCallback(() => {
                let e = P.current;
                b?.((0, u3.Lj)(e), () => {
                    P.current === e && $("");
                });
            }, [b, $]),
            [eH, eV] = s.useState(0),
            [eX, eY] = s.useState(!1);
        s.useEffect(() => {
            if (0 === _.length) return void eY(!1);
            let e = oR(eK.current);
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
            let t = setTimeout(() => eY(!1), o_);
            return () => clearTimeout(t);
        }, [_]);
        let eZ = s.useMemo(() => ({ "--custom-glow-x": `${eH}px` }), [eH]),
            eQ = eX ? ` ${oS.EB}` : "",
            eJ = f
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
            e4 = ej ?? eJ,
            e7 = "" === _ && "" !== e4;
        return (0, i.jsxs)("form", {
            onSubmit: eF,
            className: oS.DA,
            children: [
                eL
                    ? (0, i.jsx)(or, {
                          id: e$,
                          projectId: r,
                          suggestions: eR,
                          selectedIndex: eD,
                          onHover: eC,
                          onSelect: eO,
                      })
                    : null,
                H.length > 0 || er
                    ? (0, i.jsxs)("div", {
                          className: oS.lN,
                          children: [
                              H.map((e) => (0, i.jsx)(t1.Nl, { draft: e, onRemove: et }, e.localId)),
                              er ? (0, i.jsx)(uY, { projectId: r }) : null,
                          ],
                      })
                    : null,
                ed > 0
                    ? (0, i.jsx)("span", {
                          className: oS.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uJ, { onDone: ex }, ed),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${oS.wg} ${oS.LP}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${oS.wg} ${oS.L3}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: oS.VA,
                    ref: eK,
                    children: [
                        (0, i.jsx)(u9.A, {
                            navId: "conjure-composer-attach",
                            disabled: !N,
                            buttonClassName: `${oS.Y0} ${oS.nu}`,
                            iconClassName: oS.Qu,
                            onAddFiles: Y,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eW : void 0,
                        }),
                        e7
                            ? (0, i.jsx)("div", {
                                  ref: e2,
                                  className: oS.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(oN, { text: e4, typed: null != ej }, I ? "visible" : "hidden"),
                              })
                            : null,
                        (0, i.jsx)(lp.A, { id: e5, children: eo.intl.string(eu.default.ldNl9x) }),
                        (0, i.jsx)(aL.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(uz.A, {
                                editor: E,
                                containerClassName: c()(oS.sq, oC.dv),
                                className: oS.jp,
                                readOnly: !N,
                                canFocus: N,
                                onChange: D,
                                onBlur: () => L(null),
                                onKeyDown: eB,
                                onPaste: ez,
                                renderExtraElement: oj,
                                "aria-labelledby": e5,
                                "aria-describedby": e7 ? e3 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? e$ : void 0,
                                "aria-activedescendant": eL ? ((0, oe.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e7 ? (0, i.jsx)(lp.A, { id: e3, children: eJ }) : null,
                        (0, i.jsx)("div", {
                            className: oS.Sz,
                            onMouseDown: eU ? oP : void 0,
                            children: eU
                                ? (0, i.jsx)(eh.m, {
                                      text: eo.intl.string(eu.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${oS.Y0} ${oS.$E} ${oS.PG}`,
                                          disabled: G || !o,
                                          onClick: eG,
                                          "aria-label": eo.intl.string(eu.default.wiguT0),
                                          children: (0, i.jsx)(aG.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != k && null != S
                                  ? (0, i.jsx)(u0.A, {
                                        settings: k.tierSettings,
                                        tiers: k.tiers,
                                        choices: k.choices,
                                        disabled: !N,
                                        onChange: S,
                                        className: `${oS.Y0} ${oS.$E}`,
                                        icon: (0, i.jsx)(uB.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        F
                            ? (0, i.jsx)("div", {
                                  className: oS.fF,
                                  children: (0, i.jsx)(oi.A, { type: "submit", disabled: !eb }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    o_ = 1500,
    oM = 1e3;
function oP(e) {
    e.preventDefault();
}
function oR(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oT = n(772461),
    oL = n(825484);
function oD(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(l9.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eo.intl.string(eu.default.W4DsVo),
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eo.intl.string(eu.default.W4DsVo),
            }),
            (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eo.intl.format(eu.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(x.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eo.intl.format(eu.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(oL.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(v.$, {
                        variant: "primary",
                        onClick: () => (0, oT.kA)(t, l, "once"),
                        text: eo.intl.string(eu.default.B05C3K),
                    }),
                    (0, i.jsx)(v.$, {
                        variant: "secondary",
                        onClick: () => (0, oT.kA)(t, l, "always"),
                        text: eo.intl.string(eu.default["rGv+om"]),
                    }),
                    (0, i.jsx)(v.$, {
                        variant: "secondary",
                        onClick: () => (0, oT.kA)(t, l, "deny"),
                        text: eo.intl.string(eu.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let o$ = s.createContext(null);
function oO(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: a = !1,
            continuation: u = !1,
            onContextMenu: o,
        } = e,
        d = s.useContext(o$),
        [f, m] = s.useState(() => i1.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
        h = s.useCallback((e) => {
            e.target === e.currentTarget && m(!0);
        }, []);
    return (0, i.jsx)("li", {
        onContextMenu: o,
        onAnimationEnd: f ? void 0 : h,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: c()(n1.xk, { [n1.g5]: f, [n1.Qo]: a, [n1.q3]: u }),
        children: n,
    });
}
function oq(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oF(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oq(e) || r);
}
var oG = n(165963);
let oU = {
        id: "ideas_intro",
        priority: 1,
        resolve: function (e) {
            let {
                agentIdle: t,
                draftHasText: n,
                quietMs: l,
                isPublishing: r,
                publishEvalPending: a,
                publishEvalShown: i,
            } = e;
            if (!t || n || r || a || i || oF(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oB = new Map(),
    oz = "live_behind";
var oK = n(880084),
    oW = n(722268);
function oH(e, t, n) {
    let l = s.useMemo(() => am(t), [t]),
        { saved: r, superseded: a } = aS(e, l, n),
        i = (0, d.bG)(
            [ad.A],
            () => {
                let t = ad.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : aC({ kind: "settings", request: l, askId: n, saved: r, superseded: a }, t).status;
            },
            [l, n, e, r, a],
        );
    return s.useMemo(() => (null == l || null == i ? null : { request: l, open: "open" === i }), [l, i]);
}
var oV = n(985751);
function oX(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oY(e) {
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
function oZ(e) {
    return oY(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oQ = [6e4, 9e4, 12e4];
var oJ = n(292771);
function o0(e) {
    let { presentation: t, render: n } = e,
        l = (0, d.bG)([i1.Ay], () => i1.Ay.useReducedMotion),
        [r, a] = s.useState([{ presentation: t, leaving: !1 }]),
        u = r.find((e) => !e.leaving)?.presentation;
    u !== t &&
        a([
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
            a = r?.querySelector("[data-conjure-tip-icon]"),
            i = f.current,
            s = m.current,
            c = r?.offsetHeight ?? 0,
            d =
                null != a
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = a.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = d), (m.current = c));
        let g = h.current !== u;
        if (((h.current = u), !g || l || null == s || null == i || null == a || null == d)) return;
        let p = i.width / Math.max(1, d.width);
        (a.animate(
            [
                {
                    transform: `translate(${i.left - d.left}px, ${i.top - d.top}px) scale(${p})`,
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
            let e = setTimeout(() => a((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [g, r]),
        (0, i.jsx)("div", {
            ref: o,
            className: oJ.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: c()(oJ.qd, e.leaving ? oJ.dv : oJ.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var o1 = n(247171);
function o2(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: c()(o1.row, r),
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: c()(o1.gutter, o1[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: o1.content, children: a }),
        ],
    });
}
var o3 = n(830205);
function o5(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(o2, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: o3.aK,
        children: (0, i.jsxs)("div", {
            className: o3.n8,
            children: [
                (0, i.jsx)(x.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: o3.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: o3.X8,
                          children: (0, i.jsx)(eh.m, {
                              text: eo.intl.string(eo.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tf.K, {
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
function o4(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        a = s.useRef(!1),
        u = s.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e4.PR)(o),
        d = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !a.current) {
                a.current = !0;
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
                    a.current = !1;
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
    return (0, i.jsx)(o5, {
        icon: sE.ShieldIcon,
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
var o7 = n(443865),
    o8 = n(716502);
function o6(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(o2, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: o8.Nr,
        children: (0, i.jsxs)("section", {
            className: o8.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: o8.X8,
                          children: (0, i.jsx)(eh.m, {
                              text: eo.intl.string(eo.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tf.K, {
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
function o9(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: o8.DD,
        children: t,
    });
}
function ce(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: o8.rf,
        children: t,
    });
}
function ct(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: o8.o1, children: t });
}
let cn = {
    ...oU,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(o6, {
            icon: o7.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(o9, { children: eo.intl.string(eu.default.OJlbhX) }),
                (0, i.jsx)(ce, { children: eo.intl.string(eu.default["3vJBni"]) }),
                (0, i.jsx)(ct, {
                    children: (0, i.jsx)(v.$, {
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
var cl = n(95635);
function cr(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, s7.A)(t, n);
    return (0, i.jsx)(o5, {
        icon: cl.UploadIcon,
        onDismiss: l,
        children: eo.intl.format(eu.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let ca = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oF(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(o4, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oq(n),
                copy: (function (e) {
                    if (!oF(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oq(e);
                    return null != t && null != n && rx.aI(rx.iu(t), rx.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rx.aI(rx.iu(l), rx.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oz,
        priority: 2,
        resolve: function (e) {
            var t;
            let { turn: n, publish: l, draftHasText: r, idleMs: a } = e;
            return null == n ||
                r ||
                l?.state !== "action_needed" ||
                !l.isUpdate ||
                null != l.disabledReason ||
                a < 12e4 ||
                (null != n.publishCta && s5(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oz)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(cr, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    cn,
];
var ci = n(817921);
function cs(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        a = (function (e, t, n, l, r) {
            let a,
                i = (function (e, t, n, l, r) {
                    let a,
                        i = (0, e7.Ay)(e),
                        u = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        c = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oW.Jm)(e),
                        m = null != f ? Math.max(c ?? 0, f) : null,
                        h = Math.max((0, oV.r)(c, r), (0, oV.r)(m, r)),
                        g = null != (0, at.pL)(e),
                        p = (0, oW.$p)(e),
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
                            [e5.Ay, oK.Ay],
                            () => {
                                if (e5.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e4.Zu)(e5.Ay.getIntegrationStatus(e)),
                                    n = oK.Ay.getTurnedOffBotPermissions(e);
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
                                        if ("assistant" !== l.role || oX(l) || "side_reply" === l.kind) continue;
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
                                if (!oX(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nF.BL)(n)) return n;
                                    if (!(0, nF.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != ae(t),
                        S = null == k || oZ(k) ? null : k,
                        C = null == k || oY(k) || A ? null : k,
                        I = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = oH(e, I, o?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, d.bG)([ad.A], () => E > 0 && null == ad.A.getSettings(e), [E, e]),
                        M = (0, oT.WT)(e);
                    return {
                        projectId: e,
                        turn: S,
                        settledTurn: C,
                        publish: i,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (a = (0, nF.Ji)(t)) || !!(0, nF.B0)(t, t.lastIndexOf(a))) &&
                            (null == k || !oZ(k)) &&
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
                            let l = oB.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oG.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oQ);
            ((0, oG.$p)(),
                (a = s.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                s.useEffect(() => {
                    a && (0, oG.qv)(oU, t);
                }, [a, t]));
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
                })(e, i, i.isDismissed),
                c = [u, o].filter((e) => null != e);
            return (
                s.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of c)
                        0 !== i.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oB.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: i, dismiss: null != e.tip.dismissal ? () => (0, oG.qv)(e.tip, t) : void 0 },
                }))
            );
        })(ca, t, n, l, r);
    return 0 === a.length
        ? null
        : (0, i.jsx)(oO, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: ci.X,
                  children: a.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(o0, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var cu = n(52133),
    co = n(345942),
    cc = n(727419),
    cd = n(576705);
function cf(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            eo.intl.format(n ? eu.default.esEGL5 : eu.default["XrN+Bg"], {
                onOpen: () => cc.A.open(t, lV.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var cm = n(976860);
function ch(e) {
    return (0, d.bG)([e5.Ay, iH.A], () => {
        let t = e5.Ay.getProject(e);
        return null == t ? "" : (iH.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var cg = n(951465),
    cp = n(591836);
function cx(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = ch(s),
        c =
            null ==
            (a = (0, d.bG)([e5.Ay, ry.A], () => {
                let e = e5.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (ry.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, d.cf)([e5.Ay, tO.A, ry.A, cd.A], () => {
            let e = e5.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eH.q7.AUTOMOD) === !0 ||
                    tO.A.getPublishStatus(s)?.surface === "automod",
                n = ry.A.getGuild(e.guild_id),
                l = null != n && cd.A.can(lV.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(x.E, {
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
                        null != c && (0, co.u)(c.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(cf, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(cv, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cv(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = u.useContext(e7.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: a } = (0, d.cf)(
                    [tO.A, e5.Ay],
                    () => {
                        let r = tO.A.getPublishStatus(e),
                            a = e5.Ay.getProject(e);
                        return {
                            sent:
                                null == l ? null : (r?.patchNotesSent?.find((e) => e.publishedRevision === l) ?? null),
                            canOffer:
                                null != l &&
                                t.update &&
                                l === r?.publishedRevision &&
                                null != n &&
                                null != a &&
                                "guild" === a.install_scope &&
                                (0, e5.jf)(a),
                        };
                    },
                    [e, l, t.update, n],
                );
            return null != r
                ? { state: "sent", sent: r }
                : a && null != l && null != n
                  ? { state: "offer", publishedRevision: l, fallbackGuildId: n }
                  : null;
        })(t, n);
    return null == l
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eo.intl.format(eu.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    eg.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cp.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, cm.pX)(lV.BVt.CHANNEL(t, n, l));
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
                                        a = null == r ? null : (0, e7.KL)(r, l);
                                    return null == r || null == a
                                        ? null
                                        : {
                                              projectId: e,
                                              guildId: a,
                                              applicationId: r.application_id,
                                              projectName: r.name,
                                              publishedRevision: n,
                                          };
                                })(t, l);
                                null != e && (0, cg.A)(e);
                            },
                        }),
              ],
          });
}
var cb = n(73153),
    cj = n(505527),
    cy = n(367790),
    cw = n(354777),
    ck = n(491182),
    cA = n(74096),
    cS = n(549587),
    cC = n(448368),
    cI = n(21299),
    cN = n(538355),
    cE = n(715628),
    c_ = n(752636),
    cM = n(9842),
    cP = n(589022),
    cR = n(967198),
    cT = n(531685);
let cL = Object.freeze({ x: 0.5, y: 0.5 });
function cD(e) {
    return "" !== e.trim();
}
function c$(e) {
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
let cO = "[conjure:selected] ",
    cq = " \u2014 ";
function cF(e) {
    if (!e.startsWith(cO)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cO.length),
        a = r.indexOf(cq),
        i = (-1 === a ? r : r.slice(0, a)).trim();
    return "" === i ? null : { label: i, body: l };
}
let cG = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cU(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cB(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function cz(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cB(e, t),
        a = e.codePointAt(t);
    if (
        (null != a &&
            (8205 === a ||
                (a >= 65024 && a <= 65039) ||
                (a >= 127995 && a <= 127999) ||
                (a >= 768 && a <= 879) ||
                (a >= 8400 && a <= 8447) ||
                (a >= 65056 && a <= 65071) ||
                (a >= 917536 && a <= 917631))) ||
        8205 === r
    )
        return !0;
    if (cU(r) && cU(a)) {
        let n = 0,
            l = t;
        for (; n < 32 && cU(cB(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cK(e, t) {
    let { streaming: n } = t,
        l = (0, d.bG)([i1.Ay], () => i1.Ay.useReducedMotion),
        r = n && !l,
        [a, i] = s.useState(() => ({ target: e, length: e.length })),
        u = a;
    (u.target !== e &&
        (u = {
            target: e,
            length: r
                ? (function (e, t, n) {
                      let l = Math.min(Math.max(n, 0), e.length);
                      if (0 === l) return 0;
                      if (t.length >= l && t.startsWith(e.slice(0, l))) return l;
                      let r = Math.min(l, t.length),
                          a = 0;
                      for (; a < r && e.charCodeAt(a) === t.charCodeAt(a);) a++;
                      for (; a > 0 && cz(t, a);) a--;
                      return a;
                  })(u.target, e, u.length)
                : e.length,
        }),
        r || u.length === e.length || (u = { target: e, length: e.length }),
        u !== a && i(u));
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
                                    a = t.length - r;
                                if (a <= 0) return r;
                                if (a > 900) return t.length;
                                let i = Math.min(
                                    120,
                                    Math.max(1, Math.round(Math.max(0.16, a / 280) * Math.max(l, 0))),
                                );
                                var s = (function (e, t, n) {
                                    if (n >= e.length) return n;
                                    let l = n;
                                    for (; l > t + 1 && n - l < 12 && cG.has(e.charAt(l - 1));) l--;
                                    return cG.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + i));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cz(t, u);) u++;
                                return u;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && i({ target: e.target, length: l });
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
                i({ target: e, length: e.length });
            }
        }, [o]));
    let h = Math.min(u.length, e.length);
    return { text: h >= e.length ? e : e.slice(0, h), revealing: r && h < e.length };
}
var cW = n(624479),
    cH = n(890377),
    cV = n(92446),
    cX = n(957565),
    cY = n(180227);
function cZ(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: c()(cY.QE, { [cY.Rn]: t }),
              children: (0, i.jsx)(sp.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          sp.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cQ(e) {
    return cX.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: eo.intl.string(eo.t.JrGD7E), icon: cW.CopyIcon, onClick: () => (0, cX.C)(e) }]
        : [];
}
function cJ(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eo.intl.string(eu.default.CXtLD2),
                          tooltip: eo.intl.string(eu.default.DOb1HM),
                          icon: cH.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eo.intl.string(eu.default.urZwpN),
                          icon: nD.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(cZ, { groupStart: n, actions: [...r, ...cQ(t)] });
}
function c0(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: eo.intl.string(eu.default.H8Jfhu), icon: ne.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cV.BugIcon, onClick: r }];
    return (0, i.jsx)(cZ, { groupStart: n, actions: [...a, ...cQ(t), ...s] });
}
var c1 = n(767059);
let c2 = (0, iY.createChannelRecord)({ id: "conjure-builder", type: lV.rbe.DM }),
    c3 = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function c5(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: c()(cY.Yq, { [cY.x1]: t }), children: e });
}
function c4(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let c7 = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function c8(e, t, n) {
    let { content: l } = (0, cN.A)(e, c7),
        r = s.useMemo(() => ((0, aL.aW)(e.content) ? (0, cw.z2)(uO.U, e, c7).content : null), [e]) ?? l,
        a = s.useMemo(() => ({ message: e, channel: c2, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cA.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cE.A)(a, r);
}
function c6(e) {
    let [t, n] = s.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = s.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = s.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        a = (0, cI.m)(e, c2, t.usernameProfile, l),
        u = (0, cI.Jo)(t.avatarProfile, l),
        o = (0, d.bG)([cR.A], () => cR.A.getGuildId()),
        c = (0, d.bG)([y.default], () => y.default.getCurrentUser()),
        f = s.useCallback(
            (t) => {
                let n = y.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, i.jsx)(cP.A, { ...t, user: n, currentUser: c, guildId: o ?? void 0 });
            },
            [c, o, e.author],
        );
    return {
        showAvatarPopout: t.avatarProfile,
        showUsernamePopout: t.usernameProfile,
        onClickAvatar: u,
        onClickUsername: a,
        onPopoutRequestClose: r,
        renderPopout: f,
        guildId: o ?? void 0,
    };
}
let c9 = { formatInline: !0, allowGameMentions: !0 };
function de(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: a } = (0, cN.A)(n, c9),
        u = s.useMemo(() => {
            let e = "" === n.content ? null : (0, aL.aW)(n.content) ? (0, cw.z2)(uO.U, n, c9).content : a;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cY.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cY.Rj,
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
        }, [n, a, l]),
        { isReplyAuthorBlocked: o, isReplyAuthorIgnored: c } = (0, d.cf)(
            [lK.A],
            () => ({
                isReplyAuthorBlocked: lK.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lK.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, sh.X4)(n),
        m = (0, sh.X4)(t),
        h = c6(n);
    return (0, i.jsx)(cC.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: c2,
        referencedMessage: { state: cM.a.LOADED, message: n },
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
function dt(e) {
    let { message: t, author: n } = e,
        l = c6(t);
    return (0, i.jsx)(cS.Ay, {
        message: t,
        channel: c2,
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
function dn(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: a, onQueuedAction: u } = e,
        o = (0, ej.vm)(l),
        c = s.useMemo(() => (0, sh.FT)(o, null), [o]),
        d = s.useMemo(() => cF(t), [t]),
        f = d?.body ?? t,
        m = (0, u3.Qu)(f),
        h = s.useMemo(() => {
            if (null == o) return null;
            let e = (0, iX.Ay)({ channelId: c2.id, content: f, author: o });
            return (0, iV.rh)({ ...e, timestamp: c4(n, e.timestamp), state: lV.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              dl,
              {
                  message: h,
                  author: c,
                  content: f,
                  selected: d?.label,
                  accessories: r,
                  groupStart: a,
                  onQueuedAction: u,
              },
              m,
          );
}
function dl(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = c8(t, l);
    return (0, i.jsx)(ck.A, {
        className: cY.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(dt, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cY.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cY.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cY.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cY.WO, children: o }),
                      ],
                  }),
        childrenAccessories: c5(a, "" !== l),
        childrenButtons: (0, i.jsx)(cJ, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function dr(e) {
    let {
            content: t,
            createdAt: n,
            accessories: l,
            replyTo: r,
            onJumpToReplied: a,
            groupStart: u = !0,
            streaming: o = !1,
            buttons: c,
        } = e,
        { text: f, revealing: m } = cK(t, { streaming: (0, d.bG)([cT.A], () => o && cT.A.isFocused(), [o]) }),
        h = s.useMemo(() => (0, sh.FT)(null, null), []),
        g = s.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, ej.vm)(p),
        v = s.useMemo(() => (null == r ? null : cF(r.content)), [r]),
        b = s.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, iX.Ay)({ channelId: c2.id, content: v?.body ?? r.content, author: x });
            return (0, iV.rh)({ ...e, id: r.id, timestamp: c4(r.createdAt, e.timestamp), state: lV.cmJ.SENT });
        }, [r, v, x]),
        j = s.useMemo(() => (null == r ? void 0 : { channel_id: c2.id, message_id: r.id }), [r]),
        [y] = s.useState(() => (0, iX.Ay)({ channelId: c2.id, content: "", author: c3 })),
        w = s.useMemo(
            () =>
                (0, iV.rh)({
                    ...y,
                    timestamp: c4(n, y.timestamp),
                    state: lV.cmJ.SENT,
                    ...(null != j ? { type: lV.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = s.useMemo(() => w.set("content", f), [w, f]),
        A = s.useMemo(
            () => (0, c_.A)({ message: w, channel: c2, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        S = c8(k, f, cY.OS);
    return (0, i.jsxs)("div", {
        className: cY.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(ck.A, {
                className: cY.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(de, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: a }),
                childrenHeader: A,
                childrenMessageContent: S,
                childrenAccessories: c5(l, "" !== f),
                disableInteraction: !0,
            }),
            c,
            u ? (0, i.jsx)("img", { className: cY.st, src: c1, alt: "" }) : null,
        ],
    });
}
var da = n(981879);
function di(e) {
    let { messageId: t, reaction: n } = e,
        l = s.useMemo(
            () =>
                (0, iV.rh)(
                    { ...(0, iX.Ay)({ channelId: c2.id, content: "" }), id: `conjure:${t}`, state: lV.cmJ.SENT },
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
                (cb.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: c2.id,
                    messageId: l.id,
                    users: [c3],
                    emoji: e,
                    reactionType: cj.v6.NORMAL,
                }),
                    cb.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: c2.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cj.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cb.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cb.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: da.H,
            children: (0, i.jsx)(cy.A, {
                message: l,
                channel: c2,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var ds = n(442433);
n(775443);
var du = n(990779),
    dc = n(155899);
function dd(e) {
    let { onSelect: t, onClose: n = ds.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(tc.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(tc.Dr, {
                          id: "restore-version",
                          label: eo.intl.string(eu.default.H8Jfhu),
                          icon: ne.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(tc.Dr, { id: "view-trace", label: "View Trace", icon: cV.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function df(e) {
    let t,
        {
            row: n,
            projectId: l,
            replyTo: r,
            onJumpTo: a,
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
        b = null != v && null != g ? () => dm(v, g) : void 0,
        j =
            ((t =
                (0, eP.BQ)() && "assistant" === x.role && (0, nF.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, d.bG)(
                [du.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : du.A.getTimingTraces(l).findLast((e) => {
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
    return (0, i.jsx)(oO, {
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
                          void (0, ds.jA)(t, (e) => (0, i.jsx)(dd, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(dr, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(c0, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uG, {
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
                              dm(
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
function dm(e, t) {
    (0, dc.F)({ onConfirm: () => t(e) });
}
var dh = n(288539),
    dg = n(677683),
    dp = n(677690),
    dx = n(159711);
function dv(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, d.bG)([dg.A], () => dg.A.getOutcome(l))),
            (n = (0, d.bG)(
                [lz.A, y.default, lK.A],
                () => {
                    let e = t?.status === "pinned" ? lz.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lB.m1)(e, y.default, lK.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = eo.intl.string(eu.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(lv, {
              title: s,
              children: (0, i.jsx)(x.E, {
                  className: dx.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eo.intl.formatToPlainString(eu.default.gKe6Lw, { channelName: a ?? "" })
                          : eo.intl.string(eu.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(lv, { title: s, children: (0, i.jsx)(db, { projectId: l }) });
}
function db(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: a,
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
                        [rb.A, cd.A],
                        () =>
                            null == t
                                ? []
                                : rb.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lV.rbe.GUILD_VOICE && cd.A.can(lV.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, a] = s.useState(null),
                [i, u] = s.useState(!1),
                [o, c] = s.useState(!1),
                f = l.find((e) => e.id === r) ?? null,
                m = n?.application_id,
                h = s.useCallback(async () => {
                    if (null == f || null == m) return;
                    (u(!0), c(!1));
                    let t = await (0, dp.pk)(f.id, m);
                    (u(!1), t ? (0, dp.tg)(e, { status: "pinned", channelId: f.id }) : c(!0));
                }, [m, e, f]),
                g = s.useCallback(() => (0, dp.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: f,
                setPicked: a,
                pinning: i,
                failed: o,
                pin: h,
                skip: g,
            };
        })(t),
        m = (0, rm.A)(n, "voice"),
        h = s.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, i.jsx)("div", {
        className: dx.r,
        children: (0, i.jsxs)(l9.B, {
            gap: 12,
            children: [
                (0, i.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eo.intl.string(eu.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, i.jsx)(lO.Z, {
                          selectionMode: "single",
                          label: eo.intl.string(eu.default.peOi1H),
                          placeholder: eo.intl.string(eu.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => a(e),
                          errorMessage: o ? eo.intl.string(eu.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eo.intl.string(eu.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: dx.o,
                    children: [
                        (0, i.jsx)(v.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eo.intl.string(eu.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, i.jsx)(v.$, {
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
function dj(e, t, n) {
    return (0, i.jsx)(dh.A, { userId: e, content: `@${t}` }, n);
}
function dy(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            s.useEffect(() => {
                (0, ej.Y_)(l);
            }, [l]);
            let r = (0, d.bG)([y.default], () => (null == l ? null : y.default.getUser(l)), [l]),
                a = (0, eb.tx)(r),
                i = ch(e),
                u =
                    (0, d.bG)([ry.A], () => (null == t.guild_id ? null : ry.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eo.intl.string(eu.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, d.bG)([ry.A], () => (null == o ? null : ry.A.getGuild(o)?.name), [o]),
                f = null == r || null == a ? null : { user: a, userHook: (e, t) => n(r.id, a, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = c ?? t.moved_to_guild_name ?? eo.intl.string(eu.default.R1tPlP);
                        return null == f
                            ? eo.intl.format(eu.default.NVM0sD, { app: i, server: u, newServer: e })
                            : eo.intl.format(eu.default["/hlliy"], { app: i, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? eo.intl.format(eu.default.Lwsrhg, { app: i, server: u })
                        : eo.intl.format(eu.default.qqePfT, { app: i, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? eo.intl.format(eu.default.mT7EQG, { app: i, server: u })
                        : eo.intl.format(eu.default["lA/crI"], { app: i, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? eo.intl.format(eu.default["4LVIeo"], { app: i, server: u })
                        : eo.intl.format(eu.default.YJOV6D, { app: i, server: u, ...f });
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
        })(t, l, dj),
        a = oH(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(dv, { projectId: t });
    let u = (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == a
        ? u
        : (0, i.jsxs)(l9.B, {
              gap: 8,
              children: [u, (0, i.jsx)(u$, { projectId: t, kind: "settings", request: a.request, askId: n })],
          });
}
let dw = s.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    lM.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, aL.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dn, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(n2, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uZ, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(di, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: a$(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(n2, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uF, {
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
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(cx, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(dy, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uF, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oO, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uF, {
                            projectId: l,
                            steps: dk,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(df, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, cu.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, cu.A)(e.row, t.row, ["message"]) &&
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
                (0, cu.A)(e.replyTo, t.replyTo) &&
                (0, cu.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    dk = [],
    dA = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    dS = new WeakMap();
function dC(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function dI(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let dN = ["wheel", "touchstart", "pointerdown", "keydown"];
function dE(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let d_ = s.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: a,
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
                        a = null != r.clarification && r.clarification.id === t,
                        i = dS.get(r);
                    if (null != i && i.superseded === e && i.liveCard === a) {
                        n.push(...i.planned);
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
                        let a = !(0, nF.BL)(e),
                            i = aU({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = i.lastStreamedMessage?.key,
                            u = (0, nq.C6)(e.steps, { turnActive: a }),
                            { lastWork: o, open: c } = (0, nq.CT)(u, { turnActive: a }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && dA.test(n.prose.content)) f = !0;
                            else if (null != n.prose && n.prose.key !== i.replyKey) {
                                let t = `${e.render_id}:${n.key}`;
                                r(
                                    {
                                        kind: "prose",
                                        key: t,
                                        message: e,
                                        groupStart: !1,
                                        content: n.prose.content,
                                        hostsAttachments:
                                            "streamed" === i.attachmentsHost &&
                                            n.prose.key === s &&
                                            null != e.attachments,
                                        streaming: a && n.index === d && !n.hasWork,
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
                        let m = dA.test(e.content ?? "");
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
                            (i.showsClosingMessage && !m) ||
                                null != e.proposal ||
                                (null != e.clarification && !n) ||
                                null != e.restoreProposal ||
                                null != e.publishScheduleProposal ||
                                (!a &&
                                    (null != e.ideas ||
                                        null != e.publishCta ||
                                        null != e.secretRequest ||
                                        null != e.settingsRequest ||
                                        null != e.serverChange ||
                                        null != e.discordAccessRequest)) ||
                                "standalone" === i.attachmentsHost)
                        ) {
                            let t = `${e.render_id}:closing`;
                            r(
                                {
                                    kind: "closing",
                                    key: t,
                                    message: e,
                                    groupStart: !1,
                                    active: a,
                                    attachmentsHost: i.attachmentsHost,
                                    content: i.closingContent,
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
                    })(r, e, a);
                    (dS.set(r, { superseded: e, liveCard: a, planned: s }), n.push(...s));
                }
                let r = (function (e) {
                    let t,
                        n,
                        l = [],
                        r = null,
                        a = !1,
                        i = !1;
                    for (let s of e) {
                        if (null == s.actor) {
                            (l.push(!1), (r = null), (t = void 0), (a = !1), (i = !1), (n = void 0));
                            continue;
                        }
                        let e = !a || r !== s.actor || t !== s.authorId || s.boundary !== n || !0 === s.separate || i;
                        (e && ((r = s.actor), (t = s.authorId), (a = !0), (i = !0 === s.separate), (n = s.boundary)),
                            l.push(e));
                    }
                    return l;
                })(n.map((e) => e.groupable));
                return n.map((e, t) => ({ ...e.row, groupStart: r[t] ?? !0 }));
            })(
                ((e = (function (e, t) {
                    for (let n = e.length - 1; n >= 0; n--) {
                        let l = e[n].publishCta;
                        if (null != l) return s3(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = s4.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), s4.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        D = s.useMemo(() => L.map((e) => e.key), [L]),
        [$, O] = s.useState(null),
        q = (function (e, t, n) {
            if (null == t) return dC(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dI(e, t.endKey, t.end - 1) + 1,
                a = dI(e, t.startKey, t.start);
            return (l && n && r - a > 120 && (a = r - 60), dC(e, a, r));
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
                t = H.current ? dE(S.current) : null;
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
        for (let n of dN) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dN) e.removeEventListener(n, t);
        };
    }, [g, C]);
    let X = s.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = S.current;
            if (null == e || null == t) return;
            let n = e.getBoundingClientRect().top,
                l = t.querySelectorAll("[data-conjure-row-key]"),
                r = 0,
                a = l.length - 1,
                i = null;
            for (; r <= a;) {
                let e = (r + a) >> 1;
                l[e].getBoundingClientRect().bottom > n ? ((i = l[e]), (a = e - 1)) : (r = e + 1);
            }
            let s = i?.dataset.conjureRowKey;
            B.current = null != i && null != s ? { key: s, offset: i.getBoundingClientRect().top - n } : null;
        }, [g]),
        Y = s.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: a } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), dC(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!a && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), dC(e, n, l));
                }
                let i = Math.max(t.start - 30, t.end - 120);
                return i < t.start ? dC(e, i, t.end) : null;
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
        Q = s.useCallback(
            (e) => {
                var n;
                let l;
                ((Z.current = null), (H.current = !1));
                let r = S.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (b(), O(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let a = U.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === a) {
                    (0, eN.P6)(t) && (Z.current = e);
                    return;
                }
                (b(),
                    (z.current = () => {
                        (S.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), dC(n, (l = Math.max(0, a - 30)), l + 60))));
            },
            [P, b, t],
        );
    s.useEffect(() => {
        let e = Z.current;
        null != e && Q(e);
    }, [L, Q]);
    let J = s.useCallback(() => {
        null != w ? w() : g.current?.scrollToBottom();
    }, [w, g]);
    s.useLayoutEffect(() => {
        if (null == C) return;
        let e = C.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), p.current)) return void J();
                    (V(), X());
                }
            });
        return (t.observe(C), () => t.disconnect());
    }, [C, V, X, J, p]);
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
                            a = e.current;
                        return (
                            (e.current = { projectId: t, planId: r }),
                            a?.projectId === t && null != r && r !== a.planId ? r : null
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
                let a = n >= 0 ? L.slice(n + 1) : [],
                    i = null != T && a.some((e) => "user" === e.kind && e.message.user_id === T),
                    s = H.current && a.some((e) => "user" === e.kind);
                if (r && p.current && null != dE(l)) (b(), O(F.current), (H.current = !0), V());
                else if (i || s) ((H.current = !1), j?.(), O(null), J());
                else if (p.current) J();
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
        }, [t, n, L, D, q.start, q.end, T, g, J, p, b, j, V, X, Y]));
    let et = s.useMemo(() => ae(n), [n]),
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
                        let a = new Set();
                        for (let e of r.ideas) n.has(e.implementation_prompt.trim()) && a.add(e.id);
                        t.set(r.render_id, a);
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
        ea = n.at(-1),
        ei =
            (ea?.role !== "assistant" || null == ea.awaitingUser || null == ea.secretRequest
                ? null
                : (0, nF.BL)(ea)
                  ? ea.awaitingUser
                  : null) ?? void 0,
        es = (0, d.bG)([ad.A], () => ad.A.getSettings(t)?.secrets, [t]),
        ec = (0, oT.WT)(t),
        ed = s.useMemo(() => (0, ac.Mv)(n, es), [n, es]);
    if (!(0, nF.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: c()(n1.x7, n1.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: n1.Ub, children: (0, i.jsx)(lg.y, {}) }),
            });
        let e = "unavailable" === l ? eu.default.Td4Sf4 : eu.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: n1.x7,
            children: (0, i.jsx)(oO, { role: "assistant", children: (0, i.jsx)(dr, { content: eo.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(o$.Provider, {
        value: K,
        children: (0, i.jsxs)("ol", {
            ref: N,
            className: n1.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            dw,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && E === n.id,
                                currentUserId: "user" === e.kind ? T : void 0,
                            },
                            e.key,
                        );
                    let l = n === ea;
                    return (0, i.jsx)(
                        dw,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ei : void 0,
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
                          (0, i.jsx)(
                              oO,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(dr, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(oD, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ei && ee
                    ? (0, i.jsx)(oO, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(dr, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eo.intl.string(eu.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, i.jsx)(cs, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: a }) : null,
            ],
        }),
    });
});
var dM = n(731084),
    dP = n(336288),
    dR = n(187447);
function dT(e) {
    let { activity: t, id: n } = e,
        l = (0, nO.j)(),
        { text: r, revealing: a } = cK(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
        (0, i.jsx)("div", {
            id: n,
            role: "tooltip",
            className: dR.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nT.Ch, {
                ref: u,
                onScroll: f,
                className: dR.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: c()(uq.PT, dR.bb),
                    "data-conjure-revealing": a ? "true" : void 0,
                    children: i5.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dL = n(53659);
function dD(e) {
    let {
            activity: t,
            compacting: n = !1,
            saving: l = !1,
            restoring: r = !1,
            remixing: a = !1,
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
        y = (0, dM.xu)({
            activity: t,
            compacting: n,
            saving: l,
            restoring: r,
            remixing: a,
            recalling: u,
            controlling: o,
            publishPending: d,
            publishing: f,
            publishAdds: m,
        }),
        w = eo.intl.string(y),
        k = y === dM.kx["0"],
        [A, S] = s.useState(h ?? w),
        C = (0, nO.j)();
    (l || (0, dM.E4)(w, A) || (!C && !k)) && A !== w && S(w);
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
        ((_.current = k), !k && (0, dM.E8)(E.current) && S(I.current));
    }, [k]),
        s.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                _.current
                    ? ((M.current = (0, dM.E8)(E.current) ? M.current + 1 : 0), S((0, dM.Ov)(M.current)))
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
    return (0, i.jsx)(td.Y, {
        targetElementRef: p,
        position: "top",
        align: "left",
        shouldShow: T,
        onRequestClose: D,
        renderPopout: () => (0, i.jsx)(dT, { id: v, activity: t }),
        children: () =>
            (0, i.jsxs)(eg.D, {
                innerRef: p,
                className: c()(dL.hF, P && dL.Xd),
                "aria-label": eo.intl.string(
                    r
                        ? eu.default.qqlUiW
                        : y === eu.default.j8tmjK
                          ? eu.default.j8tmjK
                          : k
                            ? dM.kx["0"]
                            : eu.default["Uuj/gh"],
                ),
                "aria-expanded": T,
                "aria-describedby": T ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": eo.intl.string(y),
                onClick: L,
                children: [
                    (0, i.jsx)("span", {
                        className: dL.bl,
                        children: (0, i.jsx)(dP.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dL.xu,
                        "aria-hidden": !!o || !!k || void 0,
                        children: C
                            ? (0, i.jsx)(uU.o, {
                                  ref: N,
                                  text: A,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dL.yE,
                              })
                            : (0, i.jsx)(x.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dL.yE,
                                  children: A,
                              }),
                    }),
                ],
            }),
    });
}
let d$ = { second: 1e3, minute: 6e4 };
function dO(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = s.useState(() => Date.now());
    return (
        s.useEffect(() => {
            let n;
            if (null == e) return;
            let r = d$[t];
            return (
                !(function t() {
                    let a = Date.now();
                    (l(a), (n = setTimeout(t, r - ((((a - e) % r) + r) % r))));
                })(),
                () => clearTimeout(n)
            );
        }, [e, t]),
        null == e ? void 0 : Math.max(0, n - e)
    );
}
var dq = n(719374);
function dF(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dO(t);
    return (0, i.jsx)(x.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dq.$,
        "data-conjure-turn-timer": !0,
        children: (0, nz.C7)(l),
    });
}
function dG(e) {
    let { startedAt: t } = e,
        n = dO(t, "minute");
    return (0, i.jsx)(lp.A, { role: "timer", children: (0, nz.Us)(n) });
}
var dU = n(885574),
    dB = n(242779),
    dz = n(436804);
function dK(e) {
    return e.toLocaleString();
}
function dW(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: dz.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: dz.mf,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dK((0, dB.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(x.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dK(n.input_tokens),
                    " in \xb7 ",
                    dK(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dK(n.cache_creation_input_tokens)} cache write \xb7 ${dK(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dH(e) {
    let { project: t } = e,
        n = (0, dB.wU)(t.compaction),
        l = (0, dB.wU)(t.classifier),
        r = (0, dB.wU)(t.image),
        a = (0, dB.wV)(t.orchestrator, t.codegen),
        s = (0, dB.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: dz.si,
        role: "dialog",
        "aria-label": eo.intl.string(eu.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: dz.Q$,
                children: (0, i.jsxs)("div", {
                    className: dz.mf,
                    children: [
                        (0, i.jsxs)(x.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dK((0, dB.a7)(t.cost_usd)), " Mana"],
                        }),
                        (0, i.jsxs)(x.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dW, { label: eo.intl.string(eu.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dW, { label: eo.intl.string(eu.default.ANCEo3), usage: n }),
            (0, i.jsx)(dW, { label: eo.intl.string(eu.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dW, { label: eo.intl.string(eu.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: dz.mf,
                children: [
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eo.intl.string(eu.default["8OUg09"]),
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dB.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dB.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dV(e) {
    let { project: t } = e,
        n = s.useRef(null);
    return (0, i.jsx)(td.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dH, { project: t }),
        children: (e) =>
            (0, i.jsx)(eg.D, {
                innerRef: n,
                className: dz.Y$,
                "aria-label": eo.intl.string(eu.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dU.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dX = n(990250);
function dY(e) {
    let { projectId: t, queued: n } = e,
        l = (0, d.bG)([y.default], () => y.default.getCurrentUser()?.id),
        r = (0, d.bG)([af.A], () => !af.A.isSaving(t), [t]),
        a = eo.intl.string(eu.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dX.nd,
        role: "dialog",
        "aria-label": a,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dX.wx,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/semibold", color: "text-default", children: a }),
                    (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, i.jsx)(nT.Ch, {
                className: dX.XG,
                children: (0, i.jsx)("ul", {
                    className: dX.p_,
                    children: n.map((e) =>
                        (0, i.jsx)(dZ, { content: e.content, steerable: r, onAction: a$(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function dZ(e) {
    let { content: t, steerable: n, onAction: l } = e,
        r = s.useId(),
        a = s.useRef(null),
        [u, o] = s.useState(!1),
        [c, d] = s.useState(!1);
    s.useLayoutEffect(() => {
        let e = a.current;
        null == e || u || d(e.scrollHeight > e.clientHeight);
    }, [t, u]);
    let f =
        null == l
            ? null
            : (0, i.jsxs)("div", {
                  className: dX.o1,
                  children: [
                      n
                          ? (0, i.jsx)(l8.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: eo.intl.string(eu.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, i.jsx)(l8.Q, {
                          variant: "secondary",
                          textVariant: "body-xs/medium",
                          text: eo.intl.string(eu.default.urZwpN),
                          "aria-describedby": r,
                          onClick: () => l("cancel"),
                      }),
                  ],
              });
    return "" === t
        ? (0, i.jsxs)("li", {
              className: dX.AS,
              children: [
                  (0, i.jsx)(x.E, {
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eo.intl.string(eu.default["07XimM"]),
                  }),
                  f,
              ],
          })
        : (0, i.jsxs)("li", {
              className: dX.AS,
              children: [
                  (0, i.jsx)(x.E, {
                      id: r,
                      ref: a,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: u ? void 0 : 3,
                      className: dX.Qs,
                      children: t,
                  }),
                  c
                      ? (0, i.jsx)(l8.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: eo.intl.string(u ? eu.default.nEMoeN : eu.default["W+la29"]),
                            "aria-expanded": u,
                            onClick: () => o((e) => !e),
                        })
                      : null,
                  f,
              ],
          });
}
var dQ = n(181585);
function dJ(e) {
    let { projectId: t, queued: n, className: l } = e,
        r = s.useRef(null),
        a = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : eo.intl.string(eu.default["07XimM"]);
        })(n);
    return (0, i.jsx)(td.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dY, { projectId: t, queued: n }),
        children: (e) =>
            (0, i.jsxs)(eg.D, {
                innerRef: r,
                className: l,
                "aria-haspopup": "dialog",
                "data-testid": "conjure-queued-pill",
                ...e,
                children: [
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: eo.intl.formatToPlainString(eu.default.REnNUn, { count: n.length }),
                    }),
                    null == a || "" === a
                        ? null
                        : (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-default",
                              lineClamp: 1,
                              className: dQ.V,
                              children: a,
                          }),
                ],
            }),
    });
}
var d0 = n(997421);
function d1(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: a,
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
                    (0, dM.E8)(e) || e === eo.intl.string(eu.default.mKK6wB) || e === eo.intl.string(eu.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        A = null == h ? null : (0, dM.uc)(h),
        S = null != a,
        C = a ?? (n ? l : void 0),
        I = n || r || S || !0 === m;
    return (0, i.jsxs)("div", {
        className: d0.jf,
        children: [
            (0, i.jsxs)("div", {
                className: d0.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    I || u || v || b
                        ? (0, i.jsx)(dD, {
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
                    null != C ? (0, i.jsx)(dF, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(dG, { startedAt: C }) : null,
            0 === p.length ? null : (0, i.jsx)(dJ, { projectId: t, queued: p, className: c()(d0.BP, d0.A1) }),
            null == h || null == A
                ? null
                : (0, i.jsxs)("span", {
                      className: d0.BP,
                      children: [
                          (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": A.aria,
                              children: A.text,
                          }),
                          (0, i.jsx)(dV, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eo.intl.formatToPlainString(eu.default["tCo+ZM"], { status: (0, dM.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: d0.XF,
                      children: (0, dM.Db)(g),
                  }),
        ],
    });
}
var d2 = n(698638),
    d3 = n(608711);
function d5(e) {
    let t,
        n,
        l,
        r,
        {
            projectId: a,
            restoreState: u,
            onRestoreVersion: o,
            onImportProject: c,
            escapeScopeRef: m,
            visible: h = !0,
        } = e,
        g = (0, d.bG)([af.A], () => af.A.getMessages(a), [a]),
        p = (0, d.bG)([eN.Ay], () => eN.Ay.getConnState(a), [a]),
        x = (0, d.bG)([af.A], () => af.A.getProjectUsage(a), [a]),
        v = (0, d.bG)([af.A], () => af.A.getThinkingActivity(a), [a]),
        b = (0, d.bG)([af.A], () => af.A.isCompacting(a), [a]),
        j = (0, d.bG)([af.A], () => af.A.isSaving(a), [a]),
        y = (0, d.bG)([rQ.A], () => rQ.A.getModelSettings(a), [a]),
        w = s.useRef(null),
        k = s.useRef(null),
        A = s.useRef(null),
        S = s.useRef(null),
        {
            stickToBottomRef: C,
            pinned: I,
            atBottom: N,
            unpin: E,
            pinToBottom: _,
            scrollToBottom: M,
            releasePinHold: P,
            showsLatest: R,
            showsLatestRef: T,
            handleShowsLatestChange: L,
            updatePin: D,
        } = (function (e) {
            let t = s.useRef(!0),
                [n, l] = s.useState(!0),
                [r, a] = s.useState(!0),
                i = s.useRef(!1),
                u = s.useRef(!1),
                o = s.useRef(0),
                c = s.useCallback(() => {
                    ((u.current = !1), (i.current = !0), (t.current = !1), l(!1));
                }, []),
                d = s.useCallback(() => {
                    ((i.current = !1), (t.current = !0), a(!0), l(!0));
                }, []),
                f = s.useCallback(() => {
                    ((i.current = !1), (u.current = !1));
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
                    for (let e of dN) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dN) t.removeEventListener(e, f);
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
                let f = !i.current && d < 32 && p.current;
                t.current = f;
                let m = d > 1 || !p.current;
                (a((e) => (!m === e ? e : !m)), l((e) => (e === f ? e : f)));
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
        })(k),
        $ = s.useCallback(() => {
            (_(), A.current?.showLatest(M));
        }, [_, M]),
        O = s.useCallback(() => {
            function e() {
                let e = w.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (P(), T.current ? e() : A.current?.showLatest(e));
        }, [P, T]),
        q = s.useCallback(() => {
            (D(), A.current?.handleScroll());
            let e = S.current;
            null != e && (e.position = C.current ? null : (A.current?.snapshot() ?? null));
        }, [D, C]),
        F = s.useContext(eU.A) === a;
    s.useLayoutEffect(() => {
        if (!F) return;
        let e = { position: ez.A.getProjectView(a).chatScroll };
        return ((S.current = e), () => (0, eB.g7)(a, { chatScroll: e.position }));
    }, [F, a]);
    let G = s.useRef(!F);
    (s.useLayoutEffect(() => {
        if (G.current || !(0, nF.i_)(g)) return;
        G.current = !0;
        let e = ez.A.getProjectView(a).chatScroll;
        null != e && A.current?.restore(e) !== !0 && null != S.current && (S.current.position = null);
    }, [g, a]),
        s.useLayoutEffect(() => {
            let e = w.current;
            if (null == e) return;
            let t = k.current?.getScrollerNode(),
                n = e.getBoundingClientRect().width,
                l = t?.getBoundingClientRect().height,
                r = new ResizeObserver((t) => {
                    let r = !1;
                    for (let a of t)
                        if (a.target === e) {
                            let e = a.contentRect.width;
                            if (e === n) continue;
                            ((n = e), (r = !0));
                        } else {
                            let e = a.contentRect.height;
                            if (e === l) continue;
                            ((l = e), (r = !0));
                        }
                    r && (C.current ? M() : A.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [M, C]),
        s.useEffect(() => {
            (0, eN.ensureConnection)(a);
        }, [a]),
        (0, aO.E1)(a, (0, nO.j)()));
    let U = (function (e) {
            let t = (0, e7.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, d.bG)([ry.A], () => (null == n ? null : (ry.A.getGuild(n)?.name ?? null))),
                [r, a] = s.useState(null),
                i = t?.missingSurface ?? null;
            return null == i || r === e
                ? null
                : {
                      message: eo.intl.format("channel" === i ? eu.default["1cm4fj"] : eu.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(a),
        B = (function (e) {
            let t = (0, d.bG)([aP.A], () => aP.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : aR.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = aM.A.getSubmitRequestURL();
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
        })(a),
        z =
            ((t = (0, d.bG)([au.A], () => au.A.getFailure(a))),
            (n = s.useCallback(() => (0, ao.CM)(a), [a])),
            null == t
                ? null
                : {
                      message: eo.intl.format(eu.default.Up6Ssw, { reason: t }),
                      retry: { text: eo.intl.string(eu.default["ywA+ET"]), onClick: n },
                  }),
        K = (0, d.bG)([au.A], () => au.A.getSetupStartedAt(a), [a]),
        W = s.useCallback(
            (e, t) => {
                ($(), (0, eN.dv)(a, e, t));
            },
            [$, a],
        ),
        H = s.useCallback(
            (e, t, n) => {
                (null != n && $(), (n ?? W)(e, t));
            },
            [$, W],
        ),
        V = s.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of l_)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eN.re)(e, l.nonce),
                        (function (e) {
                            let t = l_.get(e);
                            (l_.delete(e), lP(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(a) ||
                af.A.isThinking(a)) &&
                (0, eN.fu)(a);
        }, [a]),
        X = s.useCallback(
            (e) => {
                ($(), (0, lT.RQ)(a, e.implementation_prompt));
            },
            [$, a],
        ),
        Y = s.useCallback(
            (e) => {
                ($(), (0, lT.RQ)(a, e));
            },
            [$, a],
        ),
        [Z, Q] = (function (e) {
            let [t, n] = s.useState(() => aF(e)),
                [l, r] = s.useState(e),
                a = l !== e,
                i = a ? aF(e) : t;
            return (a && (r(e), n(i)), [i, n]);
        })(a),
        J = s.useCallback(() => W(eo.intl.string(eu.default["t5CN3+"])), [W]),
        ee = s.useCallback(
            (e, t, n) => {
                ($(), (0, lT.RQ)(a, e, { clarificationAnswers: t, attachments: n }));
            },
            [$, a],
        ),
        et = s.useCallback((e) => (0, rJ.X)(a, e), [a]),
        en = s.useCallback((e) => (0, tQ.vX)(a, e), [a]),
        el = s.useCallback((e) => (0, t1.gn)(a, "chat", Array.from(e), en), [a, en]),
        er = u?.status === "restoring",
        ea = "open" === p && !er,
        ei = g[g.length - 1],
        es = ei?.render_id ?? null,
        ec = null != ei && "assistant" === ei.role && null != ei.proposal,
        ed = ei?.role === "assistant" ? (ei.proposal ?? null) : null,
        ef = null != ed ? ei.id : null,
        em = s.useMemo(() => ae(g), [g]),
        eg = s.useRef(!1),
        ep = s.useRef(null),
        ex = s.useRef(!0);
    (s.useEffect(
        () => (
            (ex.current = !0),
            () => {
                ex.current = !1;
            }
        ),
        [],
    ),
        s.useEffect(() => {
            ep.current = null;
        }, [a]),
        s.useEffect(() => {
            (ea && null != em) || (ep.current = null);
        }, [ea, em]));
    let ev = s.useRef({
        canSend: ea,
        pendingProposalMessageId: ef,
        pendingPlanId: em,
        lastMessageKey: es,
        projectId: a,
    });
    s.useLayoutEffect(() => {
        ev.current = { canSend: ea, pendingProposalMessageId: ef, pendingPlanId: em, lastMessageKey: es, projectId: a };
    }, [ea, ef, em, es, a]);
    let eb = s.useCallback(async () => {
            let e = em ?? ef,
                t = null != e && ep.current?.key === e && ep.current.lastMessageKey === es;
            if (!eg.current && ea && !t) {
                eg.current = !0;
                try {
                    if (($(), null != ed && !(await r9(a, ed)))) return;
                    let e = ev.current;
                    if (!ex.current || !e.canSend || e.projectId !== a || e.pendingProposalMessageId !== ef) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && ep.current?.key === t && ep.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (ep.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lT.RQ)(a, eo.intl.string(eu.default.Zc7gML)));
                } finally {
                    eg.current = !1;
                }
            }
        }, [ea, $, a, ed, ef, em, es]),
        [ej, ey] = s.useState(null),
        ew = s.useMemo(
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
                                    !(0, nF.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nF.BL)(t) ||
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
                })(g),
            [g],
        ),
        ek = null != ew && ew.id !== ej ? ew : null,
        eA = s.useCallback(() => {
            null != ek && ey(ek.id);
        }, [ek]),
        [eS, eC] = s.useState(null),
        eI = (function (e) {
            let [t, n] = s.useState(null),
                l = s.useRef(null),
                r = s.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                a = t?.projectId === e ? t : null,
                i = s.useCallback(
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
            return { request: a?.request ?? null, open: i, close: u, sent: o };
        })(a),
        eE = ei?.appBuildRequest != null && (0, nF.BL)(ei) && ei.appBuildRequest.id !== eS ? ei.appBuildRequest : null,
        e_ = eI.request ?? (null == ek ? eE : null),
        eM = null == eI.request ? ek : null,
        eP = null != e_ && e_ === eI.request,
        { close: eR, sent: eT } = eI,
        eL = eI.request?.id,
        eD = s.useCallback(() => {
            eP ? eR() : null != e_ && eC(e_.id);
        }, [e_, eP, eR]),
        e$ = s.useCallback(
            (e) => {
                (null != eL && eT(eL),
                    (0, f.P0)({
                        text: eo.intl.formatToPlainString(eu.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eL, eT],
        ),
        eO = (function (e, t) {
            let n = (0, d.bG)([ad.A], () => ad.A.getSettings(e), [e]),
                l = aj(),
                r = s.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aI;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let a = (function (e, t, n, l) {
                                    let r = (0, nF.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, ac.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let a = ay(e);
                                    return null == a
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: a,
                                              askId: e.id,
                                              saved: ak(e.id, t, l),
                                              superseded: aw(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == a) continue;
                                let { needed: i, form: s } = aC(a, t);
                                return i > 0 ? { id: r.id, needed: i, form: s } : null;
                            }
                            return null;
                        })(t, n, l),
                    [t, n, l],
                ),
                [a, i] = s.useState(null),
                u = r?.id,
                o = s.useCallback(() => {
                    null != u && i(u);
                }, [u]);
            return { ask: null != r && r.id !== a ? r : null, dismiss: o };
        })(a, g),
        [eq, eF] = s.useState(null),
        eG = eM?.id ?? e_?.id,
        eK = null != ek || null != e_;
    s.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = eq?.firstElementChild;
        if (null == eq || null == e || !(0, tY.vq)(t, HTMLElement) || null == eG) return;
        function n() {
            C.current && M();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eq.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eq, eG, k, M, C]);
    let eW = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, d.bG)([af.A], () => af.A.hasLoadedHistory(a), [a]),
            historyUnavailable: (0, d.bG)([af.A], () => af.A.isHistoryUnavailable(a), [a]),
            connState: p,
        }),
        eH = !(0, nF.i_)(g),
        eV = "loading" === eW && eH,
        eX = s.useMemo(() => {
            for (let e = g.length - 1; e >= 0; e--) {
                let t = g[e];
                if ("assistant" === t.role && !(0, nF.BL)(t)) return t;
            }
        }, [g]),
        eY = null != eX,
        eZ = (0, at.XY)(a, h, eY, Z),
        eQ =
            ((l = (0, d.bG)([af.A], () => af.A.getMessages(a), [a])),
            (r = (0, d.bG)([af.A], () => af.A.getQueuedMessages(a), [a])),
            s.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(l, r),
                [l, r],
            )),
        eJ = null != eX ? (0, aT.S)(eX) : void 0,
        e0 = ec && ea ? eb : void 0,
        e1 = s.useCallback(() => {
            let e = ev.current;
            ex.current &&
                e.canSend &&
                e.projectId === a &&
                null != e.pendingPlanId &&
                (ep.current?.key !== e.pendingPlanId || ep.current.lastMessageKey !== e.lastMessageKey) &&
                ((ep.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                $(),
                (0, lT.RQ)(a, eo.intl.string(eu.default.EMgIuY)));
        }, [$, a]),
        [e2, e3] = s.useState(null),
        [e5, e4] = s.useState(eY);
    (e5 !== eY && (e4(eY), eY || e3(null)),
        s.useEffect(() => {
            if (!eY) return;
            let e = k.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? e3(null)
                        : e3(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [eY, eX?.steps, R]));
    let e8 = R ? e2 : "bottom",
        e6 = s.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), (0, nq.w)(e) ?? eo.intl.string(eu.default.t8skVB)) : "";
        }, [eX]),
        e9 = s.useMemo(() => (null != eX ? ((0, nq.lt)(eX.steps) ?? eX.todos) : void 0), [eX]),
        te = eX?.provisionalTodo,
        tt = null != eX && nG(eX),
        tn = s.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), aJ((0, nq.Jf)(e, !0).tasks)) : void 0;
        }, [eX]);
    return (0, i.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: d3.TE,
        children: [
            ea
                ? (0, i.jsx)(n$.A, {
                      title: eo.intl.string(eu.default.gy7byi),
                      description: eo.intl.string(eu.default["dkv/WO"]),
                      icons: d2.ir,
                      onDrop: el,
                  })
                : null,
            (0, i.jsx)(lE, {
                onJumpToActivity: O,
                line: e6,
                placement: eY && "top" === e8 ? "top" : null,
                todos: e9,
                todosLive: tt,
                provisionalTodo: te,
                agents: tn,
            }),
            (0, i.jsxs)("div", {
                className: d3.JX,
                children: [
                    (0, i.jsx)(nT.Ch, {
                        ref: k,
                        onScroll: q,
                        scrollbarGutter: eV ? "both-edges" : "stable",
                        className: N ? d3.N$ : `${d3.N$} ${d3.hB}`,
                        children: (0, i.jsx)(aL.Fu.Provider, {
                            value: a,
                            children: (0, i.jsx)(d_, {
                                projectId: a,
                                messages: g,
                                emptyState: eW,
                                liveClarificationId: eM?.id,
                                onPickIdea: ea ? X : void 0,
                                onAskForIdeas: ea ? J : void 0,
                                draftHasText: Z,
                                onApprovePlan: ea ? e1 : void 0,
                                onRestoreVersion: er || eY ? void 0 : o,
                                onCardReply: ea ? Y : void 0,
                                scrollerRef: k,
                                stickToBottomRef: C,
                                pinned: I,
                                onUnpin: E,
                                onPinToBottom: _,
                                onScrollToBottom: M,
                                handleRef: A,
                                onShowsLatestChange: L,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: d3.NJ,
                        children: (0, i.jsx)(d1, {
                            projectId: a,
                            thinking: eY,
                            turnStartedAt: eJ,
                            restoring: er,
                            remixStartedAt: K,
                            recalling: eV,
                            thinkingActivity: v,
                            compacting: b,
                            saving: j,
                            projectUsage: x,
                            connState: p,
                            queued: eQ,
                        }),
                    }),
                    null == eM
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eF,
                              className: d3.B5,
                              children: (0, i.jsx)(
                                  rZ,
                                  { projectId: a, clarification: eM, onSubmit: ea ? ee : void 0, onDismiss: eA },
                                  eM.id,
                              ),
                          }),
                    null == e_
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eF,
                              className: d3.B5,
                              children: (0, i.jsx)(
                                  lU,
                                  { projectId: a, request: e_, canSend: ea, onDismiss: eD, onSent: eP ? e$ : void 0 },
                                  e_.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: d3.Jx,
                children: [
                    (0, i.jsx)(lE, {
                        onJumpToActivity: O,
                        line: e6,
                        placement: eY && "bottom" === e8 ? "bottom" : null,
                        todos: e9,
                        todosLive: tt,
                        provisionalTodo: te,
                        agents: tn,
                    }),
                    null == eZ ? null : (0, i.jsx)(as, { pending: eZ }, eZ.publishTurnId),
                    null == z
                        ? null
                        : (0, i.jsx)("div", {
                              className: d3.qB,
                              children: (0, i.jsx)(nL.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: z.message,
                                  action: z.retry,
                              }),
                          }),
                    null == U
                        ? null
                        : (0, i.jsxs)("div", {
                              className: d3.Db,
                              children: [
                                  (0, i.jsx)(nL.w, { type: "warning", role: "status", message: U.message }),
                                  (0, i.jsx)("div", {
                                      className: d3.jU,
                                      children: (0, i.jsx)(eh.m, {
                                          text: eo.intl.string(eo.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(tf.K, {
                                              "aria-label": eo.intl.string(eo.t.WAI6xu),
                                              icon: nD.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: U.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == B
                        ? null
                        : (0, i.jsx)("div", {
                              className: d3.qB,
                              children: (0, i.jsx)(nL.w, {
                                  type: B.blocked ? "critical" : "warning",
                                  role: B.blocked ? "alert" : "status",
                                  message: B.message,
                              }),
                          }),
                    null == eO.ask ? null : (0, i.jsx)(a_, { projectId: a, ask: eO.ask, onDismiss: eO.dismiss }),
                    (0, i.jsx)(oE, {
                        projectId: a,
                        escapeScopeRef: m,
                        canSend: ea,
                        running: eY,
                        restoring: er,
                        onSend: H,
                        onInterrupt: ea ? V : void 0,
                        onUploadFile: en,
                        onImport: c,
                        onSendToOtherProjects: eK ? void 0 : eI.open,
                        onApprove: e0,
                        questionOpen: eK,
                        secretPending: eO.ask?.form.kind === "keys",
                        modelSettings: y,
                        onModelSettingsChange: et,
                        onDraftHasTextChange: Q,
                        aiPaused: B?.blocked === !0,
                        visible: h,
                    }),
                ],
            }),
        ],
    });
}
var d4 = n(283973);
function d7(e) {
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
    let a = eo.intl.string(eu.default["08CnFY"]);
    return (0, i.jsx)(td.Q, {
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
            return () => (0, i.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, i.jsx)(tH.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : a,
                icon: d4.UserPlusIcon,
                "aria-label": a,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var d8 = n(761508),
    d6 = n(209695);
function d9(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fe(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function ft(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fn(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fl(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fr(e) {
    return eo.intl.string("preview" === e ? eu.default["2yLYlG"] : eu.default.eiAi57);
}
let fa = ["all", "preview", "stable", "web"];
function fi(e) {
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
function fs(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eo.intl.formatToPlainString(eu.default["XO/bN4"], {
              p50: d9(e.memory_p50_bytes ?? 0),
              p999: d9(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fu = {
    db: () => eu.default["7l+DFG"],
    db_preview: () => eu.default.FAuffi,
    runtime: () => eu.default["Gkl+ab"],
    runtime_preview: () => eu.default.ynpJzv,
    bot: () => eu.default["5/i0cj"],
    bot_preview: () => eu.default.m2jsnw,
};
var fo = n(911608),
    fc = n(177427),
    fd = n(400154);
function ff(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: fd.Mf, children: t });
}
function fm(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fc.KE,
        children: [
            (0, i.jsx)("div", {
                className: fc.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(lg.y, { type: lg.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eo.intl.string(eu.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eo.intl.formatToPlainString(eu.default.INVO50, { time: fn(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(v.$, { variant: "secondary", size: "sm", text: eo.intl.string(eu.default.oKEgiu), onClick: l }),
        ],
    });
}
function fh(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function fg(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: fc.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(x.E, { variant: "body-xs/semibold", color: "text-muted", className: fc.Gf, children: t }),
            n,
        ],
    });
}
function fp(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: fc.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fc.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: fc.kS,
                        children: [a, (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: fc.kS,
                        children: [
                            s,
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function fx(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: fc.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fc.x7,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fo.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fc.dh : void 0,
            }),
        ],
    });
}
function fv(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(fp, {
            label: eo.intl.string(eu.default.SXP7pD),
            value: eo.intl.string(eu.default.E5hKVi),
            hint: fi(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(fp, {
            label: eo.intl.string(eu.default.SXP7pD),
            value: "\u2014",
            hint: eo.intl.string(eu.default.AGvoMJ),
        });
    let l = fs(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fp, { label: eo.intl.string(eu.default["H/X+FI"]), value: fe(n.cpu_ms) }),
            null != l ? (0, i.jsx)(fp, { label: eo.intl.string(eu.default.lmFmMO), value: l }) : null,
        ],
    });
}
function fb(e) {
    let { analytics: t } = e,
        n = eo.intl.string(eu.default.LoZwWn);
    if ("ok" !== t.status) return (0, i.jsx)(fg, { title: n, children: (0, i.jsx)(fh, { children: fi(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fu[t] : null) ? eo.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(fg, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(fh, { children: eo.intl.string(eu.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          fp,
                          {
                              label: n,
                              value: eo.intl.formatToPlainString(eu.default["w/2voO"], { cpu: fe(t.cpu_ms) }),
                              hint: fs(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function fj(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        a = [];
    return (
        null != n && a.push((0, i.jsx)(s.Fragment, { children: r("preview", n) }, "preview")),
        null != l && a.push((0, i.jsx)(s.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(fg, {
            title: t,
            children: a.length > 0 ? a : (0, i.jsx)(fh, { children: eo.intl.string(eu.default.umcjif) }),
        })
    );
}
function fy(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(fp, {
                      label: eo.intl.formatToPlainString(eu.default["01ZMS4"], { env: fr(n) }),
                      value: ((t = l.connected), eo.intl.string(t ? eu.default.Wv025I : eu.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(fp, {
                      label: eo.intl.string(eu.default["z1dh+F"]),
                      value: ft(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fn(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(fp, { label: eo.intl.string(eu.default.Iz5GnJ), value: ft(l.guild_count) }),
                  (0, i.jsx)(fp, {
                      label: eo.intl.string(eu.default["7UqtNv"]),
                      value: ft(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eo.intl.formatToPlainString(eu.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fn(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default["x3+JXJ"]),
                            value: ft(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, i.jsx)(fp, { label: fr(n), value: eo.intl.string(eu.default.lTHQss) });
}
function fw(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(fp, {
        label: fr(t),
        value: eo.intl.formatToPlainString(eu.default["Xq+wHT"], {
            requests: ft(n.requests),
            failures: ft(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eo.intl.formatToPlainString(eu.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fn(n.last_failure.at),
                  })
                : eo.intl.formatToPlainString(eu.default["7KlGT6"], { time: fn(n.since) }),
    });
}
function fk(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fp, {
                label: eo.intl.formatToPlainString(eu.default["92gVTm"], { env: fr(t) }),
                value: ft(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    fp,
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
                                  ? eo.intl.formatToPlainString(eu.default.wxAWNv, { time: fn(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function fA(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(fp, {
        label: fr(t),
        value: eo.intl.formatToPlainString(eu.default.suAOj9, { calls: ft(n.calls), errors: ft(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fS(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(fg, {
            title: t,
            children: (0, i.jsx)(fh, { children: eo.intl.string(eu.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, i.jsxs)(fg, {
        title: t,
        children: [
            (0, i.jsx)(fp, {
                label: eo.intl.string(eu.default.xtD4Zp),
                value: ft(n.requests),
                hint: eo.intl.formatToPlainString(eu.default["7KlGT6"], { time: fn(n.since) }),
            }),
            (0, i.jsx)(fp, { label: eo.intl.string(eu.default.gfRhR3), value: ft(n.errors), critical: n.errors > 0 }),
            r
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fx, {
                              label: eo.intl.string(eu.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fe,
                          }),
                          (0, i.jsx)(fp, {
                              label: eo.intl.string(eu.default.mSKImM),
                              value: fe(n.cpu_ms_total / n.requests),
                              hint: eo.intl.formatToPlainString(eu.default.JqMU05, {
                                  total: fe(n.cpu_ms_total),
                                  wall: fe(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(fp, {
                      label: eo.intl.string(eu.default.LEJ5r3),
                      value: eo.intl.string(eu.default["2Ekb2b"]),
                      hint: eo.intl.string(eu.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, i.jsx)(fp, { label: eo.intl.string(eu.default.xvmL1D), value: fe(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, i.jsx)(fp, {
                      label: eo.intl.string(eu.default["4sQYwH"]),
                      value: ft(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, i.jsx)(fp, {
                label: eo.intl.string(eu.default.bQenOy),
                value: ft(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eo.intl.formatToPlainString(eu.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, i.jsx)(fp, { label: eo.intl.string(eu.default.xgpn4Y), value: fl(n.build) }) : null,
        ],
    });
}
function fC(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        a = t.worker.limits,
        u = r
            ? [{ key: "shared", label: eo.intl.string(eu.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fr("preview"), metrics: l },
                  { key: "stable", label: fr("stable"), metrics: n },
              ];
    return (0, i.jsx)(fg, {
        title: eo.intl.string(eu.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(fp, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, i.jsx)(fp, {
                                  label: eo.intl.formatToPlainString(eu.default.u7kJJ4, { env: n }),
                                  value: d9(l.r2_bytes),
                                  hint: eo.intl.formatToPlainString(
                                      l.r2_truncated ? eu.default.lH0oQw : eu.default.m9h02S,
                                      { count: ft(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, i.jsx)(fx, {
                                        label: eo.intl.formatToPlainString(eu.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: a.db_bytes,
                                        formatValue: d9,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function fI(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)(ff, {
        children: [
            (0, i.jsx)(fm, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fS, {
                              title: eo.intl.string(eu.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(fS, {
                              title: eo.intl.string(eu.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(fC, { status: t }),
                          null != t.bot
                              ? (0, i.jsx)(fj, {
                                    title: eo.intl.string(eu.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fy, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, i.jsx)(fj, {
                                    title: eo.intl.string(eu.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fw, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, i.jsx)(fj, {
                                    title: eo.intl.string(eu.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fk, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, i.jsx)(fj, {
                                    title: eo.intl.string(eu.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fA, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, i.jsx)(fb, { analytics: t.analytics }) : null,
                          (0, i.jsxs)(fg, {
                              title: eo.intl.string(eu.default.fQMpFp),
                              children: [
                                  (0, i.jsx)(fp, {
                                      label: fr("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fl(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, i.jsx)(fp, {
                                      label: fr("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? fl(t.deployments.stable_build)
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
var fN = n(207438),
    fE = n(683438),
    f_ = n(564218),
    fM = n(488412),
    fP = n(667931);
function fR(e, t) {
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
var fT = n(36986),
    fL = n(311540),
    fD = n(747653),
    f$ = n(234096);
function fO(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var fq = n(296032),
    fF = n(872892);
let fG = { running: fF.Vf, ok: fF.mo, error: fF.Sr };
function fU(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${fF.Om} ${fG[t]}`, role: "img", "aria-label": fM.Pv[t] });
}
function fB(e, t) {
    (0, e$.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fz(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(eg.D, {
        className: fF.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: fF.sU,
                children: [
                    (0, i.jsx)(fU, { status: (0, fP.lQ)(t) }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: fF._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, fM.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(x.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, fM.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fK(e) {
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
            (0, f_.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(td.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(to.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tc.rX, {
                    children: (0, i.jsx)(tc.Dr, {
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
            return (0, i.jsx)(tf.K, {
                ...e,
                buttonRef: l,
                icon: sf.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fW(e) {
    let t,
        l,
        r,
        a,
        u,
        o,
        c,
        f,
        { projectId: m } = e,
        [h, g] = s.useState(""),
        p =
            ((t = (0, d.yK)([du.A], () => du.A.getTimingTraces(m), [m])),
            (l = (0, d.yK)(
                [e5.Ay],
                () => {
                    let e = e5.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, d.bG)([fD.A], () => fD.A.getRecords())),
            (a = s.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, f$.x)(e) })),
                [l, r],
            )),
            (u = s.useMemo(() => fR(t, h), [t, h])),
            (o = s.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        fR(
                            a.map((e) => e.trace),
                            h,
                        ),
                    )),
                    a.filter((t) => e.has(t.trace))
                );
            }, [a, h])),
            (c = s.useMemo(
                () =>
                    (function (e, t) {
                        let n,
                            l = [...e].reverse(),
                            r = [
                                ...((n = [...t]).sort((e, t) => e.trace.started_at - t.trace.started_at), n),
                            ].reverse(),
                            a = [],
                            i = 0;
                        for (let e of l) {
                            for (; i < r.length && r[i].trace.started_at > e.started_at;) (a.push(fO(r[i])), (i += 1));
                            a.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(i)) a.push(fO(e));
                        return a;
                    })(u, o),
                [u, o],
            )),
            (f = s.useMemo(() => (0, fL.J)(fT.S, u), [u])),
            { entries: c, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === a.length });
    return p.isEmpty
        ? (0, i.jsxs)("div", {
              className: fF.Ie,
              children: [
                  (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, i.jsx)(x.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: fF.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: fF.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: fF.fH,
                              children: (0, i.jsx)(fE.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(fK, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nT.Ch, {
                      className: fF.XG,
                      children: [
                          (0, i.jsx)(fq.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, i.jsx)(x.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: fF.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(fz, {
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
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            fB(e, t.trace.id);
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
var fH = n(678708),
    fV = n(414499),
    fX = n(714800),
    fY = n(81466),
    fZ = n(424383),
    fQ = n(816943),
    fJ = n(268791),
    f0 = n(514042),
    f1 = n(872351),
    f2 = n(708988),
    f3 = n(150934),
    f5 = n(417270);
let f4 = "Restart Agent",
    f7 = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function f8(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function f6(e, t) {
    return { label: e, value: null != t && "" !== t ? fn(t) : "Unknown", icon: "calendar" };
}
function f9(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function me(e, t, n, l) {
    let [r, a] = f7[n.status];
    return { label: e, value: `${f9(n.bytes)} of ${f9(n.max)} \xb7 ${r}`, hint: l, icon: t, state: a };
}
function mt(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fn(e.at);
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
let mn = { main: "Main vs Remote", wip: "WIP vs Remote" };
function ml(e) {
    let t = `container ${f8(e.local)} \xb7 remote ${f8(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: mn[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${ft(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${ft(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${ft(n)} Ahead, ${ft(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let mr = ["main", "wip"],
    ma = {
        checkout: fH.FolderIcon,
        edit: l7.PencilIcon,
        remote: fV.CloudIcon,
        commits: fX.ListNumberedIcon,
        calendar: fY.CalendarIcon,
        save: fZ.SaveIcon,
        objects: uy.ServerIcon,
        download: fQ.CloudDownloadIcon,
        size: fJ.SpeedometerIcon,
        file: f0.FileIcon,
    },
    mi = {
        ok: [uM.CircleCheckIcon, nr.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [nY.WarningIcon, nr.A.colors.ICON_FEEDBACK_WARNING],
        error: [uV.CircleXIcon, nr.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [f1.ArrowSmallUpIcon, nr.A.colors.ICON_MUTED],
        behind: [f2.ArrowSmallDownIcon, nr.A.colors.ICON_MUTED],
    };
function ms(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, d.bG)([du.A], () => du.A.getGitInfoState(t), [t]),
            load: s.useCallback(() => (0, fN.DK)(t), [t]),
        },
        l = (function (e) {
            let { pending: t, error: n, info: l, observedAt: r } = e;
            if (t) return { line: "Reading the repository", critical: !1 };
            if (null != n) return { line: n, critical: !0 };
            if (null == r) return { line: "", critical: !1 };
            let a = [];
            if (null != l) {
                l.running
                    ? null != l.localError
                        ? a.push([`Workspace unreadable: ${l.localError}`, !0])
                        : null != l.localWarning && a.push(["Read stopped early; some rows were not read", !0])
                    : a.push(["Workspace not running", !1]);
                let { status: e, error: t } = l.remote;
                ("missing" === e && a.push(["Remote repository missing", !0]),
                    "error" === e && a.push([`Remote read failed: ${t ?? "unknown error"}`, !0]),
                    "disabled" === e && a.push(["Source repositories are off", !1]));
            }
            return {
                line: [
                    `Updated ${fn(r)}`,
                    ...a.map((e) => {
                        let [t] = e;
                        return t;
                    }),
                ].join(" \xb7 "),
                critical: a.some((e) => {
                    let [, t] = e;
                    return t;
                }),
            };
        })(n);
    return (0, i.jsxs)(fg, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: fd.Lj,
                children:
                    "" !== l.line &&
                    (0, i.jsx)(x.E, {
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
                    if (!e.running || null != e.localError) return [mt(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            mt(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : ft(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = mr.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(ml))
                        : l.push(
                              { label: "Main", value: f8(e.heads.main), icon: "remote" },
                              { label: "WIP", value: f8(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? ft(e.commits) : "Unknown", icon: "commits" },
                            f6("Oldest Commit", e.oldest),
                            f6("Newest Commit", e.newest),
                            mt(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${ft(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${ft(t.loose)} loose (${d9(t.looseBytes)}) \xb7 ${ft(t.packed)} packed in ${n} (${d9(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${ft(t.garbage)} garbage files` : void 0,
                                    icon: "objects",
                                }),
                            ));
                    let a = (function (e) {
                        if (null == e.partialClone) return null;
                        let t = { label: "Partial Clone", icon: "download" };
                        return e.partialClone
                            ? null == e.missingObjects
                                ? { ...t, value: "Yes", hint: "Counting objects not downloaded didn't finish in time." }
                                : {
                                      ...t,
                                      value: `Yes \xb7 ${ft(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != a && l.push(a),
                        null != e.localBytes &&
                            l.push(
                                me(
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
                                  me("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = ma[r],
                        [u, o] = null != a ? mi[a] : [null, void 0];
                    return (0, i.jsx)(
                        fp,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nr.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function mu(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: a,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, d.bG)([du.A], () => du.A.getRestartAgentState(e), [e]),
                [n, l] = s.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                a = "restarted" === t.phase ? t.instanceSince : null,
                i = s.useRef(a);
            (s.useEffect(() => {
                null != a && a !== i.current && ((i.current = a), (0, fN.DK)(e));
            }, [e, a]),
                s.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = du.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, fN.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cb.h.dispatch({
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
            let u = s.useCallback(() => (0, fN.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: f4,
                },
                restart: u,
            };
        })(t),
        c = s.useCallback(() => {
            (0, er.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fd.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fd.nM,
                children: [
                    (0, i.jsx)(f3.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: a,
                        disabled: l,
                    }),
                    (0, i.jsx)(v.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: f5.RetryIcon,
                        text: f4,
                        loading: l,
                        disabled: l,
                        onClick: c,
                    }),
                ],
            }),
            (0, i.jsx)(x.E, {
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
                            return `Restarted \xb7 new instance since ${fn(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fn(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function mo(e, t) {
    return (0, i.jsx)(fp, {
        label: e,
        value: eo.intl.formatToPlainString(eu.default.yHJxuP, { count: ft((0, dB.aM)(t)) }),
        hint: `${ft(t.input_tokens)} in \xb7 ${ft(t.output_tokens)} out \xb7 ${ft(t.cache_read_input_tokens)} cache read`,
    });
}
function mc(e) {
    let t,
        n,
        l,
        r,
        a,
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
        } = ((t = (0, d.bG)([du.A], () => du.A.getLastTurnUsage(h), [h])),
        (n = (0, d.bG)([du.A], () => du.A.getLastCompaction(h), [h])),
        (l = (0, d.bG)([du.A], () => du.A.getLastCompactionDecline(h), [h])),
        (r = (0, d.bG)([du.A], () => du.A.getForceCompactionState(h), [h])),
        (a = (0, d.bG)([du.A], () => du.A.getSandboxRestartState(h), [h])),
        (u = (0, d.bG)([af.A], () => af.A.isThinking(h), [h])),
        (o = s.useCallback(() => (0, fN.Lj)(h), [h])),
        (c = s.useCallback(() => (0, fN.Lj)(h, !0), [h])),
        (f = s.useCallback(() => (0, fN.bq)(h), [h])),
        (m = g?.agent?.limits ?? null),
        {
            lastTurn: t,
            lastCompaction: n,
            lastDecline: l,
            forceState: r,
            restartState: a,
            turnRunning: u,
            handleForceCompaction: o,
            handleForceCompactionOverride: c,
            handleRestartWorkspace: f,
            lifetime: g?.agent?.lifetime ?? null,
            limits: m,
            session: g?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? m?.context_window_tokens ?? null,
        });
    return (0, i.jsxs)("div", {
        className: fd.Mf,
        children: [
            (0, i.jsx)(fm, { generatedAt: g?.generated_at ?? null, fetchState: p, onRefresh: b }),
            (0, i.jsx)(fg, {
                title: eo.intl.string(eu.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fp, {
                                      label: eo.intl.string(eu.default["9nqym2"]),
                                      value: ft((0, dB.a7)(E.cost_usd)),
                                      hint: eo.intl.formatToPlainString(eu.default.NCdUIh, { count: ft(E.turns) }),
                                  }),
                                  mo(eo.intl.string(eu.default.xtxP0e), E.orchestrator),
                                  mo(eo.intl.string(eu.default["9Sj3SX"]), E.codegen),
                                  mo(eo.intl.string(eu.default.ANCEo3), (0, dB.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(fp, {
                                          label: eo.intl.string(eu.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${ft(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(fg, {
                title: eo.intl.string(eu.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eo.intl.string(eu.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  mo(eo.intl.string(eu.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(fp, {
                                      label: eo.intl.string(eu.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dB.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(fg, {
                title: eo.intl.string(eu.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fx, {
                                      label: eo.intl.string(eu.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: ft,
                                  }),
                                  (0, i.jsx)(fp, {
                                      label: eo.intl.string(eu.default.mRbSns),
                                      value: `${ft(y.tokensBefore)} \u{2192} ${ft(y.tokensAfter)}`,
                                      hint: eo.intl.formatToPlainString(eu.default.Vq3skS, {
                                          count: ft(y.retainedMessages),
                                          time: fn(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eo.intl.formatToPlainString(eu.default.GMLCNv, { ceiling: ft(P) })
                                      : eo.intl.string(eu.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default["4BX5KK"]),
                            value: `${ft(w.projected)} / ${ft(w.threshold)}`,
                            critical: !0,
                            hint: eo.intl.formatToPlainString(eu.default["6ngCax"], { time: fn(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fd.Lj,
                        children: [
                            (0, i.jsx)(v.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eo.intl.string(eu.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: C,
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eo.intl.string(eu.default.wox6Ev);
                                    if ("pending" === e) return eo.intl.string(eu.default.OcPHQ1);
                                    let t = fn(e.observedAt);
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
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(v.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eo.intl.string(eu.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, i.jsx)(x.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eo.intl.string(eu.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fd.Lj,
                        children: [
                            (0, i.jsx)(v.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eo.intl.string(eu.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || S,
                                onClick: N,
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eo.intl.string(eu.default.mlok8D);
                                    if ("pending" === e) return eo.intl.string(eu.default["1ugSyK"]);
                                    let t = fn(e.observedAt);
                                    return eo.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eu.default["76mfqO"] : eu.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(mu, { projectId: h }),
                ],
            }),
            (0, i.jsx)(ms, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, i.jsxs)(fg, {
                    title: eo.intl.string(eu.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(fp, {
                                        label: eo.intl.string(eu.default.CLXHAs),
                                        value: fn(M.instance_since),
                                        hint: eo.intl.string(eu.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(fp, {
                                        label: eo.intl.string(eu.default["8V8e1Z"]),
                                        value: ft(M.sockets),
                                    }),
                                    (0, i.jsx)(fp, {
                                        label: eo.intl.string(eu.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eo.intl.string(eu.default.Wv025I)
                                            : eo.intl.string(eu.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(fp, {
                                            label: eo.intl.string(eu.default["3oUYnv"]),
                                            value: ft(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, i.jsx)(fv, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(fg, {
                    title: eo.intl.string(eu.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default.IlDBN3),
                            value: ft(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default["ZdzKR+"]),
                            value: eo.intl.formatToPlainString(eu.default.yHJxuP, {
                                count: ft(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default.cIhN2W),
                            value: eo.intl.formatToPlainString(eu.default.yHJxuP, {
                                count: ft(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(fp, {
                            label: eo.intl.string(eu.default["+fOn/q"]),
                            value: ft(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(fp, { label: eo.intl.string(eu.default.kIHga0), value: ft(_.max_build_attempts) }),
                        (0, i.jsx)(fp, { label: eo.intl.string(eu.default.Iw03yW), value: ft(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var md = n(237528),
    mf = n(629584),
    mm = n(697361),
    mh = n(531893);
function mg(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: mh.ut,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eo.intl.string(eu.default.h1SE6R),
              }),
          });
}
function mp(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: mh.qf,
              children: [
                  (0, i.jsx)(x.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eo.intl.string(eu.default.h1SE6R),
                  }),
                  (0, i.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eo.intl.string(eu.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: mh.qf,
              children: [
                  (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function mx(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: mh.ps,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eo.intl.string(eu.default.V7Ri8H),
              }),
          })
        : null;
}
var mv = n(109079);
let mb = s.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, a] = s.useState(!1),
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
                    let a = e.slice(r).trim();
                    if (a.length < 2) return null;
                    try {
                        t = JSON.parse(a);
                    } catch {
                        return null;
                    }
                    if ("object" != typeof t || null == t) return null;
                    let i = e.slice(0, r).trim(),
                        s = JSON.stringify(t, null, 2);
                    return Array.isArray(t)
                        ? { prefix: i, pretty: s, marker: "[\u2026]", size: t.length }
                        : { prefix: i, pretty: s, marker: "{\u2026}", size: Object.keys(t).length };
                })(n.message),
            [n.message],
        ),
        c = "error" === n.level ? "text-feedback-critical" : "text-default";
    return (0, i.jsxs)("div", {
        className: mv.vK,
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: mv.Mt,
                selectable: !0,
                children: (0, mm.R)(n.ts) ?? n.ts,
            }),
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: mv.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: mv.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: mv.Cq, children: (0, i.jsx)(md.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: mv.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(md.v, {
                                text: eo.intl.string(eu.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, i.jsxs)(x.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, i.jsxs)(eg.D, {
                                      className: mv.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": eo.intl.string(eu.default["9CTzyV"]),
                                      onClick: () => a((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(nK.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(nW.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, i.jsxs)(x.E, {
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
                                      (0, i.jsx)(x.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: mv.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, i.jsx)(x.E, {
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
function mj(e) {
    let { projectId: t } = e,
        n = (0, d.bG)([d6.A], () => d6.A.getLogs(t), [t]),
        l = (0, d.bG)([d6.A], () => d6.A.getHistoryState(t, "logs")),
        [r, a] = s.useState("all"),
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
                fa.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fr(e);
                            case "web":
                                return eo.intl.string(eu.default.IVzfVV);
                            default:
                                return eo.intl.string(eu.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: mv.$F,
        children: [
            (0, i.jsxs)("div", {
                className: mv.y4,
                children: [
                    (0, i.jsx)(mf.I, {
                        look: "pill",
                        "aria-label": eo.intl.string(eu.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => a(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: mv.KT,
                        children: (0, i.jsx)(fE.I, {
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
            n.length > 0 && (0, i.jsx)(mg, { state: l }),
            (0, i.jsxs)(nT.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: mv.sx,
                children: [
                    (0, i.jsx)(mx, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(mp, {
                              state: l,
                              emptyTitle: eo.intl.string(eu.default.S7qlPG),
                              emptyBody: eo.intl.string(eu.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eo.intl.string(eu.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, i.jsx)(mb, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var my = n(592465);
function mw(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eP.BQ)(),
        [r, a] = s.useState(() => (l && e_?.projectId === t ? "trace" : "logs")),
        u = (0, d.bG)([du.A], () => du.A.getStatus(t), [t]),
        o = (0, d.bG)([du.A], () => du.A.getFetchState(t), [t]),
        c = s.useCallback(() => {
            ((0, fN.R7)(t), (0, fN.DK)(t));
        }, [t]);
    (s.useEffect(() => c(), [c]), s.useEffect(() => (0, eN.Rw)(t), [t]));
    let m = s.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == e_ || e_.projectId !== e) return null;
            let { traceId: t } = e_;
            return ((e_ = null), t);
        })(t);
        return null != e && (fB(t, e), !0);
    }, [t, l]);
    (s.useEffect(() => {
        m();
    }, [m]),
        eM(t, () => {
            m() && a("trace");
        }));
    let h = s.useCallback(() => {
            (0, cX.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: du.A.getStatus(t),
                        last_turn_usage: du.A.getLastTurnUsage(t),
                        last_compaction: du.A.getLastCompaction(t),
                        last_compaction_decline: du.A.getLastCompactionDecline(t),
                        timing_traces: du.A.getTimingTraces(t),
                        logs: d6.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, f.P0)({ text: eo.intl.string(eu.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = eo.intl.string(eu.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: my.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(tH.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tH.Ay.Icon, {
                            icon: cW.CopyIcon,
                            tooltip: eo.intl.string(eu.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(tH.Ay.Icon, {
                            icon: nD.XSmallIcon,
                            tooltip: eo.intl.string(eo.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(tH.Ay.ChannelIcon, { icon: cV.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(tH.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: my.rf,
                children: [
                    (0, i.jsxs)(d8.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => a(e),
                        "aria-label": eo.intl.string(eu.default.RvvWIh),
                        className: my.vR,
                        children: [
                            (0, i.jsx)(d8.V.Item, { id: "logs", children: eo.intl.string(eu.default["+VRYCm"]) }),
                            (0, i.jsx)(d8.V.Item, { id: "worker", children: eo.intl.string(eu.default["50D0FZ"]) }),
                            (0, i.jsx)(d8.V.Item, { id: "agent", children: eo.intl.string(eu.default.UkbTK1) }),
                            l ? (0, i.jsx)(d8.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(mj, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(fI, { status: u, fetchState: o, onRefresh: c })
                          : "trace" === r && l
                            ? (0, i.jsx)(fW, { projectId: t })
                            : (0, i.jsx)(mc, { projectId: t, status: u, fetchState: o, onRefresh: c }),
                ],
            }),
        ],
    });
}
var mk = n(365912),
    mA = n(873715);
n(884868);
let mS = Object.freeze({ x: -1, y: -1 });
function mC(e) {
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
var mI = n(192888);
function mN(e, t) {
    return (0, mI.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mC, () => ({ status: "failed" }));
}
var mE = n(108308);
function m_(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mM(e) {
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
function mP(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: a } = e,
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
        if (null != F) return () => (0, lT.xJ)(F, "design");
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
            (0, mA.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? mM(t.response) : null;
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
                (0, mA.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !W.current) return;
                    let t = mM(e.response);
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
                    mN(n, t).then((t) => {
                        if (((K.current = !1), W.current)) {
                            if ("picked" !== t.status || mD(t.target, ee.current.rect, ee.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? j(null)
                                    : "unsupported" === t.status && E(!0);
                            else {
                                let e = c$(t.target);
                                (I((t) => (mL(t, e) ? t : e)),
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
            let e = setTimeout(() => L(null), mR);
            return () => clearTimeout(e);
        }, [T]));
    let Y = null == f || null == G || f.viewport.width < 1 ? 1 : G.width / f.viewport.width,
        Z = null != f || p,
        J = s.useMemo(() => f?.elements ?? [], [f]),
        ee = s.useRef({ rect: null, scale: 1 });
    s.useLayoutEffect(() => {
        ee.current = { rect: G, scale: Y };
    }, [G, Y]);
    let et = s.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lT.xJ)(u, "design"),
                    (D.current = !1),
                    R({ projectId: u, target: e, anchor: t, draft: "", at: n, label: c$(e) }));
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
                    (Math.abs(e.clientX - M.at.x) > mT || Math.abs(e.clientY - M.at.y) > mT) && (D.current = !0);
                    return;
                }
                if (!Z) return void j(null);
                let t = en(e, G);
                if (N) {
                    let e = (function (e, t, n) {
                            let l = null,
                                r = 1 / 0;
                            for (let a of e) {
                                let { x: e, y: i, width: s, height: u } = a.rect;
                                if (s < 1 || u < 1 || t < e || n < i || t > e + s || n > i + u) continue;
                                let o = s * u;
                                o < r && ((l = a), (r = o));
                            }
                            return l;
                        })(J, t.x, t.y),
                        n = null != e && mD(e, G, Y) ? null : e;
                    if (null != n) {
                        let e = c$(n);
                        I((t) => (mL(t, e) ? t : e));
                    }
                    j((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = z.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((z.current = n), (B.current = n), H());
            },
            [G, Y, Z, en, N, J, M, el, H],
        ),
        ea = q && (y || M?.target.marker != null);
    s.useEffect(() => {
        if (ea)
            return () => {
                let e = r();
                null != e && mN(e, mS);
            };
    }, [ea, r]);
    let ei = s.useCallback(() => {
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
                        let { x: l, y: r, width: a, height: i } = e.rect;
                        return a < 1 || i < 1
                            ? cL
                            : { x: Math.min(1, Math.max(0, (t - l) / a)), y: Math.min(1, Math.max(0, (n - r) / i)) };
                    })(b, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [b, G, en, M, et, X],
        ),
        ec = s.useCallback(() => {
            null != u && (j(null), V(u)?.active === !0 ? Q(u) : _(u));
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
                a?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, mk.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == em.current || V(em.current)?.active !== !0) && eh.current());
        }
    }, [q, a]);
    let ep = s.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ed());
                    return;
                }
                if (null != M || 0 === J.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == b ? -1 : J.findIndex((e) => e.ref === b.ref);
                    j(J[(n + (t ? 1 : -1) + J.length) % J.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != b &&
                    (e.preventDefault(),
                    et(b, cL, { x: (G?.left ?? 0) + b.rect.x * Y, y: (G?.top ?? 0) + b.rect.y * Y }));
            },
            [u, M, J, b, et, ed, G, Y],
        ),
        ex = s.useCallback(
            (e) => {
                null == u ||
                    null == M ||
                    ((cD(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eN.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: a } = c$(e),
                                    i = [r, a].filter((e) => "" !== e).join(": ");
                                return `${cO}${i}${cq}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        X(),
                        j(null)));
            },
            [u, M, X],
        ),
        ev = s.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, tQ.vX)(u, e)), [u]),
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
        (0, i.jsxs)("div", {
            ref: eg,
            className: mE.Li,
            children: [
                (0, i.jsx)(lp.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eb,
                }),
                ej
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: mE.MT,
                                  style: { left: G.left, top: G.top, width: G.width, height: G.height },
                                  "data-plain-cursor": y ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eo.intl.string(eu.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: er,
                                  onMouseLeave: ei,
                                  onClick: es,
                                  onKeyDown: ep,
                              }),
                              null != b && null == b.marker && null == M ? (0, i.jsx)(m$, { box: m_(b, G, Y) }) : null,
                              (0, i.jsx)("div", {
                                  ref: k,
                                  className: mE.aZ,
                                  children: (0, i.jsx)("div", {
                                      className: mE.xz,
                                      "data-shown": null != b && null == M ? "" : void 0,
                                      "data-instant": $ ? "" : void 0,
                                      children: (0, i.jsxs)(x.E, {
                                          variant: "body-xs/medium",
                                          className: mE.Ux,
                                          children: [
                                              null == C
                                                  ? null
                                                  : (0, i.jsx)("span", { className: mE.Tl, children: C.kind }),
                                              null == C || "" === C.name
                                                  ? null
                                                  : (0, i.jsxs)("span", { className: mE.kh, children: [" ", C.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, i.jsx)("div", {
                                  ref: A,
                                  className: mE.Y,
                                  children: y ? (0, i.jsx)("div", { className: mE.u }) : null,
                              }),
                              null == ek
                                  ? null
                                  : (0, i.jsx)("div", {
                                        className: mE.aZ,
                                        style: { transform: `translate3d(${ek.at.x + 20}px, ${ek.at.y + 20}px, 0)` },
                                        children: (0, i.jsx)("div", {
                                            className: mE.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, i.jsxs)(x.E, {
                                                variant: "body-xs/medium",
                                                className: mE.Ux,
                                                children: [
                                                    (0, i.jsx)("span", { className: mE.Tl, children: ek.label.kind }),
                                                    "" === ek.label.name
                                                        ? null
                                                        : (0, i.jsxs)("span", {
                                                              className: mE.kh,
                                                              children: [" ", ek.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ey && null == ey.marker
                                  ? (0, i.jsx)("div", { className: mE.D0, style: m_(ey, G, Y), "aria-hidden": !0 })
                                  : null,
                              null == ew || null == u
                                  ? null
                                  : (0, i.jsx)(t3, {
                                        projectId: u,
                                        at: { x: ew.at.x + 20, y: ew.at.y + 20 },
                                        bounds: G,
                                        kind: ew.label.kind,
                                        value: ew.draft,
                                        canSubmit: null != M && cD(ew.draft),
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
let mR = 300,
    mT = 2;
function mL(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mD(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function m$(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: mE.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mO = n(318774),
    mq = n(91242),
    mF = n(253932),
    mG = n(251363),
    mU = n(697744),
    mB = n(944142),
    mz = n(532247),
    mK = n(501628);
function mW(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, mU.c)(),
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
        l = mF.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mK.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mK.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function mH(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        a = null != t && null != n && n === l,
        u = (0, d.bG)([mB.A], () => (a ? mB.A.getLiveReload(t) : null), [a, t]),
        o = (0, tL.A)(n, r)?.id ?? null,
        c = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mz.dv)(e),
                [r, a] = s.useState(null),
                [i, u] = s.useState(l),
                [o, c] = s.useState(t);
            i !== l && (u(l), c(t), a(null != l || o ? null : (0, mz.QP)(e, i)));
            let f = (0, d.bG)(
                    [mq.A],
                    () => {
                        let e = mq.A.getFrame(n);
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
                        return a(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, mG.ow)(null, n) && e();
                    }
                    ((h.current = m.current), document.addEventListener("load", t, !0));
                    let l = window.setTimeout(() => {
                            h.current || e();
                        }, 4e3),
                        i = window.setTimeout(e, 15e3);
                    return () => {
                        (document.removeEventListener("load", t, !0), window.clearTimeout(l), window.clearTimeout(i));
                    };
                }, [r, n]),
                r
            );
        })(c, f, o),
        h = f ? null : (0, mz.h_)(c, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(lp.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mK.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mW, { progress: h }),
                  })
                : null,
        ],
    });
}
let mV = 0;
var mX = n(782134),
    mY = n(878014),
    mZ = n(357858),
    mQ = n(343030),
    mJ = n(759829),
    m0 = n(11411),
    m1 = n(206600),
    m2 = n(240666);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var m3 = n(462887),
    m5 = n(38021),
    m4 = n(934288);
let m7 = [
        "--custom-conjure-halo-base",
        "--custom-conjure-halo-stop-1",
        "--custom-conjure-halo-stop-2",
        "--custom-conjure-halo-stop-3",
    ],
    m8 = [he(1710622), he(964031), he(4984032), he(0xa308a7)],
    m6 = [he(0xf7f7f9), he(4710635), he(0xa056f2), he(0xff4cd2)],
    m9 = 1e3 / 30;
function he(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
function ht(e, t) {
    let n = t ? m8 : m6,
        r = getComputedStyle(e),
        a = document.createElement("span");
    ((a.hidden = !0), document.body.appendChild(a));
    try {
        let e = m7.map((e, t) => {
            let i = r.getPropertyValue(e).trim();
            return "" === i || ((a.style.color = ""), (a.style.color = i), "" === a.style.color)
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
                      let [r, a, i, s] = l.getImageData(0, 0, 1, 1).data;
                      return 0 === s ? null : [r / 255, a / 255, i / 255];
                  })(getComputedStyle(a).color) ?? n[t]);
        });
        return [e[0], e[1], e[2], e[3]];
    } finally {
        a.remove();
    }
}
let hn = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    hl = `#version 300 es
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
function hr(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function ha(e) {
    let { className: t } = e,
        { theme: n } = (0, m5.wR)(),
        l = (0, m3.M)(n),
        r = (0, d.bG)([i1.Ay], () => i1.Ay.useReducedMotion),
        a = (0, nO.j)() && !r,
        u = s.useRef(null),
        o = s.useRef(7),
        [f, m] = s.useState(!1);
    return (s.useLayoutEffect(() => {
        let e = u.current;
        if (null == e || f) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = hr(t, t.VERTEX_SHADER, hn),
                l = null != n ? hr(t, t.FRAGMENT_SHADER, hl) : null,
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
            let a = t.createBuffer(),
                i = t.createVertexArray();
            if (null == a || null == i)
                return (null != a && t.deleteBuffer(a), null != i && t.deleteVertexArray(i), t.deleteProgram(r), null);
            (t.bindVertexArray(i),
                t.bindBuffer(t.ARRAY_BUFFER, a),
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
                draw(n, l, a) {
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
                        t.uniform1f(f, a ? 0.035 : 0.022),
                        t.uniform1f(m, +!a),
                        t.bindVertexArray(i),
                        t.drawArrays(t.TRIANGLES, 0, 3));
                },
                dispose() {
                    (t.deleteBuffer(a),
                        t.deleteVertexArray(i),
                        t.deleteProgram(r),
                        queueMicrotask(() => {
                            e.isConnected || t.getExtension("WEBGL_lose_context")?.loseContext();
                        }));
                },
            };
        })(e);
        if (null == t) return void m(!0);
        let n = ht(e, l),
            r = () => t.draw(o.current, n, l),
            i = null,
            s = null;
        (r(),
            a &&
                (i = requestAnimationFrame(function e(t) {
                    ((i = requestAnimationFrame(e)),
                        (null != s && t - s < m9) || (null != s && (o.current += (t - s) / 1e3), (s = t), r()));
                })));
        let c = new ResizeObserver(() => {
            a || r();
        });
        c.observe(e);
        let d = new MutationObserver(() => {
            ((n = ht(e, l)), a || r());
        });
        d.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
        let h = (e) => {
            (e.preventDefault(), m(!0));
        };
        return (
            e.addEventListener("webglcontextlost", h),
            () => {
                (null != i && cancelAnimationFrame(i),
                    c.disconnect(),
                    d.disconnect(),
                    e.removeEventListener("webglcontextlost", h),
                    t.dispose());
            }
        );
    }, [a, l, f]),
    f)
        ? (0, i.jsx)("div", { className: c()(t, m4.Np, { [m4.BB]: !l }), "aria-hidden": !0 })
        : (0, i.jsx)("canvas", { ref: u, className: c()(t, m4.Ji, { [m4.BB]: !l }), "aria-hidden": !0 });
}
var hi = n(178630),
    hs = n(798556);
let hu = [
    [eu.default["3eDPxr"], eu.default["9roTln"]],
    [eu.default.swzUJ3, eu.default.h9rT1n],
    [eu.default["UNrBO+"], eu.default["S/2dV7"]],
    [eu.default["5BJABd"], eu.default.jJEtPS],
    [eu.default.UIr83d, eu.default["3MFXfs"]],
];
function ho(e) {
    let { className: t, framed: n = !1, loading: l = !1 } = e,
        r = (0, nO.j)(),
        [a, u] = s.useState(!1),
        [o, d] = s.useState(!1),
        f = a || o || !r,
        m = (function (e) {
            let [t, n] = s.useState(() => ({ index: Math.floor(Math.random() * hu.length), previous: null })),
                { index: l } = t;
            return (
                s.useEffect(() => {
                    if (e) return;
                    let t = setTimeout(() => n((e) => ({ index: (e.index + 1) % hu.length, previous: e.index })), 5e3);
                    return () => clearTimeout(t);
                }, [e, l]),
                t
            );
        })(f),
        h = s.useCallback((e) => {
            e.target.matches(":focus-visible") && d(!0);
        }, []);
    return (0, i.jsxs)("div", {
        className: c()(t, hs.zr, { [hi.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, i.jsx)(ha, { className: hs.Tp }),
            (0, i.jsx)("section", {
                className: hs.Xq,
                "aria-label": eo.intl.string(eu.default.apJvcn),
                "aria-live": f ? "polite" : "off",
                tabIndex: 0,
                onMouseOver: () => u(!0),
                onMouseLeave: () => u(!1),
                onFocus: h,
                onBlur: () => d(!1),
                children: hu.map((e, t) => {
                    let [n, l] = e,
                        r = (function (e, t) {
                            let { index: n, previous: l } = t;
                            return e === n ? "active" : e === l ? "leaving" : "waiting";
                        })(t, m);
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: hs.uN,
                            "data-state": r,
                            "aria-hidden": "active" !== r,
                            children: [
                                (0, i.jsx)(x.E, {
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: eo.intl.string(n),
                                }),
                                (0, i.jsx)(x.E, {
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
            l ? (0, i.jsx)(lp.A, { tag: "div", role: "status", children: eo.intl.string(eo.t.ZTNur7) }) : null,
        ],
    });
}
let hc = { width: 1 / 0, height: 1 / 0 };
function hd(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hc;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var hf = n(685364),
    hm = n(944100);
function hh(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let hg = { opacity: "", visibility: "", clipPath: "" };
var hp = n(924464);
function hx(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: a = !1 } = e,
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
            r = hg;
        function a(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function i() {
            (null != l && a(l, hg), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = hm.A.getFrameEntry(n)?.container ?? null,
                        u = hm.A.getWinningTarget(n),
                        o = null != e && null != s && null != u && e.contains(u) && !e.contains(s);
                    ((o && s === l) || i(),
                        o &&
                            ((l = s),
                            a(
                                s,
                                (function (e, t) {
                                    let n = 1;
                                    for (
                                        let l = t;
                                        null != l && ((n *= hh(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                a = t.offsetWidth > 0 && r.width > 0 ? r.width / t.offsetWidth : 1,
                                                i = l.left + e.clientLeft * a,
                                                s = l.top + e.clientTop * a,
                                                u = i + e.clientWidth * a,
                                                o = s + e.clientHeight * a,
                                                c = [s - r.top, r.right - u, r.bottom - o, i - r.left]
                                                    .map((e) => `${Math.max(0, Math.round((e / a) * 100) / 100)}px`)
                                                    .join(" "),
                                                d = Math.max(0, hh(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = hm.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), i());
            }
        );
    }, [n, m]);
    let y = b.mobile !== u || b.landscape !== o,
        w = y && !a && !r;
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
                    a || (p.current = (0, hf.Tr)(e)),
                    () => {
                        e.classList.contains(hi.I0) || (0, hf.jp)(e);
                    }
                );
        }, [a]),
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, hf.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function a(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", a);
            let i = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", a), window.clearTimeout(i));
            };
        }, [w, u, o]),
        s.useLayoutEffect(() => {
            let e = m.current,
                t = p.current;
            null != e && null != t && null != x && ((p.current = null), (0, hf.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        S = b.mobile
            ? hd(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        C = null == S ? void 0 : { width: S.width + (A?.borderWidth ?? 0), height: S.height + (A?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: hp.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: c()(hp.hq, { [hi.Gt]: l, [hi.kH]: !a, [hi.I0]: r, [hi.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: C,
            children: (0, i.jsx)("div", { ref: g, className: c()(hp.R9, hi.hv), children: t }),
        }),
    });
}
var hv = n(347927);
function hb(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: c()(hv.Bf, l && hv.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: hv.Ux,
                children: [
                    (0, i.jsx)(p.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, i.jsx)(x.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var hj = n(332383),
    hy = n(957272);
let hw = c()(hy.qs, hi.Gt);
function hk(e) {
    let [t, n] = s.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.moved ? (0, i.jsx)(hA, { ...e, onRetry: l }, t) : (0, i.jsx)(hS, { ...e, onRetry: l }, t);
}
function hA(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: a } = e,
        u = (0, t$.VA)(t, n),
        o = null != (0, mJ.A)(u),
        { data: c, isLoading: d } = (0, te.YY)(t),
        f = null != c && !(0, mY.D)(c),
        m = f || (null == c && d),
        [h, g] = s.useState(!1),
        [p, x] = s.useState(!1),
        v = s.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, tP.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && a());
        }, [t, a]),
        b = s.useRef({ surface: n, launch: l });
    return (s.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    s.useEffect(() => {
        if (m || null != mq.A.getFrame(u)) return;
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
        ? (0, i.jsx)(hS, { ...e })
        : f
          ? (0, i.jsx)(hI, { state: m1.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(hI, { state: h ? m1.n.Error : m1.n.Loading, framed: r, onRetry: a });
}
function hS(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: a = !0,
            screenExpected: u = !1,
            isAutomod: o = !1,
            onRetry: c,
        } = e,
        { frame: d, state: f } = (0, m1.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = s.useState(!1),
        g = s.useCallback(async () => {
            h(!0);
            let e = !1;
            try {
                (await (0, tP.$N)(t), (e = !0));
            } catch {}
            (h(!1), e && c());
        }, [t, c]);
    if (((0, m2.A)(t, n), f === m1.n.Launched)) {
        let e = (0, i.jsx)(m0.A, { frameId: d.id, level: mQ.A.WithinAppContent, className: hy.Z7, overlay: r });
        return (0, ta.Q5)(n) ? (0, i.jsx)(hC, { frame: d, framed: a, children: e }) : e;
    }
    return u && f === m1.n.DoesNotSupportSurface
        ? (0, i.jsx)(hI, { state: m1.n.Error, framed: a, onRetry: g, retrying: m })
        : (0, i.jsx)(hI, { state: f, framed: a, isAutomod: o, onRetry: c });
}
function hC(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, hj.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u
                ? null
                : (0, i.jsx)("div", {
                      className: hy.bX,
                      children: (0, i.jsx)(ho, { className: hy.qs, framed: n, loading: !0 }),
                  }),
            (0, i.jsx)(hx, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function hI(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: a = !1 } = e,
        s = n ? hw : hy.qs;
    switch (t) {
        case m1.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(hb, {
                    title: eo.intl.string(eu.default["9kpdo7"]),
                    body: eo.intl.string(eu.default.iIA8Nj),
                }),
            });
        case m1.n.NoApplication:
            return (0, i.jsx)(ho, { className: hy.qs, framed: n });
        case m1.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(hb, {
                    wide: l,
                    title: eo.intl.string(l ? eu.default.JZvIcM : eu.default["7k4GyN"]),
                    body: eo.intl.string(l ? eu.default.VXcQmF : eu.default.zdIy3R),
                }),
            });
        case m1.n.Error:
            return (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eo.intl.string(eu.default.lTPbnG),
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: hy.tj,
                        children: eo.intl.string(eu.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: hy.pb,
                        children: (0, i.jsx)(v.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eo.intl.string(eu.default["WFJ/vb"]),
                            onClick: r,
                            loading: a,
                        }),
                    }),
                ],
            });
        case m1.n.AwaitingLaunch:
        case m1.n.Loading:
            return n
                ? (0, i.jsx)(ho, { className: hy.qs, framed: !0, loading: !0 })
                : (0, i.jsx)("div", { className: s, children: (0, i.jsx)(lg.y, {}) });
    }
}
var hN = n(308528),
    hE = n(334738),
    h_ = n(5206),
    hM = n(365971);
let hP = null,
    hR = new Map();
var hT = n(703462);
function hL(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: c()(hT.fB, hi.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, i.jsx)(th.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hD(e) {
    let { channel: t } = e,
        n = s.useRef(null);
    return (
        (0, hf.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: c()(hT.gK, hi.Gt, hi.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, i.jsx)("div", {
                className: c()(hT.$w, hi.hv),
                children: (0, i.jsx)(h_.A, { channel: t, guild: null, chatInputType: ou.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function h$(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        a = (0, eT.f)("ConjureDmPreview"),
        [u, o] = s.useState(null),
        c = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, d.bG)(
            [lz.A, tl.default],
            () =>
                null != c
                    ? lz.A.getChannel(c)
                    : a
                      ? (function (e, t, n) {
                            if (null == e || e !== hP) return null;
                            let l = hR.get(`${t}:${n}`),
                                r = null != l ? lz.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tl.default.getId(), l, r)
                      : null,
            [c, a, l, r],
        );
    ((t = f?.id ?? null),
        s.useEffect(() => {
            null != t && hN.A.preload(lV.ME, t);
        }, [t]),
        (n = (0, d.bG)([cT.A], () => cT.A.isFocused())),
        s.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hM.Xg)();
            return (
                (0, hE.yl)(t, e),
                () => {
                    (0, hE.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, h] = s.useState(null),
        g = m === r;
    return (s.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (a
                ? (async function (e, t) {
                      let n = tl.default.getId(),
                          l = await (0, eK.CN)(e);
                      if (null == n || tl.default.getId() !== n) return l;
                      hP !== n && (hR.clear(), (hP = n));
                      let r = `${e}:${t}`;
                      (hR.delete(r), hR.set(r, l));
                      let a = hR.keys().next();
                      return (hR.size > 8 && !0 !== a.done && hR.delete(a.value), l);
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
    }, [l, r, f, g, a]),
    g)
        ? (0, i.jsx)(hL, { message: eo.intl.string(eu.default["VP/O8s"]) })
        : null == f
          ? (0, i.jsx)(ho, { className: hT.fB, framed: !0, loading: !0 })
          : (0, i.jsx)(hD, { channel: f });
}
var hO = n(765671),
    hq = n(596977),
    hF = n(921853),
    hG = n(582063);
function hU(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, eK.vX)(t, n?.id ?? null);
    }
    let u = eo.intl.string(eu.default.Gl3XtE),
        o = eo.intl.string(eu.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: hG.aF,
        children: [
            (0, i.jsx)(eh.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(tf.K, {
                    icon: hF.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hG.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eo.intl.formatToPlainString(eu.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eo.intl.string(eu.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(eh.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(tf.K, {
                    icon: nW.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
let hB = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hz() {
    (0, f.P0)({ text: eo.intl.string(eu.default.jj3abP), variant: "critical" });
}
function hK(e) {
    let { projectId: t } = e,
        n = s.useRef(null),
        l = s.useRef(null),
        r = eo.intl.string(eu.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(td.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hW, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hG.m2,
                        children: (0, i.jsx)(eh.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(tf.K, {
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
            (0, i.jsx)("input", {
                ref: l,
                type: "file",
                accept: hB.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hB.includes(n.type)
                                ? n.size > nJ.aI
                                    ? (0, f.P0)({ text: eo.intl.string(eu.default.T8Spiu), variant: "critical" })
                                    : (0, n8.M$)(t, n).catch(hz)
                                : (0, f.P0)({ text: eo.intl.string(eu.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hW(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, d.bG)([ig.A], () => ig.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(to.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eo.intl.string(eu.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(tc.rX, {
                children: [
                    (0, i.jsx)(tc.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eo.intl.string(eu.default.uQpDky),
                        icon: r$.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(tc.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eo.intl.string(eu.default.AiAz8J),
                        icon: f5.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, n8.Og)(t).catch(hz));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(tc.rX, {
                children: (0, i.jsx)(tc.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eo.intl.string(eu.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, n8.Y1)(t, !a) || hz();
                    },
                }),
            }),
        ],
    });
}
function hH(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: a, width: u, height: o } = (0, hO.Ay)(),
        { captures: d, selected: f } = ih(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eY({ width: l - 48, height: r - 48 }, n) };
            let a = t.width / t.height,
                i = Math.min(l, r * a),
                s = i / 1920,
                u = eY({ width: 1872, height: 1920 / a - 48 }, n);
            return { top: (r - i / a) / 2 + 24 * s, end: (l - i) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: o }, f, l),
        h = s.useRef(null);
    return (
        (0, hf.Tf)(h),
        s.useEffect(() => (0, hq.L0)(), []),
        (0, i.jsxs)("div", {
            ref: h,
            className: c()(hG.JH, hi.Gt),
            children: [
                (0, i.jsx)(ix, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: a,
                    className: hG.dw,
                    children: (0, i.jsx)("div", {
                        className: hG.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(hk, {
                            applicationId: t,
                            surface: ta.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                        }),
                    }),
                }),
                null != n ? (0, i.jsx)(hK, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(hU, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hV = n(869146),
    hX = n(187645);
let hY = [],
    hZ = c()(hX.t, hX.L);
function hQ(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hY } = e;
    !(function (e, t, n) {
        let l = (0, d.yK)([mq.A], () => (0, ta.Mm)(e, mq.A.getAllFrames()), [e]),
            r = (0, hj.Fh)(l, t),
            a = (0, d.bG)([hV.A], () => hV.A.getWindowOpen(lV.MLl.ACTIVITY_POPOUT)),
            [i] = s.useState(() => new Set()),
            u =
                l.some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                r &&
                !a &&
                l.length <= 3
                    ? n.find((t) => {
                          let n = (0, t$.VA)(e, t);
                          return (
                              !i.has(n) &&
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
                    i.add(o);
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
            }, [e, i, o]));
    })(t, n, l);
    let r = (0, d.yK)(
        [mq.A],
        () =>
            (0, ta.Mm)(t, mq.A.getAllFrames())
                .filter((e) => (0, t$.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tX.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(m0.A, { frameId: e, level: mQ.A.Backstage, className: hZ }, e)),
        }),
        document.body,
    );
}
function hJ(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(hb, {
        title: eo.intl.string(eu.default.xlEjZ8),
        body: eo.intl.string(eu.default["4ByPbd"]),
        children: (0, i.jsx)(v.$, {
            size: "sm",
            variant: "primary",
            text: eo.intl.string(eu.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var h0 = n(187097),
    h1 = n(388664),
    h2 = n(384739);
function h3(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: a,
        } = (function (e, t) {
            let [n, l] = s.useState(!1),
                [r, a] = s.useState(!1),
                i = s.useRef(!0);
            s.useEffect(
                () => (
                    (i.current = !0),
                    () => {
                        i.current = !1;
                    }
                ),
                [],
            );
            let u = s.useCallback(async () => {
                if (!n) {
                    (l(!0), a(!1));
                    try {
                        await (0, tP.qQ)(e);
                    } catch {
                        i.current && (a(!0), l(!1));
                        return;
                    }
                    ((0, h1.A)(await (0, h2.i)(t)), i.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(hb, {
        wide: !0,
        title: eo.intl.string(eu.default.HSmn1d),
        body: eo.intl.string(eu.default["5ptUPz"]),
        children: [
            (0, i.jsx)(v.$, {
                size: "sm",
                variant: "primary",
                text: eo.intl.string(eu.default.vYIlne),
                loading: l,
                onClick: a,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eo.intl.string(eu.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var h5 = n(652227);
let h4 = c()(h5.qs, hi.Gt);
function h7(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: a,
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
        y = (0, d.bG)([au.A], () => null != p && null != au.A.getSetupStartedAt(p), [p]),
        w = (0, d.bG)([au.A], () => null != p && au.A.isStarting(p), [p]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, te.YY)(n ? t : null),
                a = null != l && (0, mY.D)(l),
                i = n && null != t && (null != l ? !a : null == r);
            return (
                s.useEffect(() => {
                    a && null != e && cb.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [a, e]),
                s.useEffect(() => {
                    if (i && null != t)
                        return (
                            cb.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cb.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tP.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [i, e, t]),
                i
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
        S = (0, uh.ss)(p),
        C = "settling" === S;
    if (o?.type === "checking") return (0, i.jsx)(ho, { className: h5.qs, framed: !0, loading: !0 });
    if (o?.type === "bot_install" && !C)
        return (0, i.jsx)("div", {
            className: h4,
            children: (0, i.jsx)(hJ, { onAddBot: o.onAddBot, loading: o.loading }),
        });
    if (!u) return (0, i.jsx)(ho, { className: h5.qs, framed: !0, loading: y });
    if (null == t) return null;
    if (C)
        return (0, i.jsxs)("div", {
            className: c()(h4, h5.Lk),
            role: "status",
            children: [
                (0, i.jsx)(lg.y, {}),
                (0, i.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eo.intl.string(eu.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, i.jsx)(ho, { className: h5.qs, framed: !0, loading: !0 });
    let I = (0, eJ.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: h5.RG,
        children: [
            (0, ta.Q5)(l) && !b
                ? (0, i.jsx)(hQ, {
                      applicationId: t,
                      shownFrameId: I ? (0, t$.VA)(t, l) : null,
                      backgroundPreviewSurfaces: a,
                  })
                : null,
            I
                ? b
                    ? (0, i.jsx)(h8, { projectId: p, onResume: j })
                    : (0, i.jsx)(hk, {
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
                    ? (0, i.jsx)("div", {
                          className: h4,
                          children: (0, i.jsx)(hb, {
                              wide: !0,
                              title: eo.intl.string(eu.default["08U+YO"]),
                              body: eo.intl.string(eu.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != p
                      ? (0, i.jsx)("div", {
                            className: h5.qs,
                            children: (0, i.jsx)(h3, { projectId: p, applicationId: h }),
                        })
                      : (0, i.jsx)(h0.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hH, { applicationId: t, projectId: p, size: g, frameOverlay: v?.(t$.ZN) })
                : null,
            "bot" === m && null != n && null != p ? (0, i.jsx)(h$, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function h8(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mZ.Pu)(t),
        (0, i.jsx)("div", {
            className: h4,
            children: (0, i.jsx)(hb, {
                wide: !0,
                title: eo.intl.string(eu.default.MMWEH2),
                body: eo.intl.string(eu.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(v.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mX.PlayIcon,
                              text: eo.intl.string(eu.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var h6 = n(175841),
    h9 = n(156548),
    ge = n(750506),
    gt = n(867193),
    gn = n(539197),
    gl = n(977020);
function gr(e) {
    let { projectId: t } = e,
        n = (0, gn.X2)(t),
        l = (function (e) {
            let [t, n] = s.useState(null);
            return (
                s.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gn.Ie)(e);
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
    let { left: r, top: a, width: u, height: o, scale: d } = l;
    function f(e, t) {
        return { "--custom-conjure-cursor-x": `${e * d}px`, "--custom-conjure-cursor-y": `${t * d}px` };
    }
    return (0, i.jsxs)("div", {
        className: gl.$Q,
        style: { left: r, top: a, width: u, height: o, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [gn.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: c()(gl.hN, gl.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: c()(gl.hN, gl.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: c()(gl.UE, { [gl.SP]: n.shown, [gl.Vq]: n.pressed, [gl.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var ga = n(417760);
function gi(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: a } = (function (e) {
            let t = (0, d.bG)([af.A], () => null != e && af.A.isThinking(e)),
                [n, l] = s.useState(!1),
                [r, a] = s.useState(t);
            (t !== r && (a(t), t || l(!1)),
                s.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let i = s.useCallback(() => {
                null != e && (l(!0), (0, eN.fu)(e));
            }, [e]);
            return { stop: t ? i : null, stopping: n };
        })(n),
        u = (0, eR.CU)(n),
        o = "controlling" === t,
        f = eo.intl.string(o ? (u ? eu.default["VJW/5P"] : eu.default["+hD2Iz"]) : eu.default["h+i1r9"]),
        m =
            null != r
                ? (0, i.jsx)(v.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eo.intl.string(eu.default.oU59sU),
                      loading: a,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: c()(ga.M0, ga.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  o
                      ? (0, i.jsx)(dP.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(h6.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "none", className: ga.ID, children: f }),
                  o ? (0, i.jsx)(lp.A, { children: eo.intl.string(eu.default.fg1sor) }) : null,
                  o ? (0, i.jsx)("div", { className: ga.lC, children: m }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: ga.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: ga.sp,
                      children: [
                          (0, i.jsx)(h6.SparklesIcon, { size: "sm", color: "currentColor" }),
                          o ? (0, i.jsx)(dP.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: ga.f4,
                              children: [
                                  (0, i.jsx)(x.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: ga.w9,
                                      children: f,
                                  }),
                                  o
                                      ? (0, i.jsx)(x.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: ga.Rb,
                                            children: eo.intl.string(eu.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  o ? (0, i.jsx)("div", { className: ga.lC, children: m }) : null,
              ],
          });
}
function gs(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: a } = e,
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
        d = (0, h9.cR)(a);
    s.useEffect(() => {
        u && d && null != a && (0, h9.BL)(a);
    }, [u, d, a]);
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
            (x((e) => (t4(e, t) ? e : t)), null != h && (0, gt.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, gt.C)(0));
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
            let [e] = s.useContext(ge.uY),
                [t] = s.useState(() => document.createElement("div"));
            return (
                s.useLayoutEffect(() => {
                    if (null != e) return (e.prepend(t), () => t.remove());
                }, [e, t]),
                null == e ? document.body : t
            );
        })();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            b
                ? (0, i.jsx)("div", {
                      ref: g,
                      className: ga.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: ga.QF,
                          children: (0, i.jsx)(gi, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tX.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(lp.A, {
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
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: ga.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uJ, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: ga.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(gr, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gu = n(621884),
    go = n(853555),
    gc = n(327152);
let gd = { width: 1280, height: 720 },
    gf = new Map(),
    gm = !1;
function gh() {
    let e = new Map();
    for (let t of new Set([...af.A.getActivityOrderedProjectIds(), ...(0, eR.T7)()])) {
        if (!(af.A.isThinking(t) || (0, eR.wK)(t)) || eW.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e5.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, ta.Rc)(t), (0, ta.Th)(t)].find(t$.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...gf]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            gf.delete(t),
            n.unregisterLookup(),
            hm.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, gc.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        gf.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hX.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gg(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gf.set(e, l),
                    (l.unregisterLookup = (0, go.Ng)(e, () => (0, mG.n5)(n, t))),
                    hm.A.registerFrameTarget(t, n, mQ.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gf) gg(t.element, e, t.frameId);
}
function gg(e, t, n) {
    if (mq.A.getFrame(n)?.surface.type === e0.U.OVERLAY) {
        let l = eZ(e5.Ay.getProject(t));
        (e.classList.remove(hX.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, gc.Pn)(n, l));
        return;
    }
    let l = tD.A.isBuilderPreviewMobile();
    e.classList.toggle(hX.L, !l);
    let r = l ? hd(tD.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, gc.Pn)(n, r ?? gd));
}
var gp = n(873727),
    gx = n(47671),
    gv = n(418842),
    gb = n(413599);
let gj = 0;
var gy = n(487887);
let gw = null;
var gk = n(780338),
    gA = n(782603),
    gS = n(189714);
function gC(e) {
    let { projectId: t } = e,
        n = (0, gS.iI)(t),
        l = s.useRef(null),
        r = eo.intl.string(eo.t.h850Ss);
    return (0, i.jsx)(td.Y, {
        targetElementRef: l,
        animation: td.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(to.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tc.rX, {
                    children: (0, i.jsx)(tc.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eo.intl.string(n ? eu.default.s9rCuH : eu.default["a+i/As"]),
                        action: () => (0, gS.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(tH.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? gk.BellSlashIcon : gA.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var gI = n(541940);
function gN(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: a,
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
        w = (0, tL.A)(l, a),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, d.bG)([gb.A], () => (0, gp.x4)(gb.A.theme)),
            l = (0, d.bG)([gx.A], () => gx.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: a,
                highContrast: i,
                forcedColors: u,
                underlineLinks: o,
            } = (0, d.cf)([i1.Ay], () => ({
                reducedMotion: i1.Ay.useReducedMotion,
                fontScale: (0, gp.U0)(),
                highContrast: i1.Ay.isHighContrastModeEnabled,
                forcedColors: i1.Ay.useForcedColors,
                underlineLinks: i1.Ay.alwaysShowLinkDecorations,
            })),
            c = mF.hH.useSetting(),
            f = (0, d.bG)([ot.A], () => ot.A.hidePersonalInformation),
            m = (0, gv.C)(),
            h = (0, d.bG)(
                [mq.A, tD.A],
                () =>
                    tD.A.isBuilderPreviewMobile() &&
                    mq.A.getFrame(t)?.applicationId === tD.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = s.useRef(!1),
            p = s.useRef(!1),
            x = s.useRef(null),
            v = s.useCallback(() => {
                let l = (0, mG.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let s = {
                    revision: ++gj,
                    baseTheme: n,
                    customTheme: (0, gp.Lq)(),
                    uiDensity: m,
                    messageDisplayCompact: c,
                    fontScale: a,
                    reducedMotion: r,
                    highContrast: i,
                    forcedColors: u,
                    underlineLinks: o,
                    formFactor: h,
                    hidePersonalInformation: f,
                };
                (0, mI.W)(l, "set-env", s, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, u, a, h, t, f, i, c, e, r, m, o]),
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
                let n = (0, mG.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            s.useEffect(() => {
                function n(n) {
                    n.target === (0, mG.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, go.Ng)(t, () => (0, mG.n5)(j, k));
        }, [t, j, k]));
    let A = s.useCallback(() => (0, mG.ow)(j, k), [j, k]),
        S = s.useCallback(() => (v ? (0, mG.ow)(j, k) : j), [v, j, k]),
        C = null == f ? null : (0, i.jsx)("div", { className: gI.Fr, children: f });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: c()(gI.Mh, u),
                children: [
                    o,
                    (0, i.jsxs)("div", {
                        className: gI.dw,
                        children: [
                            m ? C : null,
                            (0, i.jsxs)("div", {
                                className: c()(gI.Ji, { [gI.g3]: m }),
                                "data-conjure-full-bleed-canvas": m ? "" : void 0,
                                children: [
                                    (0, i.jsx)("div", { className: gI.qj }),
                                    (0, i.jsx)("div", { className: gI.p0 }),
                                    m ? null : C,
                                    (0, i.jsxs)("div", {
                                        className: gI.jN,
                                        children: [
                                            b
                                                ? null
                                                : (0, i.jsx)(gs, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: S,
                                                      frameId: k,
                                                  }),
                                            (0, i.jsx)("div", {
                                                ref: y,
                                                id: h,
                                                role: null == h ? void 0 : "tabpanel",
                                                "aria-labelledby": g,
                                                className: gI.fm,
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
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(mP, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nM, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function gE(e) {
    var t, n;
    let l,
        r,
        {
            projectId: a,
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
    (0, gu.k)(a, P);
    let D = m.type === e0.U.MAIN || (0, ta.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, d.cf)([tD.A], () => ({
            mobile: tD.A.isBuilderPreviewMobile(),
            landscape: tD.A.isBuilderPreviewLandscape(),
        }));
        s.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gy.aX.LANDSCAPE : gy.aX.PORTRAIT), (gw = e));
                else {
                    if (gw !== e) return;
                    ((l = gy.aX.UNHANDLED), (gw = null));
                }
                cb.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(D ? o : null);
    let $ = s.useRef(null),
        [O, q] = s.useState(0);
    s.useEffect(() => {
        if (null == a) return;
        (0, nR.T)(a);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nR.T)(a);
        }, 3e3);
        return () => clearInterval(e);
    }, [a]);
    let F = (0, eJ.yf)(_, M),
        G = null != o && (0, ta.Q5)(m);
    ((t = G ? o : null),
        (n = G && F ? (0, t$.VA)(o, m) : null),
        (l = s.useRef(n)),
        s.useEffect(() => {
            l.current = n;
        }),
        s.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, ta.Mm)(t)) e.id !== l.current && (0, tt.r)(e.id);
                };
        }, [t]),
        (r = s.useRef(0)),
        s.useLayoutEffect(() => {
            D && ((r.current = ++mV), (0, eK.HV)(o));
        }, [o, D]),
        s.useEffect(() => {
            if (!D) return;
            let e = r.current;
            return () => {
                e === mV && (0, eK.HV)(null);
            };
        }, [o, D]),
        s.useEffect(() => {
            if (null != a)
                return (
                    gm ||
                        ((gm = !0),
                        af.A.addChangeListener(gh),
                        e5.Ay.addChangeListener(gh),
                        mq.A.addChangeListener(gh),
                        tD.A.addChangeListener(gh),
                        eW.A.addChangeListener(gh),
                        (0, eR.W3)(gh),
                        gh()),
                    (0, eN.y5)(a)
                );
        }, [a]),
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
    return (0, i.jsx)("div", {
        className: gI.cL,
        children: (0, i.jsx)("div", {
            ref: $,
            className: gI.LB,
            children: (0, i.jsx)(gN, {
                projectId: a,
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
                mainClassName: null == p ? void 0 : c()(gI.ez, { [gI.zt]: y }),
                content: (0, i.jsx)(h7, {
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
                    projectId: a,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, i.jsx)(mH, { projectId: a, applicationId: o, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != a && z
                        ? (0, i.jsx)("div", {
                              className: y ? c()(gI.v7, { [gI.z4]: B, [gI.iu]: B && null != x }) : gI.LL,
                              children: (0, i.jsx)(tW.A, {
                                  sidebarType: tW.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: gI.cO,
                                      children: S
                                          ? (0, i.jsx)(mw, { projectId: a, onClose: C ?? (() => {}) }, a)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mO.Ay, { projectId: a }),
                                                    (0, i.jsx)(g_, { projectId: a, onClose: w }),
                                                    (0, i.jsx)("div", {
                                                        className: gI.cb,
                                                        children: (0, i.jsx)(
                                                            d5,
                                                            {
                                                                projectId: a,
                                                                restoreState: I,
                                                                onRestoreVersion: k,
                                                                onImportProject: A,
                                                                escapeScopeRef: $,
                                                                visible: y,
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
function g_(e) {
    let { projectId: t, onClose: n } = e,
        l = eo.intl.string(eu.default.vLoFRs),
        r = eo.intl.string(eu.default.JD6Oit);
    return (0, i.jsx)(tH.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(d7, { projectId: t }),
                (0, i.jsx)(gC, { projectId: t }),
                (0, i.jsx)(tH.Ay.Icon, { icon: tK.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(tH.Ay.Title, { children: l }),
    });
}
var gM = n(473935),
    gP = n(785389),
    gR = n(889558),
    gT = n(860402);
let gL = new Set();
var gD = n(530165),
    g$ = n(127139),
    gO = n(167483),
    gq = n(256616),
    gF = n(719588),
    gG = n(273569);
function gU(e) {
    (0, f.P0)({ text: e, variant: "critical" });
}
function gB(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: a,
            onHistory: u,
            onConnectTool: o,
            onToggleDebug: c,
            debugOpen: f,
            onRemix: m,
            onCloseMenu: h,
        } = e,
        g = (0, gF.A)(t, n),
        p = (0, uf.CU)(t),
        x = (0, uf.nO)(t),
        v = (0, gD.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = s.useState(gL),
                r = s.useRef(gL),
                a = s.useCallback((e) => {
                    ((r.current = (0, gP.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: s.useCallback(
                    (n) => {
                        if (null == e) return;
                        let i = (0, gP.K9)(r.current, n.type);
                        null != i &&
                            ((r.current = i),
                            l(i),
                            (async function () {
                                let l = await (0, gT.JI)(e, n.type);
                                (a(n.type), "url" === l.type)
                                    ? (0, gR.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gP.rq)(l.error)
                                              ? eo.intl.string(eu.default["jCQ/1B"])
                                              : eo.intl.string(eu.default.POxkSh),
                                      );
                            })().catch(() => a(n.type)));
                    },
                    [t, e, a],
                ),
            };
        })(t, gU),
        y = (0, d.bG)([ad.A], () => ad.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                a = [];
            for (let { connection: e, offer: i } of (t &&
                a.push({
                    id: "preview-refresh",
                    label: eo.intl.string(eu.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                a.push(
                    "authorize" === i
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
            return a;
        })({ canRefresh: !1, refreshPending: !1, offers: s.useMemo(() => (0, gP.Xl)(y), [y]), connectPending: b }),
        k = s.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, i.jsxs)(to.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(tc.rX, {
                      children: (0, i.jsx)(tc.Dr, { id: "remix", label: eo.intl.string(eu.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(tc.rX, {
                children: [
                    r
                        ? (0, i.jsx)(tc.Dr, {
                              id: "move",
                              label: eo.intl.string(eu.default.J9OF2X),
                              action: () => (0, gG.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(tc.Dr, { id: "export", label: eo.intl.string(eu.default.WsEEP7), action: a }),
                    (0, i.jsx)(tc.Dr, { id: "history", label: eo.intl.string(eu.default["3hIVou"]), action: u }),
                ],
            }),
            cX.p5 || null != c
                ? (0, i.jsxs)(tc.rX, {
                      children: [
                          cX.p5
                              ? (0, i.jsx)(tc.Dr, {
                                    id: "copy-link",
                                    label: eo.intl.string(eo.t.WqhZss),
                                    icon: rO.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rO.LinkIcon },
                                    action: () => (0, g$.V)(l, t),
                                })
                              : null,
                          cX.p5
                              ? (0, i.jsx)(tc.Dr, {
                                    id: "copy-project-id",
                                    label: eo.intl.string(eu.default["nm/zuU"]),
                                    icon: gM.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gM.IdIcon },
                                    action: () => (0, g$.o)(t),
                                })
                              : null,
                          null != c
                              ? (0, i.jsx)(tc.sL, {
                                    id: "debug",
                                    label: eo.intl.string(eu.default.Mt5k9d),
                                    leftIcon: cV.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cV.BugIcon },
                                    checked: f,
                                    action: c,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, i.jsxs)(tc.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(tc.Dr, {
                                    id: "connect-tool",
                                    label: eo.intl.string(eu.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, i.jsx)(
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
                ? (0, i.jsxs)(tc.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(tc.Dr, {
                                    id: "unpublish",
                                    label: eo.intl.string(eu.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gq.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, i.jsx)(tc.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eo.intl.string(eu.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gq.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(tc.Dr, {
                              id: "delete",
                              label: eo.intl.string(eo.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, i.jsx)(tc.rX, {
                      children: (0, i.jsx)(tc.Dr, {
                          id: "unpublish-from-server",
                          label: eo.intl.string(eu.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e5.Ay.getProject(t);
                              null != e && (0, gO.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gz(e) {
    let t = s.useRef(null),
        n = eo.intl.string(eo.t["UKOtz+"]);
    return (0, i.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gB, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(j.A.Icon, {
                ref: t,
                icon: sf.MoreHorizontalIcon,
                tooltip: a ? null : n,
                "aria-label": n,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
                onClick: r,
            });
        },
    });
}
var gK = n(663417),
    gW = n(31300),
    gH = n(646270),
    gV = n(831453),
    gX = n(358618),
    gY = n(70688),
    gZ = n(80291),
    gQ = n(64656),
    gJ = n(100663),
    g0 = n(152916),
    g1 = n(65051),
    g2 = n(51906),
    g3 = n(851767),
    g5 = n(555755),
    g4 = n(150981),
    g7 = n(113494),
    g8 = n(86147),
    g6 = n(729475),
    g9 = n(12470),
    pe = n(811893),
    pt = n(387758),
    pn = n(715482),
    pl = n(429582),
    pr = n(475815);
function pa(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: a,
            fullscreenFrame: s,
            onTogglePopout: u,
            poppedOut: o,
            onCloseMenu: c,
        } = e,
        f = (function (e, t) {
            let n = (0, h9.cR)(e?.id ?? null),
                l = (0, eR.Zv)(t),
                r = (0, d.bG)(
                    [hV.A, mq.A],
                    () => null != e && hV.A.getWindowOpen(lV.MLl.ACTIVITY_POPOUT) && mq.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, t$.x1)(e) || r || l) return null;
            let a = (0, h9.fl)(e.id);
            return null != a && (0, pr.Ub)(a) ? { active: n, toggle: () => (0, h9.U8)(e.id) } : null;
        })(s, t),
        m = n ? mX.PlayIcon : g7.PauseIcon,
        h = f?.active === !0 ? g8.FullscreenExitIcon : g6.FullscreenEnterIcon,
        g = o ? g9.WindowReturnIcon : pe.WindowLaunchIcon,
        p = eo.intl.string(eu.default.WjdaFw),
        x = (0, go.UJ)(t),
        v = null != x ? (0, pl.FO)(x) : null;
    return (0, i.jsx)(to.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eo.intl.string(eo.t.ogxXGq),
        onClose: c,
        onSelect: c,
        children: (0, i.jsxs)(tc.rX, {
            children: [
                (0, i.jsx)(tc.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: eo.intl.string(n ? eu.default.ZKd2Cw : eu.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(tc.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: eo.intl.string(f.active ? eo.t.Z7MyNB : eo.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(tc.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: eo.intl.string(o ? eo.t["NKV/MO"] : eo.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(tc.Dr, {
                          id: "open-devtools",
                          icon: pt.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: pt.AngleBracketsIcon },
                          label: eo.intl.string(eu.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function pi(e) {
    let t = s.useRef(null),
        n = eo.intl.string(eo.t["UKOtz+"]);
    return (0, i.jsx)(td.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: td.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(pa, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: a } = l,
                { isShown: s } = r;
            return (0, i.jsx)(tH.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nK.ChevronSmallDownIcon : pn.ChevronLargeDownIcon,
                tooltip: s ? null : n,
                "aria-label": n,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
                onClick: a,
            });
        },
    });
}
var ps = n(705609);
function pu(e) {
    let t = e.currentTarget,
        n = e.target;
    if (n === t || !t.contains(n) || !n.matches(":focus-visible") || t.scrollWidth <= t.clientWidth) return;
    let l = getComputedStyle(t),
        r = t.getBoundingClientRect(),
        a = n.getBoundingClientRect(),
        i = r.left + Number.parseFloat(l.paddingLeft),
        s = r.right - Number.parseFloat(l.paddingRight);
    a.right > s
        ? t.scrollBy({ left: Math.min(a.right - s, a.left - i) })
        : a.left < i && t.scrollBy({ left: a.left - i });
}
function po(e) {
    if ("app_channel" === e.type) return void (0, cm.pX)(lV.BVt.CHANNEL(e.guildId, e.channelId));
    let t = y.default.getCurrentUser()?.id;
    null != t && (0, gJ.openUserProfileModal)({ userId: t, appContext: lV.BRT.APP });
}
function pc(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(tH.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function pd(e) {
    var t;
    let n,
        l,
        r,
        a,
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
            rotatePreviewLabel: Q,
            handleRotatePreview: J,
        } = C,
        ee = "frame" === I,
        et = (0, gQ.A)(z?.id),
        { pending: en, refresh: er } = (0, gZ.A)(M),
        ea = el(S.id) && !P,
        ei =
            ((n = (0, tq.A)(S)),
            (l = (0, us.fL)(S)),
            (r = S?.application_id ?? null),
            (a = S?.id ?? null),
            (o = null != (u = N?.mode === "frame" && N.surface === e0.U.APP_CHANNEL ? N : null)),
            (m = u?.view?.id ?? null),
            (h = u?.appChannel ?? null),
            (g = (0, d.bG)(
                [lz.A, cd.A, y.default, lK.A, tO.A],
                () => {
                    if (!n || !o || null == l || null == r || null == a) return null;
                    let e = tO.A.getPublishStatus(a)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lz.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lV.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    cd.A.can(lV.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lB.m1)(e, y.default, lK.A) === (0, g1.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, g1.A)(h);
                        return t.find((t) => (0, lB.m1)(t, y.default, lK.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, o, l, r, a, m, h],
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
                k && (0, g2.yO)((0, iW.eO)(x));
            }, [k, x]),
            (A = (0, d.bG)(
                [g3.A],
                () => {
                    if (!k) return !1;
                    let e = g3.A.getUserProfile(x);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, sB.E)(e, S.application_id));
                },
                [k, x, S.application_id],
            )),
            t ? (b && !k ? "publish_first" : p && null != A ? (A ? "add" : "open") : null) : null),
        ec = (0, g5.A)(S, () => po({ type: "profile" }), { showToast: f.P0, turnOnServerWidget: g4.A }),
        ed = ee ? (0, g0.A)(z) : null,
        ef = eo.intl.string(eu.default.B6hJQC),
        em = null;
    if ("publish_first" === es) {
        let e = eo.intl.string(eu.default.kDnsfQ);
        em = (0, i.jsx)(eh.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, i.jsx)(v.$, {
                variant: "primary",
                size: "sm",
                text: ef,
                "aria-label": `${ef}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === es
            ? (em = (0, i.jsx)(v.$, {
                  variant: "primary",
                  size: "sm",
                  text: ef,
                  loading: ec.adding,
                  disabled: ec.disabled,
                  onClick: ec.add,
              }))
            : "open" === es
              ? (em = (0, i.jsx)(v.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eo.intl.string(eu.default["+W6q0F"]),
                    onClick: () => po({ type: "profile" }),
                }))
              : ei?.type === "app_channel" &&
                (em = (0, i.jsx)(v.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eo.intl.string(eu.default.BNaTA3),
                    onClick: () => po(ei),
                }));
    let eg = null;
    "widget" === I
        ? null != M &&
          (eg = (0, i.jsx)(pc, {
              icon: gK.RefreshIcon,
              label: eo.intl.string(eu.default["/nOi5n"]),
              disabled: en,
              onClick: er,
          }))
        : (0, t$.x1)(K) &&
          (eg = (0, i.jsx)(pc, {
              icon: gK.RefreshIcon,
              label: eo.intl.string(eu.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ep = O(X),
        ex = O(Q),
        ev =
            null != F || null != eg || ee || et
                ? (0, i.jsxs)("div", {
                      className: G ? ps.RL : ps.Io,
                      children: [
                          F,
                          ee
                              ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(pc, {
                                            icon: V ? gW.ScreenIcon : gH.MobilePhoneIcon,
                                            label: ep,
                                            disabled: $,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, i.jsx)(tH.Ay.Icon, {
                                                  icon: gV.RotateIcon,
                                                  tooltip: ex,
                                                  "aria-label": ex,
                                                  role: "switch",
                                                  "aria-checked": Z,
                                                  selected: Z,
                                                  disabled: $,
                                                  onClick: J,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eg,
                          null != ed
                              ? (0, i.jsx)(pc, {
                                    icon: ed.muted ? gX.VoiceXIcon : tg.VoiceNormalIcon,
                                    label: ed.label,
                                    onClick: ed.toggle,
                                })
                              : null,
                          et
                              ? (0, i.jsx)(pc, {
                                    icon: gY.DoorExitIcon,
                                    label: eo.intl.string(eu.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, i.jsx)(pi, {
                                    projectId: S.id,
                                    previewPaused: P,
                                    pauseDisabled: !P && D,
                                    onTogglePreviewPaused: R,
                                    drawing: ea,
                                    fullscreenFrame: P ? null : z,
                                    onTogglePopout: T,
                                    poppedOut: L,
                                    smallChevron: G,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: c()(ps.M0, { [ps.fR]: G }),
        onFocus: G ? pu : void 0,
        children: [
            (0, i.jsx)(t_, {
                targets: U,
                activeTarget: N,
                projectName: S.name,
                onSelect: B,
                onAdd: _,
                panelId: q,
                solid: G,
            }),
            (0, i.jsxs)("div", { className: ps.o1, children: [G ? null : em, ev, G ? em : null] }),
        ],
    });
}
var pf = n(962998),
    pm = n(278416),
    ph = n(456106),
    pg = n(995273),
    pp = n(580342),
    px = n(134431),
    pv = n(118512),
    pb = n(78921),
    pj = n(98329);
let py = {
        ...pb.P,
        name: pm.TagIcon,
        description: dU.CircleInformationIcon,
        icon: uH.ImageIcon,
        cover: ph.ImageTextIcon,
        permission: sE.ShieldIcon,
    },
    pw = [
        { group: "added", label: () => eo.intl.string(eu.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eo.intl.string(eu.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eo.intl.string(eu.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eo.intl.string(eu.default.TK2mQq), color: "text-feedback-warning" },
    ];
function pk(e) {
    let { change: t } = e,
        n = py[t.icon];
    if ("cant_add" === t.group)
        return (0, i.jsxs)("li", {
            className: pj.ml,
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pj.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: pj.xZ,
                    children: (0, i.jsx)(x.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, i.jsx)("div", {
                          className: pj.qn,
                          children: (0, i.jsx)(x.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: t.detail,
                          }),
                      })
                    : null,
            ],
        });
    let l = "removed" === t.group && "app_channel" === t.icon;
    return (0, i.jsxs)("li", {
        className: pj.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pj.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: l ? pj.Ep : pj.xZ,
                children: (0, i.jsx)(x.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, i.jsx)("div", {
                      className: pj.qn,
                      children: (0, i.jsx)(x.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function pA(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        a = (0, e7.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: c,
            pendingBotPermissions: d,
            viewPlacement: m,
            appChannelsLimitCaption: h,
            removedAppChannelIds: g,
        } = (0, px._k)(l),
        b = o.length > 0 || c,
        j = u.length > 0,
        y = o.length > 0 || u.some((e) => "cant_add" !== e.group),
        w = y || (a?.state !== "up_to_date" && a?.state !== "auto_synced"),
        k = s.useId(),
        A = `${k}-summary`,
        S = s.useRef(null);
    ((0, pp.A)(l),
        s.useEffect(() => {
            S.current?.focus({ preventScroll: !0 });
        }, []));
    let C = a?.status?.publishedAt,
        I = null == C ? 0 / 0 : Date.parse(C);
    return (0, i.jsxs)("div", {
        ref: S,
        className: pj.SW,
        role: "dialog",
        "aria-labelledby": k,
        tabIndex: -1,
        children: [
            (0, i.jsxs)("div", {
                className: pj.Qs,
                children: [
                    (0, i.jsxs)("div", {
                        className: pj.wx,
                        children: [
                            (0, i.jsx)(p.D, {
                                id: k,
                                variant: "heading-md/semibold",
                                children: eo.intl.string(eu.default.XhR1Pu),
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eo.intl.string(y ? eu.default.VkrhaO : eu.default.zujdWF),
                            }),
                        ],
                    }),
                    b || j
                        ? (0, i.jsxs)("div", {
                              className: pj.TN,
                              children: [
                                  b
                                      ? (0, i.jsxs)("section", {
                                            className: pj.Os,
                                            "aria-labelledby": A,
                                            children: [
                                                (0, i.jsx)(x.E, {
                                                    id: A,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eo.intl.string(eu.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, i.jsx)("ul", {
                                                          className: pj.QW,
                                                          children: o.map((e, t) =>
                                                              (0, i.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: pj.lW,
                                                                      children: [
                                                                          (0, i.jsx)("span", {
                                                                              className: pj.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, i.jsx)("div", {
                                                                              className: pj.g5,
                                                                              children: (0, i.jsx)(x.E, {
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
                                                    : (0, i.jsx)("div", {
                                                          className: pj.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, i.jsx)(x.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eo.intl.string(eu.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  pw.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let a = `${k}-${t}`;
                                      return (0, i.jsxs)(
                                          "section",
                                          {
                                              className: pj.Os,
                                              "aria-labelledby": a,
                                              children: [
                                                  (0, i.jsx)(x.E, {
                                                      id: a,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, i.jsx)("ul", {
                                                      className: pj.Ge,
                                                      children: r.map((e) => (0, i.jsx)(pk, { change: e }, e.key)),
                                                  }),
                                                  "cant_add" === t && null != h
                                                      ? (0, i.jsx)(x.E, {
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
            (0, i.jsxs)("div", {
                className: pj.qr,
                children: [
                    (0, i.jsx)("div", {
                        className: pj.Ub,
                        children: Number.isNaN(I)
                            ? null
                            : (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: eo.intl.formatToPlainString(eu.default.NuKw7I, { time: (0, pg.jb)(I) }),
                              }),
                    }),
                    (0, i.jsx)(v.$, {
                        variant: w ? "primary" : "secondary",
                        text: eo.intl.string(eu.default["120EFN"]),
                        disabled: null == a || a.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: a, entryPoint: i } = e;
                                    (0, pv.zv)(r, !0);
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
                                            i,
                                            a,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, pv.zv)(r, !1);
                                    }
                                })(t, d, m, g));
                        },
                    }),
                ],
            }),
        ],
    });
}
function pS(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, pv.d8)(t),
        a = s.useCallback(() => {
            ((0, pv.GC)(), n.current?.focus());
        }, [n]);
    return (0, i.jsx)(td.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? a()
                : ((0, tY.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, pv.GC)();
        },
        renderPopout: () => (null == r ? null : (0, i.jsx)(pA, { request: r, onClose: a })),
        children: () => l(null != r),
    });
}
var pC = n(323140);
function pI() {
    return (0, i.jsx)(lg.y, { type: lg.t.SPINNING_CIRCLE_SIMPLE, className: pC.Hv, itemClassName: pC.C5 });
}
function pN(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: a, variant: u, text: o, hint: c } = n,
        d = (0, s7.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, px._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, pv.sB)(t.id),
        h = (0, pv.ZJ)(t.id),
        g = (0, gD.UC)(t.id),
        p = s.useRef(null),
        x = m || "publishing" === a,
        b = c ?? ("up_to_date" === a ? eo.intl.string(eu.default.fkonYz) : null);
    return null != r && ("guild" === t.install_scope || "secondary" !== f || x || h)
        ? (0, i.jsx)("div", {
              className: pC.As,
              onMouseDown:
                  r.disabled || x
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, pf.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, ds.jA)(e, () =>
                                (0, i.jsx)(to.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eo.intl.string(eo.t.ogxXGq),
                                    onClose: ds.Z_,
                                    onSelect: ds.Z_,
                                    children: (0, i.jsx)(tc.Dr, {
                                        id: "unpublish-from-server",
                                        label: eo.intl.string(eu.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gO.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, i.jsx)(pS, {
                  projectId: t.id,
                  buttonRef: p,
                  children: (e) =>
                      (0, i.jsx)(eh.m, {
                          text: e ? null : b,
                          targetElementRef: p,
                          children: (0, i.jsx)(v.$, {
                              buttonRef: p,
                              size: "sm",
                              variant: x ? "primary" : f,
                              icon: x ? pI : void 0,
                              text:
                                  m && "publishing" !== a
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
var pE = n(845079),
    p_ = n(631417);
function pM(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = eo.intl.string(eu.default.FzfmQ8);
    return (0, i.jsx)(j.A, {
        hideSearch: !0,
        toolbar: n,
        className: p_.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: p_.QF,
            children: [
                null == r
                    ? (0, i.jsx)(uj.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nr.A.colors.ICON_STRONG,
                          className: p_.Kk,
                      })
                    : null,
                null != l
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(j.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, i.jsx)(j.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r && null != a
                    ? (0, i.jsx)(eh.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(eg.D, {
                              className: p_.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(pE.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(j.A.Title, { className: p_.Qw, wrapperClassName: p_.DD, children: t }),
                s
                    ? (0, i.jsxs)(x.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: p_.qY,
                          children: [
                              (0, i.jsx)(l7.PencilIcon, {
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
var pP = n(606128);
function pR(e) {
    let t,
        l,
        r,
        { project: a, projectsLoaded: u, onBack: o, guildId: k } = e,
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
                a = s.useRef(r),
                i = s.useRef(!0),
                u = s.useRef(!1);
            return (
                (a.current = r),
                s.useEffect(
                    () => (
                        (i.current = !0),
                        () => {
                            i.current = !1;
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
                                return i.current && a.current === o;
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
        })(a, $),
        F = a?.id ?? null,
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
                a = s.useRef(null);
            r.current = l;
            let i = (0, d.bG)(
                    [e5.Ay, tR.A],
                    () => (null == l ? null : (e5.Ay.getIntegrationStatus(l) ?? tR.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, te.YY)(u ?? void 0),
                c = null != l && t !== l,
                f = i?.preview_ready === !0,
                m = i?.has_activity === !0,
                h = i?.bot_permissions_changed === !0,
                g = (0, eJ.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: f,
                    integrationInstalled: i?.integration_installed ?? null,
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
                a.current?.abort();
                let e = new AbortController();
                ((a.current = e), n(null));
                try {
                    await ((0, tP.CG)(l)?.catch(() => (0, tP.U1)(l, e.signal)) ?? (0, tP.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || a.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                s.useEffect(
                    () => (
                        p(),
                        () => {
                            (a.current?.abort(), (a.current = null));
                        }
                    ),
                    [p],
                ),
                {
                    integrationStatus: i,
                    isPreviewApplicationLoading: o,
                    checkingIntegration: c,
                    previewReady: f,
                    hasFrame: m,
                }
            );
        })(a),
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
                    installScope: a,
                    ownerAuthorizationRevoked: i,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: o = !1,
                    supportsOverlay: c = !1,
                    previewAppChannels: f = ti,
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
                M = (0, eJ.yZ)({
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
                q = (0, eJ.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eJ.Xm)({
                    installScope: a,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: i,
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
                    null != t && (0, ta.sY)(t, B, W);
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
                    for (let r of (0, ta.Mm)(t)) {
                        let t = (0, ta._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e0.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tt.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, eJ.Qs)(p, G),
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
            applicationId: a?.preview_application_id ?? null,
            previewApplicationId: a?.preview_application_id ?? null,
            declaredActivity: Z,
            previewSupportedSurfaces: a?.preview_supported_surfaces,
            installScope: a?.install_scope ?? null,
            ownerAuthorizationRevoked: B?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: B?.test_app_authorization_missing === !0,
            supportsOverlay: a?.preview_supported_surfaces?.includes(eH.q7.OVERLAY) === !0,
            previewAppChannels: et,
            previewViews: en,
            initialSelection: S?.previewSelection,
            onSelectionChange: R,
        }),
        e_ = eZ(a);
    ((0, eQ.x)(F, (e) => {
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
                    frameSurfaceOptions: a,
                    previewAppChannels: i,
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
                        })(n, a, i, u),
                    [n, a, i, u],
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
                k = (0, ta.jS)(t),
                A = o?.customId,
                S = s.useMemo(() => (0, ta.Op)(k, r, A), [k, r, A]),
                C = s.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, ta.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tL.A)(t?.preview_application_id ?? null, S),
                N = (0, tL.A)(t?.preview_application_id ?? null, t$.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, t$.x1)(E) && E.data.proxyTicketRefreshing,
                M = s.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, ta.Mm)(E.applicationId))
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
            project: a,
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
                a = (0, eR.Zv)(e),
                i = eo.intl.string(a ? eu.default.Sme0T0 : l ? eu.default.vn5Rzu : eu.default["cl/Jyl"]),
                u = s.useCallback(() => {
                    if (null != e) {
                        if (l) return void _(e);
                        (n(), E(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: a,
                designFeedbackLabel: i,
                handleToggleDesignFeedback: u,
            };
        })(F, to && (!tu.isPoppedOut || tc), $),
        [tj] = s.useState(() => w.isPlatformEmbedded && (0, tM.qM)());
    s.useEffect(() => {
        null != F && tc && !to && J(F);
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
            null != F && Q(F);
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
            (null != a && ((e = a.id), (t = e3?.id), (0, eN.Bn)(e), (0, tt.r)(t), (0, eK.rO)(e)), o());
        }, [a, e3?.id, o]),
        tK =
            ((t = (0, es.z)(a)),
            (l = s.useCallback(
                (e) => {
                    if (null == a) return;
                    let t = a.id,
                        n = (0, ei.vt)(e);
                    null != n
                        ? (0, f.P0)({ text: n, variant: "critical" })
                        : (0, er.A)({
                              title: eo.intl.formatToPlainString(eu.default["Gm+u1+"], { name: a.name }),
                              subtitle: eo.intl.string(eu.default.M7H3sJ),
                              confirmText: eo.intl.string(eu.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  D();
                                  try {
                                      await (0, ea.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, f.P0)({ text: (0, ea.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [a, D],
            )),
            { onExport: t, onImport: (r = (0, ei.yN)(l)).open, importInput: r.input }),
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
                a = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                i = r && a && t?.preview_ready === !0 && (0, e4.Qq)(t),
                u = (0, d.bG)([eN.Ay], () => null != l && eN.Ay.isPreviewBotReady(l), [l]),
                [o, c] = s.useState(null);
            u && null != l && o !== l && c(l);
            let f = i && o !== l;
            return (
                s.useEffect(() => {
                    if (!f || null == l) return;
                    let e = setTimeout(() => c(l), 5e3);
                    return () => clearTimeout(e);
                }, [f, l]),
                f
            );
        })(a, B, ex)
            ? (0, eJ.aN)(ex, {
                  installScope: a?.install_scope ?? null,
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
        ((null == a && u) || tV) && o();
    }, [a, u, tV, o]);
    let tX = (0, tF.A)(F, k, K || z),
        { publishOptions: tY, pendingChanges: tZ } = tX,
        tQ = (0, tq.A)(a),
        tJ = s.useCallback(() => {
            null != a && (0, tG.A)(a, k);
        }, [a, k]),
        t0 = "frame" === ex && !eX && (0, t$.x1)(e3) && (tu.isPoppedOut || tu.canPopout),
        t1 = s.useCallback(() => {
            if (null != a) {
                var e;
                ((e = {
                    projectId: a.id,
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
                        return (n) => (0, i.jsx)(t, { ...n, ...e });
                    }));
            }
        }, [a, O?.status, q]);
    (0, eD.z)(F, t1);
    let t2 = null == a || eg ? void 0 : () => (0, tU.A)(a.id, { guildId: k, isPreview: !0, onOpenChat: D }),
        t3 = ep.modes.includes("widget") && "available" === ep.profileState ? eE : null,
        t5 = null == a ? null : (0, i.jsx)(pN, { project: a, button: tX }),
        t4 = eo.intl.string(eu.default.FzfmQ8),
        t7 = eo.intl.string(eu.default.xjJAQm),
        t8 = (0, i.jsx)(pM, {
            title: a?.name ?? eo.intl.string(eu.default.G1WwgK),
            project: a,
            onOpenProjectSettings: t2,
            draft: tZ,
            actions:
                null == a
                    ? null
                    : (0, i.jsxs)("div", {
                          className: pC.FO,
                          children: [
                              (0, i.jsx)(eS, { projectId: a.id, guildId: k }),
                              null != t2
                                  ? (0, i.jsx)(j.A.Icon, {
                                        icon: m.SettingsIcon,
                                        tooltip: t4,
                                        "aria-label": t4,
                                        onClick: t2,
                                    })
                                  : null,
                              (0, i.jsx)(gz, {
                                  projectId: a.id,
                                  projectName: a.name,
                                  guildId: k,
                                  isOwner: (0, e5.PV)(a),
                                  onExport: tK.onExport,
                                  onHistory: t1,
                                  onConnectTool: L ? () => (0, eL.A)(a.id) : void 0,
                                  onToggleDebug: T ? tC : void 0,
                                  debugOpen: N,
                                  onRemix: tQ && (0, e5.H_)(a) ? tJ : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: pC.Cl,
                                  children: [(0, i.jsx)(tz, { projectId: a.id }), t5],
                              }),
                              C || eg
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: pC.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(j.A.Icon, {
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
                ? (0, i.jsx)(j.A.Icon, {
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tA,
                      "aria-label": tA,
                      role: "switch",
                      "aria-checked": tc,
                      selected: tc,
                      disabled: (tf || tx) && !tc,
                      onClick: tc ? tk : ty,
                  })
                : (0, i.jsx)(j.A.Icon, {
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
            null != a && (null == ef ? em : "nothing_built" !== ef)
                ? (0, i.jsx)(pd, {
                      solid: L,
                      editToggle: ne,
                      project: a,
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
    return (0, i.jsxs)("div", {
        className: c()(pC.nj, pP.T),
        children: [
            tK.importInput,
            (0, i.jsx)("main", {
                className: pC.JX,
                children: U
                    ? (0, i.jsx)("div", {
                          className: pC.j5,
                          children: (0, i.jsx)("div", {
                              className: pC.sD,
                              children: (0, i.jsx)(p.D, {
                                  variant: "heading-lg/semibold",
                                  children: eo.intl.string(eu.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == a
                      ? (0, i.jsxs)("div", {
                            className: pC.j5,
                            children: [
                                t8,
                                (0, i.jsxs)("div", {
                                    className: pC.sD,
                                    children: [
                                        (0, i.jsx)(p.D, {
                                            variant: "heading-lg/semibold",
                                            children: eo.intl.string(eu.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(x.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: eo.intl.string(eu.default.fINulo),
                                        }),
                                        (0, i.jsx)(v.$, {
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
                        ? (0, i.jsxs)("div", {
                              className: pC.j5,
                              children: [
                                  t8,
                                  (0, i.jsx)("div", {
                                      className: pC.sD,
                                      children: (0, i.jsx)(p.D, {
                                          variant: "heading-lg/semibold",
                                          children: eo.intl.string(eu.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(e7.bI.Provider, {
                              value: tY,
                              children: (0, i.jsx)(
                                  gE,
                                  {
                                      projectId: a.id,
                                      designFeedbackToggleRef: tp,
                                      applicationId: a.preview_application_id,
                                      previewApplicationId: a.preview_application_id,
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
                                      onImportProject: (0, e5.PV)(a) ? tK.onImport : void 0,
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
                                  a.id,
                              ),
                          }),
            }),
        ],
    });
}
