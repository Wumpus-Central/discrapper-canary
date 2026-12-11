n.d(t, { A: () => pa });
var l,
    r,
    i = n(477900),
    a = n(582128),
    s = n.t(a, 2),
    u = n(503698),
    o = n.n(u),
    c = n(855986),
    d = n(858899),
    f = n(625903),
    m = n(259730),
    h = n(604525),
    g = n(534514),
    p = n(834730),
    x = n(43990),
    v = n(646973),
    b = n(742589),
    j = n(287809),
    y = n(723702),
    w = n(839214);
let k = Object.freeze({ active: !1 }),
    A = Object.freeze({ active: !0 }),
    C = new Map(),
    I = new Set();
function S() {
    for (let e of [...I])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function N(e) {
    C.has(e) || (C.set(e, A), S());
}
function E(e) {
    C.delete(e) && S();
}
function _(e) {
    return (
        I.add(e),
        () => {
            I.delete(e);
        }
    );
}
function M(e) {
    let t = a.useCallback(() => (null == e ? k : (C.get(e) ?? k)), [e]);
    return a.useSyncExternalStore(_, t, t);
}
(n(134528), n(947204));
let P = { past: [], present: [], future: [] };
function R(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function T(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function L(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => T(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: T(e.from, t, n), to: T(e.to, t, n) };
        case "text":
            return { ...e, at: T(e.at, t, n) };
    }
}
function $(e) {
    return e.some((e) => "erase" !== e.kind);
}
function D(e, t) {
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
function O(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function q(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function F(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => q(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = q(e.from, t),
                l = q(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = q(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function G(e) {
    return $(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let U = [3, 6, 12],
    B = [10, 20, 40],
    z = new Map(),
    K = (0, w.D)(() => ({ byProject: {} })),
    W = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: P,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function H(e) {
    return K.getState().byProject[e] ?? null;
}
function V(e, t) {
    let n = H(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = K.getState();
    K.setState({ byProject: { ...r, [e]: l } });
}
function X(e, t) {
    null == t ? z.delete(e) : z.set(e, t);
}
function Y(e) {
    return z.get(e)?.() ?? Promise.resolve(null);
}
function Z(e) {
    let t = H(e);
    if (null != t) {
        if (!G(t)) return void Q(e);
        (t.active && V(e, (t) => ({ ...t, active: !1, keptStill: Y(e) })), E(e));
    }
}
function Q(e) {
    if (null == H(e)) return;
    let { [e]: t, ...n } = K.getState().byProject;
    (K.setState({ byProject: n }), E(e));
}
function J(e, t) {
    null != H(e) &&
        (V(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? N(e) : E(e));
}
function ee(e, t) {
    V(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return R(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return R(
                        e,
                        e.present.map((e) => (e.id === t.id ? L(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : R(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : R(e, []);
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
function et(e) {
    V(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function en(e) {
    return K.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var el = n(314116),
    er = n(716594),
    ei = n(949757),
    ea = n(800202),
    es = n(258576),
    eu = n(146587);
let eo = null,
    ec = new Set();
function ed(e) {
    return (
        ec.add(e),
        () => {
            ec.delete(e);
        }
    );
}
var ef = n(778712),
    em = n(866665),
    eh = n(939249),
    eg = n(97808),
    ep = n(573435),
    ex = n(342296),
    ev = n(427262),
    eb = n(503275),
    ej = n(315780),
    ey = n(497147);
let ew = ef._3.SIZE_24,
    ek = (0, ef.FT)(ew);
function eA(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, c.bG)([ej.A], () => ej.A.getActiveUserIds(t), [t]),
        r = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id);
    a.useEffect(() => {
        for (let e of l) e !== r && (0, eb.Y_)(e);
    }, [l, r]);
    let s = (0, c.yK)(
        [j.default],
        () =>
            l
                .filter((e) => e !== r)
                .map((e) => j.default.getUser(e))
                .filter((e) => null != e),
        [l, r],
    );
    if (0 === s.length) return null;
    let u = s.length > 4 ? s.slice(0, 3) : s,
        o = s.length - u.length;
    return (0, i.jsxs)("div", {
        className: ey.WM,
        role: "group",
        "aria-label": eu.intl.string(es.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, i.jsx)(
                    ep.Ay,
                    {
                        className: l ? ey.RO : void 0,
                        width: ek,
                        height: ek,
                        mask: l ? ep.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, i.jsx)(eC, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, i.jsxs)(p.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: ey.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function eC(e) {
    let { user: t, guildId: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(ex.A, {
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
        s = (0, ev.mG)(t);
    return (0, i.jsx)(em.m, {
        text: a ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, i.jsx)(eh.D, {
            ...r,
            innerRef: l,
            className: ey.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, i.jsx)(eg.eu, { src: t.getAvatarURL(n, (0, ef.FT)(ew)), size: ew, "aria-hidden": !0 }),
        }),
    });
}
var eS = n(596556);
let eN = new Set(),
    eE = null;
function e_(e, t) {
    let n = a.useRef(t);
    (a.useLayoutEffect(() => {
        n.current = t;
    }),
        a.useEffect(() => {
            if (null == e) return;
            let t = (t) => {
                t === e && n.current();
            };
            return (
                eN.add(t),
                () => {
                    eN.delete(t);
                }
            );
        }, [e]));
}
var eM = n(400421),
    eP = n(573083),
    eR = n(971079),
    eT = n(61577),
    eL = n(686507),
    e$ = n(192308),
    eD = n(128761),
    eO = n(503922),
    eq = n(967008),
    eF = n(777847),
    eG = n(227007),
    eU = n(398773),
    eB = n(735769),
    ez = n(513845),
    eK = n(802905),
    eW = n(951178);
let eH = { width: 320, height: 240 };
function eV(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eH;
}
function eX(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eY(e) {
    return eV(e?.preview_overlay_widget ?? null);
}
var eZ = n(855859),
    eQ = n(238490),
    eJ = n(991690);
function e0(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e1 = n(696645);
function e2(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e3 = n(260498),
    e4 = n(814662),
    e5 = n(738604),
    e7 = n(378749),
    e8 = n(598748),
    e6 = n(294323),
    e9 = n(627363),
    te = n(457827),
    tt = n(25451),
    tn = n(46653),
    tl = n(373677),
    tr = n(754027);
let ti = [],
    ta = [];
var ts = n(52724),
    tu = n(165862),
    to = n(477782),
    tc = n(265872),
    td = n(408278),
    tf = n(499373),
    tm = n(323384),
    th = n(983851),
    tg = n(794083),
    tp = n(861004),
    tx = n(687966),
    tv = n(430392);
let tb = { [eJ.U.APP_CHANNEL]: tm.AppsIcon, [eJ.U.VOICE_CHANNEL]: th.VoiceNormalIcon, [eJ.U.MAIN]: tg.ActivitiesIcon };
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
        icon: tj({ mode: "frame", surface: eJ.U.APP_CHANNEL }),
        label: es.default.giV2I7,
        prompt: es.default.cmSEup,
    },
    { id: "bot", icon: tj({ mode: "bot" }), label: es.default.hPEQqZ, prompt: es.default.we48he },
    { id: "profile-widget", icon: tj({ mode: "widget" }), label: es.default.UZRBAV, prompt: es.default.fQjSfg },
    { id: "overlay-widget", icon: tj({ mode: "overlay" }), label: es.default.SvQFfA, prompt: es.default["2mTz98"] },
];
function tk(e) {
    return eu.intl.string(!0 === e ? es.default.SWSZlt : es.default.h2z6Lc);
}
function tA(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, i.jsx)(tu.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tk(l),
        onClose: r,
        onSelect: r,
        children: (0, i.jsx)(to.rX, {
            children: tw.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    to.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eu.intl.string(r),
                        action: () => t(`${eu.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tC(e) {
    let t = a.useRef(null),
        n = tk(e.solid);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tc.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tA, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: ty.W,
                children: (0, i.jsx)(em.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(td.K, {
                        icon: tf.PlusMediumIcon,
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
function tS(e, t) {
    return `${e}-tab-${e2(t).replace(/\s+/g, "-")}`;
}
function tN(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tE(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: u, solid: c = !1 } = e,
        d = null == n ? null : e2(n),
        f = t.some((e) => e2(e) === d) ? d : t.length > 0 ? e2(t[0]) : null,
        m = a.useRef(null),
        h = a.useRef(null),
        g = a.useRef(null);
    a.useEffect(() => {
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
    let x = (function (e, t) {
        let [n, l] = a.useState(!1),
            [r, i] = a.useState(!1);
        return (
            a.useLayoutEffect(() => {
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
        let l = (0, ts.C)({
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
        null != t && null != n && tN(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && tN(e, t);
        }, [d]),
        (0, i.jsxs)("div", {
            className: o()(tI.Os, { [tI.F$]: c }),
            children: [
                (0, i.jsx)("div", {
                    ref: m,
                    className: o()(tI.vR, { [tI.e$]: x.left, [tI.Rh]: x.right }),
                    children: (0, i.jsx)("div", {
                        ref: h,
                        className: tI.gj,
                        role: "tablist",
                        "aria-label": eu.intl.string(es.default.I2ucou),
                        children: t.map((e) => {
                            let t = e2(e),
                                n = t === d,
                                a = (function (e, t) {
                                    if ("bot" === e.mode) return eu.intl.string(es.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === eJ.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e0(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e1.X)(e.surface)
                                                : eu.intl.formatToPlainString(es.default["6xVl+N"], {
                                                      surface: (0, e1.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return eu.intl.string(es.default.y5GiL1);
                                        case "overlay":
                                            return eu.intl.string(es.default["2940LX"]);
                                        case "bot":
                                            return eu.intl.string(es.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tj(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: o()(tI.Mf, { [tI.yR]: n, [tI.Vh]: c }),
                                    children: (0, i.jsxs)(eh.D, {
                                        id: tS(u, e),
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
                                            (0, i.jsx)(p.E, {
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
                (0, i.jsx)(tC, { onAdd: s, panelId: u, solid: c }),
            ],
        })
    );
}
var t_ = n(27184),
    tM = n(233470),
    tP = n(153207),
    tR = n(625180),
    tT = n(672929),
    tL = n(111534),
    t$ = n(165610),
    tD = n(722701),
    tO = n(533835),
    tq = n(719593),
    tF = n(95264),
    tG = n(616334),
    tU = n(811587);
function tB(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [e3.Ay, tD.A],
            () => {
                let e = e3.Ay.getProject(t),
                    n = tD.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, e3.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tU.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(tc.Q, {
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
                  (0, i.jsx)(x.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: eu.intl.string(eu.t.RDE0Sc),
                  }),
          })
        : null;
}
var tz = n(450030),
    tK = n(812771),
    tW = n(58736),
    tH = n(743898),
    tV = n(333007),
    tX = n(621466),
    tY = n(775121),
    tZ = n(989145),
    tQ = n(81369),
    tJ = n(826745),
    t0 = n(34595),
    t1 = n(470779);
function t2(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: s,
            onChange: u,
            onSubmit: c,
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
        } = (0, t0.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        C = a.useRef(null),
        I = (f || b.length > 0) && k && !m,
        S = a.useCallback(() => {
            if (!I) return;
            let e = A();
            c(e.length > 0 ? e : void 0);
        }, [I, A, c]),
        [N, E] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => E(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let _ = a.useRef(null),
        [M, P] = a.useState(null);
    a.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        $ = Math.max(n.x, T),
        D = Math.min(Math.max("point" === g ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, i.jsxs)("div", {
        ref: _,
        className: o()(t1.M0, { [t1.ho]: N && !m, [t1.ET]: m }),
        style: { left: $, top: D },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)("input", {
                              ref: C,
                              type: "file",
                              multiple: !0,
                              className: t1.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(em.m, {
                              position: "bottom",
                              text: eu.intl.string(es.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: t1.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": eu.intl.string(es.default.lgvqSB),
                                  children: (0, i.jsx)(tQ.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t1.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(tJ.y, {
                autoFocus: !0,
                rows: 1,
                className: t1.hF,
                value: s,
                placeholder: x ?? ("" === r ? eu.intl.string(es.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eu.intl.string(es.default.KCYqWL),
                onChange: (e) => u(e.target.value),
                onPaste: m || !p ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), d());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), S());
                },
            }),
            b.length > 0
                ? (0, i.jsx)("div", {
                      className: t1.ZO,
                      children: b.map((e) => (0, i.jsx)(t0.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function t3(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function t4(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function t5(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? t3(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t3(e());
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
var t7 = n(876798),
    t8 = n(48507),
    t6 = n(193885),
    t9 = n(744898),
    ne = n(803656),
    nt = n(241326),
    nn = n(972213),
    nl = n(646514);
function nr(e) {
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
let na = ni("red", nr(nl.A.unsafe_rawColors.RED_400), () => eu.intl.string(es.default.tvXfjt)),
    ns = [
        na,
        ni("yellow", nr(nl.A.unsafe_rawColors.YELLOW_300), () => eu.intl.string(es.default.FYuaJ1)),
        ni("green", nr(nl.A.unsafe_rawColors.GREEN_360), () => eu.intl.string(es.default["Vv+paS"])),
        ni("blue", nr(nl.A.unsafe_rawColors.BLUE_345), () => eu.intl.string(es.default.k9b1QJ)),
        ni("white", nr(nl.A.unsafe_rawColors.WHITE), () => eu.intl.string(es.default["1sOXwH"])),
    ];
function nu(e) {
    return ns.find((t) => t.id === e) ?? na;
}
var no = n(39416);
function nc(e) {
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
function nd(e) {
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
function nf(e) {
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
function nm(e) {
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
let nh = U.map((e) => nm(Math.min(16, e + 3))),
    ng = B.map((e) => nm(Math.min(16, e / 2.5))),
    np = [es.default.jZtZUr, es.default.cTQdD0, es.default.J3ucEg],
    nx = {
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
            label: () => eu.intl.string(es.default.oIZQbm),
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
            label: () => eu.intl.string(es.default.ARNVr7),
        },
    };
function nv(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(em.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: no.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(t7.k, {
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
function nb(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(em.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(td.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nj(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: no.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: no.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function ny(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nu(n.colorId),
        h = nx[o],
        g = eu.intl.string(es.default.hUm825),
        p = eu.intl.string(es.default.n5IA3a),
        x = eu.intl.string(es.default.r5dX6t),
        v = eu.intl.string(es.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: no.t$,
        children: [
            (0, i.jsx)("div", {
                className: no.NT,
                children: (0, i.jsx)(nv, {
                    icon: nd,
                    label: eu.intl.string(es.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => J(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: no.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eu.intl.string(es.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nv, {
                        icon: nc,
                        label: eu.intl.string(es.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => J(t, "move"),
                    }),
                    (0, i.jsx)(nv, {
                        icon: t8.LettersIcon,
                        label: eu.intl.string(es.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => J(t, "text"),
                    }),
                    (0, i.jsx)(nj, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nv, {
                                icon: t6.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (J(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nh.map((n, l) =>
                                (0, i.jsx)(
                                    nv,
                                    {
                                        icon: n,
                                        label: eu.intl.string(np[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (V(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), E(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nj, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nv, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (J(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nx).map((n) =>
                                (0, i.jsx)(
                                    nv,
                                    {
                                        icon: nx[n].icon,
                                        label: nx[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (J(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nj, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nv, {
                                icon: nf,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (J(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            ng.map((n, l) =>
                                (0, i.jsx)(
                                    nv,
                                    {
                                        icon: n,
                                        label: eu.intl.string(np[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (V(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), E(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nj, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nb, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            ns.map((n) =>
                                (0, i.jsx)(
                                    nv,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                V(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)("div", { className: no.Gz, role: "separator" }),
                    (0, i.jsx)(nb, {
                        icon: t9.UndoIcon,
                        label: eu.intl.string((0, y.cX)() ? es.default["j/XmBQ"] : es.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nb, {
                        icon: ne.RedoIcon,
                        label: eu.intl.string((0, y.cX)() ? es.default.C7jhpn : es.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nb, {
                        icon: nt.TrashIcon,
                        label: eu.intl.string(es.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: no.Gz, role: "separator" }),
                    (0, i.jsx)(nb, { icon: nn.XLargeIcon, label: eu.intl.string(es.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nw = nl.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nk = nl.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nA = nl.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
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
                    (e.strokeStyle = nA),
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
let nS = { dx: 0, dy: 0 },
    nN = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nE = 1;
function n_(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = K.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = M(s),
        c = (0, e$.Rv)(),
        [d, f] = a.useState(!1);
    a.useEffect(() => {
        if (null != s)
            return () => {
                H(s)?.active === !0 && Q(s);
            };
    }, [s]);
    let m = u?.active === !0 && "pick" === u.tool;
    a.useEffect(() => {
        null != s && m && !o && N(s);
    }, [s, m, o]);
    let h = a.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, t_.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, tV.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, t_.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (X(s, h), () => X(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nM, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function nM(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = t5(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nS),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = nu(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? U[n.markerSize] : "eraser" === n.tool ? B[n.eraserSize] : null,
        I = "eraser" === y ? null : k.value,
        S = a.useMemo(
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
                                  i(n, `fill="none" stroke="${nk}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nw}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nw}" stroke="${nk}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(C, I),
            [C, I],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E = null != s;
    (a.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        a.useLayoutEffect(() => {
            j.current = u;
        }, [u]));
    let _ = a.useCallback(() => {
        let e = p.current;
        if (null == e || null == s) return;
        let t = window.devicePixelRatio,
            n = Math.round(s.width * t),
            l = Math.round(s.height * t);
        (e.width !== n && (e.width = n), e.height !== l && (e.height = l));
        let r = e.getContext("2d");
        if (null == r) return;
        (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, n, l), r.setTransform(t, 0, 0, t, 0, 0));
        let i = b.current,
            a = null == i ? w.present : w.present.map((e) => (e.id === i.id ? L(e, h.dx, h.dy) : e)),
            u = v.current;
        nC(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
    }, [s, w.present, h]);
    a.useLayoutEffect(_, [_]);
    let M = a.useCallback(
            (e) =>
                null == s ? { x: 0, y: 0 } : { x: (e.clientX - s.left) / s.width, y: (e.clientY - s.top) / s.height },
            [s],
        ),
        P = a.useCallback(() => {
            let e = j.current;
            if (null == e || null == s) return;
            j.current = null;
            let n = {
                id: `mark-${nE++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (D(n, s) && ee(t, { type: "commit", shape: n }), o(null), et(t));
        }, [t, k, s]),
        R = a.useCallback(() => {
            ((j.current = null), o(null), et(t));
        }, [t]),
        T = a.useCallback(
            (e) => {
                if (0 !== e.button || null == s) return;
                if (null != j.current) return void P();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * s.width, y: t.y * s.height },
                            l = null == N ? null : F(N, s),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = q(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => q(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (O(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = q(e.from, n),
                                                                  r = q(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => O(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = q(e.from, n),
                                                                  r = q(e.to, n),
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
                                                              let t = F(e, n);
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
                                      })(w.present, t, s);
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
                                id: `mark-${nE++}`,
                                kind: "erase",
                                width: B[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nE++}`,
                                kind: "marker",
                                color: k.value,
                                width: U[n.markerSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nE++}`,
                                kind: y,
                                color: k.value,
                                width: 4 / s.width,
                                from: t,
                                to: t,
                            }));
                }
                _();
            },
            [s, y, k, N, w.present, n.markerSize, n.eraserSize, M, P, _],
        ),
        G = a.useCallback(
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
        z = a.useCallback(() => {
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nS), ee(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && D(n, s) ? (ee(t, { type: "commit", shape: n }), et(t)) : _());
        }, [t, s, h, _]),
        K = a.useCallback(() => Z(t), [t]),
        W = a.useCallback(() => ee(t, { type: "undo" }), [t]),
        H = a.useCallback(() => ee(t, { type: "redo" }), [t]),
        V = a.useCallback(() => ee(t, { type: "clear" }), [t]),
        X = a.useRef({ tool: y, selected: N, exit: K, undo: W, redo: H });
    if (
        (a.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: K, undo: W, redo: H };
        }),
        a.useEffect(() => {
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, tX.Cw)((0, tX.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), ee(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nN[s];
                null != u && (e.preventDefault(), J(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (tY.A.disable(), () => tY.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let Y = Math.max(8, s.left - c - 8),
        Q = null == N ? null : F(null == b.current ? N : L(N, h.dx, h.dy), s);
    return (0, tV.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: no.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: no.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: no.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eu.intl.string(es.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : S },
                            onPointerDown: T,
                            onPointerMove: G,
                            onPointerUp: z,
                            onPointerCancel: z,
                        }),
                        null == Q
                            ? null
                            : (0, i.jsxs)("div", {
                                  className: no.r1,
                                  style: { left: Q.x, top: Q.y, width: Q.width, height: Q.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: no.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: no.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: no.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: no.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(t2, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: eu.intl.string(es.default["8gX1lw"]),
                          label: eu.intl.string(es.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, tZ.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: no.ej,
                    style: { left: Y, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(ny, { projectId: t, state: n, onExit: K, onUndo: W, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nP = n(308081),
    nR = n(516521),
    nT = n(683071),
    nL = n(789645),
    n$ = n(65593),
    nD = n(218394),
    nO = n(115982),
    nq = n(886540);
function nF(e) {
    return !(0, nq.BL)(e) && !0 !== e.stopRequested;
}
var nG = n(104317),
    nU = n(643278),
    nB = n(566424),
    nz = n(289873),
    nK = n(683063),
    nW = n(140735),
    nH = n(320448),
    nV = n(138212);
function nX(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, headerButtonProps: s, ...u } = e,
        c = o()(nV.wx, null != n && nV.o5, a),
        d = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(p.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, i.jsxs)("section", {
        className: o()(nV.Nr, r),
        ...u,
        children: [
            null != s
                ? (0, i.jsx)(eh.D, { className: c, ...s, children: d })
                : (0, i.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var nY = n(148590);
function nZ(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function nQ(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: u, ...c } = e,
        d = a.useId(),
        [f, m] = a.useState(!l),
        [h, g] = a.useState(l);
    h !== l && (g(l), m(!l));
    let p = a.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, i.jsxs)(nX, {
        ...c,
        title: t,
        trailing: x
            ? (0, i.jsxs)("span", {
                  className: nY.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(nH.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: o()(nY.vg, f && nY.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: o()(l && nY.y6, !f && nY.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, i.jsx)("div", {
                id: d,
                className: o()(l && nY.PH, !f && nY.yB),
                inert: !f,
                children: (0, i.jsx)("div", {
                    className: nY.p7,
                    children: (0, i.jsx)("div", { className: r, children: u }),
                }),
            }),
        ],
    });
}
n(321073);
var nJ = n(883646);
let n0 = [];
function n1(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: o()(nJ.xL, {
            [nJ.Vb]: "in_progress" === t,
            [nJ.cT]: "completed" === t,
            [nJ.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return eu.intl.string(es.default.KvBdun);
                case "in_progress":
                    return eu.intl.string(es.default["m5G9+S"]);
                case "unfinished":
                    return eu.intl.string(es.default.lRpwhD);
                default:
                    return eu.intl.string(es.default.sPGeWi);
            }
        })(t),
        children: [
            (0, i.jsx)(nz.y, {
                type: nz.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: nJ.Qd,
                itemClassName: nJ.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: nJ.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: nJ.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function n2(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : n0), [n, t]),
        r = a.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        s = l.map((e) => e.key).join("\0"),
        [u, o] = a.useState(l),
        [c, d] = a.useState(s),
        [f, m] = a.useState(!1);
    c !== s && (d(s), o([...l, ...u.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
    let h = u.some((e) => !r.has(e.key));
    if (
        (a.useEffect(() => {
            if (!h) return;
            let e = setTimeout(() => o(l), n ? 200 : 250);
            return () => clearTimeout(e);
        }, [h, l, n]),
        a.useEffect(() => {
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
        x = u.length - g.length;
    return (0, i.jsxs)("span", {
        className: nJ.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    nK.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: nJ.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, i.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            x > 0
                ? (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: nJ.qA,
                      children: `+${x}`,
                  })
                : null,
        ],
    });
}
function n3(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: s = !0 } = e,
        u = (function (e) {
            let t = e.join("\0"),
                [n, l] = a.useState(() => new Set(e)),
                [r, i] = a.useState(t),
                [s, u] = a.useState(() => new Set());
            return (
                r !== t && (i(t), l(new Set(e)), u(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                a.useEffect(() => {
                    if (0 === s.size) return;
                    let e = 0,
                        t = requestAnimationFrame(() => {
                            e = requestAnimationFrame(() => u(new Set()));
                        });
                    return () => {
                        (cancelAnimationFrame(t), cancelAnimationFrame(e));
                    };
                }, [s]),
                s
            );
        })(a.useMemo(() => n.map((e) => e.id), [n])),
        c =
            ((t = (r ?? n0).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
            a.useMemo(
                () =>
                    (function (e) {
                        let t = new Map();
                        for (let n of e) {
                            if (null == n.todoId || "" === n.todoId) continue;
                            let e = t.get(n.todoId);
                            null != e ? e.push(n) : t.set(n.todoId, [n]);
                        }
                        return t;
                    })(r ?? n0),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: nJ.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: o()(nJ.AS, { [nJ.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(n1, { status: n }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: nJ.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: nJ.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(n2, { agents: c.get(e.id) ?? n0, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: nJ.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(n1, { status: "pending" }),
                          (0, i.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: nJ.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: nJ.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function n4(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eu.intl.formatToPlainString(es.default["P/I+JW"], { completed: u, total: o }),
        d = eu.intl.formatToPlainString(es.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(nQ, {
        title: eu.intl.string(es.default.RtzECX),
        meta: (0, i.jsx)(nZ, { children: c }),
        superseded: s,
        className: nJ.Nr,
        bodyClassName: nJ.rf,
        beforeBody: r && !s ? (0, i.jsx)(nW.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(n3, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var n5 = n(308665),
    n7 = n(59678),
    n8 = n(903847);
function n6(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: s, agents: u, onJumpToActivity: c } = e,
        d = null != n,
        [f, m] = a.useState(n ?? "top"),
        [h, g] = a.useState(d),
        [p, x] = a.useState(!1),
        [v, b] = a.useState(!1),
        [j, y] = a.useState(d);
    (j !== d && (y(d), null != n ? (m(n), g(!0)) : (x(!1), b(!1))),
        a.useEffect(() => {
            if (d || !h) return;
            let e = setTimeout(() => g(!1), 150);
            return () => clearTimeout(e);
        }, [d, h]),
        a.useEffect(() => {
            if (!h || !d) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => x(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [h, d]));
    let [w, k] = a.useState(!1),
        [A, C] = a.useState(!1),
        [I, S] = a.useState(v);
    (I !== v && (S(v), v ? k(!0) : C(!1)),
        a.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        a.useEffect(() => {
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
        E = a.useCallback(() => b((e) => !e), []);
    return h
        ? (0, i.jsxs)("div", {
              className: n8.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: o()(n8.vK, { [n8.ho]: p && d, [n8.ET]: !d }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: o()(n8.Rk, n7.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nB.A, {
                                        glyph: (0, i.jsx)(n5.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(eh.D, {
                                    className: n8.pZ,
                                    onClick: c,
                                    "aria-label": eu.intl.string(es.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(n8.Rk, n7.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nB.A, {
                                            glyph: (0, i.jsx)(n5.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, i.jsx)(em.m, {
                                    text: eu.intl.string(es.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(eh.D, {
                                        className: n8.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eu.intl.string(es.default.RtzECX),
                                        children: (0, i.jsx)(nU.ClipboardListIcon, {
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
                            className: o()(n8.vB, { [n8.pg]: v && A, [n8.ui]: !v }),
                            children: (0, i.jsx)(n4, {
                                todos: l,
                                provisional: s,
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
let n9 = new Map(),
    le = (0, w.D)(() => ({ byMessageKey: {} }));
function lt(e, t) {
    let { [e]: n, ...l } = le.getState().byMessageKey;
    le.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var ln = n(195880),
    ll = n(287111),
    lr = n(16619);
function li(e) {
    let t = (0, lr.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var la = n(337232),
    ls = n(890497),
    lu = n(103557),
    lo = n(29073),
    lc = n(590077);
function ld(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        u = (function (e, t, n, l, r) {
            let i = li(e),
                [s, u] = a.useState(null),
                [o, c] = a.useState([]),
                [d, f] = a.useState(t.prompt),
                [m, h] = a.useState(!1),
                [g, p] = a.useState(!1),
                x = a.useRef(new Map()),
                v = a.useRef(!1),
                b = a.useRef(!1),
                j = a.useMemo(() => i.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [i, o]),
                y = a.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                w = a.useMemo(() => {
                    let e = s ?? y;
                    return j.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [s, y, j]),
                k = a.useMemo(() => j.filter((e) => w.includes(e.projectId)), [j, w]),
                A = a.useCallback((e) => {
                    u(e.slice(0, 10));
                }, []),
                C = d.trim(),
                I = n && !m && (k.length > 0 ? "" !== C : o.length > 0),
                S = a.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, ll.RQ)(
                                      e,
                                      (function (e) {
                                          let t = new Map();
                                          for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                          return Array.from(t, (e) => {
                                              let [t, n] = e,
                                                  l = n
                                                      .map((e) =>
                                                          eu.intl.formatToPlainString(es.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = eu.intl.formatToPlainString(es.default.jZlNst, { targets: l });
                                              return `${r}

${t}`;
                                          }).join("\n\n");
                                      })(t),
                                  ));
                    },
                    [r, e],
                ),
                N = a.useCallback(() => {
                    let t, n;
                    if (!I) return;
                    if (0 === k.length) return void S(o);
                    (h(!0), p(!1));
                    let l =
                        ((t = e3.Ay.getProject(e)?.name ?? e),
                        (n = eu.intl.formatToPlainString(es.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, ln.m)() }), x.current.set(e.projectId, t)),
                                (0, la.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = k.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: C }))];
                        if (t.length === k.length || v.current) {
                            n.length > 0 && S(n);
                            return;
                        }
                        (c(n), u(k.filter((e) => !t.includes(e)).map((e) => e.projectId)), h(!1), p(!0));
                    });
                }, [I, S, o, e, k, C]),
                E = a.useCallback(() => {
                    ((v.current = !0), o.length > 0 && !m && S(o), l());
                }, [S, o, l, m]);
            return {
                projects: j,
                targetIds: w,
                setTargetIds: A,
                prompt: d,
                setPrompt: f,
                sending: m,
                failed: g,
                canSubmit: I,
                submit: N,
                dismiss: E,
            };
        })(t, n, l, r, s),
        c = a.useMemo(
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
        className: o()(lo.nd, lo.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: lo.wx,
                children: [
                    (0, i.jsx)(p.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lo.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(td.K, {
                        icon: nL.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": eu.intl.string(es.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: lc.r,
                children: [
                    0 === c.length
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eu.intl.string(es.default.TbbzW5),
                          })
                        : (0, i.jsx)(ls.Z, {
                              label: eu.intl.string(es.default["29gr8j"]),
                              placeholder: eu.intl.string(es.default.twlOb6),
                              options: c,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...u.targetIds],
                              onSelectionChange: u.setTargetIds,
                              disabled: u.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, i.jsx)(lu.f, {
                        label: eu.intl.string(es.default.XZNsDA),
                        value: u.prompt,
                        onChange: u.setPrompt,
                        maxLength: 4e3,
                        disabled: u.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: u.failed ? eu.intl.string(es.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: lo.qr,
                children: (0, i.jsx)("div", {
                    className: lo.zt,
                    children: (0, i.jsx)(x.$, {
                        variant: "primary",
                        size: "sm",
                        text: eu.intl.string(es.default.gG4j6o),
                        disabled: !u.canSubmit,
                        loading: u.sending,
                        onClick: u.submit,
                    }),
                }),
            }),
        ],
    });
}
var lf = n(47167),
    lm = n(734057),
    lh = n(994500),
    lg = n(360047);
function lp(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lx = n(652215);
function lv(e) {
    return 0 === e.options.length && null == e.input;
}
function lb(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lj(e, t, n) {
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
function ly(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lw(e, t, n, l) {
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
let lk = {
    [lx.rbe.GUILD_TEXT]: "text",
    [lx.rbe.GUILD_VOICE]: "voice",
    [lx.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lx.rbe.GUILD_STAGE_VOICE]: "stage",
    [lx.rbe.GUILD_FORUM]: "forum",
    [lx.rbe.GUILD_MEDIA]: "media",
};
function lA(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lm.A.getChannel(t)?.type) ? void 0 : lk[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = j.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let lC = { channel: "#", role: "@", user: "@", project: "", server: "" },
    lI = {
        channel: [es.default["9+dfPT"], es.default.pGSJqE],
        role: [es.default["2VkCoD"], es.default.c8YlX8],
        user: [es.default.GZIAxl, es.default["4bptbQ"]],
        project: [es.default.twlOb6, es.default.twlOb6],
        server: [es.default.ZWXDeI, es.default.ZWXDeI],
    };
function lS(e, t) {
    return eu.intl.string(lI[e][+!!t]);
}
var lN = n(658675),
    lE = n(22231),
    l_ = n(123292),
    lM = n(900797),
    lP = n(847374),
    lR = n(331322),
    lT = n(771871),
    lL = n(700915),
    l$ = n(985965),
    lD = n(831819);
function lO(e) {
    let { link: t, disabled: n } = e,
        l = a.useId(),
        [r, s] = a.useState(!1),
        u = a.useRef(null),
        { sentence: o, options: c } = t.data,
        d = c.length > 1,
        f = a.useMemo(() => c.map((e) => ({ name: e.label, value: e.build })), [c]);
    return (
        a.useEffect(() => {
            r && u.current?.querySelector("input:checked")?.focus();
        }, [r]),
        (0, i.jsx)("div", {
            className: lD.Nz,
            children: (0, i.jsxs)(lR.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(lL.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(l$.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lD.em,
                              children: [
                                  (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(p.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, i.jsx)(l_.Q, {
                                                    text: eu.intl.string(es.default.I5F6YX),
                                                    textVariant: "body-sm/medium",
                                                    disabled: n,
                                                    onClick: () => s(!0),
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
                              className: lD.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lT.z, {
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
var lq = n(344587),
    lF = n(155078);
function lG(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lU = [];
function lB(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eu.intl.string(es.default.ZZ641e)
          : eu.intl.string(1 === e.options.length ? es.default["2g3gk9"] : es.default.dkzChE);
}
var lz = n(762026);
function lK(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function lW(e, t) {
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
var lH = n(682163),
    lV = n(300344),
    lX = n(614733),
    lY = n(904363),
    lZ = n(950902),
    lQ = n(136722),
    lJ = n(778858),
    l0 = n(808728),
    l1 = n(696451),
    l2 = n(71393),
    l3 = n(488926),
    l4 = n(426035),
    l5 = n(246338);
let l7 = lQ.kg(lx.xBc.VIEW_CHANNEL, lx.xBc.SEND_MESSAGES);
var l8 = n(384017);
function l6(e) {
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
        return lA(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: l8.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(ls.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(ls.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function l9(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, lV.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [e3.Ay],
                    () => {
                        let e = t ? e3.Ay.getProject(l) : null;
                        return null == e ? null : (0, l4.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || l1.Ay.isMember(r, n) || lJ.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [l0.A, l1.Ay, l2.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = l2.A.getGuild(r)?.safetyAlertsChannelId,
                            l = l0.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, l5.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && l1.Ay.isMember(r, n))
                            return l3.$3({ permission: l7, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? lQ.BY;
                        return lQ.X8(s, l7) ? null : a;
                    },
                    [r, n, t, i.channel_filter],
                )),
            f = a.useRef(null),
            m = a.useRef(!1);
        a.useEffect(() => {
            if (!m.current && !u && null != r) {
                if (null == f.current) {
                    if (s.length > 0) m.current = !0;
                    else if (null != d) {
                        var e;
                        ((f.current = d.id),
                            o(((e = []), lA("channel", [d.id], () => (0, lf.m1)(d, j.default, lh.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(l6, { ...r, guildId: n, options: s, placeholder: lS("channel", !0 === r.question.multi_select) });
}
function re(e) {
    let { guildId: t, ...n } = e,
        l = (0, lY.A)(t);
    return (0, i.jsx)(l6, { ...n, guildId: t, options: l, placeholder: lS("role", !0 === n.question.multi_select) });
}
function rt(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, lX.A)(t);
    return (0, i.jsx)(l6, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lS("user", !0 === n.question.multi_select),
    });
}
function rn(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = li(t),
        s = a.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === s.length ? n : (0, i.jsx)(l6, { ...l, options: s, placeholder: lS("project", !1) });
}
function rl(e) {
    let t = e.target;
    (0, tX.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rr(e) {
    let { fallback: t, ...n } = e,
        l = (0, lr.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lH.Ay, { guild: e, size: lH.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: rl,
              onMouseUp: rl,
              children: (0, i.jsx)(l6, { ...n, options: r, placeholder: lS("server", !1) }),
          });
}
function ri(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, lZ.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(rn, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rr, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(l9, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(re, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(rt, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var ra = n(87221),
    rs = n(26430),
    ru = n(750943),
    ro = n(173936),
    rc = n(95477),
    rd = n(256905),
    rf = n(490707),
    rm = n(800284),
    rh = n(907702);
function rg(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rf._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(rh.Gt, rh.b6),
              children: [
                  (0, i.jsx)(ra.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eu.intl.string(es.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(rh.Gt, { [rh.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rh.Sl,
                            onLoad: (e) => {
                                f(s);
                                let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
                                t > 0 && n > 0 && r({ width: t, height: n });
                            },
                            onError: c,
                            draggable: !1,
                        })
                      : null,
          });
}
function rp(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: a,
            selected: s,
            disabled: u,
            reachable: c,
            tabbable: d,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: g,
            onRemove: x,
        } = e,
        v = eu.intl.formatToPlainString(es.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: o()(rh.Vs, { [rh.Q9]: s, [rh.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(eh.D, {
                className: o()(rh.Up, { [rh.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": eu.intl.formatToPlainString(es.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rh.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rg, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, i.jsx)("span", { className: rh.Gt }),
                            (0, i.jsx)("span", {
                                className: rh.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lN.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lT.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rh.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lF.E)(t) : "")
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
            null != x
                ? (0, i.jsx)("span", {
                      className: rh.B4,
                      children: (0, i.jsx)(em.m, {
                          text: eu.intl.string(es.default.HQEXJM),
                          children: (0, i.jsx)(td.K, {
                              icon: nt.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: x,
                              disabled: u,
                              "aria-label": eu.intl.string(es.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: rh.B4,
                        children: (0, i.jsx)(em.m, {
                            text: eu.intl.string(es.default["4/eeDD"]),
                            children: (0, i.jsx)(td.K, {
                                icon: rs.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => m(r),
                                "aria-label": v,
                                tabIndex: c && d ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function rx(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: s = !0, onPick: u, own: c } = e,
        d = !0 === n.multi_select,
        { options: f } = n,
        m = f.length > 4 ? "gallery" : "row",
        h = a.useRef(null),
        g = a.useRef(new Map()),
        [p, x] = a.useState(null),
        v = null != p && f.some((e) => e.id === p) ? p : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = a.useMemo(() => {
            var e;
            return null == c.image
                ? null
                : ((e = c.image),
                  {
                      id: `own:${e.attachment.id}`,
                      label: eu.intl.string(es.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = a.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, tZ.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rd.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rm.B)(t, n[l].image.attachment_id),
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
        y = a.useCallback(
            (e, t) => {
                let n = (f.findIndex((t) => t.id === e.id) + t + f.length) % f.length,
                    l = f[n];
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), d || r || u(l));
            },
            [r, d, u, f],
        );
    return (0, i.jsxs)("div", {
        className: rh.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(rh.fF, "gallery" === m ? rh.nV : rh.nM, { [rh.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rp,
                                  {
                                      projectId: t,
                                      option: e,
                                      multi: d,
                                      selected: l.includes(e.id),
                                      disabled: r,
                                      reachable: s,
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
                                    rp,
                                    {
                                        projectId: t,
                                        option: b,
                                        multi: d,
                                        selected: c.selected,
                                        disabled: r,
                                        reachable: s,
                                        tabbable: !0,
                                        onPick: c.onPick,
                                        onView: j,
                                        onArrow: () => void 0,
                                        onMeasured: (e) => g.current.set(b.id, e),
                                        onRemove: c.onRemove,
                                    },
                                    b.id,
                                )
                              : null,
                      ],
                  }),
            (0, i.jsx)(rv, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: eu.intl.string(/\bicons?\b/i.test(n.question) ? es.default.qU4WN6 : es.default.cbMDDB),
            }),
        ],
    });
}
function rv(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = a.useRef(null),
        [o, c] = a.useState(!1),
        [d, f] = a.useState(""),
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
        className: rh.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rh.QJ,
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: ru.ImagePlusIcon,
                        text: s,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, i.jsx)(x.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: ro.LinkIcon,
                              text: eu.intl.string(es.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rh.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, ll.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: rh.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rh.Hs,
                              children: (0, i.jsx)(rc.k, {
                                  label: eu.intl.string(es.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eu.intl.string(es.default.AVhvn8),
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
                              className: rh.gd,
                              children: [
                                  (0, i.jsx)(x.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eu.intl.string(es.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(l_.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eu.intl.string(es.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, i.jsx)(p.E, {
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
function rb(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(eh.D, {
        className: o()(l8.uK, { [l8.ue]: l, [l8.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eu.intl.formatToPlainString(d ? es.default["2p6UFz"] : es.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, i.jsx)("span", { className: l8.dy, children: (0, i.jsx)(lN.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: l8.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: l8.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: l8.l8,
                        children: (0, i.jsx)(p.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: l8.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, i.jsx)(p.E, {
                              tag: "span",
                              id: c,
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: t.detail,
                          })
                        : null,
                ],
            }),
            d
                ? (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: l8.rM,
                      children: eu.intl.string(es.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rj(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lG(n)
        ? (0, i.jsx)(rx, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rb,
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
let ry = [],
    rw = [];
function rk(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: a,
            disabled: s,
            ownImage: u,
            ownSelected: c,
        } = e,
        d = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? eu.intl.string(es.default.tE8qbz) : lB(n);
    return (0, i.jsxs)("div", {
        className: o()(l8.Ge, l8.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: l8.aK,
                      children: f,
                  }),
            (0, i.jsx)(rj, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: lW(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lG(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: l8.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: l8.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lE.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(l8.Pu, l8.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: l8.$0,
                      children: (0, i.jsx)(l_.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eu.intl.string(es.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function rA(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: s } = e,
        [u, d] = a.useState({}),
        [f, m] = a.useState({}),
        [h, g] = a.useState({}),
        [v, b] = a.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [j, y] = a.useState({}),
        { builds: w, linkFor: k } = (function (e, t, n) {
            let l = a.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lp(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, i] = a.useState({}),
                [s, u] = a.useState({}),
                o = a.useRef(new Set());
            a.useEffect(() => {
                for (let e of Object.values(l))
                    o.current.has(e.key) ||
                        (o.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, lg.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [e3.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e3.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: a.useMemo(
                    () =>
                        Object.fromEntries(
                            Object.entries(l).flatMap((e) => {
                                let [t, n] = e,
                                    l = s[n.key];
                                return null == l ? [] : [[t, l]];
                            }),
                        ),
                    [s, l],
                ),
                linkFor: a.useCallback(
                    (i) => {
                        let a = l[i],
                            o = null == a ? null : r[a.key],
                            c = n[i]?.[0]?.name,
                            f = d[e]?.name;
                        if (null == a || null == o || null == c || null == f) return null;
                        let m = a.caller === e,
                            h = d[a.caller],
                            g = {
                                caller: m ? f : c,
                                target: m ? c : f,
                                targetLive: o.live,
                                targetHasPreview: o.hasPreview,
                                callerHasPreview: null == h || (0, eW._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = s[a.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: d[a.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, lz.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, lz.Bw)(g, p),
                            value: p,
                            aria: (0, lz.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [a.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, v),
        [A, C] = a.useState(!1),
        [I, S] = a.useState(0),
        [N, E] = a.useState(null),
        [_, M] = a.useState(null),
        [P, R] = a.useState(null),
        [T, L] = a.useState(!1),
        $ = a.useRef(null),
        [D, O] = a.useState(null),
        q = a.useRef(null),
        F = a.useRef(0),
        G = null == r,
        U = l.questions.length,
        B = Math.min(I, U - 1),
        z = l.questions[B],
        [K, W] = a.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = a.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = lG(z),
        J = Z ? eu.intl.string(es.default.tE8qbz) : lB(z),
        ee = Z
            ? (h[z.id] ?? ry)
            : ((t = u[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lU),
        et = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = eu.intl.string(es.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : lK(t[e.id])),
                    [t, l, u],
                ),
                m = a.useCallback(
                    (e) => {
                        let t = l[e.id];
                        return null != t && !0 === u[e.id] ? { attachment: t.attachment, text: c } : void 0;
                    },
                    [c, l, u],
                ),
                h = a.useCallback(
                    (a, u) => {
                        let d = a.id,
                            m = !0 === a.multi_select,
                            h = l[d] ?? null;
                        if (u) return lW(h, f(a));
                        function g(e) {
                            return s((t) => ({ ...t, [d]: e }));
                        }
                        function p(e) {
                            return { kind: "image", attachment: e.attachment, text: c };
                        }
                        let x = t[d];
                        function v(t) {
                            (r((n) => {
                                let l = n[d];
                                return (
                                    null != l && (0, tZ.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
                                );
                            }),
                                g({ busy: null, error: null }),
                                m ? o((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: p(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(a),
                            busy: i[d]?.busy ?? null,
                            error: i[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? o((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: p(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, tZ.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !lK(e[d])) return e;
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
                                                error: { source: "upload", text: eu.intl.string(es.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, tZ.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eu.intl.string(es.default.l79PMc),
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
        })(n, u, d),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ei } = (0, lq.Q)(z.question),
        ea = er === z.question,
        eo = ea && V?.id === z.id && V.truncated;
    a.useLayoutEffect(() => {
        if (null == D || H || !ea) return;
        function e() {
            if (null == D) return;
            let e = D.scrollHeight > D.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(D), () => t.disconnect());
    }, [ea, D, z.id, H]);
    let ec = eu.intl.string(H ? eu.t.iTcuma : eu.t.dcl9MQ),
        ed = a.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = ly(t, n);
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
                                              let r = lp(e, t, [n]);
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
                                              return (0, lg.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, w, r);
            },
            [l, w, r, n],
        ),
        ef = a.useCallback(
            (e, t) => {
                F.current += 1;
                let n = F.current;
                (E({ direction: t, moves: n }),
                    M({ question: z, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    S(e));
            },
            [Y, en, el, z, ee],
        ),
        eg = a.useCallback(() => {
            let e = $.current,
                t = q.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    a.useLayoutEffect(() => {
        let e = $.current,
            t = q.current;
        if (null == e || null == t) return;
        eg();
        let n = new ResizeObserver(eg);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [eg]);
    let ep = N?.moves;
    a.useEffect(() => {
        if (null == ep) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ep]);
    let ex = a.useCallback(
            (e) => {
                let t = lj(l, e, B);
                null == t ? ed(e) : ef(t, t < B ? "back" : "forward");
            },
            [l, B, ed, ef],
        ),
        ev = a.useCallback(
            (e) => {
                if (G) return;
                let t = { ...u, [z.id]: e };
                (d(t), ex(t));
            },
            [ex, u, G, z.id],
        ),
        eb = a.useCallback(() => {
            G || 0 === B || ef(B - 1, "back");
        }, [G, B, ef]),
        ej = B > 0 && !G,
        ey = a.useCallback(
            (e) => {
                m((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? G || d((e) => ({ ...e, [z.id]: t })) : ev(t);
            },
            [G, Q, z.id, ev],
        ),
        ew = a.useCallback(() => {
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: eu.intl.string(es.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = a.useMemo(() => (Z ? lw(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eC = v[z.id] ?? rw,
        eI = k(z.id),
        eS = a.useMemo(() => {
            var e, t;
            let n;
            return null != z.input
                ? ((e = z.input),
                  (t = j[z.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: eC,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...eC.map((t) => (t.name.startsWith(lC[e]) ? t.name : `${lC[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eC, z.id, z.input]),
        eN = a.useCallback(
            (e, t) => {
                (b((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = a.useCallback(() => C(!0), []),
        e_ = a.useCallback(() => C(!1), []),
        eM = et.controlsFor(z, G),
        eP = a.useMemo(() => {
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
                        return { kind: "image", attachment: t.attachment, text: eu.intl.string(es.default.wTsP5l) };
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
                        ? lw(z, [t.optionId], Y)
                        : lw(z, [], Y, t)
            );
        }, [u, Y, z]),
        eR = a.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eS, eA ?? eP, Y),
            [Y, eA, eP, eS],
        ),
        eT = a.useCallback(() => {
            null != eR && ev(eR);
        }, [eR, ev]),
        [eL, e$] = a.useState(!1),
        [eD, eO] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => e$(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eq = a.useCallback(() => {
            null != s && (eO(!0), setTimeout(s, 150));
        }, [s]),
        eF = eR ?? (null == eS && null == eA ? (u[z.id] ?? null) : null),
        eG = a.useMemo(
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
                          return null == lj(e, r, n) && "" === ly(e, r) ? null : r;
                      })(l, u, B)
                    : null,
            [u, l, B, eF],
        ),
        eU = null != eG,
        eB = (null != eF || eU) && !G,
        ez = B === U - 1,
        eK = a.useCallback(() => {
            G || (null != eF ? ev(eF) : null != eG && (d(eG), ex(eG)));
        }, [ex, G, eF, ev, eG]),
        eH = a.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, tX.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tX.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tX.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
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
                      className: l8.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: l8.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lE.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(tJ.y, {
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
                              placeholder: eu.intl.string(lv(z) ? es.default.yLN1x6 : es.default["tOC+tn"]),
                              "aria-label": eu.intl.formatToPlainString(es.default["4JeYPB"], { question: z.question }),
                              disabled: G,
                              rows: 1,
                              className: l8.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(l8.$O, { [l8.fI]: eL && !eD, [l8.Oh]: eD }),
        role: "dialog",
        "aria-label": z.question,
        "data-conjure-clarification": l.id,
        "data-state": G ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": B,
        tabIndex: -1,
        onKeyDown: eH,
        children: [
            (0, i.jsxs)("div", {
                className: l8.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: $,
                        className: l8.wx,
                        children: [
                            (0, i.jsx)(p.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: o()(lo.TK, l8.R_, { [l8.TB]: "exit" === ei, [l8.JU]: "enter" === ei }),
                                children: er,
                            }),
                            eo || H
                                ? (0, i.jsx)("div", {
                                      className: lo.Q7,
                                      children: (0, i.jsx)(em.m, {
                                          text: ec,
                                          children: (0, i.jsx)(td.K, {
                                              icon: H ? lM.ChevronSmallUpIcon : lP.ChevronSmallDownIcon,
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
                            null == s
                                ? null
                                : (0, i.jsx)(eh.D, {
                                      className: o()(lo.gb, lo.Q7),
                                      onClick: eq,
                                      "aria-label": eu.intl.string(es.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(nL.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: l8.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, i.jsxs)("div", {
                            className: l8.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: q,
                                    className: l8.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, i.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: l8.aK,
                                                  children: J,
                                              }),
                                        (0, i.jsx)(rj, {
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
                                                                  ((n = t[z.id] ?? ry),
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
                                            ? (0, i.jsx)(ri, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eC,
                                                  disabled: G,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: lb(z) ? null : eV,
                                              })
                                            : null,
                                        null != eI ? (0, i.jsx)(lO, { link: eI, disabled: G }) : null,
                                        null != z.note
                                            ? (0, i.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: l8.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        lb(z) ? eV : null,
                                        !0 === z.upload
                                            ? (0, i.jsx)("div", {
                                                  className: l8.$0,
                                                  children: (0, i.jsx)(l_.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eu.intl.string(es.default.zxSq2q),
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
                                          rk,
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
            U > 1 || Z || Q || null != z.input || !0 === z.optional || lv(z)
                ? (0, i.jsxs)("div", {
                      className: lo.qr,
                      children: [
                          (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  U > 1
                                      ? eu.intl.formatToPlainString(es.default.yzYUjq, { index: B + 1, total: U })
                                      : null,
                          }),
                          (0, i.jsxs)("div", {
                              className: lo.zt,
                              children: [
                                  ej
                                      ? (0, i.jsx)(l_.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eu.intl.string(es.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, i.jsx)(x.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? eu.intl.string(eu.t.geKm7t)
                                          : eu.intl.string(eU ? es.default.ZcrbKz : es.default.w1nRmT),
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
    rS = n(611599);
n(205816);
var rN = n(155718),
    rE = n(886094);
function r_(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let rM = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function rP(e) {
    let t = Object.hasOwn(rM, e) ? rM[e] : e;
    return Object.hasOwn(lx.xBc, t) ? lx.xBc[t] : null;
}
function rR(e) {
    return e.type === rN.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === rN.kc.USER || e.type === rN.kc.MESSAGE
          ? ""
          : "/";
}
let rT = new rS.Vy("allowConjurePlanPermissions"),
    rL = new Map();
async function r$(e, t) {
    if (rL.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e3.Ay.getProject(e);
        if (null != n && null == n.guild_id) return;
        if (null == e3.Ay.getIntegrationStatus(e))
            try {
                await (0, tM.U1)(e);
            } catch (e) {
                rT.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e3.Ay.getProject(e),
                r = l?.guild_id == null ? null : l2.A.getGuild(l.guild_id),
                i = e3.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e4.Qq)(i)) return null;
            let a = lQ.WQ(lQ.iu(i?.approved_bot_permissions ?? "0"), lQ.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = rP(t);
                    return null == n || lQ.aI(n, lx.xBc.ADMINISTRATOR) || lQ.X8(a, n) ? e : lQ.WQ(e, n);
                }, lQ.BY);
            return lQ.aI(s, lQ.BY) ? null : (0, l4.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tM.rj)(e, l);
            } catch (e) {
                rT.warn("Could not allow the plan permissions", e);
            }
    })();
    rL.set(e, n);
    try {
        return (await n, !0);
    } finally {
        rL.get(e) === n && rL.delete(e);
    }
}
function rD(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nq.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var rO = n(890698),
    rq = n(27232),
    rF = n(505930);
let rG = [1, 2, 3, 4, 5];
n(786986);
var rU = n(693654);
function rB(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rU.zm,
        children: [
            (0, i.jsx)(p.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, rO.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rU.uf,
                children: rG.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rq.StarIcon : rF.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rU.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rU.hF,
                                    "aria-label": (0, rO.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rU.d4, { [rU.cO]: a }),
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
function rz(e) {
    let { pending: t } = e,
        n = (0, rO.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rU.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rU.X8,
                children: (0, i.jsx)(em.m, {
                    text: eu.intl.string(eu.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(td.K, {
                        "aria-label": eu.intl.string(eu.t.WAI6xu),
                        icon: nL.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(lR.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(lR.B, {
                        gap: 4,
                        className: rU.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eu.intl.string(es.default.GVLtfq),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eu.intl.string(es.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(lR.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rB,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eu.intl.string(es.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lu.f, {
                        label: eu.intl.string(es.default.d28g0o),
                        placeholder: eu.intl.string(es.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, i.jsx)(lR.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(x.$, {
                            variant: "primary",
                            size: "sm",
                            text: eu.intl.string(es.default.CYQood),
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
var rK = n(894443),
    rW = n(525530),
    rH = n(564963),
    rV = n(442331),
    rX = n(513425);
function rY(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eu.intl.string(es.default.F2yVHg) };
}
var rZ = n(512976),
    rQ = n(661095);
let rJ = new Set(),
    r0 = new Set();
function r1(e) {
    return (
        r0.add(e),
        () => {
            r0.delete(e);
        }
    );
}
function r2(e) {
    if (!rJ.has(e)) for (let t of ((rJ = new Set([...rJ, e])), r0)) t();
}
function r3() {
    return a.useSyncExternalStore(r1, () => rJ);
}
function r4(e) {
    if ("assistant" !== e.role) return null;
    let t = rY(e.projectEvent);
    return null != t ? t : (0, nq.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function r5(e) {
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
function r7(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eu.intl.string(es.default["08bsJL"]),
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
let r8 = [];
function r6(e, t, n) {
    let l = r3(),
        r = (0, c.bG)([rX.A], () => null != n && r7(n, rX.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([rX.A], () => null != n && r5(rX.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [rV.A, lm.A],
            () => {
                var n;
                let l = rV.A.getSettings(e);
                return null == t || null == l
                    ? r8
                    : ((n = (e) => lm.A.getChannel(e)?.name ?? null),
                      (0, rZ.f8)(t, l).flatMap((e) => {
                          let t = (0, rZ.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eu.intl.formatToPlainString(es.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eu.intl.string(es.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eu.intl.string(
                                                                      !0 === t
                                                                          ? es.default.nXtpn3
                                                                          : es.default["0vfaMW"],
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
                                                                              : eu.intl.string(es.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eu.intl.string(es.default.nEv677)
                                                                      : eu.intl.string(es.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eu.intl.string(es.default.Fw9G9A);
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
function r9(e, t) {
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
            let l = (0, rZ.f8)(e, t);
            return l.length > 0 && 0 === (0, rZ.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, rZ.xn)(n, t),
        needed: (0, rZ.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let ie = new Set();
function it(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, e$.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tG.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => r2(a) : void 0,
    });
}
var il = n(694264);
function ir(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => it(t, n.form), [n, t]),
        s = eu.intl.string(es.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: il.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: il.P,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eu.intl.formatToPlainString(es.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(x.$, { variant: "primary", size: "sm", text: eu.intl.string(es.default.OCzOAI), onClick: r }),
            (0, i.jsx)(em.m, {
                text: eu.intl.string(es.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(td.K, {
                    "aria-label": eu.intl.string(es.default["920tul"]),
                    icon: nL.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var ii = n(975571),
    ia = n(427123);
let is = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var iu = n(874421),
    io = n(932111),
    ic = n(940874),
    id = n(404373),
    im = n(89222);
function ih(e) {
    return "" !== im.A.getDraft(e).trim();
}
var ig = n(29080);
function ip(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nO.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nO.Lf)(r) }),
    };
}
var ix = n(62617),
    iv = n(182368);
let ib = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    ij = {
        snail: () => es.default.ABeVsS,
        goat: () => es.default.dhXay8,
        frog: () => es.default.SHeweG,
        bunny: () => es.default.FytFE1,
        cat: () => es.default["5c+sHs"],
        caterpillar: () => es.default["/FYcne"],
        butterfly: () => es.default["Ib/AxK"],
        dog: () => es.default.zDjBR1,
        spider: () => es.default["6sxyrN"],
        bee: () => es.default.cVtefg,
        bot: () => es.default.MjCw0v,
    },
    iy = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, ix.Z)(),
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
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ix.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, ix.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: iv.u, tint: "var(--illo-purple-40)" },
    };
function iw(e) {
    return { ...iy[e], name: eu.intl.string(ij[e]()) };
}
function ik(e) {
    return ib.includes(e) ? iw(e) : void 0;
}
function iA(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % ib.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, ib[(t + n) % ib.length]);
            }),
            l
        );
    })(e))
        t.set(n, iw(l));
    return t;
}
var iC = n(615839);
function iI(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eu.intl.string(es.default.KcFvbo);
}
var iS = n(60160),
    iN = n(101147);
function iE(e) {
    let t = (0, nO.SY)(e.steps);
    return null != t ? (0, nO.WQ)(t) : iI(e.task);
}
function i_(e) {
    let t = iA(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? ik(e.task.helperMark) : void 0,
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
                      line: iE(e),
                  },
              ];
    });
}
function iM(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nO.SY)(n.steps),
        d = o
            ? iE(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(iI(e));
                  switch (e.status) {
                      case "failed":
                          return eu.intl.formatToPlainString(es.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eu.intl.formatToPlainString(es.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eu.intl.formatToPlainString(es.default["++9woZ"], {
                                  task: t,
                                  duration: (0, iC.MB)(e.durationMs),
                              });
                          return eu.intl.formatToPlainString(es.default.nmI9Uh, { task: t });
                      default:
                          return eu.intl.formatToPlainString(es.default.nmI9Uh, { task: t });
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
                                    className: n7.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(iN.A, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, i.jsx)(
                                  "div",
                                  {
                                      className: n7.iq,
                                      children: (0, i.jsx)(iS.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nB.A, {
        glyph: (0, i.jsx)(nK.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: iI(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: n7.nC,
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
var iP = n(998445),
    iR = n(643210),
    iT = n(648127),
    iL = n(372795),
    i$ = n(163897);
let iD = "conjure-browser-viewer";
function iO(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [iR.A],
            () =>
                n.flatMap((e) => {
                    let n = iR.A.getTab(t, e);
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
        className: i$.kR,
        "aria-label": eu.intl.string(es.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(iq, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iq(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [s, u] = (function () {
            let [e, t] = a.useState(null),
                [n, l] = a.useState(!1);
            return (
                a.useEffect(() => {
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
        c = (0, e$.Ry)(iD),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iT.i)(l.session);
    return (0, i.jsxs)(eh.D, {
        innerRef: s,
        className: o()(i$.Nr, h && i$.Xj),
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
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iD },
                )
            );
        },
        "aria-label": eu.intl.formatToPlainString(es.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: i$.Gt,
                children: [
                    (0, i.jsx)(iL.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: i$.Ji,
                        "aria-label": eu.intl.formatToPlainString(es.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: i$.qf,
                              children: (0, i.jsx)(iP.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: i$.HS,
                              children: (0, i.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eu.intl.string(es.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: i$.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(i$.W9, h && i$.oM) }),
                    (0, i.jsx)(p.E, {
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
var iF = n(268409);
let iG = new WeakMap(),
    iU = new WeakMap();
function iB(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        s = a.useMemo(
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
        u = (0, c.yK)(
            [rX.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iG.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iU.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iU.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iG.set(e, n), n);
                })(rX.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iF.h, children: (0, i.jsx)(iO, { projectId: t, sessionIds: u }) });
}
var iz = n(765178),
    iK = n(413334);
function iW(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: s,
            actions: u,
            ownerOnly: o,
            error: d,
        } = (function (e, t, n, l) {
            let r = (0, c.bG)(
                    [e3.Ay],
                    () => {
                        let t = e3.Ay.getProject(e);
                        return null != t && (0, e3.PV)(t);
                    },
                    [e],
                ),
                i = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(e)?.owner_user_id, [e]),
                s = (0, c.bG)(
                    [rX.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eu.intl.string(es.default.Mt9ElY),
                                i = eu.intl.string(es.default.peWVwI),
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
                        })(rX.A.getMessages(e), t, i),
                    [e, t, i],
                ),
                [u, o] = a.useState(null),
                d = s ?? u,
                f = a.useRef(!1),
                [m, h] = a.useState(!1),
                [g, p] = a.useState(null),
                x = n && null == d,
                v = a.useCallback(async () => {
                    if (null != l && !f.current) {
                        ((f.current = !0), h(!0), p(null));
                        try {
                            await (0, tM.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = eu.intl.string(es.default["xSbZZ/"]);
                            (p(e), iz.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            iz.O.announce(eu.intl.string(es.default["3uwqln"]), "polite"),
                            l(eu.intl.string(es.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = a.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        iz.O.announce(eu.intl.string(es.default["7xEld5"]), "polite"),
                        l(eu.intl.string(es.default.peWVwI)));
                }, [l]);
            return {
                answer: d,
                actions: x && r && null != l ? { allow: v, decline: b, pending: m } : null,
                ownerOnly: x && !r,
                error: x ? g : null,
            };
        })(t, n, l, r),
        f = a.useRef(null),
        m = a.useRef(!1);
    a.useEffect(() => {
        null != s && m.current && f.current?.focus();
    }, [s]);
    let h = null;
    return (
        "allowed" === s
            ? (h = eu.intl.string(es.default["3uwqln"]))
            : "declined" === s
              ? (h = eu.intl.string(es.default["7xEld5"]))
              : o && (h = eu.intl.string(es.default.h9mXYY)),
        (0, i.jsx)(nX, {
            title: eu.intl.string(es.default["6dsBR+"]),
            children: (0, i.jsx)("div", {
                className: iK.r,
                children: (0, i.jsxs)(lR.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, i.jsx)(p.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, i.jsx)(p.E, { variant: "body-sm/normal", children: eu.intl.string(es.default.VKVKOD) }),
                        (0, i.jsx)(p.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eu.intl.string(es.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, i.jsxs)(lR.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, i.jsx)(x.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eu.intl.string(es.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, i.jsx)(x.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: eu.intl.string(es.default["2z/MBc"]),
                                          disabled: u.pending,
                                          onClick: () => {
                                              ((m.current = !0), u.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != d
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: d,
                              })
                            : null,
                        null != h
                            ? (0, i.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, i.jsx)(p.E, {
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
var iH = n(469393);
function iV(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eD.lG)(t.authored_at);
    return (0, i.jsx)(nX, {
        title: eu.intl.string(es.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: iH.r,
            children: [
                (0, i.jsxs)("div", {
                    className: iH.z,
                    children: [
                        (0, i.jsx)(p.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, i.jsx)(x.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eu.intl.string(es.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var iX = n(288610),
    iY = n(493490),
    iZ = n(17742);
let iQ = [];
function iJ(e) {
    let t = (0, c.bG)([iY.A], () => (null != e ? iY.A.getCaptures(e) : iQ)),
        n = (0, c.bG)([iY.A], () => (null != e ? iY.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iZ._F)(e, n);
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
var i0 = n(714917),
    i1 = n(463660),
    i2 = n(970211);
function i3(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([i0.A], () => (null != e ? i0.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, i] = a.useState(null),
                [s, u] = a.useState(null),
                [o, d] = a.useState(!1);
            (a.useEffect(() => {
                if (null != n) return;
                let e = setTimeout(() => d(!0), 2e3);
                return () => clearTimeout(e);
            }, [n]),
                a.useEffect(() => {
                    if (null == e || null == l) return;
                    let n = !1;
                    return (
                        !(async function (e, l) {
                            let r;
                            try {
                                r = await (0, i1.Mg)(e, l);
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
                m = null == l || (null != f && f === s) ? t : f,
                h = a.useCallback(() => {
                    m === f && u(f);
                }, [m, f]);
            return { src: null == e || null != n || o ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        u = iJ(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: i2.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(i2.LO, { [i2.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function i4(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let i5 = ["command", "user_command", "message_command", "message"],
    i7 = new Set([rN.kc.CHAT, rN.kc.USER, rN.kc.MESSAGE]);
function i8(e) {
    return e.type ?? rN.kc.CHAT;
}
function i6(e) {
    return i7.has(i8(e));
}
function i9(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function ae(e, t) {
    let n = i5.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !i9(e)), ...n.filter(i9)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || i9(r) || l.push(r);
    }
    return i5.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function at(e, t, n) {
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
    let s = e.commands.filter(i6).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (i8(e)) {
                    case rN.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case rN.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(i9),
        o = i.length > 0 ? ae([...i, ...u], !0) : ae("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var an = n(377941),
    al = n.n(an);
let ar = {
        [eW.q7.APP_CHANNEL]: es.default["3/aHX6"],
        [eW.q7.VOICE_CHANNEL]: es.default["3/aHX6"],
        [eW.q7.ACTIVITY]: es.default["3/aHX6"],
        [eW.q7.OVERLAY]: es.default["rPpf5/"],
        [eW.q7.PROFILE_WIDGET]: null,
        [eW.q7.AUTOMOD]: null,
        [eW.q7.BOT]: null,
        [eW.q7.APPLICATION_COMMANDS]: null,
    },
    ai = [eW.q7.ACTIVITY, eW.q7.APP_CHANNEL, eW.q7.VOICE_CHANNEL, eW.q7.OVERLAY];
function aa(e) {
    return ai.find((t) => i4(e, t)) ?? null;
}
let as = 1920 / 1018;
function au(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let ao = au(24, 1018),
    ac = au(24, 1920);
function ad(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var af = n(90947),
    am = (((l = {}).IMAGE = "image"), l),
    ah = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    ag = n(773669);
let ap = [],
    ax = {},
    av = {};
function ab(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function aj(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: am.IMAGE,
        visibility: ah.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var ay = n(127258),
    aw = n(803306),
    ak = n(587895),
    aA = n(432005),
    aC = n(963852),
    aI = n(95701),
    aS = n(619019);
let aN = new aI.nA({ id: "1337", guild_id: "1337", type: lx.rbe.GUILD_TEXT, name: "preview" });
function aE(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([j.default], () => j.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, aw.nj)(new aS.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let a_ = /^@\S+/;
var aM = n(775602);
let aP = [es.default["3eTjcV"], es.default.l3j5nS];
var aR = n(486020),
    aT = n(46054),
    aL = n(200700);
let a$ = {
        alert: { label: () => eu.intl.string(es.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eu.intl.string(es.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eu.intl.string(es.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eu.intl.string(es.default.RGzFNK), blockedStyle: !1 },
    },
    aD = {
        blocked: { label: () => eu.intl.string(es.default.YdnZ8q), tone: "red" },
        alert: { label: () => eu.intl.string(es.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eu.intl.string(es.default.RGzFNK), tone: "green" },
    },
    aO = ["blocked", "alert", "allowed"],
    aq = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aF(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eu.intl.formatToPlainString(eu.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aL.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? eu.intl.formatToPlainString(eu.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? eu.intl.formatToPlainString(eu.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? eu.intl.formatToPlainString(eu.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? eu.intl.formatToPlainString(eu.t.opVZ9q, { mins: n / 60 })
                                      : eu.intl.formatToPlainString(eu.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var aG = n(984097),
    aU = n(13673);
let aB = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function az(e) {
    let { example: t } = e,
        n = aF(t);
    return null == n
        ? null
        : (0, i.jsx)(p.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let aK = ["glazedgamer", "sprinkles", "donutking"];
function aW(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = a$[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(aG.nM, { [o()(aG.HV, aU.DX)]: s }),
        children: [
            (0, i.jsx)(nW.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: aG.my,
                children: (0, i.jsx)(eg.eu, {
                    src: (0, aR.AE)(void 0, void 0),
                    size: ef._3.SIZE_24,
                    "aria-label": eu.intl.string(es.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: aG.fw,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aT.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(az, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aH(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = aD[t.section],
        s = new Set(t.examples.map(aF)),
        u = 1 === s.size ? t.examples.map(aF)[0] : null;
    return (0, i.jsxs)("div", {
        className: aG.UO,
        children: [
            (0, i.jsxs)("div", {
                className: aG.RZ,
                children: [
                    (0, i.jsx)(p.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aB[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: aG.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, i.jsx)(p.E, {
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
                className: aG.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(aW, { example: e, username: aK[(n + t) % aK.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aV(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aO
                .map((e) => ({ section: e, examples: t.filter((t) => aq[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: aG.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: aG.hk,
                      children: (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, i.jsx)(
                    aH,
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
var aX = n(276293),
    aY = n(460905),
    aZ = n(110384),
    aQ = n(365199),
    aJ = n(633018),
    a0 = n(763754),
    a1 = n(267508),
    a2 = n(194085),
    a3 = n(20851),
    a4 = n(692508),
    a5 = n(798819);
function a7(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(a5.item, a5.labelContainer, a5.colorDefault, {
            [a5.focused]: !0 === t.highlighted,
            [a5.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: a5.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: a5.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(a5.label, a4.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: a5.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: a5.icon }),
                  })
                : null,
        ],
    });
}
function a8(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, a4.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: eu.intl.string(eu.t["5IEsGx"]), icon: aZ.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eu.intl.string(eu.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(a5.menu, a4.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: a5.scroller,
            children: [
                (0, i.jsx)(a7, { item: s }),
                (0, i.jsx)("div", { className: a5.separator }),
                (0, i.jsx)(a7, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function a6() {}
function a9(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        d,
        f,
        m,
        h,
        g,
        { projectId: x, exchanges: v } = e,
        {
            items: b,
            botIcon: y,
            appIconSrc: w,
        } = ((t = (0, c.bG)([j.default], () => j.default.getCurrentUser())),
        (n = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(x))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([ak.A], () => ak.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? eu.intl.string(es.default.JEYq8M)),
        (u = (0, c.bG)([j.default], () => (null != l ? j.default.getUser(l) : void 0), [l])),
        (f = aE("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = aE("31338", eu.intl.string(es.default["9iAOsw"]), { discriminator: "0003" })),
        (g = aE("31339", (0, ev.mG)(t) ?? "", { enabled: null != t })),
        {
            items: a.useMemo(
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
                                      a = (0, aA.rh)({
                                          ...(0, aC.Ay)({
                                              channelId: aN.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lx.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: lx.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: ay.G.APPLICATION_COMMAND,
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
                                              messageType: lx.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lx.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(a_, `<@${a.id}>`)), s),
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
                                  targetMessage: eu.intl.string(es.default["y+QYes"]),
                                  memberMessage: eu.intl.string(es.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = aN.name;
    return (0, i.jsxs)("div", {
        className: a4.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: a4.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aX.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(a4.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? a4.Rz : void 0,
                            children: [
                                (0, i.jsx)(a3.A, {
                                    message: n,
                                    channel: aN,
                                    author: (0, a0.FT)(n.author, aN),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (y ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(a1.A, { message: n, channel: aN }) : void 0,
                                    usernameClassName: r?.target === "user" ? a4.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: a4.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(a2.Ay, {
                                              children: [
                                                  (0, i.jsx)(a2.qv, {
                                                      label: eu.intl.string(eu.t.lfIHs4),
                                                      icon: aY.ReactionIcon,
                                                      onClick: a6,
                                                  }),
                                                  (0, i.jsx)(a2.qv, {
                                                      label: eu.intl.string(eu.t["5IEsGx"]),
                                                      icon: aZ.ArrowAngleLeftUpIcon,
                                                      onClick: a6,
                                                  }),
                                                  (0, i.jsx)(a2.qv, {
                                                      label: eu.intl.string(eu.t["UKOtz+"]),
                                                      icon: aQ.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: a6,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? a4.ET : a4.je,
                                          inert: !0,
                                          children: (0, i.jsx)(a8, {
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
                className: a4.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aJ.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: eu.intl.formatToPlainString(eu.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var se = n(332173);
function st(e) {
    let { name: t } = e;
    return (0, i.jsxs)(se.A, { children: ["/", t] });
}
function sn(e) {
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
            a.useMemo(
                () =>
                    (function (e) {
                        if (0 === e.length) return null;
                        let t = [...e].sort((e, t) => t.length - e.length).map(al());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(st, { name: e.name }, e.start) : e.text));
}
n(827669);
var sl = n(757789),
    sr = n(26137),
    si = n(231483),
    sa = n(558393);
let ss = { frame: es.default.Z2bt4u, bot: es.default.EbvC13, commands: es.default.EbvC13, automod: es.default.tiMvei },
    su = {
        user_widget: { server: es.default.VlI3et, personal: es.default.njJ4YL },
        overlay_widget: { server: es.default.nUcjJ1, personal: es.default.RDpKqP },
    };
function so(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sc = n(573634);
let sd = {
    frame: tx.GameControllerIcon,
    overlay_widget: sl.WindowTopIcon,
    user_widget: sr.UserCircleIcon,
    bot: tv.RobotIcon,
    commands: tv.RobotIcon,
    automod: si.ShieldIcon,
};
function sf(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(sc.e7, l),
        children: [(0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sm(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: sc.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: sc.jw,
                    children: (0, i.jsx)(p.E, {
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
function sh(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: sc.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(sc.Vo, sc.G),
                children: (0, i.jsx)(tm.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: sc.aV,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sg(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: sc.wZ,
        children: t.map((e, t) => {
            let n = rR(e),
                l = e.description?.trim() ?? "";
            return (0, i.jsx)(
                "li",
                {
                    children: (0, i.jsxs)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, i.jsx)(st, { name: e.name })
                                : (0, i.jsx)(se.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sp(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: sc.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: sc.Aw,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(sn, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sx(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = so(t) ? tm.AppsIcon : sd[t.kind],
        o = (function (e, t) {
            if (so(e)) return eu.intl.string(es.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = su[e.kind];
                return eu.intl.string(t ? n.server : n.personal);
            }
            return eu.intl.string(ss[e.kind]);
        })(t, n),
        c = n && t.kind in su ? eu.intl.string(es.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: sc.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: sc.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: sc.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(p.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: sc.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(sn, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sp, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: sc.PG, children: a }) : null,
        ],
    });
}
function sv(e) {
    var t;
    let n,
        l,
        r,
        { appName: s, inServer: u, guild: o, intro: c, proposal: d, renderPreview: f, commandNames: m } = e,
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
                                let n = t.map(al()).join("|");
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
    return (0, i.jsxs)("div", {
        className: sc.aN,
        children: [
            (0, i.jsxs)("div", {
                className: sc.Lv,
                children: [(0, i.jsx)(g.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: sc.yF, role: "separator" }),
                            (0, i.jsx)(sx, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? sa.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: es.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = rP(e)) ? (0, rE.A)(t, r) : r_(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: es.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: r_,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eu.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, i.jsx)(
                                                      sf,
                                                      { caption: n, children: (0, i.jsx)(sm, { labels: l }) },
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
                                                        let n = eu.intl.string(es.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eW.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: e0(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eW.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eW.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                sf,
                                                                {
                                                                    className: sc.Iw,
                                                                    caption: eu.intl.formatToPlainString(
                                                                        es.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: sc.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sh,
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
                                                            ? [eu.intl.string(es.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eu.intl.string(es.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, i.jsx)(
                                                                    sf,
                                                                    {
                                                                        caption: eu.intl.string(es.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sm, { labels: r }),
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
                                                              sf,
                                                              {
                                                                  caption: eu.intl.string(eu.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sg, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...a,
                                            ];
                                        default:
                                            return a;
                                    }
                                })(d, t, t.id === p, o),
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
var sb = n(633075),
    sj = n(591410),
    sy = n(27399);
function sw(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        r = a.useMemo(() => new sb.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sy.H,
              children: (0, i.jsx)(sj.A, {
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
var sk = n(443863);
function sA(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: au(a.width * t, 1920), height: au(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(i3, { projectId: n }),
            (0, i.jsx)("div", {
                className: sk.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": ao,
                    "--custom-conjure-plan-overlay-widget-end": ac,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sk.M7, onError: s }),
            }),
        ],
    });
}
function sC(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, tZ.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rd.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rm.B)(e, t[l].id) })),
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
function sS(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: s } = e,
        u = a.useRef(null);
    return (
        a.useEffect(() => {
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
                        t || s(e));
                })(e),
                () => {
                    ((t = !0), n.forEach((e) => URL.revokeObjectURL(e)));
                }
            );
        }, [s]),
        (0, i.jsx)("div", {
            ref: u,
            className: o()(sk.nj, sk.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(as) },
            children: (0, i.jsx)(sA, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sN(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rf._)(t, r);
    return s
        ? null
        : (0, i.jsx)(eh.D, {
              className: sk.xX,
              onClick: () => sC(t, [{ id: r, alt: l }], 0),
              "aria-label": eu.intl.string(es.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sk.sN, onError: u }),
          });
}
function sE(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rf._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: x,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([aM.Ay], () => aM.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aP.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: aP.map((e) => eu.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = eu.intl.string(es.default.mjryK4),
        y = eu.intl.string(es.default["rPpf5/"]),
        { generateImage: w } = (0, iX.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sS, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sk.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(eh.D, {
                      className: o()(sk.xX, sk.nj, { [sk.qQ]: 0 === x }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(as) },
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
                                  t = await (0, tZ.PK)(n, l);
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
                              (0, rd.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rm.B)(n, l) },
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
                              startingIndex: x,
                              captureScene: null == s ? null : w,
                          }),
                      "aria-label": eu.intl.string(es.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === x
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sk.Ac, onError: d })
                                : (0, i.jsx)(sA, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sk._4,
                      role: "group",
                      "aria-label": eu.intl.string(es.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              eh.D,
                              {
                                  className: o()(sk.c, { [sk.Cw]: x === t }),
                                  "aria-pressed": x === t,
                                  onClick: () => b(t),
                                  children: (0, i.jsx)(p.E, {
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
function s_(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rf._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(eh.D, {
                  className: sk.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sk.rA, onError: u }),
              }),
          });
}
function sM(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eu.intl.formatToPlainString(es.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sk.Op,
              children: (0, i.jsxs)("div", {
                  className: sk.uW,
                  children: [
                      (0, i.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eu.intl.string(es.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sk.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(s_, { projectId: t, id: r, alt: a, onOpen: () => sC(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sP(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        m,
        h,
        { projectId: g, proposal: v, version: b, onApprove: j } = e,
        [y, w] = a.useState(!1),
        k = a.useRef(!1),
        A = a.useRef(!1),
        C = a.useRef(!0);
    a.useEffect(
        () => (
            (C.current = !0),
            () => {
                C.current = !1;
            }
        ),
        [],
    );
    let I = null != j;
    (a.useEffect(() => {
        I || ((A.current = !1), (k.current = !1), w(!1));
    }, [I]),
        a.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [g, v]));
    let { botExchanges: S } =
            ((n = i4(v, eW.q7.APPLICATION_COMMANDS)),
            (l =
                i4(v, eW.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(i6)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : at(v, l, {
                              message: eu.intl.string(es.default.J7qggf),
                              reply: eu.intl.string(es.default.nqYtiy),
                              event: eu.intl.string(es.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = av } = t,
                r = (0, c.bG)([ag.default], () => ag.default.locale),
                i = (0, c.bG)([e3.Ay], () => {
                    let t = e3.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(ax);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, tZ.PK)(e, l.id).then(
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
                u = a.useMemo(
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
                                                          ...ab(n),
                                                          ...(null != n.fallback ? { fallback: ab(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = af.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[e8.m.WIDGET_TOP] || null == a[e8.m.WIDGET_BOTTOM]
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
                                                                    type: af.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: af.oG.NUMBER, value: i })
                                                                : (r[e] = { type: af.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(aj),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: ap,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return a.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(g, v),
        E = b?.superseded === !0,
        _ = a.useRef({ projectId: g, proposal: v, superseded: E, onApprove: j });
    _.current = { projectId: g, proposal: v, superseded: E, onApprove: j };
    let M = v.what_changed?.trim() ?? "",
        P =
            ((t = v.commands),
            a.useMemo(
                () =>
                    t
                        .filter((e) => "/" === rR(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((u =
                null == (s = aa(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = v.design_image) && o.id !== ad(v)?.id ? o : null),
            (f = ad(v)),
            (m =
                v.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? u),
            (h =
                v.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? u),
            {
                ui: null != d && null != m ? { experienceId: m, design: d } : null,
                overlay:
                    null != f && null != h ? { experienceId: h, design: f, size: eV(v.overlay_widget ?? null) } : null,
            }),
        T = a.useMemo(
            () =>
                v.commands.some(i6)
                    ? at({ ...v, bot: void 0 }, "commands", {
                          message: eu.intl.string(es.default.J7qggf),
                          reply: eu.intl.string(es.default.nqYtiy),
                          event: eu.intl.string(es.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        L = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(g)?.name, [g]),
        $ = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(g)?.install_scope === "guild", [g]),
        D = (0, c.bG)(
            [e3.Ay, l2.A],
            () => {
                let e = e3.Ay.getProject(g)?.guild_id;
                return null != e ? (l2.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        O =
            E && null != b
                ? eu.intl.formatToPlainString(es.default.YZ3qJs, { version: b.version })
                : eu.intl.string(es.default["3b6e7o"]),
        q = E ? (0, i.jsx)(nZ, { children: eu.intl.string(es.default.hF2c41) }) : null;
    return (0, i.jsxs)(nQ, {
        title: O,
        meta: q,
        superseded: E,
        bodyClassName: sk.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sk.Qs,
                children: (0, i.jsx)(sv, {
                    appName: L ?? v.experiences?.[0]?.name ?? "",
                    inServer: $,
                    guild: D,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(sn, { text: v.summary, commandNames: P }),
                            }),
                            (0, i.jsx)(sM, { projectId: g, proposal: v }),
                            "" !== M
                                ? (0, i.jsxs)("section", {
                                      className: sk.uW,
                                      children: [
                                          (0, i.jsx)(p.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eu.intl.string(es.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(p.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(sn, { text: M, commandNames: P }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    proposal: v,
                    renderPreview: function (e) {
                        switch (e.kind) {
                            case "frame":
                            case "overlay_widget": {
                                let t,
                                    n =
                                        e.id === R.ui?.experienceId
                                            ? (0, i.jsx)(sN, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: eu.intl.string(
                                                      null == (t = aa(v)) ? es.default["3/aHX6"] : ar[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, i.jsx)(sE, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, i.jsx)(sw, { ...N }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, i.jsx)(aV, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || i9(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, i.jsx)(a9, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == j || E
                ? null
                : (0, i.jsxs)("div", {
                      className: sk.qr,
                      children: [
                          (0, i.jsx)(x.$, {
                              variant: "primary",
                              size: "sm",
                              text: eu.intl.string(es.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await r$(g, v),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !C.current ||
                                              t.projectId !== g ||
                                              t.proposal !== v ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === g &&
                                              e.proposal === v &&
                                              ((k.current = !1), C.current && !A.current && w(!1));
                                      }
                                  }
                              },
                          }),
                          (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: eu.intl.string(es.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function sR(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sT(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sR(t, e.status);
}
let sL = new WeakMap();
var s$ = n(752605);
function sD(e) {
    let { projectId: t, publish: n } = e,
        l = (0, s$.A)(t, n);
    return (0, i.jsx)(x.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sO(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e5.Ay)(t);
    return null != l && sT(l, n)
        ? (0, i.jsxs)(lR.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, i.jsx)(sD, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, i.jsx)(p.E, {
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
var sq = n(303345),
    sF = n(416473),
    sG = n(289830);
function sU(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [e3.Ay],
                    () => {
                        let t = e3.Ay.getProject(e);
                        return null != t && (0, e3.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sF.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sq.A ? e.message : eu.intl.string(es.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? eu.intl.formatToPlainString(es.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eu.intl.formatToPlainString(es.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eu.intl.formatToPlainString(es.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eu.intl.formatToPlainString(es.default["q4AgE/"], { count: t / 60 })
                          : eu.intl.formatToPlainString(es.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(nX, {
        title: eu.intl.string(es.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sG.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sG.z,
                    children: [
                        (0, i.jsx)(p.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, i.jsx)(p.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eu.intl.string(es.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eu.intl.string(es.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, i.jsx)(x.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eu.intl.string(es.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var sB = n(478016),
    sz = n(989271);
function sK(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(eh.D, {
        className: o()(sz.nM, { [sz.f1]: s, [sz.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": eu.intl.formatToPlainString(es.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sz.jo,
                children: [
                    n
                        ? (0, i.jsx)(sB.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sz.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(p.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sz.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function sW(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(nX, {
        title: eu.intl.string(es.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                sK,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var sH = n(313537),
    sV = n(125372);
let sX = {
        add_to_server: es.default["7SD3ul"],
        remove_from_server: es.default.ErhKil,
        change_server: es.default["1E5/ay"],
    },
    sY = {
        add_to_server: es.default["Wy+mGW"],
        remove_from_server: es.default.vUWHZe,
        change_server: es.default.MfnSEe,
    };
var sZ = n(404938),
    sQ = n(733791),
    sJ = n(680032),
    s0 = n(624048),
    s1 = n(947275),
    s2 = n(127062),
    s3 = n(280645),
    s4 = n(177953),
    s5 = n(950305),
    s7 = n(152367),
    s8 = n(664121),
    s6 = n(32924);
let s9 = {
    bots: tv.RobotIcon,
    channels: tm.AppsIcon,
    test_app: s2.BeakerIcon,
    profile_widget: s3.IdCardIcon,
    overlay: tx.GameControllerIcon,
    automod: si.ShieldIcon,
    collaboration: s4.GroupIcon,
    only_you: s5.UserIcon,
    location: s7.MagicWandIcon,
    server: s8.ServerIcon,
    settings: f.SettingsIcon,
};
function ue(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(lR.B, {
        gap: 8,
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eu.intl.string(es.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: s6.aP,
                children: t.map((e) => {
                    let t = s9[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: s6.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: s6.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function ut(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tM.GO)(e.id), [e.id]);
            let i = (0, sQ.Bs)(e.id),
                s = (0, c.bG)(
                    [e3.Ay, tD.A],
                    () => {
                        let t = tD.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e3.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
                                (e.preview_supported_surfaces?.length ?? 0) > 0 ||
                                (e.supported_surfaces?.length ?? 0) > 0)
                        );
                    },
                    [e.id, e.preview_supported_surfaces, e.supported_surfaces],
                ),
                [u, o] = a.useState(null),
                d = null == u ? i : u.target,
                f = null == u ? s : u.hasPreviewBuild,
                m = null != d || f,
                h = d?.appName ?? e.name,
                g = a.useMemo(() => (0, sJ.wJ)(e, d, f), [e, d, f]),
                p = a.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: s }), (0, s0.u6)(e.id));
                    try {
                        await (0, tM.kY)(e.id);
                    } catch {
                        return ((0, s0.MX)(e.id), r(eu.intl.string(es.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, s1.Ay)(e, "removed"));
                    let t = e3.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eu.intl.formatToPlainString(t ? es.default.tOu7uv : es.default.TWYUzf, { app: h });
                }, [h, s, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == d ? null : (0, sQ.Mi)(d),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, i.jsx)(sZ.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eu.intl.formatToPlainString(es.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: eu.intl.string(eu.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eu.intl.string(es.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, e$.s7)(),
                        (0, eF.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(lR.B, {
            gap: 12,
            children: [
                (0, i.jsx)(ue, { rows: u }),
                null != f ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var un = n(691885);
function ul(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, sV.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        g = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lH.Ay, { guild: e, size: lH.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(sZ.a, {
        transitionState: n,
        onClose: l,
        title: eu.intl.formatToPlainString(u ? es.default.M4jq44 : es.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: eu.intl.string(eu.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eu.intl.string(u ? es.default.MHSKBb : es.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, e$.s7)(),
                        (0, eF.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(lR.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(un.l, {
                          label: eu.intl.string(es.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, i.jsx)(ue, { rows: f }) : null,
            ],
        }),
    });
}
function ur(e) {
    var t;
    let n,
        l,
        r,
        a,
        s,
        u,
        o,
        d,
        f,
        m,
        h,
        g,
        v,
        { projectId: b, change: j, current: y, onReply: w } = e,
        {
            project: k,
            action: A,
            latest: C,
            done: I,
            note: S,
        } = ((n = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(b), [b])),
        (l = (0, sH.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (a = (0, c.bG)([l2.A], () => l2.A.getGuild(t)?.name, [t]) ?? eu.intl.string(es.default["6bhivN"])),
        (s = (0, sV.Y3)(b).length > 0),
        (u = (0, c.bG)(
            [rX.A],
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
                })(rX.A.getMessages(b), j),
            [b, j],
        )),
        (o =
            (0, c.bG)(
                [rX.A],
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
                    })(rX.A.getMessages(b), j, l),
                [b, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (d = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && d && !o),
        (m = null != n && (0, e3.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (g = f && m ? { kind: j.action, label: eu.intl.string(sX[j.action]), disabled: h && !s } : null),
        (v = null),
        f && !m
            ? (v = eu.intl.string(es.default.Kt9exT))
            : g?.disabled === !0 && (v = eu.intl.string(es.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: u,
            done: o ? eu.intl.formatToPlainString(sY[j.action], { server: a }) : null,
            note: v,
        }),
        N = j.keep_label,
        E = y || C,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        P = I ?? (E ? S : null);
    return null != P || _
        ? (0, i.jsxs)(lR.B, {
              gap: 8,
              children: [
                  _
                      ? (0, i.jsxs)(lR.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(x.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, e$.qf)((t) => (0, i.jsx)(ut, { ...t, ...e })))
                                                : ((t = { projectId: b }),
                                                  (0, e$.qf)((e) => (0, i.jsx)(ul, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, i.jsx)(x.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var ui = n(431527),
    ua = n(530557),
    us = n(628284),
    uu = n(290713),
    uo = n(383668),
    uc = n(782973),
    ud = n(971824),
    uf = n(162052),
    um = n(114339);
function uh(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([rV.A], () => rV.A.getSettings(e), [e]),
                i = r6(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: eu.intl.string(es.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eu.intl.formatToPlainString(es.default["Z+FC3j"], {
                                              label: e,
                                              value: eu.intl.string(es.default["w0Pnu+"]),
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
                                  body: eu.intl.string(es.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = r9(s.ask, r),
                o = (0, rH.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && r2(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === uc.B;
            return {
                state: u,
                copy: {
                    title: eu.intl.string(es.default["jZjP+I"]),
                    open: eu.intl.string(es.default.d49riY),
                    saved: eu.intl.string(es.default.AxBLLy),
                    superseded: eu.intl.string(es.default["+uXDk+"]),
                },
                awaiting: s.awaiting,
                note: h ?? (g ? null : s.body),
                tags: s.tags,
                summary: s.summary,
                editForm: { kind: "settings", request: { keys: m } },
                entering: o && "open" !== u.status && "pending" !== u.status,
                transitionId: s.transitionId,
                markSaved: f,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: s, form: u } = l.state,
        { copy: d } = l,
        f = o()(um.Nr, uf.XR, { [ud.O]: l.awaiting }),
        m = o()(f, { [um.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, i.jsx)(ui.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: ua.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, i.jsx)(
            "article",
            {
                className: m,
                children: (0, i.jsx)(p.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: d.superseded,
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
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        tag: "span",
                        children: d.title,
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
                        className: um.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: um.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(us.CircleCheckIcon, {
                                    size: "xs",
                                    color: nl.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: um.o1,
                        children: (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eu.intl.string(eu.t.bt75uw),
                            onClick: () => it(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let g = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, i.jsx)(uo.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === s
        ? (0, i.jsxs)("article", {
              className: f,
              children: [
                  g,
                  (0, i.jsx)("div", {
                      className: um.o1,
                      children: (0, i.jsx)(x.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => it(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(uu.A, {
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
                              ? (0, i.jsx)(p.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, i.jsx)("div", {
                              className: um.o1,
                              children: (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: eu.intl.string(es.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var ug = n(919790),
    up = n(908492),
    ux = n(165648);
function uv(e) {
    let {
            projectId: t,
            steps: n,
            active: l = !1,
            turnActive: r = l,
            checklistSuperseded: s = !1,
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
        x = a.useMemo(() => (0, nO.Jf)(n, l), [n, l]),
        v = a.useMemo(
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
            className: n7.pj,
            "data-live": !1,
            children: (0, i.jsx)(nB.A, {
                glyph: (0, i.jsx)(ig.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eu.intl.string(es.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nO.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = iA(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = i_(w);
    return (0, i.jsxs)("ol", {
        className: n7.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nG.Ay, {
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
                let l = null != e.task.helperMark ? ik(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          iM,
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
            (0, i.jsx)(iB, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: n7.YO,
                      children: (0, i.jsx)(n4, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function ub(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: s,
            ideas: u,
            attachments: d,
            secretRequest: f,
            secretRequestId: m,
            secretRequestAwaiting: h,
            secretRequestStatus: g = "open",
            settingsRequest: x,
            settingsAskId: v,
            publishCta: b,
            onPickIdea: j,
            pickedIdeaIds: y,
            onApprovePlan: w,
            sideReply: k = !1,
            sideReplyAcknowledges: A,
            hoistedProse: C = !1,
            hoistedAttachmentsHost: I,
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
        $ = a.useMemo(
            () => ip({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: D, lastStreamedMessage: O, showsClosingMessage: q, closingContent: F } = $,
        G = (0, c.bG)([rV.A], () => null != rV.A.getSettings(t), [t]),
        U = (C ? I : void 0) ?? $.attachmentsHost,
        B = q && !C,
        z = null == d ? null : (0, i.jsx)(ug.A, { projectId: t, attachments: d }),
        K = null == z ? null : (0, i.jsx)("div", { className: n7.MT, children: z }),
        W = k
            ? (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eu.intl.string(es.default.Mv5OmK);
                          case "queued":
                              return eu.intl.string(es.default["Po/2mi"]);
                          case "restarting":
                              return eu.intl.string(es.default.Vj0woh);
                          default:
                              return eu.intl.string(es.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, i.jsxs)("div", {
        className: n7.ue,
        children: [
            D.length > 0 && !C
                ? (0, i.jsx)("ol", {
                      className: n7.dO,
                      children: D.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: n7.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: ux.PT,
                                          children: (0, up.U)(e.content, !0, {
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
                ? (0, i.jsx)(sP, { projectId: t, proposal: r, version: s, onApprove: w })
                : B
                  ? (0, i.jsxs)("div", {
                        className: o()(n7.ky, uf.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(ux.PT, n7.cW),
                                children: (0, up.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(uh, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != x && G ? (0, i.jsx)(uh, { projectId: t, kind: "settings", request: x, askId: v ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || B) ? null : z,
            null != b ? (0, i.jsx)(sO, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(sW, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != S ? (0, i.jsx)(iV, { proposal: S, onRestore: N }) : null,
            null != M ? (0, i.jsx)(ur, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, i.jsx)(iW, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, i.jsx)(sU, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var uj = n(286251),
    uy = n(146806),
    uw = n(475358),
    uk = n(783977),
    uA = n(559647),
    uC = n(140177),
    uI = n(339200),
    uS = n(234320),
    uN = n(191023),
    uE = n(285796),
    u_ = n(922329),
    uM = n(153171);
function uP(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(u_.p, {
        name: eu.intl.string(es.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: no.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(uN.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: no.OY,
                    children: (0, i.jsx)(lE.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, i.jsx)(p.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: eu.intl.string(es.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: uM.o1,
            onClick: () => {
                H(t)?.active === !1 ? Q(t) : V(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eu.intl.string(es.default.N852dj),
            children: (0, i.jsx)(uE.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uR(e) {
    let { send: t } = e;
    return (0, i.jsxs)(u_.p, {
        compact: !0,
        name: eu.intl.string(es.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eu.intl.string(es.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(nz.y, { type: nz.t.SPINNING_CIRCLE_SIMPLE, className: uM.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(l_.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eu.intl.string(es.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uT = n(495642);
function uL(e) {
    let { onDone: t } = e,
        n = null != t,
        l = a.useRef(t);
    return (
        a.useLayoutEffect(() => {
            l.current = t;
        }),
        a.useEffect(() => {
            if (!n) return;
            let e = setTimeout(() => l.current?.(), 2400);
            return () => clearTimeout(e);
        }, [n]),
        (0, i.jsx)("span", { className: o()(uT.hN, { [uT.Oo]: n }), "aria-hidden": !0 })
    );
}
var u$ = n(950189),
    uD = n(347111),
    uO = n(120234),
    uq = n(901173),
    uF = n(161431),
    uG = n(695184),
    uU = n(661191),
    uB = n(611555);
function uz(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uB.y)(l),
        s = (0, c.bG)([tn.default], () => tn.default.getId()),
        u = null != l && (0, eW.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && uG.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [l1.Ay, l2.A, j.default],
            () => {
                if (null == o) return [];
                let e = null != u ? l2.A.getGuild(u) : null,
                    t = (t) => (0, uq.mO)(t, o, null != e ? l1.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uU.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : l1.Ay.getMemberIds(e.id)
                                  .map((e) => j.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (l1.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              l3.$3({ permission: lx.xBc.MANAGE_GUILD, user: l, context: e })),
                                  ),
                    d = new Set();
                return [...[...(null != r ? [r] : []), ...i].filter(t), ...c].filter(
                    (e) => !(e.id === s || e.bot || d.has(e.id)) && (d.add(e.id), !0),
                );
            },
            [l, u, o, r, i, s],
        )
    );
}
var uK = n(957071),
    uW = n(927659),
    uH = n(351906),
    uV = n(407653),
    uX = n(322915);
function uY(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([uH.A], () => uH.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      uW.Ay.User,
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
                      uW.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(uV.A, { projectId: n, file: e.file, className: uX.Vk }),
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
    return (0, i.jsx)(uW.Ay, {
        id: t,
        className: uX.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eu.intl.string(es.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(uZ, { titleId: o, title: eu.intl.string(es.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(uZ, { titleId: d, title: eu.intl.string(es.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function uZ(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(p.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: uX.Gf, children: n }),
            l,
        ],
    });
}
var uQ = n(719442),
    uJ = n(355622),
    u0 = n(408018),
    u1 = n(186306),
    u2 = n(323350),
    u3 = n(35277),
    u4 = n(306749),
    u5 = n(267102),
    u7 = n(259691);
let u8 = (0, aI.createChannelRecord)({ id: "1", type: lx.rbe.DM });
function u6(e) {
    let t = uI.VW.end(e, []);
    return { anchor: t, focus: t };
}
function u9(e) {
    return (0, u2.WO)(uI.VW.richValue(e), { mode: "raw" });
}
function oe(e, t) {
    ((e.children = (0, u0.x7)(t)), (e.selection = u6(e)), e.onChange());
}
function ot(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(io.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(u7.A, { attachmentId: r }), n] });
}
var on = n(366811);
function ol(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function or(e) {
    let t = on.A.getState().path;
    return ol(window.location.pathname, e) && (null == t || ol(t, e));
}
function oi(e, t) {
    return null != t && (0, tX.vq)(e) && t.contains(e);
}
var oa = n(497437),
    os = n(465410);
let ou = "body-md/normal",
    oo = null;
function oc(e) {
    let { text: t, offering: n, typed: l } = e,
        [r, s] = a.useState(t),
        u = a.useRef(null),
        d = a.useRef(null),
        f = a.useRef(0),
        [m, h] = a.useState(0),
        [g, x] = a.useState(0),
        [v, b] = a.useState({ frontFrom: 1e3, frontTo: 1e3, backFrom: 1e3, backTo: 1e3 });
    (a.useLayoutEffect(() => {
        let e = u.current,
            t = e?.parentElement;
        if (null == e || null == t) return;
        let n = f.current;
        function l() {
            let e = u.current,
                t = e?.parentElement;
            if (null == e || null == t) return;
            let l = d.current;
            if (null == l) return;
            let r = parseFloat(getComputedStyle(t).columnGap),
                i = Number.isNaN(r) ? 0 : r,
                a = e.offsetWidth,
                s = l.offsetWidth + i;
            (x(a + i), h(s));
            let o = s + a,
                c = Math.max(n, l.offsetWidth) + i + a,
                f = 0 === c ? 1 : s / c,
                m = 0 === c ? 1 : o / c;
            b({
                frontFrom: 1e3 * (0, uy._R)(f),
                frontTo: 1e3 * (0, uy._R)(m),
                backFrom: 1e3 * (0, uy.T)(f),
                backTo: 1e3 * (0, uy.T)(m),
            });
        }
        let r = new ResizeObserver(l);
        return (l(), r.observe(e), r.observe(t), null != d.current && r.observe(d.current), () => r.disconnect());
    }, [t]),
        a.useEffect(() => {
            f.current = d.current?.offsetWidth ?? 0;
        }, [t]));
    let [j, y] = a.useState(0),
        [w, k] = a.useState(null),
        A = a.useRef(!1),
        C = a.useCallback(() => {
            (k(A.current ? (n ? "through" : "out") : n ? "in" : null), y((e) => e + 1));
        }, [n]);
    a.useEffect(() => {
        A.current = n;
    }, [n, t]);
    let I = "in" === w ? v.backFrom : v.frontFrom,
        S = "out" === w ? v.frontTo : v.backTo,
        N = (0, c.bG)([aM.Ay], () => aM.Ay.useReducedMotion),
        E = t === eu.intl.string(es.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(oa.VT, { [oa.qk]: l }),
            style: l
                ? {
                      insetInlineStart: m,
                      "--custom-cap-wipe-delay": `${I}ms`,
                      "--custom-cap-wipe-duration": `${Math.max(1, S - I)}ms`,
                  }
                : void 0,
            "data-revealed": t ? "" : void 0,
            "data-wipe": l && j > 0 && null != w ? j % 2 : void 0,
            "data-wipe-kind": l ? (w ?? void 0) : void 0,
            children: (0, i.jsx)(uw.e, { shortcut: "tab", className: oa.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(uj.o, {
                text: t,
                variant: ou,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(oa.xM, { [oa.s2]: l }),
                onStart: C,
                onComplete: () => s(t),
            }),
            M(oa.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: oa.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(p.E, { variant: ou, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: oa.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(p.E, { variant: ou, tag: "span", className: oa.xM, children: t }),
                          M(oa.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let od = a.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: s,
                aiPaused: u = !1,
                running: d,
                restoring: f = !1,
                onSend: m,
                onInterrupt: h,
                escapeScopeRef: g,
                onUploadFile: p,
                onApprove: x,
                onImport: v,
                onSendToOtherProjects: b,
                suggestion: j,
                questionOpen: y = !1,
                secretPending: w = !1,
                onDraftHasTextChange: A,
                modelSettings: I,
                onModelSettingsChange: S,
                visible: N = !0,
            } = e,
            E = s && !u,
            _ = (function (e) {
                let t = a.useContext(u5.Ay),
                    [n] = a.useState(() => {
                        let n = (0, uQ.ie)();
                        return (
                            (n.children = (0, u0.x7)(e)),
                            (n.selection = u6(n)),
                            (0, u4.a)({
                                editor: n,
                                chatInputType: uJ.oU.GENERIC_RICH_TEXTAREA,
                                channel: u8,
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
                                    for (let [t, l] of uI.VW.nodes(e, { at: [], match: uI.l5.isText }))
                                        for (let e of t.text.matchAll(io.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u1.o.withMergedEntry(e, () =>
                                            uI.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    u3.b.textToVoid(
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
                return (a.useLayoutEffect(() => n.onChange(), [n]), n);
            })(im.A.getDraft(r)),
            [M, R] = a.useState(() => u9(_));
        (0, uO.N$)(M);
        let T = a.useRef(M),
            [L, $] = a.useState(null),
            D = a.useCallback(() => {
                let e = u9(_);
                (e !== T.current && ((T.current = e), (0, uD.I)(r, e), R(e)),
                    $(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uI.ZF.isCollapsed(t)) return null;
                            let [n] = uI.VW.node(e, t.anchor.path);
                            return uI.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(_),
                    ));
            }, [_, r]),
            O = a.useCallback((e) => oe(_, e), [_]),
            q = "" !== M.trim();
        a.useEffect(() => A?.(q), [q, A]);
        let F = a.useRef(r);
        a.useLayoutEffect(() => {
            F.current !== r && ((F.current = r), oe(_, im.A.getDraft(r)));
        }, [_, r]);
        let U = (0, c.bG)([aM.Ay], () => aM.Ay.isSubmitButtonEnabled),
            [B, z] = a.useState(!1),
            [W, X] = a.useState(!1);
        (a.useEffect(() => {
            d ? X(!1) : (B && X(!0), z(!1));
        }, [d, B]),
            a.useEffect(() => {
                if (!W) return;
                let e = setTimeout(() => X(!1), om);
                return () => clearTimeout(e);
            }, [W]));
        let {
                drafts: J,
                addFiles: ee,
                pasteFiles: et,
                removeDraft: en,
                settled: el,
                takeRefs: er,
            } = (0, t0.FM)({ projectId: r, surface: "chat", onUploadFile: p }),
            ei = K.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && G(t);
            }),
            ea = K.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            ec = a.useRef(ea);
        a.useEffect(() => {
            let e = ec.current;
            ((ec.current = ea), E && null != e && null != ea && ea !== e && uI.VW.focus(_));
        }, [ea, E, _]);
        let ef = a.useRef(0),
            [eh, eg] = a.useState(0),
            ep = a.useRef(0),
            ex = a.useCallback(() => {
                ((ep.current += 1), eg(ep.current));
            }, []),
            ev = a.useCallback(() => eg(0), []);
        ((t = (e) => {
            var t;
            let n;
            (O(
                ((t = T.current),
                "" === (n = t.trimEnd())
                    ? e
                    : `${n}
${e}`),
            ),
            E)
                ? (cancelAnimationFrame(ef.current),
                  (ef.current = requestAnimationFrame(() => {
                      (uI.VW.focus(_), (_.selection = u6(_)), _.onChange(), ex());
                  })))
                : ex();
        }),
            (n = a.useSyncExternalStore(ed, () => eo)),
            (l = a.useRef(t)),
            a.useLayoutEffect(() => {
                l.current = t;
            }),
            a.useEffect(() => {
                N && null != n && n === eo && n.projectId === r && ((eo = null), l.current(n.text));
            }, [n, r, N]),
            a.useEffect(() => () => cancelAnimationFrame(ef.current), []));
        let eb = "" !== M.trim() || J.length > 0 || ei,
            ej = E && eb && el,
            [ey, ew] = a.useState(null);
        a.useEffect(() => {
            if (null == ey) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ew(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ey]);
        let ek = (0, uF.rU)(r),
            [eA, eC] = a.useState(null),
            [eI, eN] = a.useState(0),
            eE = a.useMemo(() => (null != L && E ? (0, uq.OG)(L, L.length) : null), [L, E]),
            e_ = eE?.start ?? null;
        a.useEffect(() => {
            null == e_ ? eC(null) : (0, uF.IP)(r);
        }, [e_, r]);
        let eM = e_ === eA ? null : eE,
            eP = uz(r, eM?.text ?? null),
            eR = uz(r, M.includes("@") ? "" : null, !1),
            eT = a.useMemo(() => (null == eM ? [] : (0, uq.l$)(eP, ek, eM.text)), [eM, eP, ek]),
            eL = eM?.text;
        a.useEffect(() => eN(0), [eL]);
        let e$ = eT.length > 0,
            eD = Math.min(eI, Math.max(0, eT.length - 1)),
            eO = a.useId(),
            eq = a.useCallback(
                (e) => {
                    let t = eT[e];
                    null != eM &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (u3.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                u3.b.insertText(e, `${n} `));
                        })(_, eM.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eT, eM, _],
            ),
            eF = a.useCallback(() => {
                if (!ej) return;
                let e = er(),
                    t = ei
                        ? (function (e) {
                              let t = H(e);
                              if (null == t || !G(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? Y(e);
                              return (
                                  H(e)?.active === !1
                                      ? Q(e)
                                      : V(e, (e) => ({ ...e, history: P, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: i, messageKey: a } = (0, eS.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (n9.set(a, s),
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
                                              capture: (t) => (0 === t ? l : Y(e)),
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
                                                  (0, tZ.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, tZ.n6)(e, t.id),
                                              send: (n) => (0, eS.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lt(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (n9.delete(a),
                                                          window.setTimeout(() => {
                                                              (lt(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, uq.wl)(M, eR), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == oo && (oo = document.createElement("canvas").getContext("2d"));
                    let a = oo;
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
                })(og(eH.current), e2.current, (0, uq.Lj)(M));
                ("" !== n && ew(n), O(""), eC(null));
            }, [ej, ei, r, M, eR, m, er, O]),
            eG = a.useCallback(
                (e) => {
                    (e.preventDefault(), eF());
                },
                [eF],
            ),
            eU = a.useCallback(() => {
                null != h && !B && (z(!0), h(), E && uI.VW.focus(_));
            }, [h, B, E, _]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = oi(document.activeElement, l?.current);
                    function r(t) {
                        e = oi(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !or(n) ||
                            H(n)?.active === !0 ||
                            (C.get(n) ?? k).active ||
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, tX.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!oi(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
        })({ active: d && null != h && N, projectId: r, scopeRef: g, onEscape: eU });
        let eB = (d && null != h) || W,
            ez = null != j && "" === M && E && !f ? j : null,
            eK = a.useCallback(
                (e) => {
                    if (e$ && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eT.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eN((eD + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eq(eD));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eC(eM?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && H(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), Z(r));
                        return;
                    }
                    if ("Escape" === e.key && d && null != h && or(r)) {
                        (e.preventDefault(), e.stopPropagation(), eU());
                        return;
                    }
                    if ("Tab" === e.key && !e.shiftKey && null != ez) {
                        (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), O(ez));
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != x && (e.preventDefault(), x());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eF());
                },
                [eF, x, d, h, eU, ez, O, e$, eT.length, eD, eq, eM, r],
            ),
            eW = a.useCallback(
                (e) => {
                    E && et(e);
                },
                [E, et],
            );
        (0, uS.Vo)({
            event: lx.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eW(t);
            },
        });
        let eH = a.useRef(null),
            eV = a.useCallback(() => {
                let e = T.current;
                b?.((0, uq.Lj)(e), () => {
                    T.current === e && O("");
                });
            }, [b, O]),
            [eX, eY] = a.useState(0),
            [eZ, eQ] = a.useState(!1);
        a.useEffect(() => {
            if (0 === M.length) return void eQ(!1);
            let e = og(eH.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eY(t);
            }
            eQ(!0);
            let t = setTimeout(() => eQ(!1), of);
            return () => clearTimeout(t);
        }, [M]);
        let eJ = a.useMemo(() => ({ "--custom-glow-x": `${eX}px` }), [eX]),
            e0 = eZ ? ` ${oa.EB}` : "",
            e1 = f
                ? eu.intl.string(es.default.qqlUiW)
                : u
                  ? eu.intl.string(es.default.Z0hyNL)
                  : E
                    ? ei
                        ? eu.intl.string(es.default["6rXxwa"])
                        : w
                          ? eu.intl.string(es.default.VxH5vv)
                          : y
                            ? eu.intl.string(es.default.IevBEw)
                            : eu.intl.string(d ? es.default["0BJa/0"] : es.default.TEeU7z)
                    : eu.intl.string(es.default.zZ9NgM),
            e2 = a.useRef(0),
            e3 = a.useRef(null),
            e4 = a.useCallback((e) => {
                if ((e3.current?.disconnect(), null == e)) return;
                e2.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    e2.current = e.clientWidth;
                });
                (t.observe(e), (e3.current = t));
            }, []),
            e5 = a.useId(),
            e7 = a.useId(),
            e8 = null != ez,
            e6 = ey ?? ez ?? e1,
            e9 = "" === M && "" !== e6;
        return (0, i.jsxs)("form", {
            onSubmit: eG,
            className: oa.DA,
            children: [
                e$
                    ? (0, i.jsx)(uY, {
                          id: eO,
                          projectId: r,
                          suggestions: eT,
                          selectedIndex: eD,
                          onHover: eN,
                          onSelect: eq,
                      })
                    : null,
                J.length > 0 || ei
                    ? (0, i.jsxs)("div", {
                          className: oa.lN,
                          children: [
                              J.map((e) => (0, i.jsx)(t0.Nl, { draft: e, onRemove: en }, e.localId)),
                              ei ? (0, i.jsx)(uP, { projectId: r }) : null,
                          ],
                      })
                    : null,
                eh > 0
                    ? (0, i.jsx)("span", {
                          className: oa.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uL, { onDone: ev }, eh),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${oa.wg} ${oa.LP}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${oa.wg} ${oa.L3}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: oa.VA,
                    ref: eH,
                    children: [
                        (0, i.jsx)(uK.A, {
                            navId: "conjure-composer-attach",
                            disabled: !E,
                            buttonClassName: `${oa.Y0} ${oa.nu}`,
                            iconClassName: oa.Qu,
                            onAddFiles: ee,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eV : void 0,
                        }),
                        e9
                            ? (0, i.jsx)("div", {
                                  ref: e4,
                                  className: oa.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      oc,
                                      { text: e6, offering: e8 && null == ey, typed: null != ey },
                                      N ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(nW.A, { id: e7, children: eu.intl.string(es.default.ldNl9x) }),
                        (0, i.jsx)(io.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(uC.A, {
                                editor: _,
                                containerClassName: o()(oa.sq, os.dv),
                                className: oa.jp,
                                readOnly: !E,
                                canFocus: E,
                                onChange: D,
                                onBlur: () => $(null),
                                onKeyDown: eK,
                                onPaste: eW,
                                renderExtraElement: ot,
                                "aria-labelledby": e7,
                                "aria-describedby": e9 ? e5 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": e$,
                                "aria-controls": e$ ? eO : void 0,
                                "aria-activedescendant": e$ ? ((0, uW.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e9 ? (0, i.jsx)(nW.A, { id: e5, children: e1 }) : null,
                        (0, i.jsx)("div", {
                            className: oa.Sz,
                            onMouseDown: eB ? oh : void 0,
                            children: eB
                                ? (0, i.jsx)(em.m, {
                                      text: eu.intl.string(es.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${oa.Y0} ${oa.$E} ${oa.PG}`,
                                          disabled: B || !d,
                                          onClick: eU,
                                          "aria-label": eu.intl.string(es.default.wiguT0),
                                          children: (0, i.jsx)(ig.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != I && null != S
                                  ? (0, i.jsx)(u$.A, {
                                        settings: I.tierSettings,
                                        tiers: I.tiers,
                                        choices: I.choices,
                                        disabled: !E,
                                        onChange: S,
                                        className: `${oa.Y0} ${oa.$E}`,
                                        icon: (0, i.jsx)(uk.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        U
                            ? (0, i.jsxs)("div", {
                                  className: oa.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: oa.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: oa.rt,
                                          disabled: !ej,
                                          "aria-label": eu.intl.string(es.default.rxW2cl),
                                          children: (0, i.jsx)(uA.SendMessageIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  ],
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    of = 1500,
    om = 1e3;
function oh(e) {
    e.preventDefault();
}
function og(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var op = n(772461),
    ox = n(825484);
function ov(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(lR.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eu.intl.string(es.default.W4DsVo),
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eu.intl.string(es.default.W4DsVo),
            }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eu.intl.format(es.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eu.intl.format(es.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(ox.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "primary",
                        onClick: () => (0, op.kA)(t, l, "once"),
                        text: eu.intl.string(es.default.B05C3K),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, op.kA)(t, l, "always"),
                        text: eu.intl.string(es.default["rGv+om"]),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, op.kA)(t, l, "deny"),
                        text: eu.intl.string(es.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var ob = n(986109);
let oj = a.createContext(null);
function oy(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(oj),
        [f, m] = a.useState(() => aM.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
        h = a.useCallback((e) => {
            e.target === e.currentTarget && m(!0);
        }, []);
    return (0, i.jsx)("li", {
        onContextMenu: c,
        onAnimationEnd: f ? void 0 : h,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: o()(ob.xk, { [ob.g5]: f, [ob.Qo]: s, [ob.q3]: u }),
        children: n,
    });
}
function ow(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function ok(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != ow(e) || r);
}
var oA = n(165963);
let oC = {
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
            if (!t || n || r || i || a || ok(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oI = new Map(),
    oS = "live_behind";
var oN = n(880084),
    oE = n(722268);
function o_(e, t, n) {
    let l = a.useMemo(() => rY(t), [t]),
        { saved: r, superseded: i } = r6(e, l, n),
        s = (0, c.bG)(
            [rV.A],
            () => {
                let t = rV.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : r9({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oM = n(985751);
function oP(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oR(e) {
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
function oT(e) {
    return oR(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oL = [6e4, 9e4, 12e4];
var o$ = n(292771);
function oD(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([aM.Ay], () => aM.Ay.useReducedMotion),
        [r, s] = a.useState([{ presentation: t, leaving: !1 }]),
        u = r.find((e) => !e.leaving)?.presentation;
    u !== t &&
        s([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let d = a.useRef(null),
        f = a.useRef(null),
        m = a.useRef(null),
        h = a.useRef(u);
    a.useLayoutEffect(() => {
        let e,
            t,
            n = d.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            i = r?.querySelector("[data-conjure-tip-icon]"),
            a = f.current,
            s = m.current,
            o = r?.offsetHeight ?? 0,
            c =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = c), (m.current = o));
        let g = h.current !== u;
        if (((h.current = u), !g || l || null == s || null == a || null == i || null == c)) return;
        let p = a.width / Math.max(1, c.width);
        (i.animate(
            [
                {
                    transform: `translate(${a.left - c.left}px, ${a.top - c.top}px) scale(${p})`,
                    transformOrigin: "top left",
                },
                { transform: "none", transformOrigin: "top left" },
            ],
            { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        ),
            n.animate([{ height: `${s}px` }, { height: `${o}px` }], {
                duration: 260,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
            }));
    });
    let g = r.some((e) => e.leaving);
    return (
        a.useEffect(() => {
            if (!g) return;
            let e = setTimeout(() => s((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [g, r]),
        (0, i.jsx)("div", {
            ref: d,
            className: o$.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(o$.qd, e.leaving ? o$.dv : o$.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oO = n(247171);
function oq(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oO.row, r),
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oO.gutter, oO[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oO.content, children: a }),
        ],
    });
}
var oF = n(830205);
function oG(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oq, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oF.aK,
        children: (0, i.jsxs)("div", {
            className: oF.n8,
            children: [
                (0, i.jsx)(p.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oF.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: oF.X8,
                          children: (0, i.jsx)(em.m, {
                              text: eu.intl.string(eu.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(td.K, {
                                  "aria-label": eu.intl.string(eu.t.WAI6xu),
                                  icon: nL.XSmallIcon,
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
function oU(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = a.useRef(!1),
        u = a.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e4.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e4.Zu)(await (0, tM.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e4.PR)(n)),
                            r = (0, e4.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eS.dv)(
                                e,
                                eu.intl.formatToPlainString(es.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, d.P0)({ text: eu.intl.string(es.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eS.dv)(
                    t,
                    eu.intl.formatToPlainString(es.default.tPn7DK, { permissions: (0, e4.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, i.jsx)(oG, {
        icon: si.ShieldIcon,
        children:
            "turned_off" === r
                ? eu.intl.format(es.default["R/h9HT"], { permissions: f, count: m, onRemove: g })
                : "remove" === r
                  ? eu.intl.format(es.default.SKdPYf, { permissions: f, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? eu.intl.format(es.default.cfst54, { permissions: f, onAllow: h, onRemove: g })
                    : eu.intl.format(es.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var oB = n(443865),
    oz = n(716502);
function oK(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oq, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oz.Nr,
        children: (0, i.jsxs)("section", {
            className: oz.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: oz.X8,
                          children: (0, i.jsx)(em.m, {
                              text: eu.intl.string(eu.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(td.K, {
                                  "aria-label": eu.intl.string(eu.t.WAI6xu),
                                  icon: nL.XSmallIcon,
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
function oW(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oz.DD,
        children: t,
    });
}
function oH(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oz.rf,
        children: t,
    });
}
function oV(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: oz.o1, children: t });
}
let oX = {
    ...oC,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(oK, {
            icon: oB.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(oW, { children: eu.intl.string(es.default.OJlbhX) }),
                (0, i.jsx)(oH, { children: eu.intl.string(es.default["3vJBni"]) }),
                (0, i.jsx)(oV, {
                    children: (0, i.jsx)(x.$, {
                        variant: "primary",
                        size: "sm",
                        text: eu.intl.string(es.default["U/bLzU"]),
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
var oY = n(95635);
function oZ(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, s$.A)(t, n);
    return (0, i.jsx)(oG, {
        icon: oY.UploadIcon,
        onDismiss: l,
        children: eu.intl.format(es.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let oQ = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && ok(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(oU, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: ow(n),
                copy: (function (e) {
                    if (!ok(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = ow(e);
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
                (null != n.publishCta && sT(l, n.publishCta))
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
            return null != l ? (0, i.jsx)(oZ, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    oX,
];
var oJ = n(817921);
function o0(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s = (function (e, t, n, l, r) {
                    let i,
                        s = (0, e5.Ay)(e),
                        u = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oE.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, oM.r)(d, r), (0, oM.r)(m, r)),
                        g = null != (0, rO.pL)(e),
                        p = (0, oE.$p)(e),
                        x = (0, c.bG)(
                            [tD.A],
                            () => tD.A.isProjectPublishing(e) || tD.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tD.A],
                            () => {
                                let t = tD.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tU.l)(t);
                            },
                            [e],
                        ),
                        [b, y] = (0, c.yK)(
                            [e3.Ay, oN.Ay],
                            () => {
                                if (e3.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e4.Zu)(e3.Ay.getIntegrationStatus(e)),
                                    n = oN.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e4.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = a.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || oP(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nq.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!oP(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nq.BL)(n)) return n;
                                    if (!(0, nq.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != rD(t),
                        C = null == k || oT(k) ? null : k,
                        I = null == k || oR(k) || A ? null : k,
                        S = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = o_(e, S, o?.id),
                        E = S?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([rV.A], () => E > 0 && null == rV.A.getSettings(e), [E, e]),
                        M = (0, op.WT)(e);
                    return {
                        projectId: e,
                        turn: C,
                        settledTurn: I,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: y,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nq.Ji)(t)) || !!(0, nq.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !oT(k)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != d ? Math.max(0, h - d) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != S,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: w,
                        messagesSinceShown: (n) => {
                            let l = oI.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oA.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oL);
            ((0, oA.$p)(),
                (i = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    i && (0, oA.qv)(oC, t);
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
                })(e, s, s.isDismissed),
                d = [u, o].filter((e) => null != e);
            return (
                a.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of d)
                        0 !== s.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oI.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, oA.qv)(e.tip, t) : void 0 },
                }))
            );
        })(oQ, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(oy, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: oJ.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(oD, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var o1 = n(52133),
    o2 = n(345942),
    o3 = n(727419),
    o4 = n(576705);
function o5(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            eu.intl.format(n ? es.default.esEGL5 : es.default["XrN+Bg"], {
                onOpen: () => o3.A.open(t, lx.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var o7 = n(976860);
function o8(e) {
    return (0, c.bG)([e3.Ay, ak.A], () => {
        let t = e3.Ay.getProject(e);
        return null == t ? "" : (ak.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var o6 = n(951465),
    o9 = n(591836);
function ce(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = o8(s),
        d =
            null ==
            (a = (0, c.bG)([e3.Ay, l2.A], () => {
                let e = e3.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (l2.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([e3.Ay, tD.A, l2.A, o4.A], () => {
            let e = e3.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eW.q7.AUTOMOD) === !0 ||
                    tD.A.getPublishStatus(s)?.surface === "automod",
                n = l2.A.getGuild(e.guild_id),
                l = null != n && o4.A.can(lx.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(p.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eu.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? es.default.ESu5eZ
                        : es.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? es.default.ZnQW4S
                          : es.default.ev23Cw
                      : t.update
                        ? r
                            ? es.default["LuS8a/"]
                            : es.default.gQzuLC
                        : l
                          ? es.default.KORRGl
                          : r
                            ? es.default["/npn7F"]
                            : es.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, o2.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(o5, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(ct, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function ct(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(e5.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tD.A, e3.Ay],
                    () => {
                        let r = tD.A.getPublishStatus(e),
                            i = e3.Ay.getProject(e);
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
                                (0, e3.jf)(i),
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
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eu.intl.format(es.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    eh.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: o9.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, o7.pX)(lx.BVt.CHANNEL(t, n, l));
                                            })(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eu.intl.format(es.default["6/zJpD"], {
                            onSend: () => {
                                let e = (function (e, t) {
                                    let { publishedRevision: n, fallbackGuildId: l } = t,
                                        r = e3.Ay.getProject(e),
                                        i = null == r ? null : (0, e5.KL)(r, l);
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
                                null != e && (0, o6.A)(e);
                            },
                        }),
              ],
          });
}
var cn = n(73153),
    cl = n(505527),
    cr = n(367790),
    ci = n(354777),
    ca = n(491182),
    cs = n(74096),
    cu = n(549587),
    co = n(448368),
    cc = n(21299),
    cd = n(538355),
    cf = n(715628),
    cm = n(752636),
    ch = n(9842),
    cg = n(589022),
    cp = n(967198),
    cx = n(531685);
let cv = Object.freeze({ x: 0.5, y: 0.5 });
function cb(e) {
    return "" !== e.trim();
}
function cj(e) {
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
let cy = "[conjure:selected] ",
    cw = " \u2014 ";
function ck(e) {
    if (!e.startsWith(cy)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cy.length),
        i = r.indexOf(cw),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
let cA = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cC(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cI(e, t) {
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
    let r = cI(e, t),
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
    if (cC(r) && cC(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && cC(cI(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cN(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([aM.Ay], () => aM.Ay.useReducedMotion),
        r = n && !l,
        [i, s] = a.useState(() => ({ target: e, length: e.length })),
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
        u !== i && s(u));
    let o = r && u.length < e.length,
        d = a.useRef(u);
    a.useLayoutEffect(() => {
        d.current = u;
    });
    let f = a.useRef(0),
        m = a.useRef(0);
    (a.useEffect(() => {
        if (o)
            return (
                (m.current = 0),
                (f.current = requestAnimationFrame(function e(t) {
                    let n = 0 === m.current ? 32 : t - m.current;
                    if (n >= 32) {
                        m.current = t;
                        let e = d.current,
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
                                    for (; l > t + 1 && n - l < 12 && cA.has(e.charAt(l - 1));) l--;
                                    return cA.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cS(t, u);) u++;
                                return u;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && s({ target: e.target, length: l });
                    }
                    f.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(f.current)
            );
    }, [o]),
        a.useEffect(() => {
            if (o)
                return (
                    e(),
                    document.addEventListener("visibilitychange", e),
                    () => document.removeEventListener("visibilitychange", e)
                );
            function e() {
                if ("hidden" !== document.visibilityState) return;
                let { target: e } = d.current;
                s({ target: e, length: e.length });
            }
        }, [o]));
    let h = Math.min(u.length, e.length);
    return { text: h >= e.length ? e : e.slice(0, h), revealing: r && h < e.length };
}
var cE = n(624479),
    c_ = n(890377),
    cM = n(92446),
    cP = n(957565),
    cR = n(180227);
function cT(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(cR.QE, { [cR.Rn]: t }),
              children: (0, i.jsx)(a2.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          a2.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cL(e) {
    return cP.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: eu.intl.string(eu.t.JrGD7E), icon: cE.CopyIcon, onClick: () => (0, cP.C)(e) }]
        : [];
}
function c$(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eu.intl.string(es.default.CXtLD2),
                          tooltip: eu.intl.string(es.default.DOb1HM),
                          icon: c_.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eu.intl.string(es.default.urZwpN),
                          icon: nL.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(cT, { groupStart: n, actions: [...r, ...cL(t)] });
}
function cD(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: eu.intl.string(es.default.H8Jfhu), icon: t9.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cM.BugIcon, onClick: r }];
    return (0, i.jsx)(cT, { groupStart: n, actions: [...a, ...cL(t), ...s] });
}
var cO = n(767059);
let cq = (0, aI.createChannelRecord)({ id: "conjure-builder", type: lx.rbe.DM }),
    cF = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cG(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(cR.Yq, { [cR.x1]: t }), children: e });
}
function cU(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cB = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cz(e, t, n) {
    let { content: l } = (0, cd.A)(e, cB),
        r = a.useMemo(() => ((0, io.aW)(e.content) ? (0, ci.z2)(up.U, e, cB).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cq, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cs.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cf.A)(s, r);
}
function cK(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cc.m)(e, cq, t.usernameProfile, l),
        u = (0, cc.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cp.A], () => cp.A.getGuildId()),
        d = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = j.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(cg.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
            },
            [d, o, e.author],
        );
    return {
        showAvatarPopout: t.avatarProfile,
        showUsernamePopout: t.usernameProfile,
        onClickAvatar: u,
        onClickUsername: s,
        onPopoutRequestClose: r,
        renderPopout: f,
        guildId: o ?? void 0,
    };
}
let cW = { formatInline: !0, allowGameMentions: !0 };
function cH(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cd.A)(n, cW),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, io.aW)(n.content) ? (0, ci.z2)(up.U, n, cW).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cR.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: cR.Rj,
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
        }, [n, s, l]),
        { isReplyAuthorBlocked: o, isReplyAuthorIgnored: d } = (0, c.cf)(
            [lh.A],
            () => ({
                isReplyAuthorBlocked: lh.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lh.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, a0.X4)(n),
        m = (0, a0.X4)(t),
        g = cK(n);
    return (0, i.jsx)(co.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cq,
        referencedMessage: { state: ch.a.LOADED, message: n },
        content: u,
        compact: !1,
        isReplyAuthorBlocked: o,
        isReplyAuthorIgnored: d,
        isReplySpineClickable: null != r,
        showReplySpine: !0,
        renderPopout: g.renderPopout,
        showAvatarPopout: g.showAvatarPopout,
        showUsernamePopout: g.showUsernamePopout,
        onClickAvatar: g.onClickAvatar,
        onClickUsername: g.onClickUsername,
        onClickReply: r,
        onPopoutRequestClose: g.onPopoutRequestClose,
    });
}
function cV(e) {
    let { message: t, author: n } = e,
        l = cK(t);
    return (0, i.jsx)(cu.Ay, {
        message: t,
        channel: cq,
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
function cX(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, eb.vm)(l),
        c = a.useMemo(() => (0, a0.FT)(o, null), [o]),
        d = a.useMemo(() => ck(t), [t]),
        f = d?.body ?? t,
        m = (0, uq.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, aC.Ay)({ channelId: cq.id, content: f, author: o });
            return (0, aA.rh)({ ...e, timestamp: cU(n, e.timestamp), state: lx.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              cY,
              {
                  message: h,
                  author: c,
                  content: f,
                  selected: d?.label,
                  accessories: r,
                  groupStart: s,
                  onQueuedAction: u,
              },
              m,
          );
}
function cY(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = cz(t, l);
    return (0, i.jsx)(ca.A, {
        className: cR.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cV, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cR.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cR.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: cR.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cR.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cG(a, "" !== l),
        childrenButtons: (0, i.jsx)(c$, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cZ(e) {
    let {
            content: t,
            createdAt: n,
            accessories: l,
            replyTo: r,
            onJumpToReplied: s,
            groupStart: u = !0,
            streaming: o = !1,
            buttons: d,
        } = e,
        { text: f, revealing: m } = cN(t, { streaming: (0, c.bG)([cx.A], () => o && cx.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, a0.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, eb.vm)(p),
        v = a.useMemo(() => (null == r ? null : ck(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, aC.Ay)({ channelId: cq.id, content: v?.body ?? r.content, author: x });
            return (0, aA.rh)({ ...e, id: r.id, timestamp: cU(r.createdAt, e.timestamp), state: lx.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cq.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, aC.Ay)({ channelId: cq.id, content: "", author: cF })),
        w = a.useMemo(
            () =>
                (0, aA.rh)({
                    ...y,
                    timestamp: cU(n, y.timestamp),
                    state: lx.cmJ.SENT,
                    ...(null != j ? { type: lx.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, cm.A)({ message: w, channel: cq, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        C = cz(k, f, cR.OS);
    return (0, i.jsxs)("div", {
        className: cR.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(ca.A, {
                className: cR.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cH, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: cG(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: cR.st, src: cO, alt: "" }) : null,
        ],
    });
}
var cQ = n(981879);
function cJ(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, aA.rh)(
                    { ...(0, aC.Ay)({ channelId: cq.id, content: "" }), id: `conjure:${t}`, state: lx.cmJ.SENT },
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
        a.useEffect(() => {
            let e = { id: n.emojiId, name: n.emoji };
            function t() {
                (cn.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cq.id,
                    messageId: l.id,
                    users: [cF],
                    emoji: e,
                    reactionType: cl.v6.NORMAL,
                }),
                    cn.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cq.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cl.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cn.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cn.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: cQ.H,
            children: (0, i.jsx)(cr.A, {
                message: l,
                channel: cq,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var c0 = n(442433);
n(775443);
var c1 = n(990779),
    c2 = n(155899);
function c3(e) {
    let { onSelect: t, onClose: n = c0.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tu.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eu.intl.string(eu.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(to.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(to.Dr, {
                          id: "restore-version",
                          label: eu.intl.string(es.default.H8Jfhu),
                          icon: t9.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(to.Dr, { id: "view-trace", label: "View Trace", icon: cM.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function c4(e) {
    let t,
        {
            row: n,
            projectId: l,
            replyTo: r,
            onJumpTo: a,
            planVersion: s,
            pickedIdeaIds: u,
            secretRequestAwaiting: o,
            secretRequestStatus: d,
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
        b = null != v && null != g ? () => c5(v, g) : void 0,
        j =
            ((t =
                (0, eM.BQ)() && "assistant" === x.role && (0, nq.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [c1.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : c1.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eE = { projectId: e, traceId: t }), [...eN])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(oy, {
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
                          void (0, c0.jA)(t, (e) => (0, i.jsx)(c3, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(cZ, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(cD, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(ub, {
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
                secretRequestStatus: d,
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
                              c5(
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
function c5(e, t) {
    (0, c2.F)({ onConfirm: () => t(e) });
}
var c7 = n(288539),
    c8 = n(677683),
    c6 = n(677690),
    c9 = n(159711);
function de(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([c8.A], () => c8.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lm.A, j.default, lh.A],
                () => {
                    let e = t?.status === "pinned" ? lm.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lf.m1)(e, j.default, lh.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = eu.intl.string(es.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(nX, {
              title: s,
              children: (0, i.jsx)(p.E, {
                  className: c9.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eu.intl.formatToPlainString(es.default.gKe6Lw, { channelName: a ?? "" })
                          : eu.intl.string(es.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(nX, { title: s, children: (0, i.jsx)(dt, { projectId: l }) });
}
function dt(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: s,
            pinning: u,
            failed: o,
            pin: d,
            skip: f,
        } = (function (e) {
            var t;
            let n = (0, c.bG)([e3.Ay], () => e3.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [l0.A, o4.A],
                        () =>
                            null == t
                                ? []
                                : l0.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lx.rbe.GUILD_VOICE && o4.A.can(lx.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, i] = a.useState(null),
                [s, u] = a.useState(!1),
                [o, d] = a.useState(!1),
                f = l.find((e) => e.id === r) ?? null,
                m = n?.application_id,
                h = a.useCallback(async () => {
                    if (null == f || null == m) return;
                    (u(!0), d(!1));
                    let t = await (0, c6.pk)(f.id, m);
                    (u(!1), t ? (0, c6.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, c6.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: f,
                setPicked: i,
                pinning: s,
                failed: o,
                pin: h,
                skip: g,
            };
        })(t),
        m = (0, lV.A)(n, "voice"),
        h = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, i.jsx)("div", {
        className: c9.r,
        children: (0, i.jsxs)(lR.B, {
            gap: 12,
            children: [
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eu.intl.string(es.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, i.jsx)(ls.Z, {
                          selectionMode: "single",
                          label: eu.intl.string(es.default.peOi1H),
                          placeholder: eu.intl.string(es.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? eu.intl.string(es.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eu.intl.string(es.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: c9.o,
                    children: [
                        (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eu.intl.string(es.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eu.intl.string(es.default.FYI3qr),
                                  disabled: null == r,
                                  loading: u,
                                  onClick: d,
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
function dn(e, t, n) {
    return (0, i.jsx)(c7.A, { userId: e, content: `@${t}` }, n);
}
function dl(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, eb.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([j.default], () => (null == l ? null : j.default.getUser(l)), [l]),
                i = (0, ev.tx)(r),
                s = o8(e),
                u =
                    (0, c.bG)([l2.A], () => (null == t.guild_id ? null : l2.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eu.intl.string(es.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([l2.A], () => (null == o ? null : l2.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? eu.intl.string(es.default.R1tPlP);
                        return null == f
                            ? eu.intl.format(es.default.NVM0sD, { app: s, server: u, newServer: e })
                            : eu.intl.format(es.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? eu.intl.format(es.default.Lwsrhg, { app: s, server: u })
                        : eu.intl.format(es.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? eu.intl.format(es.default.mT7EQG, { app: s, server: u })
                        : eu.intl.format(es.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? eu.intl.format(es.default["4LVIeo"], { app: s, server: u })
                        : eu.intl.format(es.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? eu.intl.format(es.default["4VQfid"], { channel: e, server: u })
                        : eu.intl.format(es.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return eu.intl.format(es.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eu.intl.string(es.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, dn),
        s = o_(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(de, { projectId: t });
    let u = (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(lR.B, {
              gap: 8,
              children: [u, (0, i.jsx)(uh, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let dr = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    le.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, io.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cX, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(ug.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uR, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(cJ, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, ic.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cZ, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(ug.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uv, {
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
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cZ, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(ce, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cZ, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(dl, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uv, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oy, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uv, {
                            projectId: l,
                            steps: di,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(c4, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, o1.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, o1.A)(e.row, t.row, ["message"]) &&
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
                (0, o1.A)(e.replyTo, t.replyTo) &&
                (0, o1.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    di = [],
    da = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    ds = new WeakMap();
function du(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function dc(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let dd = ["wheel", "touchstart", "pointerdown", "keydown"];
function df(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let dm = a.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: s,
            draftHasText: u,
            onApprovePlan: d,
            liveClarificationId: f,
            onRestoreVersion: m,
            onCardReply: h,
            scrollerRef: g,
            stickToBottomRef: x,
            pinned: v,
            onUnpin: b,
            onPinToBottom: y,
            onScrollToBottom: w,
            handleRef: k,
            onShowsLatestChange: A,
        } = e,
        C = a.useRef(null),
        [I, S] = a.useState(null),
        N = a.useCallback((e) => {
            ((C.current = e), S(e));
        }, []),
        [E, _] = a.useState(null),
        M = a.useRef(0);
    a.useEffect(() => () => window.clearTimeout(M.current), []);
    let P = a.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        R = (0, c.bG)([tD.A], () => tD.A.getPublishStatus(t)),
        T = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
        L = a.useMemo(() => {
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
                                        let t = (0, nO.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = ds.get(r);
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
                                (0, nq.ST)(e) ||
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
                        let i = !(0, nq.BL)(e),
                            a = ip({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nO.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nO.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && da.test(n.prose.content)) f = !0;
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
                                        turnActive: nF(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = da.test(e.content ?? "");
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
                    (ds.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return sR(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sL.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sL.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        $ = a.useMemo(() => L.map((e) => e.key), [L]),
        [D, O] = a.useState(null),
        q = (function (e, t, n) {
            if (null == t) return du(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dc(e, t.endKey, t.end - 1) + 1,
                i = dc(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), du(e, i, r));
        })($, D, v),
        F = a.useRef(q),
        G = a.useRef($),
        U = a.useRef(L),
        B = a.useRef(null),
        z = a.useRef(null),
        K = a.useRef(new Set()),
        W = a.useRef(null),
        H = a.useRef(!1),
        V = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = H.current ? df(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    a.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == I) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of dd) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dd) e.removeEventListener(n, t);
        };
    }, [g, I]);
    let X = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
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
        }, [g]),
        Y = a.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), du(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), du(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? du(e, a, t.end) : null;
            })(G.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: x.current,
            });
            "older" === n ? (0, eS.P6)(t) : null != n && O(n);
        }, [g, x, t]);
    a.useImperativeHandle(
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
                        t = C.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else O(t);
                return !0;
            },
        }),
        [X, Y, b, g],
    );
    let Z = a.useRef(null),
        Q = a.useCallback(
            (e) => {
                var n;
                let l;
                ((Z.current = null), (H.current = !1));
                let r = C.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (b(), O(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let i = U.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eS.P6)(t) && (Z.current = e);
                    return;
                }
                (b(),
                    (z.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), du(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [P, b, t],
        );
    a.useEffect(() => {
        let e = Z.current;
        null != e && Q(e);
    }, [L, Q]);
    let J = a.useCallback(() => {
        null != w ? w() : g.current?.scrollToBottom();
    }, [w, g]);
    a.useLayoutEffect(() => {
        if (null == I) return;
        let e = I.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), x.current)) return void J();
                    (V(), X());
                }
            });
        return (t.observe(I), () => t.disconnect());
    }, [I, V, X, J, x]);
    let ee = null == q.endKey;
    (a.useLayoutEffect(() => A?.(ee), [ee, A]),
        a.useLayoutEffect(() => {
            ((F.current = q), (G.current = $), (U.current = L));
        }),
        a.useLayoutEffect(() => {
            let e = g.current?.getScrollerNode(),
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
                for (let e = L.length - 1; e >= 0; e--)
                    if (K.current.has(L[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? L.slice(n + 1) : [],
                    a = null != T && i.some((e) => "user" === e.kind && e.message.user_id === T),
                    s = H.current && i.some((e) => "user" === e.kind);
                if (r && x.current && null != df(l)) (b(), O(F.current), (H.current = !0), V());
                else if (a || s) ((H.current = !1), y?.(), O(null), J());
                else if (x.current) J();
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
            K.current = new Set($);
        }, [t, n, L, $, q.start, q.end, T, g, J, x, b, y, V, X, Y]));
    let et = a.useMemo(() => rD(n), [n]),
        en = a.useMemo(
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
        el = a.useMemo(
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
        er = a.useMemo(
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
                : (0, nq.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        eo = (0, c.bG)([rV.A], () => rV.A.getSettings(t)?.secrets, [t]),
        ec = (0, op.WT)(t),
        ed = a.useMemo(() => (0, rH.Mv)(n, eo), [n, eo]);
    if (!(0, nq.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(ob.x7, ob.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: ob.Ub, children: (0, i.jsx)(nz.y, {}) }),
            });
        let e = "unavailable" === l ? es.default.Td4Sf4 : es.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: ob.x7,
            children: (0, i.jsx)(oy, { role: "assistant", children: (0, i.jsx)(cZ, { content: eu.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(oj.Provider, {
        value: K,
        children: (0, i.jsxs)("ol", {
            ref: N,
            className: ob.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            dr,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && E === n.id,
                                currentUserId: "user" === e.kind ? T : void 0,
                            },
                            e.key,
                        );
                    let l = n === ei;
                    return (0, i.jsx)(
                        dr,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ea : void 0,
                            secretRequestStatus: ed.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === et ? d : void 0,
                            onRestoreVersion: m,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                ee
                    ? ec.map((e) =>
                          (0, i.jsx)(
                              oy,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(cZ, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(ov, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && ee
                    ? (0, i.jsx)(oy, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(cZ, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eu.intl.string(es.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, i.jsx)(o0, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dh = n(731084),
    dg = n(336288),
    dp = n(187447);
function dx(e) {
    let { activity: t, id: n } = e,
        l = (0, nD.j)(),
        { text: r, revealing: s } = cN(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        u = a.useRef(null),
        c = a.useRef(!0),
        d = a.useRef(0),
        f = a.useCallback(() => {
            let e = u.current,
                t = e?.getScrollerNode();
            if (null != e && null != t) {
                var n, l, r;
                ((n = c.current),
                    (l = e.getDistanceFromBottom()),
                    (r = t.scrollTop < d.current),
                    (c.current = l < 1 || (!r && (n || l < 16))),
                    (d.current = t.scrollTop));
            }
        }, []);
    return (
        a.useLayoutEffect(() => {
            if (!c.current) return;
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
            className: dp.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nR.Ch, {
                ref: u,
                onScroll: f,
                className: dp.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(ux.PT, dp.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: aT.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dv = n(53659);
function db(e) {
    let {
            activity: t,
            compacting: n = !1,
            saving: l = !1,
            restoring: r = !1,
            remixing: s = !1,
            recalling: u = !1,
            controlling: c = !1,
            publishPending: d = !1,
            publishing: f = !1,
            spoken: m,
            onSpokenChange: h,
        } = e,
        g = a.useRef(null),
        x = a.useId(),
        [v, b] = a.useState(null),
        j = (0, dh.xu)({
            activity: t,
            compacting: n,
            saving: l,
            restoring: r,
            remixing: s,
            recalling: u,
            controlling: c,
            publishPending: d,
            publishing: f,
        }),
        y = eu.intl.string(j),
        w = j === dh.kx["0"],
        [k, A] = a.useState(m ?? y),
        C = (0, nD.j)();
    (l || (0, dh.E4)(y, k) || (!C && !w)) && k !== y && A(y);
    let I = a.useRef(y);
    (a.useEffect(() => {
        I.current = y;
    }, [y]),
        a.useEffect(() => {
            h?.(k);
        }, [k, h]));
    let S = a.useRef(null),
        N = a.useRef(k);
    a.useEffect(() => {
        N.current = k;
    }, [k]);
    let E = a.useRef(w),
        _ = a.useRef(0);
    (a.useEffect(() => {
        ((E.current = w), !w && (0, dh.E8)(N.current) && A(I.current));
    }, [w]),
        a.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, dh.E8)(N.current) ? _.current + 1 : 0), A((0, dh.Ov)(_.current)))
                    : I.current !== N.current
                      ? A(I.current)
                      : S.current?.play();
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
    let M = null != t && "" !== t.text,
        P = t?.session ?? null,
        R = M && null != P && v === P,
        T = a.useCallback(() => {
            M && null != P && b((e) => (e === P ? null : P));
        }, [M, P]),
        L = a.useCallback(() => b(null), []);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: R,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(dx, { id: x, activity: t }),
        children: () =>
            (0, i.jsxs)(eh.D, {
                innerRef: g,
                className: o()(dv.hF, M && dv.Xd),
                "aria-label": eu.intl.string(
                    r
                        ? es.default.qqlUiW
                        : j === es.default.j8tmjK
                          ? es.default.j8tmjK
                          : w
                            ? dh.kx["0"]
                            : es.default["Uuj/gh"],
                ),
                "aria-expanded": R,
                "aria-describedby": R ? x : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": eu.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dv.bl,
                        children: (0, i.jsx)(dg.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dv.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: C
                            ? (0, i.jsx)(uj.o, {
                                  ref: S,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dv.yE,
                              })
                            : (0, i.jsx)(p.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dv.yE,
                                  children: k,
                              }),
                    }),
                ],
            }),
    });
}
let dj = { second: 1e3, minute: 6e4 };
function dy(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dj[t];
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
var dw = n(719374);
function dk(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dy(t);
    return (0, i.jsx)(p.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dw.$,
        "data-conjure-turn-timer": !0,
        children: (0, iC.C7)(l),
    });
}
function dA(e) {
    let { startedAt: t } = e,
        n = dy(t, "minute");
    return (0, i.jsx)(nW.A, { role: "timer", children: (0, iC.Us)(n) });
}
var dC = n(885574),
    dI = n(242779),
    dS = n(436804);
function dN(e) {
    return e.toLocaleString();
}
function dE(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: dS.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: dS.mf,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dN((0, dI.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(p.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dN(n.input_tokens),
                    " in \xb7 ",
                    dN(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dN(n.cache_creation_input_tokens)} cache write \xb7 ${dN(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function d_(e) {
    let { project: t } = e,
        n = (0, dI.wU)(t.compaction),
        l = (0, dI.wU)(t.classifier),
        r = (0, dI.wU)(t.image),
        a = (0, dI.wV)(t.orchestrator, t.codegen),
        s = (0, dI.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: dS.si,
        role: "dialog",
        "aria-label": eu.intl.string(es.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: dS.Q$,
                children: (0, i.jsxs)("div", {
                    className: dS.mf,
                    children: [
                        (0, i.jsxs)(p.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dN((0, dI.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(p.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dE, { label: eu.intl.string(es.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dE, { label: eu.intl.string(es.default.ANCEo3), usage: n }),
            (0, i.jsx)(dE, { label: eu.intl.string(es.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dE, { label: eu.intl.string(es.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: dS.mf,
                children: [
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eu.intl.string(es.default["8OUg09"]),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dI.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dI.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dM(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(d_, { project: t }),
        children: (e) =>
            (0, i.jsx)(eh.D, {
                innerRef: n,
                className: dS.Y$,
                "aria-label": eu.intl.string(es.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dC.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dP = n(990250);
function dR(e) {
    let { queued: t } = e,
        n = eu.intl.string(es.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dP.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dP.wx,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(nR.Ch, {
                className: dP.XG,
                children: (0, i.jsx)("ul", {
                    className: dP.p_,
                    children: t.map((e) => (0, i.jsx)(dT, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function dT(e) {
    let { content: t } = e,
        n = a.useRef(null),
        [l, r] = a.useState(!1),
        [s, u] = a.useState(!1);
    return (a.useLayoutEffect(() => {
        let e = n.current;
        null == e || l || u(e.scrollHeight > e.clientHeight);
    }, [t, l]),
    "" === t)
        ? (0, i.jsx)("li", {
              className: dP.AS,
              children: (0, i.jsx)(p.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: eu.intl.string(es.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dP.AS,
              children: [
                  (0, i.jsx)(p.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dP.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(l_.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: eu.intl.string(l ? es.default.nEMoeN : es.default["W+la29"]),
                            "aria-expanded": l,
                            onClick: () => r((e) => !e),
                        })
                      : null,
              ],
          });
}
function dL(e) {
    let { queued: t, className: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dR, { queued: t }),
        children: (e) =>
            (0, i.jsx)(eh.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, i.jsx)(p.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: eu.intl.formatToPlainString(es.default.REnNUn, { count: t.length }),
                }),
            }),
    });
}
var d$ = n(997421);
function dD(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: s,
            recalling: u = !1,
            thinkingActivity: d,
            compacting: f,
            saving: m,
            projectUsage: h,
            connState: g,
            queued: x,
        } = e,
        v = (0, eP.Zv)(t),
        b = (0, c.bG)([tD.A], () => tD.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, dh.E8)(e) || e === eu.intl.string(es.default.mKK6wB) || e === eu.intl.string(es.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, dh.uc)(h),
        A = null != s,
        C = s ?? (n ? l : void 0),
        I = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: d$.jf,
        children: [
            (0, i.jsxs)("div", {
                className: d$.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    I || u || v || b
                        ? (0, i.jsx)(db, {
                              activity: d,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: A,
                              recalling: u,
                              controlling: v,
                              publishPending: b && I,
                              publishing: b,
                              spoken: j,
                              onSpokenChange: w,
                          })
                        : null,
                    null != C ? (0, i.jsx)(dk, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(dA, { startedAt: C }) : null,
            0 === x.length ? null : (0, i.jsx)(dL, { queued: x, className: o()(d$.BP, d$.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: d$.BP,
                      children: [
                          (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": k.aria,
                              children: k.text,
                          }),
                          (0, i.jsx)(dM, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eu.intl.formatToPlainString(es.default["tCo+ZM"], { status: (0, dh.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: d$.XF,
                      children: (0, dh.Db)(g),
                  }),
        ],
    });
}
var dO = n(698638),
    dq = n(608711);
let dF = [eu.intl.string(es.default["9w+Chc"]), eu.intl.string(es.default.WAvmdq), eu.intl.string(es.default.SKsrzl)];
function dG(e) {
    let t,
        n,
        {
            projectId: l,
            restoreState: r,
            onRestoreVersion: s,
            onImportProject: u,
            escapeScopeRef: o,
            visible: f = !0,
        } = e,
        m = (0, c.bG)([rX.A], () => rX.A.getMessages(l), [l]),
        h = (0, c.bG)([eS.Ay], () => eS.Ay.getConnState(l), [l]),
        g = (0, c.bG)([rX.A], () => rX.A.getProjectUsage(l), [l]),
        p = (0, c.bG)([rX.A], () => rX.A.getThinkingActivity(l), [l]),
        x = (0, c.bG)([rX.A], () => rX.A.isCompacting(l), [l]),
        v = (0, c.bG)([rX.A], () => rX.A.isSaving(l), [l]),
        b = (0, c.bG)([rC.A], () => rC.A.getModelSettings(l), [l]),
        j = a.useRef(null),
        y = a.useRef(null),
        w = a.useRef(null),
        k = a.useRef(null),
        {
            stickToBottomRef: A,
            pinned: C,
            atBottom: I,
            unpin: S,
            pinToBottom: N,
            scrollToBottom: E,
            releasePinHold: _,
            showsLatest: M,
            showsLatestRef: P,
            handleShowsLatestChange: R,
            updatePin: T,
        } = (function (e) {
            let t = a.useRef(!0),
                [n, l] = a.useState(!0),
                [r, i] = a.useState(!0),
                s = a.useRef(!1),
                u = a.useRef(!1),
                o = a.useRef(0),
                c = a.useCallback(() => {
                    ((u.current = !1), (s.current = !0), (t.current = !1), l(!1));
                }, []),
                d = a.useCallback(() => {
                    ((s.current = !1), (t.current = !0), i(!0), l(!0));
                }, []),
                f = a.useCallback(() => {
                    ((s.current = !1), (u.current = !1));
                }, []),
                m = a.useCallback(() => {
                    let t = e.current;
                    if (null == t) return;
                    ((u.current = !0), t.scrollToBottom());
                    let n = t.getScrollerNode();
                    null != n && (o.current = n.scrollTop);
                }, [e]),
                [h, g] = a.useState(!0),
                p = a.useRef(!0),
                x = a.useCallback((e) => {
                    ((p.current = e), g(e));
                }, []);
            a.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of dd) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dd) t.removeEventListener(e, f);
                    };
                }
            }, [e, f]);
            let v = a.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getScrollerNode(),
                    a = r?.scrollTop ?? 0,
                    c = a < o.current;
                o.current = a;
                let d = n.getDistanceFromBottom();
                if (u.current) {
                    if (!c && t.current && p.current) return;
                    u.current = !1;
                }
                let f = !s.current && d < 32 && p.current;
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
        L = a.useCallback(() => {
            (N(), w.current?.showLatest(E));
        }, [N, E]),
        $ = a.useCallback(() => {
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
        D = a.useCallback(() => {
            (T(), w.current?.handleScroll());
            let e = k.current;
            null != e && (e.position = A.current ? null : (w.current?.snapshot() ?? null));
        }, [T, A]),
        O = a.useContext(eG.A) === l;
    a.useLayoutEffect(() => {
        if (!O) return;
        let e = { position: eB.A.getProjectView(l).chatScroll };
        return ((k.current = e), () => (0, eU.g7)(l, { chatScroll: e.position }));
    }, [O, l]);
    let q = a.useRef(!O);
    (a.useLayoutEffect(() => {
        if (q.current || !(0, nq.i_)(m)) return;
        q.current = !0;
        let e = eB.A.getProjectView(l).chatScroll;
        null != e && w.current?.restore(e) !== !0 && null != k.current && (k.current.position = null);
    }, [m, l]),
        a.useLayoutEffect(() => {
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
        a.useEffect(() => {
            (0, eS.ensureConnection)(l);
        }, [l]),
        (0, id.E1)(l, (0, nD.j)()));
    let F = (function (e) {
            let t = (0, e5.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([l2.A], () => (null == n ? null : (l2.A.getGuild(n)?.name ?? null))),
                [r, i] = a.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: eu.intl.format("channel" === s ? es.default["1cm4fj"] : es.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(l),
        G = (function (e) {
            let t = (0, c.bG)([ia.A], () => ia.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : is.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = ii.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eu.intl.format(es.default["bw/n4C"], { helpdeskURL: e })
                            : eu.intl.format(es.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eu.intl.formatToPlainString(es.default.GHgG2B, { percent: l, limit: n }) };
        })(l),
        U =
            ((t = (0, c.bG)([rK.A], () => rK.A.getFailure(l))),
            (n = a.useCallback(() => (0, rW.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: eu.intl.format(es.default.Up6Ssw, { reason: t }),
                      retry: { text: eu.intl.string(es.default["ywA+ET"]), onClick: n },
                  }),
        B = (0, c.bG)([rK.A], () => rK.A.getSetupStartedAt(l), [l]),
        z = a.useCallback(
            (e, t) => {
                (L(), (0, eS.dv)(l, e, t));
            },
            [L, l],
        ),
        K = a.useCallback(
            (e, t, n) => {
                (null != n && L(), (n ?? z)(e, t));
            },
            [L, z],
        ),
        W = a.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of n9)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eS.re)(e, l.nonce),
                        (function (e) {
                            let t = n9.get(e);
                            (n9.delete(e), lt(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                rX.A.isThinking(l)) &&
                (0, eS.fu)(l);
        }, [l]),
        H = a.useCallback(
            (e) => {
                (L(), (0, ll.RQ)(l, e.implementation_prompt));
            },
            [L, l],
        ),
        V = a.useCallback(
            (e) => {
                (L(), (0, ll.RQ)(l, e));
            },
            [L, l],
        ),
        [X, Y] = (function (e) {
            let [t, n] = a.useState(() => ih(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? ih(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        Z = a.useCallback(() => z(eu.intl.string(es.default["t5CN3+"])), [z]),
        Q = a.useCallback(
            (e, t, n) => {
                (L(), (0, ll.RQ)(l, e, { clarificationAnswers: t, attachments: n }));
            },
            [L, l],
        ),
        J = a.useCallback((e) => (0, rI.X)(l, e), [l]),
        ee = a.useCallback((e) => (0, tZ.vX)(l, e), [l]),
        et = a.useCallback((e) => (0, t0.gn)(l, "chat", Array.from(e), ee), [l, ee]),
        en = r?.status === "restoring",
        el = "open" === h && !en,
        er = m[m.length - 1],
        ei = er?.render_id ?? null,
        ea = null != er && "assistant" === er.role && null != er.proposal,
        eo = er?.role === "assistant" ? (er.proposal ?? null) : null,
        ec = null != eo ? er.id : null,
        ed = a.useMemo(() => rD(m), [m]),
        ef = a.useRef(!1),
        eh = a.useRef(null),
        eg = a.useRef(!0);
    (a.useEffect(
        () => (
            (eg.current = !0),
            () => {
                eg.current = !1;
            }
        ),
        [],
    ),
        a.useEffect(() => {
            eh.current = null;
        }, [l]),
        a.useEffect(() => {
            (el && null != ed) || (eh.current = null);
        }, [el, ed]));
    let ep = a.useRef({
        canSend: el,
        pendingProposalMessageId: ec,
        pendingPlanId: ed,
        lastMessageKey: ei,
        projectId: l,
    });
    a.useLayoutEffect(() => {
        ep.current = { canSend: el, pendingProposalMessageId: ec, pendingPlanId: ed, lastMessageKey: ei, projectId: l };
    }, [el, ec, ed, ei, l]);
    let ex = a.useCallback(async () => {
            let e = ed ?? ec,
                t = null != e && eh.current?.key === e && eh.current.lastMessageKey === ei;
            if (!ef.current && el && !t) {
                ef.current = !0;
                try {
                    if ((L(), null != eo && !(await r$(l, eo)))) return;
                    let e = ep.current;
                    if (!eg.current || !e.canSend || e.projectId !== l || e.pendingProposalMessageId !== ec) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eh.current?.key === t && eh.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eh.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, ll.RQ)(l, eu.intl.string(es.default.Zc7gML)));
                } finally {
                    ef.current = !1;
                }
            }
        }, [el, L, l, eo, ec, ed, ei]),
        [ev, eb] = a.useState(null),
        ej = a.useMemo(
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
        ew = a.useCallback(() => {
            null != ey && eb(ey.id);
        }, [ey]),
        [ek, eA] = a.useState(null),
        eC = (function (e) {
            let [t, n] = a.useState(null),
                l = a.useRef(null),
                r = a.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                i = t?.projectId === e ? t : null,
                s = a.useCallback(
                    (t, n) =>
                        r({
                            projectId: e,
                            request: {
                                id: `manual:${e}:${Date.now()}`,
                                summary: eu.intl.string(es.default["o2++BO"]),
                                prompt: t.trim().slice(0, 4e3),
                            },
                            clearComposer: n,
                        }),
                    [e, r],
                ),
                u = a.useCallback(() => r(null), [r]),
                o = a.useCallback(
                    (e) => {
                        let t = l.current;
                        t?.request.id === e && (t.clearComposer(), r(null));
                    },
                    [r],
                );
            return { request: i?.request ?? null, open: s, close: u, sent: o };
        })(l),
        eI = er?.appBuildRequest != null && (0, nq.BL)(er) && er.appBuildRequest.id !== ek ? er.appBuildRequest : null,
        eN = eC.request ?? (null == ey ? eI : null),
        eE = null == eC.request ? ey : null,
        e_ = null != eN && eN === eC.request,
        { close: eM, sent: eP } = eC,
        eR = eC.request?.id,
        eT = a.useCallback(() => {
            e_ ? eM() : null != eN && eA(eN.id);
        }, [eN, e_, eM]),
        eL = a.useCallback(
            (e) => {
                (null != eR && eP(eR),
                    (0, d.P0)({
                        text: eu.intl.formatToPlainString(es.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eR, eP],
        ),
        e$ = (function (e, t) {
            let n = (0, c.bG)([rV.A], () => rV.A.getSettings(e), [e]),
                l = r3(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ie;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nq.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, rH.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = r4(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: r7(e.id, t, l),
                                              superseded: r5(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = r9(i, t);
                                return a > 0 ? { id: r.id, needed: a, form: s } : null;
                            }
                            return null;
                        })(t, n, l),
                    [t, n, l],
                ),
                [i, s] = a.useState(null),
                u = r?.id,
                o = a.useCallback(() => {
                    null != u && s(u);
                }, [u]);
            return { ask: null != r && r.id !== i ? r : null, dismiss: o };
        })(l, m),
        [eD, eO] = a.useState(null),
        eq = eE?.id ?? eN?.id,
        eF = null != ey || null != eN;
    a.useLayoutEffect(() => {
        let e = y.current?.getScrollerNode(),
            t = eD?.firstElementChild;
        if (null == eD || null == e || !(0, tX.vq)(t, HTMLElement) || null == eq) return;
        function n() {
            A.current && E();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eD.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eD, eq, y, E, A]);
    let ez = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([rX.A], () => rX.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([rX.A], () => rX.A.isHistoryUnavailable(l), [l]),
            connState: h,
        }),
        eK = !(0, nq.i_)(m),
        eW = "loading" === ez && eK,
        eH = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dF[e % dF.length];
        }, [l]),
        eV = ea ? eu.intl.string(es.default.Zc7gML) : "greeting" === ez && eK ? eH : null,
        eX = a.useMemo(() => {
            for (let e = m.length - 1; e >= 0; e--) {
                let t = m[e];
                if ("assistant" === t.role && !(0, nq.BL)(t)) return t;
            }
        }, [m]),
        eY = null != eX,
        eZ = (0, rO.XY)(l, f, eY, X),
        eQ = a.useMemo(() => m.filter((e) => "user" === e.role && "queued" === e.disposition), [m]),
        eJ = null != eX ? (0, iu.S)(eX) : void 0,
        e0 = ea && el ? ex : void 0,
        e1 = a.useCallback(() => {
            let e = ep.current;
            eg.current &&
                e.canSend &&
                e.projectId === l &&
                null != e.pendingPlanId &&
                (eh.current?.key !== e.pendingPlanId || eh.current.lastMessageKey !== e.lastMessageKey) &&
                ((eh.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                L(),
                (0, ll.RQ)(l, eu.intl.string(es.default.EMgIuY)));
        }, [L, l]),
        [e2, e3] = a.useState(null),
        [e4, e7] = a.useState(eY);
    (e4 !== eY && (e7(eY), eY || e3(null)),
        a.useEffect(() => {
            if (!eY) return;
            let e = y.current?.getScrollerNode(),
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
        }, [eY, eX?.steps, M]));
    let e8 = M ? e2 : "bottom",
        e6 = a.useMemo(() => (null != eX ? (0, nG.b9)(eX.steps) : ""), [eX]),
        e9 = a.useMemo(() => (null != eX ? ((0, nO.lt)(eX.steps) ?? eX.todos) : void 0), [eX]),
        te = eX?.provisionalTodo,
        tt = null != eX && nF(eX),
        tn = a.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), i_((0, nO.Jf)(e, !0).tasks)) : void 0;
        }, [eX]);
    return (0, i.jsxs)("section", {
        ref: j,
        "data-conjure-chat": !0,
        className: dq.TE,
        children: [
            el
                ? (0, i.jsx)(n$.A, {
                      title: eu.intl.string(es.default.gy7byi),
                      description: eu.intl.string(es.default["dkv/WO"]),
                      icons: dO.ir,
                      onDrop: et,
                  })
                : null,
            (0, i.jsx)(n6, {
                onJumpToActivity: $,
                line: e6,
                placement: eY && "top" === e8 ? "top" : null,
                todos: e9,
                todosLive: tt,
                provisionalTodo: te,
                agents: tn,
            }),
            (0, i.jsxs)("div", {
                className: dq.JX,
                children: [
                    (0, i.jsx)(nR.Ch, {
                        ref: y,
                        onScroll: D,
                        scrollbarGutter: eW ? "both-edges" : "stable",
                        className: I ? dq.N$ : `${dq.N$} ${dq.hB}`,
                        children: (0, i.jsx)(io.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(dm, {
                                projectId: l,
                                messages: m,
                                emptyState: ez,
                                liveClarificationId: eE?.id,
                                onPickIdea: el ? H : void 0,
                                onAskForIdeas: el ? Z : void 0,
                                draftHasText: X,
                                onApprovePlan: el ? e1 : void 0,
                                onRestoreVersion: en || eY ? void 0 : s,
                                onCardReply: el ? V : void 0,
                                scrollerRef: y,
                                stickToBottomRef: A,
                                pinned: C,
                                onUnpin: S,
                                onPinToBottom: N,
                                onScrollToBottom: E,
                                handleRef: w,
                                onShowsLatestChange: R,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: dq.NJ,
                        children: (0, i.jsx)(dD, {
                            projectId: l,
                            thinking: eY,
                            turnStartedAt: eJ,
                            restoring: en,
                            remixStartedAt: B,
                            recalling: eW,
                            thinkingActivity: p,
                            compacting: x,
                            saving: v,
                            projectUsage: g,
                            connState: h,
                            queued: eQ,
                        }),
                    }),
                    null == eE
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eO,
                              className: dq.B5,
                              children: (0, i.jsx)(
                                  rA,
                                  { projectId: l, clarification: eE, onSubmit: el ? Q : void 0, onDismiss: ew },
                                  eE.id,
                              ),
                          }),
                    null == eN
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eO,
                              className: dq.B5,
                              children: (0, i.jsx)(
                                  ld,
                                  { projectId: l, request: eN, canSend: el, onDismiss: eT, onSent: e_ ? eL : void 0 },
                                  eN.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dq.Jx,
                children: [
                    (0, i.jsx)(n6, {
                        onJumpToActivity: $,
                        line: e6,
                        placement: eY && "bottom" === e8 ? "bottom" : null,
                        todos: e9,
                        todosLive: tt,
                        provisionalTodo: te,
                        agents: tn,
                    }),
                    null == eZ ? null : (0, i.jsx)(rz, { pending: eZ }, eZ.publishTurnId),
                    null == U
                        ? null
                        : (0, i.jsx)("div", {
                              className: dq.qB,
                              children: (0, i.jsx)(nT.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: U.message,
                                  action: U.retry,
                              }),
                          }),
                    null == F
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dq.Db,
                              children: [
                                  (0, i.jsx)(nT.w, { type: "warning", role: "status", message: F.message }),
                                  (0, i.jsx)("div", {
                                      className: dq.jU,
                                      children: (0, i.jsx)(em.m, {
                                          text: eu.intl.string(eu.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(td.K, {
                                              "aria-label": eu.intl.string(eu.t.WAI6xu),
                                              icon: nL.XSmallIcon,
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
                        : (0, i.jsx)("div", {
                              className: dq.qB,
                              children: (0, i.jsx)(nT.w, {
                                  type: G.blocked ? "critical" : "warning",
                                  role: G.blocked ? "alert" : "status",
                                  message: G.message,
                              }),
                          }),
                    null == e$.ask ? null : (0, i.jsx)(ir, { projectId: l, ask: e$.ask, onDismiss: e$.dismiss }),
                    (0, i.jsx)(od, {
                        projectId: l,
                        escapeScopeRef: o,
                        canSend: el,
                        running: eY,
                        restoring: en,
                        onSend: K,
                        onInterrupt: el ? W : void 0,
                        onUploadFile: ee,
                        onImport: u,
                        onSendToOtherProjects: eF ? void 0 : eC.open,
                        onApprove: e0,
                        suggestion: eV,
                        questionOpen: eF,
                        secretPending: e$.ask?.form.kind === "keys",
                        modelSettings: b,
                        onModelSettingsChange: J,
                        onDraftHasTextChange: Y,
                        aiPaused: G?.blocked === !0,
                        visible: f,
                    }),
                ],
            }),
        ],
    });
}
var dU = n(283973);
function dB(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [e3.Ay],
            () => {
                let e = e3.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e3.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = a.useRef(null);
    if (null == l) return null;
    let s = eu.intl.string(es.default["08CnFY"]);
    return (0, i.jsx)(tc.Q, {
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
            return (0, i.jsx)(tW.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: dU.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var dz = n(761508),
    dK = n(209695);
function dW(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function dH(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function dV(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function dX(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function dY(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function dZ(e) {
    return eu.intl.string("preview" === e ? es.default["2yLYlG"] : es.default.eiAi57);
}
let dQ = ["all", "preview", "stable", "web"];
function dJ(e) {
    switch (e.reason) {
        case "local":
            return eu.intl.string(es.default.mUeKML);
        case "unconfigured":
            return eu.intl.string(es.default.bGefb5);
        case "unauthorized":
            return eu.intl.string(es.default.KLx6Bb);
        default:
            return null != e.detail
                ? eu.intl.formatToPlainString(es.default.t09Q6q, { detail: e.detail })
                : eu.intl.string(es.default["t+tG59"]);
    }
}
function d0(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eu.intl.formatToPlainString(es.default["XO/bN4"], {
              p50: dW(e.memory_p50_bytes ?? 0),
              p999: dW(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let d1 = {
    db: () => es.default["7l+DFG"],
    db_preview: () => es.default.FAuffi,
    runtime: () => es.default["Gkl+ab"],
    runtime_preview: () => es.default.ynpJzv,
    bot: () => es.default["5/i0cj"],
    bot_preview: () => es.default.m2jsnw,
};
var d2 = n(911608),
    d3 = n(177427),
    d4 = n(400154);
function d5(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: d4.Mf, children: t });
}
function d7(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: d3.KE,
        children: [
            (0, i.jsx)("div", {
                className: d3.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(nz.y, { type: nz.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eu.intl.string(es.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eu.intl.formatToPlainString(es.default.INVO50, { time: dX(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(x.$, { variant: "secondary", size: "sm", text: eu.intl.string(es.default.oKEgiu), onClick: l }),
        ],
    });
}
function d8(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function d6(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: d3.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(p.E, { variant: "body-xs/semibold", color: "text-muted", className: d3.Gf, children: t }),
            n,
        ],
    });
}
function d9(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: d3.N8,
        children: [
            (0, i.jsxs)("div", {
                className: d3.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: d3.kS,
                        children: [a, (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: d3.kS,
                        children: [
                            s,
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function fe(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: d3.N8,
        children: [
            (0, i.jsxs)("div", {
                className: d3.x7,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(d2.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? d3.dh : void 0,
            }),
        ],
    });
}
function ft(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(d9, {
            label: eu.intl.string(es.default.SXP7pD),
            value: eu.intl.string(es.default.E5hKVi),
            hint: dJ(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(d9, {
            label: eu.intl.string(es.default.SXP7pD),
            value: "\u2014",
            hint: eu.intl.string(es.default.AGvoMJ),
        });
    let l = d0(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(d9, { label: eu.intl.string(es.default["H/X+FI"]), value: dH(n.cpu_ms) }),
            null != l ? (0, i.jsx)(d9, { label: eu.intl.string(es.default.lmFmMO), value: l }) : null,
        ],
    });
}
function fn(e) {
    let { analytics: t } = e,
        n = eu.intl.string(es.default.LoZwWn);
    if ("ok" !== t.status) return (0, i.jsx)(d6, { title: n, children: (0, i.jsx)(d8, { children: dJ(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? d1[t] : null) ? eu.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(d6, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(d8, { children: eu.intl.string(es.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          d9,
                          {
                              label: n,
                              value: eu.intl.formatToPlainString(es.default["w/2voO"], { cpu: dH(t.cpu_ms) }),
                              hint: d0(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function fl(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(d6, {
            title: t,
            children: s.length > 0 ? s : (0, i.jsx)(d8, { children: eu.intl.string(es.default.umcjif) }),
        })
    );
}
function fr(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(d9, {
                      label: eu.intl.formatToPlainString(es.default["01ZMS4"], { env: dZ(n) }),
                      value: ((t = l.connected), eu.intl.string(t ? es.default.Wv025I : es.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(d9, {
                      label: eu.intl.string(es.default["z1dh+F"]),
                      value: dV(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${dX(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(d9, { label: eu.intl.string(es.default.Iz5GnJ), value: dV(l.guild_count) }),
                  (0, i.jsx)(d9, {
                      label: eu.intl.string(es.default["7UqtNv"]),
                      value: dV(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eu.intl.formatToPlainString(es.default.MasSly, {
                                    code: l.last_close_code,
                                    time: dX(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default["x3+JXJ"]),
                            value: dV(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, i.jsx)(d9, { label: dZ(n), value: eu.intl.string(es.default.lTHQss) });
}
function fi(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(d9, {
        label: dZ(t),
        value: eu.intl.formatToPlainString(es.default["Xq+wHT"], {
            requests: dV(n.requests),
            failures: dV(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eu.intl.formatToPlainString(es.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: dX(n.last_failure.at),
                  })
                : eu.intl.formatToPlainString(es.default["7KlGT6"], { time: dX(n.since) }),
    });
}
function fa(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(d9, {
                label: eu.intl.formatToPlainString(es.default["92gVTm"], { env: dZ(t) }),
                value: dV(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    d9,
                    {
                        label: eu.intl.formatToPlainString(es.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eu.intl.formatToPlainString(es.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eu.intl.formatToPlainString(es.default.wxAWNv, { time: dX(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function fs(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(d9, {
        label: dZ(t),
        value: eu.intl.formatToPlainString(es.default.suAOj9, { calls: dV(n.calls), errors: dV(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fu(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(d6, {
            title: t,
            children: (0, i.jsx)(d8, { children: eu.intl.string(es.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, i.jsxs)(d6, {
        title: t,
        children: [
            (0, i.jsx)(d9, {
                label: eu.intl.string(es.default.xtD4Zp),
                value: dV(n.requests),
                hint: eu.intl.formatToPlainString(es.default["7KlGT6"], { time: dX(n.since) }),
            }),
            (0, i.jsx)(d9, { label: eu.intl.string(es.default.gfRhR3), value: dV(n.errors), critical: n.errors > 0 }),
            r
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fe, {
                              label: eu.intl.string(es.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: dH,
                          }),
                          (0, i.jsx)(d9, {
                              label: eu.intl.string(es.default.mSKImM),
                              value: dH(n.cpu_ms_total / n.requests),
                              hint: eu.intl.formatToPlainString(es.default.JqMU05, {
                                  total: dH(n.cpu_ms_total),
                                  wall: dH(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(d9, {
                      label: eu.intl.string(es.default.LEJ5r3),
                      value: eu.intl.string(es.default["2Ekb2b"]),
                      hint: eu.intl.string(es.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, i.jsx)(d9, { label: eu.intl.string(es.default.xvmL1D), value: dH(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, i.jsx)(d9, {
                      label: eu.intl.string(es.default["4sQYwH"]),
                      value: dV(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, i.jsx)(d9, {
                label: eu.intl.string(es.default.bQenOy),
                value: dV(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eu.intl.formatToPlainString(es.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, i.jsx)(d9, { label: eu.intl.string(es.default.xgpn4Y), value: dY(n.build) }) : null,
        ],
    });
}
function fo(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: eu.intl.string(es.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: dZ("preview"), metrics: l },
                  { key: "stable", label: dZ("stable"), metrics: n },
              ];
    return (0, i.jsx)(d6, {
        title: eu.intl.string(es.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(d9, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(d9, {
                                  label: eu.intl.formatToPlainString(es.default.u7kJJ4, { env: n }),
                                  value: dW(l.r2_bytes),
                                  hint: eu.intl.formatToPlainString(
                                      l.r2_truncated ? es.default.lH0oQw : es.default.m9h02S,
                                      { count: dV(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, i.jsx)(fe, {
                                        label: eu.intl.formatToPlainString(es.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: s.db_bytes,
                                        formatValue: dW,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function fc(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)(d5, {
        children: [
            (0, i.jsx)(d7, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fu, {
                              title: eu.intl.string(es.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(fu, {
                              title: eu.intl.string(es.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(fo, { status: t }),
                          null != t.bot
                              ? (0, i.jsx)(fl, {
                                    title: eu.intl.string(es.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fr, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, i.jsx)(fl, {
                                    title: eu.intl.string(es.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fi, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, i.jsx)(fl, {
                                    title: eu.intl.string(es.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fa, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, i.jsx)(fl, {
                                    title: eu.intl.string(es.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(fs, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, i.jsx)(fn, { analytics: t.analytics }) : null,
                          (0, i.jsxs)(d6, {
                              title: eu.intl.string(es.default.fQMpFp),
                              children: [
                                  (0, i.jsx)(d9, {
                                      label: dZ("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? dY(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, i.jsx)(d9, {
                                      label: dZ("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? dY(t.deployments.stable_build)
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
var fd = n(207438),
    ff = n(683438),
    fm = n(564218),
    fh = n(488412),
    fg = n(667931);
function fp(e, t) {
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
var fx = n(36986),
    fv = n(311540),
    fb = n(747653),
    fj = n(234096);
function fy(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var fw = n(296032),
    fk = n(872892);
let fA = { running: fk.Vf, ok: fk.mo, error: fk.Sr };
function fC(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${fk.Om} ${fA[t]}`, role: "img", "aria-label": fh.Pv[t] });
}
function fI(e, t) {
    (0, e$.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fS(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(eh.D, {
        className: fk.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: fk.sU,
                children: [
                    (0, i.jsx)(fC, { status: (0, fg.lQ)(t) }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: fk._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, fh.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(p.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, fh.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fN(e) {
    let { projectId: t, traces: n } = e,
        l = a.useRef(null),
        r = a.useCallback(() => {
            let e = JSON.stringify({
                kind: "conjure.timing_traces",
                version: 1,
                project_id: t,
                exported_at: new Date().toISOString(),
                traces: n,
            });
            (0, fm.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tc.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tu.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(to.rX, {
                    children: (0, i.jsx)(to.Dr, {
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
            return (0, i.jsx)(td.K, {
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
function fE(e) {
    let t,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        { projectId: m } = e,
        [h, g] = a.useState(""),
        x =
            ((t = (0, c.yK)([c1.A], () => c1.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [e3.Ay],
                () => {
                    let e = e3.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([fb.A], () => fb.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, fj.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => fp(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        fp(
                            s.map((e) => e.trace),
                            h,
                        ),
                    )),
                    s.filter((t) => e.has(t.trace))
                );
            }, [s, h])),
            (d = a.useMemo(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(fy(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(fy(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, fv.J)(fx.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return x.isEmpty
        ? (0, i.jsxs)("div", {
              className: fk.Ie,
              children: [
                  (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: fk.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: fk.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: fk.fH,
                              children: (0, i.jsx)(ff.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(fN, { projectId: m, traces: x.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nR.Ch, {
                      className: fk.XG,
                      children: [
                          (0, i.jsx)(fw.A, { stats: x.workerStats }),
                          0 === x.entries.length
                              ? (0, i.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: fk.p_,
                                    "aria-label": "Traces",
                                    children: x.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(fS, {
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
                                                            fI(e, t.trace.id);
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
var f_ = n(678708),
    fM = n(414499),
    fP = n(714800),
    fR = n(81466),
    fT = n(424383),
    fL = n(816943),
    f$ = n(268791),
    fD = n(514042),
    fO = n(738188),
    fq = n(872351),
    fF = n(708988),
    fG = n(150934),
    fU = n(417270);
let fB = "Restart Agent",
    fz = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fK(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fW(e, t) {
    return { label: e, value: null != t && "" !== t ? dX(t) : "Unknown", icon: "calendar" };
}
function fH(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fV(e, t, n, l) {
    let [r, i] = fz[n.status];
    return { label: e, value: `${fH(n.bytes)} of ${fH(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fX(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = dX(e.at);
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
let fY = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fZ(e) {
    let t = `container ${fK(e.local)} \xb7 remote ${fK(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fY[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${dV(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${dV(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${dV(n)} Ahead, ${dV(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fQ = ["main", "wip"],
    fJ = {
        checkout: f_.FolderIcon,
        edit: lE.PencilIcon,
        remote: fM.CloudIcon,
        commits: fP.ListNumberedIcon,
        calendar: fR.CalendarIcon,
        save: fT.SaveIcon,
        objects: s8.ServerIcon,
        download: fL.CloudDownloadIcon,
        size: f$.SpeedometerIcon,
        file: fD.FileIcon,
    },
    f0 = {
        ok: [us.CircleCheckIcon, nl.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fO.WarningIcon, nl.A.colors.ICON_FEEDBACK_WARNING],
        error: [uE.CircleXIcon, nl.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fq.ArrowSmallUpIcon, nl.A.colors.ICON_MUTED],
        behind: [fF.ArrowSmallDownIcon, nl.A.colors.ICON_MUTED],
    };
function f1(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([c1.A], () => c1.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, fd.DK)(t), [t]),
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
                    `Updated ${dX(r)}`,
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
    return (0, i.jsxs)(d6, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: d4.Lj,
                children:
                    "" !== l.line &&
                    (0, i.jsx)(p.E, {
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
                    if (!e.running || null != e.localError) return [fX(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fX(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : dV(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fQ.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fZ))
                        : l.push(
                              { label: "Main", value: fK(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fK(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? dV(e.commits) : "Unknown", icon: "commits" },
                            fW("Oldest Commit", e.oldest),
                            fW("Newest Commit", e.newest),
                            fX(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${dV(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${dV(t.loose)} loose (${dW(t.looseBytes)}) \xb7 ${dV(t.packed)} packed in ${n} (${dW(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${dV(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${dV(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fV(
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
                                  fV("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = fJ[r],
                        [u, o] = null != a ? f0[a] : [null, void 0];
                    return (0, i.jsx)(
                        d9,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nl.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function f2(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([c1.A], () => c1.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, fd.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = c1.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, fd.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cn.h.dispatch({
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
            let u = a.useCallback(() => (0, fd.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fB,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, el.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: d4.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: d4.nM,
                children: [
                    (0, i.jsx)(fG.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fU.RetryIcon,
                        text: fB,
                        loading: l,
                        disabled: l,
                        onClick: d,
                    }),
                ],
            }),
            (0, i.jsx)(p.E, {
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
                            return `Restarted \xb7 new instance since ${dX(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${dX(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function f3(e, t) {
    return (0, i.jsx)(d9, {
        label: e,
        value: eu.intl.formatToPlainString(es.default.yHJxuP, { count: dV((0, dI.aM)(t)) }),
        hint: `${dV(t.input_tokens)} in \xb7 ${dV(t.output_tokens)} out \xb7 ${dV(t.cache_read_input_tokens)} cache read`,
    });
}
function f4(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        m,
        { projectId: h, status: g, fetchState: v, onRefresh: b } = e,
        {
            lastTurn: j,
            lastCompaction: y,
            lastDecline: w,
            forceState: k,
            restartState: A,
            turnRunning: C,
            handleForceCompaction: I,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, c.bG)([c1.A], () => c1.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([c1.A], () => c1.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([c1.A], () => c1.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([c1.A], () => c1.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([c1.A], () => c1.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([rX.A], () => rX.A.isThinking(h), [h])),
        (o = a.useCallback(() => (0, fd.Lj)(h), [h])),
        (d = a.useCallback(() => (0, fd.Lj)(h, !0), [h])),
        (f = a.useCallback(() => (0, fd.bq)(h), [h])),
        (m = g?.agent?.limits ?? null),
        {
            lastTurn: t,
            lastCompaction: n,
            lastDecline: l,
            forceState: r,
            restartState: s,
            turnRunning: u,
            handleForceCompaction: o,
            handleForceCompactionOverride: d,
            handleRestartWorkspace: f,
            lifetime: g?.agent?.lifetime ?? null,
            limits: m,
            session: g?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? m?.context_window_tokens ?? null,
        });
    return (0, i.jsxs)("div", {
        className: d4.Mf,
        children: [
            (0, i.jsx)(d7, { generatedAt: g?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, i.jsx)(d6, {
                title: eu.intl.string(es.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eu.intl.string(es.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(d9, {
                                      label: eu.intl.string(es.default["9nqym2"]),
                                      value: dV((0, dI.a7)(E.cost_usd)),
                                      hint: eu.intl.formatToPlainString(es.default.NCdUIh, { count: dV(E.turns) }),
                                  }),
                                  f3(eu.intl.string(es.default.xtxP0e), E.orchestrator),
                                  f3(eu.intl.string(es.default["9Sj3SX"]), E.codegen),
                                  f3(eu.intl.string(es.default.ANCEo3), (0, dI.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(d9, {
                                          label: eu.intl.string(es.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${dV(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(d6, {
                title: eu.intl.string(es.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eu.intl.string(es.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  f3(eu.intl.string(es.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(d9, {
                                      label: eu.intl.string(es.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dI.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(d6, {
                title: eu.intl.string(es.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fe, {
                                      label: eu.intl.string(es.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: dV,
                                  }),
                                  (0, i.jsx)(d9, {
                                      label: eu.intl.string(es.default.mRbSns),
                                      value: `${dV(y.tokensBefore)} \u{2192} ${dV(y.tokensAfter)}`,
                                      hint: eu.intl.formatToPlainString(es.default.Vq3skS, {
                                          count: dV(y.retainedMessages),
                                          time: dX(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eu.intl.formatToPlainString(es.default.GMLCNv, { ceiling: dV(P) })
                                      : eu.intl.string(es.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default["4BX5KK"]),
                            value: `${dV(w.projected)} / ${dV(w.threshold)}`,
                            critical: !0,
                            hint: eu.intl.formatToPlainString(es.default["6ngCax"], { time: dX(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: d4.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eu.intl.string(es.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: I,
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eu.intl.string(es.default.wox6Ev);
                                    if ("pending" === e) return eu.intl.string(es.default.OcPHQ1);
                                    let t = dX(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eu.intl.formatToPlainString(es.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? es.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? es.default.YZb4hK
                                              : es.default.ZoUSVK;
                                    return eu.intl.formatToPlainString(n, {
                                        reason: e.reason ?? "no reason given",
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(x.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eu.intl.string(es.default.ZxG2AI),
                                            onClick: S,
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eu.intl.string(es.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: d4.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eu.intl.string(es.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || C,
                                onClick: N,
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eu.intl.string(es.default.mlok8D);
                                    if ("pending" === e) return eu.intl.string(es.default["1ugSyK"]);
                                    let t = dX(e.observedAt);
                                    return eu.intl.formatToPlainString(
                                        "restarted" === e.outcome ? es.default["76mfqO"] : es.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(f2, { projectId: h }),
                ],
            }),
            (0, i.jsx)(f1, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, i.jsxs)(d6, {
                    title: eu.intl.string(es.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(d9, {
                                        label: eu.intl.string(es.default.CLXHAs),
                                        value: dX(M.instance_since),
                                        hint: eu.intl.string(es.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(d9, {
                                        label: eu.intl.string(es.default["8V8e1Z"]),
                                        value: dV(M.sockets),
                                    }),
                                    (0, i.jsx)(d9, {
                                        label: eu.intl.string(es.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eu.intl.string(es.default.Wv025I)
                                            : eu.intl.string(es.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(d9, {
                                            label: eu.intl.string(es.default["3oUYnv"]),
                                            value: dV(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, i.jsx)(ft, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(d6, {
                    title: eu.intl.string(es.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default.IlDBN3),
                            value: dV(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default["ZdzKR+"]),
                            value: eu.intl.formatToPlainString(es.default.yHJxuP, {
                                count: dV(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default.cIhN2W),
                            value: eu.intl.formatToPlainString(es.default.yHJxuP, {
                                count: dV(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(d9, {
                            label: eu.intl.string(es.default["+fOn/q"]),
                            value: dV(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(d9, { label: eu.intl.string(es.default.kIHga0), value: dV(_.max_build_attempts) }),
                        (0, i.jsx)(d9, { label: eu.intl.string(es.default.Iw03yW), value: dV(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var f5 = n(237528),
    f7 = n(629584),
    f8 = n(697361),
    f6 = n(531893);
function f9(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: f6.ut,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eu.intl.string(es.default.h1SE6R),
              }),
          });
}
function me(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: f6.qf,
              children: [
                  (0, i.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eu.intl.string(es.default.h1SE6R),
                  }),
                  (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eu.intl.string(es.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: f6.qf,
              children: [
                  (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function mt(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: f6.ps,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eu.intl.string(es.default.V7Ri8H),
              }),
          })
        : null;
}
var mn = n(109079);
let ml = a.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, s] = a.useState(!1),
        u = a.useId(),
        o = a.useMemo(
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
    return (0, i.jsxs)("div", {
        className: mn.vK,
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: mn.Mt,
                selectable: !0,
                children: (0, f8.R)(n.ts) ?? n.ts,
            }),
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: mn.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: mn.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: mn.Cq, children: (0, i.jsx)(f5.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: mn.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(f5.v, {
                                text: eu.intl.string(es.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, i.jsxs)(p.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, i.jsxs)(eh.D, {
                                      className: mn.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": eu.intl.string(es.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(lP.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(nH.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, i.jsxs)(p.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  eu.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? es.default.kUhyUv
                                                          : es.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, i.jsx)(p.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: mn.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, i.jsx)(p.E, {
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
function mr(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([dK.A], () => dK.A.getLogs(t), [t]),
        l = (0, c.bG)([dK.A], () => dK.A.getHistoryState(t, "logs")),
        [r, s] = a.useState("all"),
        [u, o] = a.useState(""),
        d = a.useMemo(() => {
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
        f = a.useRef(null),
        m = a.useRef(!0);
    a.useEffect(() => {
        m.current && f.current?.scrollToBottom();
    }, [d]);
    let h = a.useCallback(() => {
            let e = f.current;
            null != e && (m.current = 32 > e.getDistanceFromBottom());
        }, []),
        g = a.useMemo(
            () =>
                dQ.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return dZ(e);
                            case "web":
                                return eu.intl.string(es.default.IVzfVV);
                            default:
                                return eu.intl.string(es.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: mn.$F,
        children: [
            (0, i.jsxs)("div", {
                className: mn.y4,
                children: [
                    (0, i.jsx)(f7.I, {
                        look: "pill",
                        "aria-label": eu.intl.string(es.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: mn.KT,
                        children: (0, i.jsx)(ff.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: eu.intl.string(es.default["m2+37Y"]),
                            "aria-label": eu.intl.string(es.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, i.jsx)(f9, { state: l }),
            (0, i.jsxs)(nR.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: mn.sx,
                children: [
                    (0, i.jsx)(mt, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(me, {
                              state: l,
                              emptyTitle: eu.intl.string(es.default.S7qlPG),
                              emptyBody: eu.intl.string(es.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eu.intl.string(es.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(ml, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var mi = n(592465);
function ma(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eM.BQ)(),
        [r, s] = a.useState(() => (l && eE?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([c1.A], () => c1.A.getStatus(t), [t]),
        o = (0, c.bG)([c1.A], () => c1.A.getFetchState(t), [t]),
        f = a.useCallback(() => {
            ((0, fd.R7)(t), (0, fd.DK)(t));
        }, [t]);
    (a.useEffect(() => f(), [f]), a.useEffect(() => (0, eS.Rw)(t), [t]));
    let m = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eE || eE.projectId !== e) return null;
            let { traceId: t } = eE;
            return ((eE = null), t);
        })(t);
        return null != e && (fI(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        m();
    }, [m]),
        e_(t, () => {
            m() && s("trace");
        }));
    let h = a.useCallback(() => {
            (0, cP.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: c1.A.getStatus(t),
                        last_turn_usage: c1.A.getLastTurnUsage(t),
                        last_compaction: c1.A.getLastCompaction(t),
                        last_compaction_decline: c1.A.getLastCompactionDecline(t),
                        timing_traces: c1.A.getTimingTraces(t),
                        logs: dK.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: eu.intl.string(es.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = eu.intl.string(es.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: mi.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(tW.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tW.Ay.Icon, {
                            icon: cE.CopyIcon,
                            tooltip: eu.intl.string(es.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(tW.Ay.Icon, {
                            icon: nL.XSmallIcon,
                            tooltip: eu.intl.string(eu.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(tW.Ay.ChannelIcon, { icon: cM.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(tW.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: mi.rf,
                children: [
                    (0, i.jsxs)(dz.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": eu.intl.string(es.default.RvvWIh),
                        className: mi.vR,
                        children: [
                            (0, i.jsx)(dz.V.Item, { id: "logs", children: eu.intl.string(es.default["+VRYCm"]) }),
                            (0, i.jsx)(dz.V.Item, { id: "worker", children: eu.intl.string(es.default["50D0FZ"]) }),
                            (0, i.jsx)(dz.V.Item, { id: "agent", children: eu.intl.string(es.default.UkbTK1) }),
                            l ? (0, i.jsx)(dz.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(mr, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(fc, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, i.jsx)(fE, { projectId: t })
                            : (0, i.jsx)(f4, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var ms = n(365912),
    mu = n(873715);
n(884868);
let mo = Object.freeze({ x: -1, y: -1 });
function mc(e) {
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
var md = n(192888);
function mf(e, t) {
    return (0, md.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mc, () => ({ status: "failed" }));
}
var mm = n(108308);
function mh(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mg(e) {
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
function mp(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o } = M(u),
        c = (0, eP.Zv)(u),
        d = (0, e$.Rv)(),
        [f, m] = a.useState(null),
        [h, g] = a.useState(!1),
        [x, v] = a.useState(!1),
        [b, j] = a.useState(null),
        [y, w] = a.useState(!1),
        k = a.useRef(null),
        A = a.useRef(null),
        C = a.useRef(null),
        [I, S] = a.useState(null),
        [N, _] = a.useState(!1),
        [P, R] = a.useState(null),
        [T, L] = a.useState(null),
        $ = a.useRef(!1),
        [D, O] = a.useState(!1),
        q = o && !c && !d;
    null == P || (q && P.projectId === u) || R(null);
    let F = P?.projectId ?? null;
    a.useEffect(() => {
        if (null != F) return () => (0, ll.xJ)(F, "design");
    }, [F]);
    let G = t5(r, q);
    a.useEffect(() => {
        if (!q || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (g(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mu.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? mg(t.response) : null;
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
    let U = a.useRef(null);
    (a.useEffect(() => {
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
                (0, mu.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !W.current) return;
                    let t = mg(e.response);
                    null != t && m(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [q, G, f, u, r]),
        a.useEffect(() => {
            if (!q)
                return () => {
                    (j(null), R(null), m(null));
                };
        }, [q]));
    let B = a.useRef(null),
        z = a.useRef(null),
        K = a.useRef(!1),
        W = a.useRef(!1);
    a.useEffect(() => {
        ((W.current = q), q || ((B.current = null), (z.current = null), (C.current = null), w(!1)));
    }, [q]);
    let V = a.useCallback(
            function e() {
                if (K.current) return;
                let t = B.current;
                if (null == t) return;
                B.current = null;
                let n = r();
                null != n &&
                    ((K.current = !0),
                    mf(n, t).then((t) => {
                        if (((K.current = !1), W.current)) {
                            if ("picked" !== t.status || mj(t.target, ee.current.rect, ee.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? j(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = cj(t.target);
                                (S((t) => (mb(t, e) ? t : e)),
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
        X = a.useCallback(() => {
            if (null == P) return;
            let e = !$.current;
            (L({ at: P.at, label: P.label, draft: P.draft, instant: e }), O(e), R(null));
        }, [P]);
    (a.useEffect(() => {
        if (!D) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => O(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [D]),
        a.useEffect(() => {
            if (null == T) return;
            let e = setTimeout(() => L(null), mx);
            return () => clearTimeout(e);
        }, [T]));
    let Y = null == f || null == G || f.viewport.width < 1 ? 1 : G.width / f.viewport.width,
        Q = null != f || x,
        J = a.useMemo(() => f?.elements ?? [], [f]),
        ee = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        ee.current = { rect: G, scale: Y };
    }, [G, Y]);
    let et = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, ll.xJ)(u, "design"),
                    ($.current = !1),
                    R({ projectId: u, target: e, anchor: t, draft: "", at: n, label: cj(e) }));
            },
            [u],
        ),
        en = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / Y, y: (e.clientY - t.top) / Y }), [Y]),
        el = a.useCallback(() => {
            let e = C.current;
            if (null == e) return;
            let t = k.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = A.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(el);
    let er = a.useCallback(
            (e) => {
                if (null == G) return;
                if (((C.current = { x: e.clientX, y: e.clientY }), el(), w(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > mv || Math.abs(e.clientY - P.at.y) > mv) && ($.current = !0);
                    return;
                }
                if (!Q) return void j(null);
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
                        })(J, t.x, t.y),
                        n = null != e && mj(e, G, Y) ? null : e;
                    if (null != n) {
                        let e = cj(n);
                        S((t) => (mb(t, e) ? t : e));
                    }
                    j((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = z.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((z.current = n), (B.current = n), V());
            },
            [G, Y, Q, en, N, J, P, el, V],
        ),
        ei = q && (y || P?.target.marker != null);
    a.useEffect(() => {
        if (ei)
            return () => {
                let e = r();
                null != e && mf(e, mo);
            };
    }, [ei, r]);
    let ea = a.useCallback(() => {
        (w(!1), j(null), (z.current = null), (B.current = null));
    }, []);
    a.useEffect(() => {
        if (!q || !y || !Q || N || null != P) return;
        let e = C.current,
            { rect: t, scale: n } = ee.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((z.current = l), (B.current = l), V());
    }, [q, y, Q, N, P, V]);
    let eo = a.useCallback(
            (e) => {
                if (null != P) return void X();
                if (null == b || null == G) return;
                let t = en(e, G);
                et(
                    b,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? cv
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(b, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [b, G, en, P, et, X],
        ),
        ec = a.useCallback(() => {
            null != u && (j(null), H(u)?.active === !0 ? Z(u) : E(u));
        }, [u]),
        ed = a.useCallback(() => {
            null != u && (null != P ? X() : ec());
        }, [u, P, X, ec]),
        ef = a.useRef(ed),
        em = a.useRef(u),
        eh = a.useRef(ec);
    a.useLayoutEffect(() => {
        ((ef.current = ed), (em.current = u), (eh.current = ec));
    });
    let eg = a.useRef(null);
    a.useEffect(() => {
        if (q)
            return (
                tY.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        tY.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ef.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tX.vq)(t) ||
                eg.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, ms.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == em.current || H(em.current)?.active !== !0) && eh.current());
        }
    }, [q, s]);
    let ep = a.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ed());
                    return;
                }
                if (null != P || 0 === J.length) return;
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
                    et(b, cv, { x: (G?.left ?? 0) + b.rect.x * Y, y: (G?.top ?? 0) + b.rect.y * Y }));
            },
            [u, P, J, b, et, ed, G, Y],
        ),
        ex = a.useCallback(
            (e) => {
                null == u ||
                    null == P ||
                    ((cb(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eS.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = cj(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${cy}${a}${cw}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        X(),
                        j(null)));
            },
            [u, P, X],
        ),
        ev = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, tZ.vX)(u, e)), [u]),
        eb = o
            ? h
                ? eu.intl.string(es.default["Eb/YV9"])
                : x
                  ? eu.intl.string(es.default.FD30bh)
                  : eu.intl.string(es.default.dTSqLF)
            : "",
        ej = q && null != G,
        ey = P?.target ?? null,
        ew = P ?? T,
        ek = P ?? (T?.instant === !0 ? null : T);
    return (0, tV.createPortal)(
        (0, i.jsxs)("div", {
            ref: eg,
            className: mm.Li,
            children: [
                (0, i.jsx)(nW.A, {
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
                                  className: mm.MT,
                                  style: { left: G.left, top: G.top, width: G.width, height: G.height },
                                  "data-plain-cursor": y ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eu.intl.string(es.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: er,
                                  onMouseLeave: ea,
                                  onClick: eo,
                                  onKeyDown: ep,
                              }),
                              null != b && null == b.marker && null == P ? (0, i.jsx)(my, { box: mh(b, G, Y) }) : null,
                              (0, i.jsx)("div", {
                                  ref: k,
                                  className: mm.aZ,
                                  children: (0, i.jsx)("div", {
                                      className: mm.xz,
                                      "data-shown": null != b && null == P ? "" : void 0,
                                      "data-instant": D ? "" : void 0,
                                      children: (0, i.jsxs)(p.E, {
                                          variant: "body-xs/medium",
                                          className: mm.Ux,
                                          children: [
                                              null == I
                                                  ? null
                                                  : (0, i.jsx)("span", { className: mm.Tl, children: I.kind }),
                                              null == I || "" === I.name
                                                  ? null
                                                  : (0, i.jsxs)("span", { className: mm.kh, children: [" ", I.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, i.jsx)("div", {
                                  ref: A,
                                  className: mm.Y,
                                  children: y ? (0, i.jsx)("div", { className: mm.u }) : null,
                              }),
                              null == ek
                                  ? null
                                  : (0, i.jsx)("div", {
                                        className: mm.aZ,
                                        style: { transform: `translate3d(${ek.at.x + 20}px, ${ek.at.y + 20}px, 0)` },
                                        children: (0, i.jsx)("div", {
                                            className: mm.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, i.jsxs)(p.E, {
                                                variant: "body-xs/medium",
                                                className: mm.Ux,
                                                children: [
                                                    (0, i.jsx)("span", { className: mm.Tl, children: ek.label.kind }),
                                                    "" === ek.label.name
                                                        ? null
                                                        : (0, i.jsxs)("span", {
                                                              className: mm.kh,
                                                              children: [" ", ek.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ey && null == ey.marker
                                  ? (0, i.jsx)("div", { className: mm.D0, style: mh(ey, G, Y), "aria-hidden": !0 })
                                  : null,
                              null == ew || null == u
                                  ? null
                                  : (0, i.jsx)(t2, {
                                        projectId: u,
                                        at: { x: ew.at.x + 20, y: ew.at.y + 20 },
                                        bounds: G,
                                        kind: ew.label.kind,
                                        value: ew.draft,
                                        canSubmit: null != P && cb(ew.draft),
                                        onChange: (e) => {
                                            null != P && R({ ...P, draft: e });
                                        },
                                        onSubmit: ex,
                                        onDismiss: X,
                                        onUploadFile: ev,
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
let mx = 300,
    mv = 2;
function mb(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mj(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function my(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: mm.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mw = n(318774),
    mk = n(91242),
    mA = n(253932),
    mC = n(697744),
    mI = n(130324);
function mS(e) {
    let t = (0, mC.c)(),
        { events: n, getDuration: l } = t;
    a.useEffect(() => {
        let e = null,
            t = 0;
        return (
            (e = requestAnimationFrame(function r() {
                ((e = null), null != l()) ? n.onMouseEnter() : t++ < 120 && (e = requestAnimationFrame(r));
            })),
            () => {
                null != e && cancelAnimationFrame(e);
            }
        );
    }, [n, l]);
    let r = (0, nD.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mN(e) {
    let { className: t } = e,
        { Component: n, events: l } = mS(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, mI.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: mI.ol,
                children: eu.intl.string(es.default.AyiQEp),
            }),
        ],
    });
}
var mE = n(251363),
    m_ = n(944142),
    mM = n(532247),
    mP = n(501628);
function mR(e) {
    let { progress: t } = e,
        { Component: n } = mS(1500),
        l = mA.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mP.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mP.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function mT(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([m_.A], () => (s ? m_.A.getLiveReload(t) : null), [s, t]),
        o = (0, tT.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mM.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mM.QP)(e, s)));
            let f = (0, c.bG)(
                    [mk.A],
                    () => {
                        let e = mk.A.getFrame(n);
                        return (0, t$.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                m = a.useRef(f),
                h = a.useRef(!1);
            return (
                a.useEffect(() => {
                    ((m.current = f), f && (h.current = !0));
                }, [f]),
                a.useEffect(() => {
                    if (null == r) return;
                    function e() {
                        return i(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, mE.ow)(null, n) && e();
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
        })(d, f, o),
        h = f ? null : (0, mM.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nW.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mP.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mR, { progress: h }),
                  })
                : null,
        ],
    });
}
let mL = 0;
var m$ = n(782134),
    mD = n(878014),
    mO = n(357858),
    mq = n(343030),
    mF = n(759829),
    mG = n(11411),
    mU = n(206600),
    mB = n(240666);
function mz() {
    return (0, i.jsx)(nW.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: eu.intl.string(eu.t.ZTNur7),
    });
}
let mK = { width: 1 / 0, height: 1 / 0 };
function mW(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mK;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var mH = n(685364),
    mV = n(944100);
function mX(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let mY = { opacity: "", visibility: "", clipPath: "" };
var mZ = n(178630),
    mQ = n(924464);
function mJ(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tL.A], () => ({
            mobile: tL.A.isBuilderPreviewMobile(),
            landscape: tL.A.isBuilderPreviewLandscape(),
        })),
        f = a.useRef(null),
        m = a.useRef(null),
        h = a.useRef(null),
        g = a.useRef(null),
        p = a.useRef(null),
        [x, v] = a.useState(null),
        [b, j] = a.useState({ mobile: u, landscape: d });
    a.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = mY;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, mY), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = mV.A.getFrameEntry(n)?.container ?? null,
                        u = mV.A.getWinningTarget(n),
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
                                        null != l && ((n *= mX(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, mX(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = mV.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, m]);
    let y = b.mobile !== u || b.landscape !== d,
        w = y && !s && !r;
    y && !w && j({ mobile: u, landscape: d });
    let k = l && !b.mobile;
    (a.useLayoutEffect(() => {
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
        a.useLayoutEffect(() => {
            let e = m.current;
            if (null != e)
                return (
                    s || (p.current = (0, mH.Tr)(e)),
                    () => {
                        e.classList.contains(mZ.I0) || (0, mH.jp)(e);
                    }
                );
        }, [s]),
        a.useLayoutEffect(() => {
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
                ((p.current = e), j({ mobile: u, landscape: d }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, mH.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function i(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", i);
            let a = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", i), window.clearTimeout(a));
            };
        }, [w, u, d]),
        a.useLayoutEffect(() => {
            let e = m.current,
                t = p.current;
            null != e && null != t && null != x && ((p.current = null), (0, mH.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        C = b.mobile
            ? mW(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        I = null == C ? void 0 : { width: C.width + (A?.borderWidth ?? 0), height: C.height + (A?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: mQ.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(mQ.hq, { [mZ.Gt]: l, [mZ.kH]: !s, [mZ.I0]: r, [mZ.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: I,
            children: (0, i.jsx)("div", { ref: g, className: o()(mQ.R9, mZ.hv), children: t }),
        }),
    });
}
var m0 = n(347927);
function m1(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(m0.Bf, l && m0.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: m0.Ux,
                children: [
                    (0, i.jsx)(g.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, i.jsx)(p.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var m2 = n(332383),
    m3 = n(957272);
let m4 = o()(m3.qs, mZ.Gt);
function m5(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.moved ? (0, i.jsx)(m7, { ...e, onRetry: l }, t) : (0, i.jsx)(m8, { ...e, onRetry: l }, t);
}
function m7(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, t$.VA)(t, n),
        o = null != (0, mF.A)(u),
        { data: c, isLoading: d } = (0, e9.YY)(t),
        f = null != c && !(0, mD.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, tM.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && s());
        }, [t, s]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != mk.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tR.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(m8, { ...e })
        : f
          ? (0, i.jsx)(m9, { state: mU.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(m9, { state: h ? mU.n.Error : mU.n.Loading, framed: r, onRetry: s });
}
function m8(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: s = !0,
            screenExpected: u = !1,
            isAutomod: o = !1,
            onRetry: c,
        } = e,
        { frame: d, state: f } = (0, mU.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = a.useState(!1),
        g = a.useCallback(async () => {
            h(!0);
            let e = !1;
            try {
                (await (0, tM.$N)(t), (e = !0));
            } catch {}
            (h(!1), e && c());
        }, [t, c]);
    if (((0, mB.A)(t, n), f === mU.n.Launched)) {
        let e = (0, i.jsx)(mG.A, { frameId: d.id, level: mq.A.WithinAppContent, className: m3.Z7, overlay: r });
        return (0, tr.Q5)(n) ? (0, i.jsx)(m6, { frame: d, framed: s, children: e }) : e;
    }
    return u && f === mU.n.DoesNotSupportSurface
        ? (0, i.jsx)(m9, { state: mU.n.Error, framed: s, onRetry: g, retrying: m })
        : (0, i.jsx)(m9, { state: f, framed: s, isAutomod: o, onRetry: c });
}
function m6(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, m2.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mz, {}),
            (0, i.jsx)(mJ, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function m9(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: a = !1 } = e,
        s = n ? m4 : m3.qs;
    switch (t) {
        case mU.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m1, {
                    title: eu.intl.string(es.default["9kpdo7"]),
                    body: eu.intl.string(es.default.iIA8Nj),
                }),
            });
        case mU.n.NoApplication:
            return (0, i.jsx)(mN, { className: n ? m3.Fw : m3.qs });
        case mU.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m1, {
                    wide: l,
                    title: eu.intl.string(l ? es.default.JZvIcM : es.default["7k4GyN"]),
                    body: eu.intl.string(l ? es.default.VXcQmF : es.default.zdIy3R),
                }),
            });
        case mU.n.Error:
            return (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eu.intl.string(es.default.lTPbnG),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: m3.tj,
                        children: eu.intl.string(es.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: m3.pb,
                        children: (0, i.jsx)(x.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eu.intl.string(es.default["WFJ/vb"]),
                            onClick: r,
                            loading: a,
                        }),
                    }),
                ],
            });
        case mU.n.AwaitingLaunch:
        case mU.n.Loading:
            return n ? (0, i.jsx)(mz, {}) : (0, i.jsx)("div", { className: s, children: (0, i.jsx)(nz.y, {}) });
    }
}
var he = n(308528),
    ht = n(334738),
    hn = n(5206),
    hl = n(365971);
let hr = null,
    hi = new Map();
var ha = n(703462);
function hs(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(ha.fB, mZ.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, i.jsx)(tm.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hu(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, mH.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(ha.gK, mZ.Gt, mZ.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, i.jsx)("div", {
                className: o()(ha.$w, mZ.hv),
                children: (0, i.jsx)(hn.A, { channel: t, guild: null, chatInputType: uJ.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function ho(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eR.f)("ConjureDmPreview"),
        [u, o] = a.useState(null),
        d = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, c.bG)(
            [lm.A, tn.default],
            () =>
                null != d
                    ? lm.A.getChannel(d)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== hr) return null;
                            let l = hi.get(`${t}:${n}`),
                                r = null != l ? lm.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tn.default.getId(), l, r)
                      : null,
            [d, s, l, r],
        );
    ((t = f?.id ?? null),
        a.useEffect(() => {
            null != t && he.A.preload(lx.ME, t);
        }, [t]),
        (n = (0, c.bG)([cx.A], () => cx.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hl.Xg)();
            return (
                (0, ht.yl)(t, e),
                () => {
                    (0, ht.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, h] = a.useState(null),
        g = m === r;
    return (a.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (s
                ? (async function (e, t) {
                      let n = tn.default.getId(),
                          l = await (0, ez.CN)(e);
                      if (null == n || tn.default.getId() !== n) return l;
                      hr !== n && (hi.clear(), (hr = n));
                      let r = `${e}:${t}`;
                      (hi.delete(r), hi.set(r, l));
                      let i = hi.keys().next();
                      return (hi.size > 8 && !0 !== i.done && hi.delete(i.value), l);
                  })(l, r)
                : (0, ez.CN)(l)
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
    }, [l, r, f, g, s]),
    g)
        ? (0, i.jsx)(hs, { message: eu.intl.string(es.default["VP/O8s"]) })
        : null == f
          ? (0, i.jsx)(mz, {})
          : (0, i.jsx)(hu, { channel: f });
}
var hc = n(765671),
    hd = n(596977),
    hf = n(921853),
    hm = n(582063);
function hh(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, ez.vX)(t, n?.id ?? null);
    }
    let u = eu.intl.string(es.default.Gl3XtE),
        o = eu.intl.string(es.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: hm.aF,
        children: [
            (0, i.jsx)(em.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(td.K, {
                    icon: hf.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hm.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eu.intl.formatToPlainString(es.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eu.intl.string(es.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(em.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(td.K, {
                    icon: nH.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
var hg = n(666476);
let hp = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hx() {
    (0, d.P0)({ text: eu.intl.string(es.default.jj3abP), variant: "critical" });
}
function hv(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = eu.intl.string(es.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tc.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hb, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hm.m2,
                        children: (0, i.jsx)(em.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(td.K, {
                                "aria-label": r,
                                icon: f.SettingsIcon,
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
                accept: hp.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hp.includes(n.type)
                                ? n.size > hg.aI
                                    ? (0, d.P0)({ text: eu.intl.string(es.default.T8Spiu), variant: "critical" })
                                    : (0, i1.M$)(t, n).catch(hx)
                                : (0, d.P0)({ text: eu.intl.string(es.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hb(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([i0.A], () => i0.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tu.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eu.intl.string(es.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(to.rX, {
                children: [
                    (0, i.jsx)(to.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eu.intl.string(es.default.uQpDky),
                        icon: ru.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(to.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eu.intl.string(es.default.AiAz8J),
                        icon: fU.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i1.Og)(t).catch(hx));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(to.rX, {
                children: (0, i.jsx)(to.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eu.intl.string(es.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, i1.Y1)(t, !a) || hx();
                    },
                }),
            }),
        ],
    });
}
function hj(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, hc.Ay)(),
        { captures: d, selected: f } = iJ(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eX({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eX({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: c }, f, l),
        h = a.useRef(null);
    return (
        (0, mH.Tf)(h),
        a.useEffect(() => (0, hd.L0)(), []),
        (0, i.jsxs)("div", {
            ref: h,
            className: o()(hm.JH, mZ.Gt),
            children: [
                (0, i.jsx)(i3, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: hm.dw,
                    children: (0, i.jsx)("div", {
                        className: hm.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(m5, {
                            applicationId: t,
                            surface: tr.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                        }),
                    }),
                }),
                null != n ? (0, i.jsx)(hv, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(hh, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hy = n(869146),
    hw = n(187645);
let hk = [],
    hA = o()(hw.t, hw.L);
function hC(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hk } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mk.A], () => (0, tr.Mm)(e, mk.A.getAllFrames()), [e]),
            r = (0, m2.Fh)(l, t),
            i = (0, c.bG)([hy.A], () => hy.A.getWindowOpen(lx.MLl.ACTIVITY_POPOUT)),
            [s] = a.useState(() => new Set()),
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
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, t$.VA)(e, u),
            d = a.useRef(u);
        (a.useLayoutEffect(() => {
            d.current = u;
        }),
            a.useEffect(() => {
                if (null == o) return;
                let t = setTimeout(async function () {
                    let t = d.current;
                    if (null == t || null == o) return;
                    s.add(o);
                    let n = "instanceKey" in t ? t.instanceKey : void 0;
                    try {
                        await tR.A.launchFrame({
                            applicationId: e,
                            surface: t,
                            launch: null == n ? void 0 : { customId: n },
                            showErrorModal: !1,
                        });
                    } catch {}
                }, 750);
                return () => clearTimeout(t);
            }, [e, s, o]));
    })(t, n, l);
    let r = (0, c.yK)(
        [mk.A],
        () =>
            (0, tr.Mm)(t, mk.A.getAllFrames())
                .filter((e) => (0, t$.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tV.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mG.A, { frameId: e, level: mq.A.Backstage, className: hA }, e)),
        }),
        document.body,
    );
}
function hI(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(m1, {
        title: eu.intl.string(es.default.xlEjZ8),
        body: eu.intl.string(es.default["4ByPbd"]),
        children: (0, i.jsx)(x.$, {
            size: "sm",
            variant: "primary",
            text: eu.intl.string(es.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hS = n(187097),
    hN = n(388664),
    hE = n(384739);
function h_(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: s,
        } = (function (e, t) {
            let [n, l] = a.useState(!1),
                [r, i] = a.useState(!1),
                s = a.useRef(!0);
            a.useEffect(
                () => (
                    (s.current = !0),
                    () => {
                        s.current = !1;
                    }
                ),
                [],
            );
            let u = a.useCallback(async () => {
                if (!n) {
                    (l(!0), i(!1));
                    try {
                        await (0, tM.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, hN.A)(await (0, hE.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(m1, {
        wide: !0,
        title: eu.intl.string(es.default.HSmn1d),
        body: eu.intl.string(es.default["5ptUPz"]),
        children: [
            (0, i.jsx)(x.$, {
                size: "sm",
                variant: "primary",
                text: eu.intl.string(es.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eu.intl.string(es.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hM = n(652227);
let hP = o()(hM.qs, mZ.Gt);
function hR(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: s,
            previewReady: u,
            previewGate: d,
            availability: f,
            activeMode: m,
            widgetApplicationId: h,
            overlayWidgetSize: g = eH,
            projectId: x,
            renderFrameOverlay: v,
            paused: b = !1,
            onResume: j,
        } = e,
        y = (0, c.bG)([rK.A], () => null != x && null != rK.A.getSetupStartedAt(x), [x]),
        w = (0, c.bG)([rK.A], () => null != x && rK.A.isStarting(x), [x]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, e9.YY)(n ? t : null),
                i = null != l && (0, mD.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && cn.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            cn.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cn.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tM.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (y || w) && "frame" === m && f.modes.includes("frame")),
        A = (0, c.bG)(
            [e3.Ay, tD.A],
            () => {
                if (null == x) return !1;
                let e = tD.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : e3.Ay.getProject(x)?.preview_supported_surfaces?.includes(eW.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        C = (0, s0.ss)(x),
        I = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mz, {});
    if (d?.type === "bot_install" && !I)
        return (0, i.jsx)("div", {
            className: hP,
            children: (0, i.jsx)(hI, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return y ? (0, i.jsx)(mz, {}) : (0, i.jsx)(mN, { className: hM.qs });
    if (null == t) return null;
    if (I)
        return (0, i.jsxs)("div", {
            className: o()(hP, hM.Lk),
            role: "status",
            children: [
                (0, i.jsx)(nz.y, {}),
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eu.intl.string(es.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, i.jsx)(mz, {});
    let S = (0, eQ.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hM.RG,
        children: [
            (0, tr.Q5)(l) && !b
                ? (0, i.jsx)(hC, {
                      applicationId: t,
                      shownFrameId: S ? (0, t$.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            S
                ? b
                    ? (0, i.jsx)(hT, { projectId: x, onResume: j })
                    : (0, i.jsx)(m5, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: v?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === C && f.modes.includes("frame"),
                          isAutomod: A,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, i.jsx)("div", {
                          className: hP,
                          children: (0, i.jsx)(m1, {
                              wide: !0,
                              title: eu.intl.string(es.default["08U+YO"]),
                              body: eu.intl.string(es.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, i.jsx)("div", {
                            className: hM.qs,
                            children: (0, i.jsx)(h_, { projectId: x, applicationId: h }),
                        })
                      : (0, i.jsx)(hS.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hj, { applicationId: t, projectId: x, size: g, frameOverlay: v?.(t$.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, i.jsx)(ho, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function hT(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mO.Pu)(t),
        (0, i.jsx)("div", {
            className: hP,
            children: (0, i.jsx)(m1, {
                wide: !0,
                title: eu.intl.string(es.default.MMWEH2),
                body: eu.intl.string(es.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(x.$, {
                              size: "sm",
                              variant: "primary",
                              icon: m$.PlayIcon,
                              text: eu.intl.string(es.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hL = n(175841),
    h$ = n(156548),
    hD = n(750506),
    hO = n(867193),
    hq = n(539197),
    hF = n(977020);
function hG(e) {
    let { projectId: t } = e,
        n = (0, hq.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hq.Ie)(e);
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
    let { left: r, top: s, width: u, height: c, scale: d } = l;
    function f(e, t) {
        return { "--custom-conjure-cursor-x": `${e * d}px`, "--custom-conjure-cursor-y": `${t * d}px` };
    }
    return (0, i.jsxs)("div", {
        className: hF.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hq.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hF.hN, hF.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hF.hN, hF.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hF.UE, { [hF.SP]: n.shown, [hF.Vq]: n.pressed, [hF.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hU = n(417760);
function hB(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([rX.A], () => null != e && rX.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, eS.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        u = (0, eP.CU)(n),
        d = "controlling" === t,
        f = eu.intl.string(d ? (u ? es.default["VJW/5P"] : es.default["+hD2Iz"]) : es.default["h+i1r9"]),
        m =
            null != r
                ? (0, i.jsx)(x.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eu.intl.string(es.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: o()(hU.M0, hU.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(dg.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(hL.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "none", className: hU.ID, children: f }),
                  d ? (0, i.jsx)(nW.A, { children: eu.intl.string(es.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hU.lC, children: m }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hU.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hU.sp,
                      children: [
                          (0, i.jsx)(hL.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(dg.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hU.f4,
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hU.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, i.jsx)(p.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hU.Rb,
                                            children: eu.intl.string(es.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hU.lC, children: m }) : null,
              ],
          });
}
function hz(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eP.Zv)(null != n && n === l ? t : null),
        o = (function (e) {
            let [t, n] = a.useState(e),
                [l, r] = a.useState(!1);
            return (e !== t && (n(e), r(!e)),
            a.useEffect(() => {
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
        d = (0, h$.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, h$.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t3(r());
            m((t) => (t4(t, e) ? t : e));
            let t = null == h ? null : t3(h);
            (x((e) => (t4(e, t) ? e : t)), null != h && (0, hO.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hO.C)(0));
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
            let [e] = a.useContext(hD.uY),
                [t] = a.useState(() => document.createElement("div"));
            return (
                a.useLayoutEffect(() => {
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
                      className: hU.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hU.QF,
                          children: (0, i.jsx)(hB, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tV.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(nW.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? eu.intl.string(es.default.oWcemF)
                                : "handoff" === o
                                  ? eu.intl.string(es.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, tV.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hU.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uL, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: hU.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(hG, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var hK = n(621884),
    hW = n(853555),
    hH = n(327152);
let hV = { width: 1280, height: 720 },
    hX = new Map(),
    hY = !1;
function hZ() {
    let e = new Map();
    for (let t of new Set([...rX.A.getActivityOrderedProjectIds(), ...(0, eP.T7)()])) {
        if (!(rX.A.isThinking(t) || (0, eP.wK)(t)) || eK.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e3.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tr.Rc)(t), (0, tr.Th)(t)].find(t$.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...hX]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            hX.delete(t),
            n.unregisterLookup(),
            mV.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, hH.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        hX.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hw.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    hQ(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (hX.set(e, l),
                    (l.unregisterLookup = (0, hW.Ng)(e, () => (0, mE.n5)(n, t))),
                    mV.A.registerFrameTarget(t, n, mq.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of hX) hQ(t.element, e, t.frameId);
}
function hQ(e, t, n) {
    if (mk.A.getFrame(n)?.surface.type === eJ.U.OVERLAY) {
        let l = eY(e3.Ay.getProject(t));
        (e.classList.remove(hw.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, hH.Pn)(n, l));
        return;
    }
    let l = tL.A.isBuilderPreviewMobile();
    e.classList.toggle(hw.L, !l);
    let r = l ? mW(tL.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, hH.Pn)(n, r ?? hV));
}
var hJ = n(873727),
    h0 = n(47671),
    h1 = n(418842),
    h2 = n(413599);
let h3 = 0;
var h4 = n(487887);
let h5 = null;
var h7 = n(780338),
    h8 = n(782603),
    h6 = n(189714);
function h9(e) {
    let { projectId: t } = e,
        n = (0, h6.iI)(t),
        l = a.useRef(null),
        r = eu.intl.string(eu.t.h850Ss);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: l,
        animation: tc.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tu.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(to.rX, {
                    children: (0, i.jsx)(to.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eu.intl.string(n ? es.default.s9rCuH : es.default["a+i/As"]),
                        action: () => (0, h6.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(tW.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? h7.BellSlashIcon : h8.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var ge = n(541940);
function gt(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: s,
            mainClassName: u,
            header: d,
            controlBar: f,
            solidToolbar: m,
            previewPanelId: h,
            previewPanelLabelledBy: g,
            content: p,
            sidebar: x,
            showsFrame: v,
            paused: b,
        } = e,
        [j, y] = a.useState(null),
        w = (0, tT.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([h2.A], () => (0, hJ.x4)(h2.A.theme)),
            l = (0, c.bG)([h0.A], () => h0.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([aM.Ay], () => ({
                reducedMotion: aM.Ay.useReducedMotion,
                fontScale: (0, hJ.U0)(),
                highContrast: aM.Ay.isHighContrastModeEnabled,
                forcedColors: aM.Ay.useForcedColors,
                underlineLinks: aM.Ay.alwaysShowLinkDecorations,
            })),
            d = mA.hH.useSetting(),
            f = (0, c.bG)([uH.A], () => uH.A.hidePersonalInformation),
            m = (0, h1.C)(),
            h = (0, c.bG)(
                [mk.A, tL.A],
                () =>
                    tL.A.isBuilderPreviewMobile() &&
                    mk.A.getFrame(t)?.applicationId === tL.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, mE.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++h3,
                    baseTheme: n,
                    customTheme: (0, hJ.Lq)(),
                    uiDensity: m,
                    messageDisplayCompact: d,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: s,
                    forcedColors: u,
                    underlineLinks: o,
                    formFactor: h,
                    hidePersonalInformation: f,
                };
                (0, md.W)(l, "set-env", a, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, u, i, h, t, f, s, d, e, r, m, o]),
            b = a.useRef(v);
        a.useLayoutEffect(() => {
            b.current = v;
        });
        let j = a.useCallback(() => {
            g.current ||
                ((g.current = !0),
                queueMicrotask(() => {
                    ((g.current = !1), p.current || b.current());
                }));
        }, []);
        (a.useEffect(
            () => (
                (p.current = !1),
                () => {
                    p.current = !0;
                }
            ),
            [],
        ),
            a.useEffect(() => {
                j();
            }, [l, j]),
            a.useLayoutEffect(() => {
                (v(), j());
            }, [j, v]),
            a.useLayoutEffect(() => {
                let n = (0, mE.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, mE.n5)(e, t) && ((x.current = null), j());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, j]),
            a.useEffect(() => {
                let e = new MutationObserver(j);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [j]));
    })(j, k),
        a.useEffect(() => {
            if (null != t) return (0, hW.Ng)(t, () => (0, mE.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, mE.ow)(j, k), [j, k]),
        C = a.useCallback(() => (v ? (0, mE.ow)(j, k) : j), [v, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(ge.Mh, u),
                children: [
                    d,
                    m ? f : null,
                    (0, i.jsxs)("div", {
                        className: o()(ge.Ji, { [ge.g3]: m }),
                        "data-conjure-full-bleed-canvas": m ? "" : void 0,
                        children: [
                            (0, i.jsx)("div", { className: ge.qj }),
                            (0, i.jsx)("div", { className: ge.p0, children: (0, i.jsx)("div", { className: ge.RB }) }),
                            m ? null : f,
                            (0, i.jsxs)("div", {
                                className: ge.jN,
                                children: [
                                    b
                                        ? null
                                        : (0, i.jsx)(hz, {
                                              projectId: t ?? null,
                                              applicationId: l,
                                              previewApplicationId: r,
                                              resolveTarget: C,
                                              frameId: k,
                                          }),
                                    (0, i.jsx)("div", {
                                        ref: y,
                                        id: h,
                                        role: null == h ? void 0 : "tabpanel",
                                        "aria-labelledby": g,
                                        className: ge.fm,
                                        children: p,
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
                          (0, i.jsx)(mp, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(n_, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function gn(e) {
    var t, n;
    let l,
        r,
        {
            projectId: s,
            designFeedbackToggleRef: u,
            applicationId: d,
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
            debugOpen: C = !1,
            onCloseDebug: I,
            restoreState: S,
            previewReady: N,
            previewGate: E,
            availability: _,
            activeMode: M,
            widgetApplicationId: P,
            overlayWidgetSize: R,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, hK.k)(s, P);
    let $ = m.type === eJ.U.MAIN || (0, tr.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tL.A], () => ({
            mobile: tL.A.isBuilderPreviewMobile(),
            landscape: tL.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? h4.aX.LANDSCAPE : h4.aX.PORTRAIT), (h5 = e));
                else {
                    if (h5 !== e) return;
                    ((l = h4.aX.UNHANDLED), (h5 = null));
                }
                cn.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nP.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nP.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, eQ.yf)(_, M),
        G = null != d && (0, tr.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, t$.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, tr.Mm)(t)) e.id !== l.current && (0, te.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mL), (0, ez.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mL && (0, ez.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            if (null != s)
                return (
                    hY ||
                        ((hY = !0),
                        rX.A.addChangeListener(hZ),
                        e3.Ay.addChangeListener(hZ),
                        mk.A.addChangeListener(hZ),
                        tL.A.addChangeListener(hZ),
                        eK.A.addChangeListener(hZ),
                        (0, eP.W3)(hZ),
                        hZ()),
                    (0, eS.y5)(s)
                );
        }, [s]),
        a.useLayoutEffect(() => {
            let e = D.current;
            if (null == e) return;
            function t() {
                null != e && q(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let U = Math.max(450, O - 320),
        B = (0, tH.P)({ maxWidth: U, minWidth: 450 }),
        z = y || $;
    return (0, i.jsx)("div", {
        className: ge.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: ge.LB,
            children: (0, i.jsx)(gt, {
                projectId: s,
                designFeedbackToggleRef: u,
                applicationId: d,
                previewApplicationId: f,
                surface: m,
                header: p,
                controlBar: x,
                solidToolbar: v,
                previewPanelId: b,
                previewPanelLabelledBy: j,
                showsFrame: F,
                paused: T,
                mainClassName: null == p ? void 0 : o()(ge.ez, { [ge.zt]: y }),
                content: (0, i.jsx)(hR, {
                    applicationId: d,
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
                    projectId: s,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, i.jsx)(mT, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && z
                        ? (0, i.jsx)("div", {
                              className: y ? o()(ge.v7, { [ge.z4]: B, [ge.iu]: B && null != x }) : ge.LL,
                              children: (0, i.jsx)(tK.A, {
                                  sidebarType: tK.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: ge.cO,
                                      children: C
                                          ? (0, i.jsx)(ma, { projectId: s, onClose: I ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mw.Ay, { projectId: s }),
                                                    (0, i.jsx)(gl, { projectId: s, onClose: w }),
                                                    (0, i.jsx)("div", {
                                                        className: ge.cb,
                                                        children: (0, i.jsx)(
                                                            dG,
                                                            {
                                                                projectId: s,
                                                                restoreState: S,
                                                                onRestoreVersion: k,
                                                                onImportProject: A,
                                                                escapeScopeRef: D,
                                                                visible: y,
                                                            },
                                                            s,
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
function gl(e) {
    let { projectId: t, onClose: n } = e,
        l = eu.intl.string(es.default.vLoFRs),
        r = eu.intl.string(es.default.JD6Oit);
    return (0, i.jsx)(tW.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(dB, { projectId: t }),
                (0, i.jsx)(h9, { projectId: t }),
                (0, i.jsx)(tW.Ay.Icon, { icon: tz.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(tW.Ay.Title, { children: l }),
    });
}
var gr = n(473935),
    gi = n(785389),
    ga = n(889558),
    gs = n(860402);
let gu = new Set();
var go = n(530165),
    gc = n(127139),
    gd = n(167483),
    gf = n(256616),
    gm = n(719588),
    gh = n(273569);
function gg(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function gp(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: s,
            onHistory: u,
            onConnectTool: o,
            onToggleDebug: d,
            debugOpen: f,
            onRemix: m,
            onCloseMenu: h,
        } = e,
        g = (0, gm.A)(t, n),
        p = (0, sQ.CU)(t),
        x = (0, sQ.nO)(t),
        v = (0, go.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = a.useState(gu),
                r = a.useRef(gu),
                i = a.useCallback((e) => {
                    ((r.current = (0, gi.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, gi.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, gs.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, ga.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gi.rq)(l.error)
                                              ? eu.intl.string(es.default["jCQ/1B"])
                                              : eu.intl.string(es.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gg),
        y = (0, c.bG)([rV.A], () => rV.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eu.intl.string(es.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eu.intl.formatToPlainString(es.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eu.intl.formatToPlainString(es.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, gi.Xl)(y), [y]), connectPending: b }),
        k = a.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, i.jsxs)(tu.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eu.intl.string(eu.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(to.rX, {
                      children: (0, i.jsx)(to.Dr, { id: "remix", label: eu.intl.string(es.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(to.rX, {
                children: [
                    r
                        ? (0, i.jsx)(to.Dr, {
                              id: "move",
                              label: eu.intl.string(es.default.J9OF2X),
                              action: () => (0, gh.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(to.Dr, { id: "export", label: eu.intl.string(es.default.WsEEP7), action: s }),
                    (0, i.jsx)(to.Dr, { id: "history", label: eu.intl.string(es.default["3hIVou"]), action: u }),
                ],
            }),
            cP.p5 || null != d
                ? (0, i.jsxs)(to.rX, {
                      children: [
                          cP.p5
                              ? (0, i.jsx)(to.Dr, {
                                    id: "copy-link",
                                    label: eu.intl.string(eu.t.WqhZss),
                                    icon: ro.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: ro.LinkIcon },
                                    action: () => (0, gc.V)(l, t),
                                })
                              : null,
                          cP.p5
                              ? (0, i.jsx)(to.Dr, {
                                    id: "copy-project-id",
                                    label: eu.intl.string(es.default["nm/zuU"]),
                                    icon: gr.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gr.IdIcon },
                                    action: () => (0, gc.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(to.sL, {
                                    id: "debug",
                                    label: eu.intl.string(es.default.Mt5k9d),
                                    leftIcon: cM.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cM.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, i.jsxs)(to.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(to.Dr, {
                                    id: "connect-tool",
                                    label: eu.intl.string(es.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, i.jsx)(
                                  to.Dr,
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
                ? (0, i.jsxs)(to.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(to.Dr, {
                                    id: "unpublish",
                                    label: eu.intl.string(es.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e3.Ay.getProject(t);
                                        null != e && (0, gf.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, i.jsx)(to.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eu.intl.string(es.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e3.Ay.getProject(t);
                                        null != e && (0, gf.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(to.Dr, {
                              id: "delete",
                              label: eu.intl.string(eu.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, i.jsx)(to.rX, {
                      children: (0, i.jsx)(to.Dr, {
                          id: "unpublish-from-server",
                          label: eu.intl.string(es.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e3.Ay.getProject(t);
                              null != e && (0, gd.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gx(e) {
    let t = a.useRef(null),
        n = eu.intl.string(eu.t["UKOtz+"]);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tc.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gp, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(b.A.Icon, {
                ref: t,
                icon: aQ.MoreHorizontalIcon,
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
var gv = n(663417),
    gb = n(31300),
    gj = n(646270),
    gy = n(831453),
    gw = n(358618),
    gk = n(70688),
    gA = n(80291),
    gC = n(64656),
    gI = n(100663),
    gS = n(152916),
    gN = n(65051),
    gE = n(51906),
    g_ = n(851767),
    gM = n(555755),
    gP = n(150981),
    gR = n(113494),
    gT = n(86147),
    gL = n(729475),
    g$ = n(12470),
    gD = n(811893),
    gO = n(387758),
    gq = n(715482),
    gF = n(429582),
    gG = n(475815);
function gU(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: a,
            fullscreenFrame: s,
            onTogglePopout: u,
            poppedOut: o,
            onCloseMenu: d,
        } = e,
        f = (function (e, t) {
            let n = (0, h$.cR)(e?.id ?? null),
                l = (0, eP.Zv)(t),
                r = (0, c.bG)(
                    [hy.A, mk.A],
                    () => null != e && hy.A.getWindowOpen(lx.MLl.ACTIVITY_POPOUT) && mk.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, t$.x1)(e) || r || l) return null;
            let i = (0, h$.fl)(e.id);
            return null != i && (0, gG.Ub)(i) ? { active: n, toggle: () => (0, h$.U8)(e.id) } : null;
        })(s, t),
        m = n ? m$.PlayIcon : gR.PauseIcon,
        h = f?.active === !0 ? gT.FullscreenExitIcon : gL.FullscreenEnterIcon,
        g = o ? g$.WindowReturnIcon : gD.WindowLaunchIcon,
        p = eu.intl.string(es.default.WjdaFw),
        x = (0, hW.UJ)(t),
        v = null != x ? (0, gF.FO)(x) : null;
    return (0, i.jsx)(tu.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eu.intl.string(eu.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(to.rX, {
            children: [
                (0, i.jsx)(to.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: eu.intl.string(n ? es.default.ZKd2Cw : es.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(to.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: eu.intl.string(f.active ? eu.t.Z7MyNB : eu.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(to.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: eu.intl.string(o ? eu.t["NKV/MO"] : eu.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(to.Dr, {
                          id: "open-devtools",
                          icon: gO.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gO.AngleBracketsIcon },
                          label: eu.intl.string(es.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gB(e) {
    let t = a.useRef(null),
        n = eu.intl.string(eu.t["UKOtz+"]);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tc.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gU, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: a } = l,
                { isShown: s } = r;
            return (0, i.jsx)(tW.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? lP.ChevronSmallDownIcon : gq.ChevronLargeDownIcon,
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
var gz = n(705609);
function gK(e) {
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
function gW(e) {
    if ("app_channel" === e.type) return void (0, o7.pX)(lx.BVt.CHANNEL(e.guildId, e.channelId));
    let t = j.default.getCurrentUser()?.id;
    null != t && (0, gI.openUserProfileModal)({ userId: t, appContext: lx.BRT.APP });
}
function gH(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(tW.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gV(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        f,
        m,
        h,
        g,
        p,
        v,
        b,
        y,
        w,
        k,
        A,
        {
            project: C,
            toolbar: I,
            activeMode: S,
            activeTarget: N,
            onCloseApp: E,
            onAdd: _,
            widgetRefreshApplicationId: M,
            previewPaused: P,
            onTogglePreviewPaused: R,
            onTogglePopout: T,
            poppedOut: L,
            agentDrivingPreview: $,
            previewControlsBlocked: D,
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
        } = I,
        ee = "frame" === S,
        et = (0, gC.A)(z?.id),
        { pending: el, refresh: er } = (0, gA.A)(M),
        ei = en(C.id) && !P,
        ea =
            ((n = (0, tO.A)(C)),
            (l = (0, sH.fL)(C)),
            (r = C?.application_id ?? null),
            (s = C?.id ?? null),
            (f = null != (u = N?.mode === "frame" && N.surface === eJ.U.APP_CHANNEL ? N : null)),
            (m = u?.view?.id ?? null),
            (h = u?.appChannel ?? null),
            (g = (0, c.bG)(
                [lm.A, o4.A, j.default, lh.A, tD.A],
                () => {
                    if (!n || !f || null == l || null == r || null == s) return null;
                    let e = tD.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lm.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lx.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    o4.A.can(lx.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lf.m1)(e, j.default, lh.A) === (0, gN.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, gN.A)(h);
                        return t.find((t) => (0, lf.m1)(t, j.default, lh.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, f, l, r, s, m, h],
            )),
            n
                ? N?.mode === "widget"
                    ? { type: "profile" }
                    : null != l && null != g
                      ? { type: "app_channel", guildId: l, channelId: g }
                      : null
                : null),
        eo =
            ((t = N?.mode === "widget"),
            (p = (0, tO.A)(C)),
            (v = (0, c.bG)([tn.default], () => tn.default.getId())),
            (b = t && ("guild" === C.install_scope || C.owner_user_id === v)),
            (y = p && C.supported_surfaces?.includes(eW.q7.PROFILE_WIDGET) === !0),
            (w = (0, c.bG)(
                [e3.Ay, tP.A],
                () =>
                    "user" === C.install_scope &&
                    (e3.Ay.getIntegrationStatus(C.id) ?? tP.A.getIntegrationStatus(C.id))
                        ?.owner_authorization_revoked === !0,
                [C.id, C.install_scope],
            )),
            (k = b && y && !w),
            a.useEffect(() => {
                k && (0, gE.yO)((0, aw.eO)(v));
            }, [k, v]),
            (A = (0, c.bG)(
                [g_.A],
                () => {
                    if (!k) return !1;
                    let e = g_.A.getUserProfile(v);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, sb.E)(e, C.application_id));
                },
                [k, v, C.application_id],
            )),
            t ? (b && !k ? "publish_first" : p && null != A ? (A ? "add" : "open") : null) : null),
        ec = (0, gM.A)(C, () => gW({ type: "profile" }), { showToast: d.P0, turnOnServerWidget: gP.A }),
        ed = ee ? (0, gS.A)(z) : null,
        ef = eu.intl.string(es.default.B6hJQC),
        eh = null;
    if ("publish_first" === eo) {
        let e = eu.intl.string(es.default.kDnsfQ);
        eh = (0, i.jsx)(em.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, i.jsx)(x.$, {
                variant: "primary",
                size: "sm",
                text: ef,
                "aria-label": `${ef}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eo
            ? (eh = (0, i.jsx)(x.$, {
                  variant: "primary",
                  size: "sm",
                  text: ef,
                  loading: ec.adding,
                  disabled: ec.disabled,
                  onClick: ec.add,
              }))
            : "open" === eo
              ? (eh = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eu.intl.string(es.default["+W6q0F"]),
                    onClick: () => gW({ type: "profile" }),
                }))
              : ea?.type === "app_channel" &&
                (eh = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eu.intl.string(es.default.BNaTA3),
                    onClick: () => gW(ea),
                }));
    let eg = null;
    "widget" === S
        ? null != M &&
          (eg = (0, i.jsx)(gH, {
              icon: gv.RefreshIcon,
              label: eu.intl.string(es.default["/nOi5n"]),
              disabled: el,
              onClick: er,
          }))
        : (0, t$.x1)(K) &&
          (eg = (0, i.jsx)(gH, {
              icon: gv.RefreshIcon,
              label: eu.intl.string(es.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ep = O(X),
        ex = O(Q),
        ev =
            null != F || null != eg || ee || et
                ? (0, i.jsxs)("div", {
                      className: G ? gz.RL : gz.Io,
                      children: [
                          F,
                          ee
                              ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(gH, {
                                            icon: V ? gb.ScreenIcon : gj.MobilePhoneIcon,
                                            label: ep,
                                            disabled: D,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, i.jsx)(tW.Ay.Icon, {
                                                  icon: gy.RotateIcon,
                                                  tooltip: ex,
                                                  "aria-label": ex,
                                                  role: "switch",
                                                  "aria-checked": Z,
                                                  selected: Z,
                                                  disabled: D,
                                                  onClick: J,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eg,
                          null != ed
                              ? (0, i.jsx)(gH, {
                                    icon: ed.muted ? gw.VoiceXIcon : th.VoiceNormalIcon,
                                    label: ed.label,
                                    onClick: ed.toggle,
                                })
                              : null,
                          et
                              ? (0, i.jsx)(gH, {
                                    icon: gk.DoorExitIcon,
                                    label: eu.intl.string(es.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, i.jsx)(gB, {
                                    projectId: C.id,
                                    previewPaused: P,
                                    pauseDisabled: !P && $,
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
    return (0, i.jsxs)("div", {
        className: o()(gz.M0, { [gz.fR]: G }),
        onFocus: G ? gK : void 0,
        children: [
            (0, i.jsx)(tE, {
                targets: U,
                activeTarget: N,
                projectName: C.name,
                onSelect: B,
                onAdd: _,
                panelId: q,
                solid: G,
            }),
            (0, i.jsxs)("div", { className: gz.o1, children: [G ? null : eh, ev, G ? eh : null] }),
        ],
    });
}
var gX = n(962998),
    gY = n(278416),
    gZ = n(456106),
    gQ = n(995273),
    gJ = n(580342),
    g0 = n(134431),
    g1 = n(118512),
    g2 = n(78921),
    g3 = n(98329);
let g4 = {
        ...g2.P,
        name: gY.TagIcon,
        description: dC.CircleInformationIcon,
        icon: uN.ImageIcon,
        cover: gZ.ImageTextIcon,
        permission: si.ShieldIcon,
    },
    g5 = [
        { group: "added", label: () => eu.intl.string(es.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eu.intl.string(es.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eu.intl.string(es.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eu.intl.string(es.default.TK2mQq), color: "text-feedback-warning" },
    ];
function g7(e) {
    let { change: t } = e,
        n = g4[t.icon];
    if ("cant_add" === t.group)
        return (0, i.jsxs)("li", {
            className: g3.ml,
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g3.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: g3.xZ,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, i.jsx)("div", {
                          className: g3.qn,
                          children: (0, i.jsx)(p.E, {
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
        className: g3.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g3.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: l ? g3.Ep : g3.xZ,
                children: (0, i.jsx)(p.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, i.jsx)("div", {
                      className: g3.qn,
                      children: (0, i.jsx)(p.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function g8(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, e5.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: c,
            pendingBotPermissions: f,
            viewPlacement: m,
            appChannelsLimitCaption: h,
            removedAppChannelIds: v,
        } = (0, g0._k)(l),
        b = o.length > 0 || c,
        j = u.length > 0,
        y =
            o.length > 0 ||
            u.some((e) => "cant_add" !== e.group) ||
            (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        w = a.useId(),
        k = `${w}-summary`,
        A = a.useRef(null);
    ((0, gJ.A)(l),
        a.useEffect(() => {
            A.current?.focus({ preventScroll: !0 });
        }, []));
    let C = s?.status?.publishedAt,
        I = null == C ? 0 / 0 : Date.parse(C);
    return (0, i.jsxs)("div", {
        ref: A,
        className: g3.SW,
        role: "dialog",
        "aria-labelledby": w,
        tabIndex: -1,
        children: [
            (0, i.jsxs)("div", {
                className: g3.Qs,
                children: [
                    (0, i.jsxs)("div", {
                        className: g3.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: w,
                                variant: "heading-md/semibold",
                                children: eu.intl.string(es.default.XhR1Pu),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eu.intl.string(es.default.VkrhaO),
                            }),
                        ],
                    }),
                    b || j
                        ? (0, i.jsxs)("div", {
                              className: g3.TN,
                              children: [
                                  b
                                      ? (0, i.jsxs)("section", {
                                            className: g3.Os,
                                            "aria-labelledby": k,
                                            children: [
                                                (0, i.jsx)(p.E, {
                                                    id: k,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eu.intl.string(es.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, i.jsx)("ul", {
                                                          className: g3.QW,
                                                          children: o.map((e, t) =>
                                                              (0, i.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: g3.lW,
                                                                      children: [
                                                                          (0, i.jsx)("span", {
                                                                              className: g3.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, i.jsx)("div", {
                                                                              className: g3.g5,
                                                                              children: (0, i.jsx)(p.E, {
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
                                                          className: g3.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, i.jsx)(p.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eu.intl.string(es.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  g5.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let a = `${w}-${t}`;
                                      return (0, i.jsxs)(
                                          "section",
                                          {
                                              className: g3.Os,
                                              "aria-labelledby": a,
                                              children: [
                                                  (0, i.jsx)(p.E, {
                                                      id: a,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, i.jsx)("ul", {
                                                      className: g3.Ge,
                                                      children: r.map((e) => (0, i.jsx)(g7, { change: e }, e.key)),
                                                  }),
                                                  "cant_add" === t && null != h
                                                      ? (0, i.jsx)(p.E, {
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
                className: g3.qr,
                children: [
                    (0, i.jsxs)("div", {
                        className: g3.Ub,
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-strong",
                                children: eu.intl.string(y ? es.default["+0zXcl"] : es.default.gzWSCE),
                            }),
                            Number.isNaN(I)
                                ? null
                                : (0, i.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      children: eu.intl.formatToPlainString(es.default.NuKw7I, { time: (0, gQ.jb)(I) }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)(x.$, {
                        variant: y ? "primary" : "secondary",
                        text: eu.intl.string(es.default["120EFN"]),
                        disabled: null == s || s.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: i, entryPoint: a } = e;
                                    (0, g1.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tM.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, d.P0)({
                                                    text: eu.intl.string(es.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, e5.FZ)(
                                            r,
                                            a,
                                            i,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, g1.zv)(r, !1);
                                    }
                                })(t, f, m, v));
                        },
                    }),
                ],
            }),
        ],
    });
}
function g6(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, g1.d8)(t),
        s = a.useCallback(() => {
            ((0, g1.GC)(), n.current?.focus());
        }, [n]);
    return (0, i.jsx)(tc.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, tX.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, g1.GC)();
        },
        renderPopout: () => (null == r ? null : (0, i.jsx)(g8, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var g9 = n(323140);
function pe() {
    return (0, i.jsx)(nz.y, { type: nz.t.SPINNING_CIRCLE_SIMPLE, className: g9.Hv, itemClassName: g9.C5 });
}
function pt(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: u, text: o, hint: c } = n,
        d = (0, s$.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, g0._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, g1.sB)(t.id),
        h = (0, g1.ZJ)(t.id),
        g = (0, go.UC)(t.id),
        p = a.useRef(null),
        v = m || "publishing" === s;
    return null != r && ("guild" === t.install_scope || "secondary" !== f || v || h)
        ? (0, i.jsx)("div", {
              className: g9.As,
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, gX.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, c0.jA)(e, () =>
                                (0, i.jsx)(tu.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eu.intl.string(eu.t.ogxXGq),
                                    onClose: c0.Z_,
                                    onSelect: c0.Z_,
                                    children: (0, i.jsx)(to.Dr, {
                                        id: "unpublish-from-server",
                                        label: eu.intl.string(es.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gd.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, i.jsx)(g6, {
                  projectId: t.id,
                  buttonRef: p,
                  children: (e) =>
                      (0, i.jsx)(em.m, {
                          text: c,
                          targetElementRef: p,
                          children: (0, i.jsx)(x.$, {
                              buttonRef: p,
                              size: "sm",
                              variant: v ? "primary" : f,
                              icon: v ? pe : void 0,
                              text:
                                  m && "publishing" !== s
                                      ? eu.intl.string(es.default.Rhx0rn)
                                      : "secondary" === u
                                        ? eu.intl.string(es.default["120EFN"])
                                        : o,
                              "aria-expanded": !!e || void 0,
                              "aria-busy": !!v || void 0,
                              "aria-disabled": !!v || void 0,
                              onClick: v ? void 0 : () => d("header"),
                          }),
                      }),
              }),
          })
        : null;
}
var pn = n(845079),
    pl = n(631417);
function pr(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = eu.intl.string(es.default.FzfmQ8);
    return (0, i.jsx)(b.A, {
        hideSearch: !0,
        toolbar: n,
        className: pl.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: pl.QF,
            children: [
                null == r
                    ? (0, i.jsx)(s7.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nl.A.colors.ICON_STRONG,
                          className: pl.Kk,
                      })
                    : null,
                null != l
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(b.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, i.jsx)(b.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r && null != a
                    ? (0, i.jsx)(em.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(eh.D, {
                              className: pl.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(pn.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(b.A.Title, { className: pl.Qw, wrapperClassName: pl.DD, children: t }),
                s
                    ? (0, i.jsxs)(p.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: pl.qY,
                          children: [
                              (0, i.jsx)(lE.PencilIcon, {
                                  size: "xxs",
                                  color: nl.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eu.intl.string(es.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var pi = n(606128);
function pa(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: w, guildId: k } = e,
        A = a.useContext(eG.A),
        [C] = a.useState(() => (null != A ? eB.A.getProjectView(A) : null)),
        [I, S] = a.useState(C?.chatOpen ?? !0),
        [_, P] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != A && (0, eU.g7)(A, { chatOpen: I, debugOpen: _ });
    }, [A, I, _]);
    let R = a.useCallback(
            (e) => {
                null != A && (0, eU.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        T = (0, eM.Qy)(),
        L = (0, eR.f)("ConjureSelectedProjectScreen"),
        $ = a.useCallback(() => S(!0), []),
        D = a.useCallback(() => {
            (P(!1), S(!0));
        }, []),
        { restoreState: O, handleRestoreVersion: q } = (function (e, t) {
            let [n, l] = a.useState(null),
                r = e?.id ?? null,
                i = a.useRef(r),
                s = a.useRef(!0),
                u = a.useRef(!1);
            return (
                (i.current = r),
                a.useEffect(
                    () => (
                        (s.current = !0),
                        () => {
                            s.current = !1;
                        }
                    ),
                    [],
                ),
                {
                    restoreState: n,
                    handleRestoreVersion: a.useCallback(
                        function (n) {
                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (null == e || u.current) return;
                            let o = e.id;
                            function c() {
                                return s.current && i.current === o;
                            }
                            ((u.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eO.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: eu.intl.formatToPlainString(es.default.Z4n6LX, {
                                                            title: (0, eD.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eq.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: eu.intl.string(es.default["PSdo+w"]),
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
        })(s, D),
        F = s?.id ?? null,
        G = (0, eF.bP)(),
        U = G?.blocking === !0 && G.projectId === F,
        {
            integrationStatus: B,
            isPreviewApplicationLoading: z,
            checkingIntegration: X,
            previewReady: Y,
            hasFrame: ee,
        } = (function (e) {
            let [t, n] = a.useState(null),
                l = e?.id ?? null,
                r = a.useRef(l),
                i = a.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [e3.Ay, tP.A],
                    () => (null == l ? null : (e3.Ay.getIntegrationStatus(l) ?? tP.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, e9.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, eQ.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: f,
                    integrationInstalled: s?.integration_installed ?? null,
                    botPermissionsChanged: h,
                });
            a.useEffect(() => {
                g &&
                    !d &&
                    null != u &&
                    (async function (e) {
                        try {
                            await (0, e9.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tM.CG)(l)?.catch(() => (0, tM.U1)(l, e.signal)) ?? (0, tM.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || i.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                a.useEffect(
                    () => (
                        p(),
                        () => {
                            (i.current?.abort(), (i.current = null));
                        }
                    ),
                    [p],
                ),
                {
                    integrationStatus: s,
                    isPreviewApplicationLoading: o,
                    checkingIntegration: d,
                    previewReady: f,
                    hasFrame: m,
                }
            );
        })(s),
        et =
            (0, c.bG)([tD.A], () => (null == F ? void 0 : tD.A.getPublishStatus(F)?.previewAppChannels), [F]) ??
            B?.preview_app_channels,
        ed = (0, c.bG)([tD.A], () => (null == F ? void 0 : tD.A.getPublishStatus(F)?.views?.views), [F]),
        ef = (0, c.bG)([tD.A], () => (null == F ? null : (tD.A.getPublishStatus(F)?.publishState ?? null)), [F]),
        em = (0, c.bG)(
            [eS.Ay],
            () => {
                if (null == F) return !1;
                let e = eS.Ay.getConnState(F);
                return "failed" === e || "closed" === e;
            },
            [F],
        ),
        eh = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
        eg = (0, c.bG)([eS.Ay], () => null != F && eS.Ay.isAccessRefused(F, eh), [F, eh]),
        {
            availability: ep,
            activeMode: ex,
            setMode: ev,
            frameSurface: eb,
            frameSurfaceOptions: ej,
            setFrameSurface: ey,
            appChannel: ew,
            setAppChannel: ek,
            view: eC,
            setView: eI,
            frameLaunchParams: eN,
            widgetApplicationId: eE,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: i,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: o = !1,
                    supportsOverlay: d = !1,
                    previewAppChannels: f = ti,
                    previewViews: m = ta,
                    initialSelection: h,
                    onSelectionChange: g,
                } = e,
                [p, x] = a.useState(h?.mode ?? null),
                [v, b] = a.useState(h?.frameSurface ?? null),
                [j, y] = a.useState(h?.appChannel ?? null),
                [w, k] = a.useState(h?.view ?? null),
                [A, C] = a.useState(t);
            A !== t && (C(t), null != A && (x(null), b(null), y(null), k(null)));
            let I = a.useRef(g);
            (a.useLayoutEffect(() => {
                I.current = g;
            }),
                a.useEffect(() => {
                    I.current?.({ mode: p, frameSurface: v, appChannel: j, view: w });
                }, [p, v, j, w]));
            let S = null != n && n === t ? n : null,
                N = (0, c.bG)([tn.default], () => tn.default.getId()),
                { applicationWidgetConfig: E } = (0, e6.A)(N, S ?? void 0),
                _ = E?.surfaces,
                M = (0, eQ.yZ)({
                    widgetTop: _?.[e8.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[e8.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[e8.m.MINI_PROFILE] != null,
                }),
                P = null != S && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, e9.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: $ } = (0, e9.YY)(t ?? void 0),
                D = l || (0, tt.X)(L),
                O = null != t && $ && null == L,
                q = (0, eQ.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != S,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eQ.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = a.useMemo(() => (0, tl.ku)(r, m), [r, m]),
                {
                    frameSurface: B,
                    view: z,
                    appChannel: K,
                } = (0, tl.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = z?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, tr.sY)(t, B, W);
                }, [t, B, W]),
                a.useEffect(() => {
                    if (null == t) return;
                    let e = F
                            ? m.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : f.length > 1
                              ? f
                              : [],
                        n = U.map(tl.BR),
                        l = !F && (0 === e.length || U.includes(eJ.U.MAIN));
                    for (let r of (0, tr.Mm)(t)) {
                        let t = (0, tr._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === eJ.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, te.r)(r.id);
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
                    widgetApplicationId: S,
                }
            );
        })({
            applicationId: s?.preview_application_id ?? null,
            previewApplicationId: s?.preview_application_id ?? null,
            declaredActivity: ee,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: B?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: B?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(eW.q7.OVERLAY) === !0,
            previewAppChannels: et,
            previewViews: ed,
            initialSelection: C?.previewSelection,
            onSelectionChange: R,
        }),
        eH = eY(s);
    ((0, eZ.x)(F, (e) => {
        ep.modes.includes(e) && ev(e);
    }),
        e_(F, () => {
            (S(!0), P(!0));
        }));
    let eV = ep.modes.includes("frame"),
        eX = (0, c.bG)([eK.A], () => eK.A.isPaused(F), [F]),
        e0 = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: s,
                    previewViews: u,
                    frameLaunchParams: o,
                    setMode: d,
                    setFrameSurface: f,
                    setAppChannel: m,
                    setView: h,
                } = e,
                g = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return e.flatMap((e) =>
                                "frame" === e && l.length > 0
                                    ? l.map((t) => ({
                                          mode: e,
                                          surface: eJ.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === eJ.U.APP_CHANNEL && n.length > 1
                                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                                : [{ mode: e, surface: t }],
                                        )
                                      : [{ mode: e }],
                            );
                        })(n, i, s, u),
                    [n, i, s, u],
                ),
                p = a.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (f(e.surface), null != e.appChannel && m?.(e.appChannel), null != e.view && h?.(e.view.id)),
                            d(e.mode));
                    },
                    [m, f, d, h],
                ),
                x = (0, c.bG)([tL.A], () => tL.A.isBuilderPreviewMobile()),
                v = eu.intl.string(x ? es.default.tKGF0Q : es.default.peqEOY),
                b = a.useCallback(() => (0, ez.GG)(!x), [x]),
                j = (0, c.bG)([tL.A], () => tL.A.isBuilderPreviewLandscape()),
                y = eu.intl.string(j ? es.default.tunI2l : es.default.DoNdjA),
                w = a.useCallback(() => (0, ez.Lw)(!j), [j]),
                k = (0, tr.jS)(t),
                A = o?.customId,
                C = a.useMemo(() => (0, tr.Op)(k, r, A), [k, r, A]),
                I = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, tr.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                S = (0, tT.A)(t?.preview_application_id ?? null, C),
                N = (0, tT.A)(t?.preview_application_id ?? null, t$.ZN),
                E = "overlay" === l ? N : S,
                _ = (0, t$.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, tr.Mm)(E.applicationId))
                            (0, t$.x1)(e) && !e.data.proxyTicketRefreshing && tR.A.refreshProxyTicket(e.id);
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
                previewSurface: C,
                backgroundPreviewSurfaces: I,
                previewFrame: S,
                refreshFrame: E,
                isRefreshing: _,
                handleRefresh: M,
            };
        })({
            project: s,
            modes: ep.modes,
            activeMode: ex,
            frameSurface: eb,
            frameSurfaceOptions: ej,
            previewAppChannels: et,
            previewViews: ed,
            frameLaunchParams: eN,
            setMode: ev,
            setFrameSurface: ey,
            setAppChannel: ek,
            setView: eI,
        }),
        { previewSurface: e1, backgroundPreviewSurfaces: e2, previewFrame: ts } = e0,
        tu = (0, v.A)(ts),
        to = eV && !eX,
        tc = en(F),
        td = tu.isPoppedOut ? es.default.pmkK8i : eX ? es.default.Yet11p : null,
        tf = null != td;
    function tm(e) {
        return null == td ? e : eu.intl.formatToPlainString(td, { label: e });
    }
    let th = a.useCallback(() => S(!1), []),
        {
            designFeedbackActive: tg,
            designFeedbackToggleRef: tp,
            agentDrivingPreview: tx,
            designFeedbackLabel: tv,
            handleToggleDesignFeedback: tb,
        } = (function (e, t, n) {
            let { active: l } = M(e);
            a.useEffect(() => {
                null != e && l && !t && E(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eP.Zv)(e),
                s = eu.intl.string(i ? es.default.Sme0T0 : l ? es.default.vn5Rzu : es.default["cl/Jyl"]),
                u = a.useCallback(() => {
                    if (null != e) {
                        if (l) return void E(e);
                        (n(), N(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(F, to && (!tu.isPoppedOut || tc), D),
        [tj] = a.useState(() => y.isPlatformEmbedded && (0, t_.qM)());
    a.useEffect(() => {
        null != F && tc && !to && Q(F);
    }, [F, tc, to]);
    let ty = a.useCallback(() => {
            null != F &&
                (D(),
                (function (e) {
                    let t = H(e);
                    if (null != t) {
                        t.active || V(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = K.getState();
                    K.setState({ byProject: { ...n, [e]: W } });
                })(F),
                J(F, "marker"));
        }, [F, D]),
        tw = a.useCallback(
            (e) => {
                if (null != F) {
                    D();
                    for (let t of ((eo = { projectId: F, text: e }), ec)) t();
                }
            },
            [F, D],
        ),
        tk = a.useCallback(() => {
            null != F && Z(F);
        }, [F]),
        tA =
            tf && !tc
                ? tm(eu.intl.string(es.default["XWU+XF"]))
                : eu.intl.string(tc ? es.default.tuQ5f3 : tx ? es.default.agwlrD : es.default["XWU+XF"]),
        tC = tf ? tm(eu.intl.string(es.default["cl/Jyl"])) : tv,
        tI = a.useCallback(() => {
            P((e) => !e && (S(!0), !0));
        }, []),
        tN = a.useCallback(() => P(!1), []),
        tE = a.useCallback(() => {
            null != F && (0, ez._j)(F);
        }, [F]),
        tU = a.useCallback(() => {
            null != F && (eX ? (0, ez._j)(F) : (0, ez.di)(F, ts?.id));
        }, [F, eX, ts?.id]),
        tz = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = ts?.id), (0, eS.Bn)(e), (0, te.r)(t), (0, ez.rO)(e)), w());
        }, [s, ts?.id, w]),
        tK =
            ((t = (0, ea.z)(s)),
            (l = a.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, ei.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, el.A)({
                              title: eu.intl.formatToPlainString(es.default["Gm+u1+"], { name: s.name }),
                              subtitle: eu.intl.string(es.default.M7H3sJ),
                              confirmText: eu.intl.string(es.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  $();
                                  try {
                                      await (0, er.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, d.P0)({ text: (0, er.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, $],
            )),
            { onExport: t, onImport: (r = (0, ei.yN)(l)).open, importInput: r.input }),
        tW = a.useCallback(async () => {
            null == F ||
                (await (async function (e, t) {
                    return (0, e4.Qq)(e3.Ay.getIntegrationStatus(e))
                        ? (await (0, e7.b)(e), e3.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, e5.vL)(e, t)) !== "failed";
                })(F, k)) ||
                (0, d.P0)({ text: eu.intl.string(es.default.ThLkCA), variant: "critical" });
        }, [F, k]),
        tH = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eW._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && i && t?.preview_ready === !0 && (0, e4.Qq)(t),
                u = (0, c.bG)([eS.Ay], () => null != l && eS.Ay.isPreviewBotReady(l), [l]),
                [o, d] = a.useState(null);
            u && null != l && o !== l && d(l);
            let f = s && o !== l;
            return (
                a.useEffect(() => {
                    if (!f || null == l) return;
                    let e = setTimeout(() => d(l), 5e3);
                    return () => clearTimeout(e);
                }, [f, l]),
                f
            );
        })(s, B, ex)
            ? (0, eQ.aN)(ex, {
                  installScope: s?.install_scope ?? null,
                  previewReady: Y,
                  integrationInstalled: B?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: tW, loading: z }
                : X && null == B
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        tV = (0, c.bG)([e3.Ay], () => null != F && e3.Ay.isProjectDeleting(F), [F]);
    a.useEffect(() => {
        ((null == s && u) || tV) && w();
    }, [s, u, tV, w]);
    let tX = (0, tq.A)(F, k, X || z),
        { publishOptions: tY, pendingChanges: tZ } = tX,
        tQ = (0, tO.A)(s),
        tJ = a.useCallback(() => {
            null != s && (0, tF.A)(s, k);
        }, [s, k]),
        t0 = "frame" === ex && !eX && (0, t$.x1)(ts) && (tu.isPoppedOut || tu.canPopout),
        t1 = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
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
        }, [s, O?.status, q]);
    (0, eL.z)(F, t1);
    let t2 = null == s || eg ? void 0 : () => (0, tG.A)(s.id, { guildId: k, isPreview: !0, onOpenChat: $ }),
        t3 = ep.modes.includes("widget") && "available" === ep.profileState ? eE : null,
        t4 = null == s ? null : (0, i.jsx)(pt, { project: s, button: tX }),
        t5 = eu.intl.string(es.default.FzfmQ8),
        t7 = eu.intl.string(es.default.xjJAQm),
        t8 = (0, i.jsx)(pr, {
            title: s?.name ?? eu.intl.string(es.default.G1WwgK),
            project: s,
            onOpenProjectSettings: t2,
            draft: tZ,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: g9.FO,
                          children: [
                              (0, i.jsx)(eA, { projectId: s.id, guildId: k }),
                              null != t2
                                  ? (0, i.jsx)(b.A.Icon, {
                                        icon: f.SettingsIcon,
                                        tooltip: t5,
                                        "aria-label": t5,
                                        onClick: t2,
                                    })
                                  : null,
                              (0, i.jsx)(gx, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, e3.PV)(s),
                                  onExport: tK.onExport,
                                  onHistory: t1,
                                  onConnectTool: L ? () => (0, eT.A)(s.id) : void 0,
                                  onToggleDebug: T ? tI : void 0,
                                  debugOpen: _,
                                  onRemix: tQ && (0, e3.H_)(s) ? tJ : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: g9.Cl,
                                  children: [(0, i.jsx)(tB, { projectId: s.id }), t4],
                              }),
                              I || eg
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: g9.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(b.A.Icon, {
                                                icon: m.PanelOpenIcon,
                                                tooltip: t7,
                                                "aria-label": t7,
                                                onClick: $,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        t6 = a.useId(),
        t9 = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: eJ.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(ex, eb, ew, eC),
        ne = eV
            ? tj
                ? (0, i.jsx)(b.A.Icon, {
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tA,
                      "aria-label": tA,
                      role: "switch",
                      "aria-checked": tc,
                      selected: tc,
                      disabled: (tf || tx) && !tc,
                      onClick: tc ? tk : ty,
                  })
                : (0, i.jsx)(b.A.Icon, {
                      ref: tp,
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tC,
                      "aria-label": tC,
                      role: "switch",
                      "aria-checked": tg,
                      selected: tg,
                      disabled: tf || tx,
                      onClick: tb,
                  })
            : null,
        nt =
            null != s && (null == ef ? em : "nothing_built" !== ef)
                ? (0, i.jsx)(gV, {
                      solid: L,
                      editToggle: ne,
                      project: s,
                      toolbar: e0,
                      activeMode: ex,
                      activeTarget: t9,
                      onCloseApp: tz,
                      onAdd: tw,
                      widgetRefreshApplicationId: t3,
                      previewPaused: eX,
                      onTogglePreviewPaused: tU,
                      onTogglePopout: t0 ? (tu.isPoppedOut ? tu.popIn : tu.popOut) : void 0,
                      poppedOut: tu.isPoppedOut,
                      agentDrivingPreview: tx,
                      previewControlsBlocked: tf,
                      blockedPreviewControlLabel: tm,
                      previewPanelId: t6,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(g9.nj, pi.T),
        children: [
            tK.importInput,
            (0, i.jsx)("main", {
                className: g9.JX,
                children: U
                    ? (0, i.jsx)("div", {
                          className: g9.j5,
                          children: (0, i.jsx)("div", {
                              className: g9.sD,
                              children: (0, i.jsx)(g.D, {
                                  variant: "heading-lg/semibold",
                                  children: eu.intl.string(es.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: g9.j5,
                            children: [
                                t8,
                                (0, i.jsxs)("div", {
                                    className: g9.sD,
                                    children: [
                                        (0, i.jsx)(g.D, {
                                            variant: "heading-lg/semibold",
                                            children: eu.intl.string(es.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: eu.intl.string(es.default.fINulo),
                                        }),
                                        (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: eu.intl.string(es.default["WFJ/vb"]),
                                            onClick: () => (0, tM.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : eg
                        ? (0, i.jsxs)("div", {
                              className: g9.j5,
                              children: [
                                  t8,
                                  (0, i.jsx)("div", {
                                      className: g9.sD,
                                      children: (0, i.jsx)(g.D, {
                                          variant: "heading-lg/semibold",
                                          children: eu.intl.string(es.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(e5.bI.Provider, {
                              value: tY,
                              children: (0, i.jsx)(
                                  gn,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tp,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: e1,
                                      frameLaunchParams: eN,
                                      backgroundPreviewSurfaces: e2,
                                      header: t8,
                                      controlBar: nt,
                                      solidToolbar: L,
                                      previewPanelId: null == nt ? void 0 : t6,
                                      previewPanelLabelledBy: null == nt || null == t9 ? void 0 : tS(t6, t9),
                                      chatOpen: I,
                                      onCloseChat: th,
                                      debugOpen: T && _,
                                      onCloseDebug: tN,
                                      onRestoreVersion: q,
                                      onImportProject: (0, e3.PV)(s) ? tK.onImport : void 0,
                                      restoreState: O,
                                      previewReady: Y,
                                      previewGate: tH,
                                      availability: ep,
                                      activeMode: ex,
                                      widgetApplicationId: eE,
                                      overlayWidgetSize: eH,
                                      previewPaused: eX,
                                      onResumePreview: tE,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
