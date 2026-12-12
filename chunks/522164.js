n.d(t, { A: () => gL });
var l,
    r,
    a = n(477900),
    i = n(582128),
    s = n(503698),
    u = n.n(s),
    o = n(855986),
    c = n(858899),
    d = n(625903),
    f = n(259730),
    m = n(604525),
    h = n(534514),
    p = n(834730),
    g = n(43990),
    x = n(646973),
    v = n(742589),
    b = n(287809),
    j = n(723702),
    y = n(839214);
let w = Object.freeze({ active: !1 }),
    k = Object.freeze({ active: !0 }),
    A = new Map(),
    C = new Set();
function S() {
    for (let e of [...C])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function I(e) {
    A.has(e) || (A.set(e, k), S());
}
function N(e) {
    A.delete(e) && S();
}
function E(e) {
    return (
        C.add(e),
        () => {
            C.delete(e);
        }
    );
}
function _(e) {
    let t = i.useCallback(() => (null == e ? w : (A.get(e) ?? w)), [e]);
    return i.useSyncExternalStore(E, t, t);
}
(n(134528), n(947204));
let M = { past: [], present: [], future: [] };
function R(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function P(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function T(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => P(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: P(e.from, t, n), to: P(e.to, t, n) };
        case "text":
            return { ...e, at: P(e.at, t, n) };
    }
}
function L(e) {
    return e.some((e) => "erase" !== e.kind);
}
function $(e, t) {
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
function D(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        a = l * l + r * r,
        i = 0 === a ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / a));
    return Math.hypot(e.x - (t.x + i * l), e.y - (t.y + i * r));
}
function q(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function O(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => q(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                a = n.map((e) => e.y),
                i = Math.min(...r) - l,
                s = Math.min(...a) - l;
            return { x: i, y: s, width: Math.max(...r) + l - i, height: Math.max(...a) + l - s };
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
function F(e) {
    return L(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let G = [3, 6, 12],
    U = [10, 20, 40],
    B = new Map(),
    z = (0, y.D)(() => ({ byProject: {} })),
    K = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: M,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function W(e) {
    return z.getState().byProject[e] ?? null;
}
function H(e, t) {
    let n = W(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = z.getState();
    z.setState({ byProject: { ...r, [e]: l } });
}
function V(e, t) {
    null == t ? B.delete(e) : B.set(e, t);
}
function X(e) {
    return B.get(e)?.() ?? Promise.resolve(null);
}
function Y(e) {
    let t = W(e);
    if (null != t) {
        if (!F(t)) return void Z(e);
        (t.active && H(e, (t) => ({ ...t, active: !1, keptStill: X(e) })), N(e));
    }
}
function Z(e) {
    if (null == W(e)) return;
    let { [e]: t, ...n } = z.getState().byProject;
    (z.setState({ byProject: n }), N(e));
}
function Q(e, t) {
    null != W(e) &&
        (H(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? I(e) : N(e));
}
function J(e, t) {
    H(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return R(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return R(
                        e,
                        e.present.map((e) => (e.id === t.id ? T(e, t.dx, t.dy) : e)),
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
function ee(e) {
    H(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function et(e) {
    return z.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var en = n(314116),
    el = n(716594),
    er = n(949757),
    ea = n(800202),
    ei = n(258576),
    es = n(146587);
let eu = null,
    eo = new Set();
function ec(e) {
    return (
        eo.add(e),
        () => {
            eo.delete(e);
        }
    );
}
var ed = n(778712),
    ef = n(866665),
    em = n(939249),
    eh = n(97808),
    ep = n(573435),
    eg = n(342296),
    ex = n(427262),
    ev = n(503275),
    eb = n(315780),
    ej = n(497147);
let ey = ed._3.SIZE_24,
    ew = (0, ed.FT)(ey);
function ek(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, o.bG)([eb.A], () => eb.A.getActiveUserIds(t), [t]),
        r = (0, o.bG)([b.default], () => b.default.getCurrentUser()?.id);
    i.useEffect(() => {
        for (let e of l) e !== r && (0, ev.Y_)(e);
    }, [l, r]);
    let s = (0, o.yK)(
        [b.default],
        () =>
            l
                .filter((e) => e !== r)
                .map((e) => b.default.getUser(e))
                .filter((e) => null != e),
        [l, r],
    );
    if (0 === s.length) return null;
    let u = s.length > 4 ? s.slice(0, 3) : s,
        c = s.length - u.length;
    return (0, a.jsxs)("div", {
        className: ej.WM,
        role: "group",
        "aria-label": es.intl.string(ei.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || c > 0;
                return (0, a.jsx)(
                    ep.Ay,
                    {
                        className: l ? ej.RO : void 0,
                        width: ew,
                        height: ew,
                        mask: l ? ep.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, a.jsx)(eA, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            c > 0
                ? (0, a.jsxs)(p.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: ej.OS,
                      children: ["+", c],
                  })
                : null,
        ],
    });
}
function eA(e) {
    let { user: t, guildId: n } = e,
        l = i.useRef(null);
    return (0, a.jsx)(eg.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: i } = r;
            return (0, a.jsx)(eC, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: i });
        },
    });
}
function eC(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i } = e,
        s = (0, ex.mG)(t);
    return (0, a.jsx)(ef.m, {
        text: i ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, a.jsx)(em.D, {
            ...r,
            innerRef: l,
            className: ej.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, a.jsx)(eh.eu, { src: t.getAvatarURL(n, (0, ed.FT)(ey)), size: ey, "aria-hidden": !0 }),
        }),
    });
}
var eS = n(596556);
let eI = new Set(),
    eN = null;
function eE(e, t) {
    let n = i.useRef(t);
    (i.useLayoutEffect(() => {
        n.current = t;
    }),
        i.useEffect(() => {
            if (null == e) return;
            let t = (t) => {
                t === e && n.current();
            };
            return (
                eI.add(t),
                () => {
                    eI.delete(t);
                }
            );
        }, [e]));
}
var e_ = n(400421),
    eM = n(573083),
    eR = n(971079),
    eP = n(61577),
    eT = n(686507),
    eL = n(192308),
    e$ = n(128761),
    eD = n(503922),
    eq = n(967008),
    eO = n(777847),
    eF = n(227007),
    eG = n(398773),
    eU = n(735769),
    eB = n(513845),
    ez = n(802905),
    eK = n(951178);
let eW = { width: 320, height: 240 };
function eH(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eW;
}
function eV(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eX(e) {
    return eH(e?.preview_overlay_widget ?? null);
}
var eY = n(855859),
    eZ = n(238490),
    eQ = n(991690);
function eJ(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e0 = n(696645);
function e1(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e2 = n(260498),
    e3 = n(814662),
    e5 = n(738604),
    e4 = n(378749),
    e7 = n(598748),
    e8 = n(294323),
    e6 = n(627363),
    e9 = n(457827),
    te = n(25451),
    tt = n(46653),
    tn = n(373677),
    tl = n(754027);
let tr = [],
    ta = [];
var ti = n(52724),
    ts = n(165862),
    tu = n(477782),
    to = n(265872),
    tc = n(408278),
    td = n(499373),
    tf = n(323384),
    tm = n(983851),
    th = n(794083),
    tp = n(861004),
    tg = n(687966),
    tx = n(430392);
let tv = { [eQ.U.APP_CHANNEL]: tf.AppsIcon, [eQ.U.VOICE_CHANNEL]: tm.VoiceNormalIcon, [eQ.U.MAIN]: th.ActivitiesIcon };
function tb(e) {
    switch (e.mode) {
        case "frame":
            return tv[e.surface];
        case "widget":
            return tp.UserSquareIcon;
        case "overlay":
            return tg.GameControllerIcon;
        case "bot":
            return tx.RobotIcon;
    }
}
var tj = n(989171);
let ty = [
    {
        id: "app-channel",
        icon: tb({ mode: "frame", surface: eQ.U.APP_CHANNEL }),
        label: ei.default.giV2I7,
        prompt: ei.default.cmSEup,
    },
    { id: "bot", icon: tb({ mode: "bot" }), label: ei.default.hPEQqZ, prompt: ei.default.we48he },
    { id: "profile-widget", icon: tb({ mode: "widget" }), label: ei.default.UZRBAV, prompt: ei.default.fQjSfg },
    { id: "overlay-widget", icon: tb({ mode: "overlay" }), label: ei.default.SvQFfA, prompt: ei.default["2mTz98"] },
];
function tw(e) {
    return es.intl.string(!0 === e ? ei.default.SWSZlt : ei.default.h2z6Lc);
}
function tk(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, a.jsx)(ts.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tw(l),
        onClose: r,
        onSelect: r,
        children: (0, a.jsx)(tu.rX, {
            children: ty.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, a.jsx)(
                    tu.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: es.intl.string(r),
                        action: () => t(`${es.intl.string(i)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tA(e) {
    let t = i.useRef(null),
        n = tw(e.solid);
    return (0, a.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(tk, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)("div", {
                ref: t,
                className: tj.W,
                children: (0, a.jsx)(ef.m, {
                    text: i ? null : n,
                    children: (0, a.jsx)(tc.K, {
                        icon: td.PlusMediumIcon,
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
function tS(e, t) {
    return `${e}-tab-${e1(t).replace(/\s+/g, "-")}`;
}
function tI(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tN(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: o, solid: c = !1 } = e,
        d = null == n ? null : e1(n),
        f = t.some((e) => e1(e) === d) ? d : t.length > 0 ? e1(t[0]) : null,
        m = i.useRef(null),
        h = i.useRef(null),
        g = i.useRef(null);
    i.useEffect(() => {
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
        let [n, l] = i.useState(!1),
            [r, a] = i.useState(!1);
        return (
            i.useLayoutEffect(() => {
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
                for (let e of (i.observe(t), t.querySelectorAll(`.${tC.Mf}`))) i.observe(e);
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
        let l = (0, ti.C)({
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
            n = e.currentTarget.closest(`.${tC.Mf}`);
        null != t && null != n && tI(t, n);
    }
    return (
        i.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && tI(e, t);
        }, [d]),
        (0, a.jsxs)("div", {
            className: u()(tC.Os, { [tC.F$]: c }),
            children: [
                (0, a.jsx)("div", {
                    ref: m,
                    className: u()(tC.vR, { [tC.e$]: x.left, [tC.Rh]: x.right }),
                    children: (0, a.jsx)("div", {
                        ref: h,
                        className: tC.gj,
                        role: "tablist",
                        "aria-label": es.intl.string(ei.default.I2ucou),
                        children: t.map((e) => {
                            let t = e1(e),
                                n = t === d,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return es.intl.string(ei.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === eQ.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? eJ(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e0.X)(e.surface)
                                                : es.intl.formatToPlainString(ei.default["6xVl+N"], {
                                                      surface: (0, e0.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return es.intl.string(ei.default.y5GiL1);
                                        case "overlay":
                                            return es.intl.string(ei.default["2940LX"]);
                                        case "bot":
                                            return es.intl.string(ei.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tb(e);
                            return (0, a.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: u()(tC.Mf, { [tC.yR]: n, [tC.Vh]: c }),
                                    children: (0, a.jsxs)(em.D, {
                                        id: tS(o, e),
                                        className: tC.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? o : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, a.jsx)(s, { size: "xs", color: "currentColor", className: tC.Ll }),
                                            (0, a.jsx)(p.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tC.Gn,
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
                (0, a.jsx)(tA, { onAdd: s, panelId: o, solid: c }),
            ],
        })
    );
}
var tE = n(27184),
    t_ = n(233470),
    tM = n(153207),
    tR = n(625180),
    tP = n(672929),
    tT = n(111534),
    tL = n(165610),
    t$ = n(722701),
    tD = n(533835),
    tq = n(557175),
    tO = n(95264),
    tF = n(616334),
    tG = n(811587);
function tU(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, o.cf)(
            [e2.Ay, t$.A],
            () => {
                let e = e2.Ay.getProject(t),
                    n = t$.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, e2.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tG.lE)(n)) };
            },
            [t],
        ),
        r = i.useRef(null);
    return l
        ? (0, a.jsx)(to.Q, {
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
                  (0, a.jsx)(g.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: es.intl.string(es.t.RDE0Sc),
                  }),
          })
        : null;
}
var tB = n(450030),
    tz = n(812771),
    tK = n(58736),
    tW = n(743898),
    tH = n(333007),
    tV = n(621466),
    tX = n(775121),
    tY = n(186111),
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
            onChange: o,
            onSubmit: c,
            onDismiss: d,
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
        } = (0, t0.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        C = i.useRef(null),
        S = (f || b.length > 0) && k && !m,
        I = i.useCallback(() => {
            if (!S) return;
            let e = A();
            c(e.length > 0 ? e : void 0);
        }, [S, A, c]),
        [N, E] = i.useState(!1);
    i.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => E(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let _ = i.useRef(null),
        [M, R] = i.useState(null);
    i.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => R({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let P = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        $ = Math.max(n.x, T),
        D = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - P - 8));
    return (0, a.jsxs)("div", {
        ref: _,
        className: u()(t1.M0, { [t1.ho]: N && !m, [t1.ET]: m }),
        style: { left: $, top: D },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)("input", {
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
                          (0, a.jsx)(ef.m, {
                              position: "bottom",
                              text: es.intl.string(ei.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, a.jsx)("button", {
                                  type: "button",
                                  className: t1.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": es.intl.string(ei.default.lgvqSB),
                                  children: (0, a.jsx)(tQ.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t1.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, a.jsx)(tJ.y, {
                autoFocus: !0,
                rows: 1,
                className: t1.hF,
                value: s,
                placeholder: x ?? ("" === r ? es.intl.string(ei.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? es.intl.string(ei.default.KCYqWL),
                onChange: (e) => o(e.target.value),
                onPaste: m || !g ? void 0 : y,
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
                      className: t1.ZO,
                      children: b.map((e) => (0, a.jsx)(t0.Nl, { draft: e, onRemove: w }, e.localId)),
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
function t5(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function t4(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = i.useState(() => (t ? t3(e()) : null));
    return (
        i.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t3(e());
                l((e) => (t5(e, t) ? e : t));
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
let ni = na("red", nr(nl.A.unsafe_rawColors.RED_400), () => es.intl.string(ei.default.tvXfjt)),
    ns = [
        ni,
        na("yellow", nr(nl.A.unsafe_rawColors.YELLOW_300), () => es.intl.string(ei.default.FYuaJ1)),
        na("green", nr(nl.A.unsafe_rawColors.GREEN_360), () => es.intl.string(ei.default["Vv+paS"])),
        na("blue", nr(nl.A.unsafe_rawColors.BLUE_345), () => es.intl.string(ei.default.k9b1QJ)),
        na("white", nr(nl.A.unsafe_rawColors.WHITE), () => es.intl.string(ei.default["1sOXwH"])),
    ];
function nu(e) {
    return ns.find((t) => t.id === e) ?? ni;
}
var no = n(39416);
function nc(e) {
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
function nd(e) {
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
function nf(e) {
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
function nm(e) {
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
let nh = G.map((e) => nm(Math.min(16, e + 3))),
    np = U.map((e) => nm(Math.min(16, e / 2.5))),
    ng = [ei.default.jZtZUr, ei.default.cTQdD0, ei.default.J3ucEg],
    nx = {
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
            label: () => es.intl.string(ei.default.oIZQbm),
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
            label: () => es.intl.string(ei.default.ARNVr7),
        },
    };
function nv(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, a.jsx)(ef.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)("span", {
            className: no.z6,
            "data-active": l ? "" : void 0,
            children: (0, a.jsx)(t7.k, {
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
    return (0, a.jsx)(ef.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)(tc.K, {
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
        [s, u] = i.useState(!1),
        o = i.useCallback(() => u(!1), []),
        c = i.useCallback(() => u((e) => !e), []);
    return (0, a.jsxs)("div", {
        className: no.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, a.jsx)("div", {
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
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nu(n.colorId),
        h = nx[o],
        p = es.intl.string(ei.default.hUm825),
        g = es.intl.string(ei.default.n5IA3a),
        x = es.intl.string(ei.default.r5dX6t),
        v = es.intl.string(ei.default.VfYqDq);
    return (0, a.jsxs)("div", {
        className: no.t$,
        children: [
            (0, a.jsx)("div", {
                className: no.NT,
                children: (0, a.jsx)(nv, {
                    icon: nd,
                    label: es.intl.string(ei.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => Q(t, "pick"),
                }),
            }),
            (0, a.jsxs)("div", {
                className: no.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": es.intl.string(ei.default["0IAEFf"]),
                children: [
                    (0, a.jsx)(nv, {
                        icon: nc,
                        label: es.intl.string(ei.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => Q(t, "move"),
                    }),
                    (0, a.jsx)(nv, {
                        icon: t8.LettersIcon,
                        label: es.intl.string(ei.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => Q(t, "text"),
                    }),
                    (0, a.jsx)(nj, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nv, {
                                icon: t6.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (Q(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nh.map((n, l) =>
                                (0, a.jsx)(
                                    nv,
                                    {
                                        icon: n,
                                        label: es.intl.string(ng[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (H(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), N(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nj, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, a.jsx)(nv, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (Q(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nx).map((n) =>
                                (0, a.jsx)(
                                    nv,
                                    {
                                        icon: nx[n].icon,
                                        label: nx[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (Q(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nj, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nv, {
                                icon: nf,
                                label: g,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (Q(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            np.map((n, l) =>
                                (0, a.jsx)(
                                    nv,
                                    {
                                        icon: n,
                                        label: es.intl.string(ng[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (H(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), N(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nj, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, a.jsx)(nb, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            ns.map((n) =>
                                (0, a.jsx)(
                                    nv,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                H(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, a.jsx)("div", { className: no.Gz, role: "separator" }),
                    (0, a.jsx)(nb, {
                        icon: t9.UndoIcon,
                        label: es.intl.string((0, j.cX)() ? ei.default["j/XmBQ"] : ei.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, a.jsx)(nb, {
                        icon: ne.RedoIcon,
                        label: es.intl.string((0, j.cX)() ? ei.default.C7jhpn : ei.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, a.jsx)(nb, {
                        icon: nt.TrashIcon,
                        label: es.intl.string(ei.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, a.jsx)("div", { className: no.Gz, role: "separator" }),
                    (0, a.jsx)(nb, { icon: nn.XLargeIcon, label: es.intl.string(ei.default.tuQ5f3), onClick: l }),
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
                    (e.strokeStyle = nA),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nS(e) {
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
let nI = { dx: 0, dy: 0 },
    nN = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nE = 1;
function n_(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = z.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: c } = _(s),
        d = (0, eL.Rv)(),
        f = (0, o.bG)([tY.A], () => tY.A.hasLayers()),
        [m, h] = i.useState(!1);
    i.useEffect(() => {
        if (null != s)
            return () => {
                W(s)?.active === !0 && Z(s);
            };
    }, [s]);
    let p = u?.active === !0 && "pick" === u.tool;
    i.useEffect(() => {
        null == s || !p || c || d || f || I(s);
    }, [s, p, c, d, f]);
    let g = i.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tE.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, tH.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tE.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (i.useEffect(() => {
        if (null != s) return (V(s, g), () => V(s, null));
    }, [s, g]),
    null == s || null == u || !u.active || d || f)
        ? null
        : (0, a.jsx)(nM, { projectId: s, state: u, capturing: m, resolveIframe: r });
}
function nM(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = t4(r),
        [u, o] = i.useState(null),
        [c, d] = i.useState(0),
        [f, m] = i.useState(null),
        [h, p] = i.useState(nI),
        g = i.useRef(null),
        x = i.useRef(null),
        v = i.useRef(null),
        b = i.useRef(null),
        j = i.useRef(null),
        { tool: y, history: w } = n,
        k = nu(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? G[n.markerSize] : "eraser" === n.tool ? U[n.eraserSize] : null,
        S = "eraser" === y ? null : k.value,
        I = i.useMemo(
            () =>
                null == C
                    ? void 0
                    : (function (e, t) {
                          let n = Math.ceil(Math.max(e, 24) / 2),
                              l = 2 * n + 4;
                          if (l > 128) return "crosshair";
                          let r = l / 2,
                              a = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              i = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  a(n, `fill="none" stroke="${nk}" stroke-width="4"`),
                                  a(n, `fill="none" stroke="${nw}" stroke-width="2"`),
                                  a(3, `fill="${t ?? nw}" stroke="${nk}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(i)}") ${r} ${r}, crosshair`;
                      })(C, S),
            [C, S],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E =
            null != s &&
            s.left + s.width > 0 &&
            s.top + s.height > 0 &&
            s.left < window.innerWidth &&
            s.top < window.innerHeight;
    (i.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        i.useLayoutEffect(() => {
            j.current = u;
        }, [u]));
    let _ = i.useCallback(() => {
        let e = g.current;
        if (null == e || null == s) return;
        let t = window.devicePixelRatio,
            n = Math.round(s.width * t),
            l = Math.round(s.height * t);
        (e.width !== n && (e.width = n), e.height !== l && (e.height = l));
        let r = e.getContext("2d");
        if (null == r) return;
        (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, n, l), r.setTransform(t, 0, 0, t, 0, 0));
        let a = b.current,
            i = null == a ? w.present : w.present.map((e) => (e.id === a.id ? T(e, h.dx, h.dy) : e)),
            u = v.current;
        nC(r, null == u ? i : [...i, u], { width: s.width, height: s.height });
    }, [s, w.present, h]);
    i.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let M = i.useCallback(
            (e) =>
                null == s ? { x: 0, y: 0 } : { x: (e.clientX - s.left) / s.width, y: (e.clientY - s.top) / s.height },
            [s],
        ),
        R = i.useCallback(() => {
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
            ($(n, s) && J(t, { type: "commit", shape: n }), o(null), ee(t));
        }, [t, k, s]),
        P = i.useCallback(() => {
            ((j.current = null), o(null), ee(t));
        }, [t]),
        F = i.useCallback(
            (e) => {
                if (0 !== e.button || null == s) return;
                if (null != j.current) return void R();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * s.width, y: t.y * s.height },
                            l = null == N ? null : O(N, s),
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
                                                                  if (D(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = q(e.from, n),
                                                                  r = q(e.to, n),
                                                                  a = 6 + (e.width * n.width) / 2,
                                                                  i = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return i.some((e, t) => D(l, e, i[(t + 1) % 4]) <= a);
                                                          }
                                                          case "circle": {
                                                              let t = q(e.from, n),
                                                                  r = q(e.to, n),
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
                                                              let t = O(e, n);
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
                        if (!L(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nE++}`,
                                kind: "erase",
                                width: U[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nE++}`,
                                kind: "marker",
                                color: k.value,
                                width: G[n.markerSize] / s.width,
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
            [s, y, k, N, w.present, n.markerSize, n.eraserSize, M, R, _],
        ),
        B = i.useCallback(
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
        z = i.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(nI), J(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null), null != n && null != s && $(n, s) ? (J(t, { type: "commit", shape: n }), ee(t)) : _());
        }, [t, s, h, _]),
        K = i.useCallback(() => Y(t), [t]),
        W = i.useCallback(() => J(t, { type: "undo" }), [t]),
        H = i.useCallback(() => J(t, { type: "redo" }), [t]),
        V = i.useCallback(() => J(t, { type: "clear" }), [t]),
        X = i.useRef({ tool: y, selected: N, exit: K, undo: W, redo: H });
    if (
        (i.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: K, undo: W, redo: H };
        }),
        i.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, tV.Cw)((0, tV.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), J(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nN[s];
                null != u && (e.preventDefault(), Q(t, u));
            }
        }, [t, E]),
        i.useEffect(() => {
            if (A && E) return (tX.A.disable(), () => tX.A.enable());
        }, [A, E]),
        !E || null == s)
    )
        return null;
    let Z = Math.max(8, s.left - c - 8),
        et = null == N ? null : O(null == b.current ? N : T(N, h.dx, h.dy), s);
    return (0, tH.createPortal)(
        (0, a.jsxs)("div", {
            children: [
                (0, a.jsx)("div", {
                    className: no.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, a.jsxs)("div", {
                    className: no.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, a.jsx)("canvas", {
                            ref: g,
                            className: no.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": es.intl.string(ei.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : I },
                            onPointerDown: F,
                            onPointerMove: B,
                            onPointerUp: z,
                            onPointerCancel: z,
                        }),
                        null == et
                            ? null
                            : (0, a.jsxs)("div", {
                                  className: no.r1,
                                  style: { left: et.x, top: et.y, width: et.width, height: et.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, a.jsx)("span", { className: no.p$, "data-corner": "nw" }),
                                      (0, a.jsx)("span", { className: no.p$, "data-corner": "ne" }),
                                      (0, a.jsx)("span", { className: no.p$, "data-corner": "sw" }),
                                      (0, a.jsx)("span", { className: no.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, a.jsx)(t2, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: es.intl.string(ei.default["8gX1lw"]),
                          label: es.intl.string(ei.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: R,
                          onUploadFile: (e) => (0, tZ.vX)(t, e),
                          onDismiss: P,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, a.jsx)("div", {
                    ref: x,
                    className: no.ej,
                    style: { left: Z, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, a.jsx)(ny, { projectId: t, state: n, onExit: K, onUndo: W, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nR = n(308081),
    nP = n(516521),
    nT = n(683071),
    nL = n(789645),
    n$ = n(65593),
    nD = n(218394),
    nq = n(115982),
    nO = n(886540);
function nF(e) {
    return !(0, nO.BL)(e) && !0 !== e.stopRequested;
}
var nG = n(683063),
    nU = n(56681),
    nB = n(615839),
    nz = n(847374),
    nK = n(320448),
    nW = n(344587),
    nH = n(59678);
function nV(e) {
    let {
            glyph: t,
            line: n,
            live: l,
            settled: r,
            tint: s,
            detail: o,
            connected: c = !1,
            connectsDown: d = !1,
            anchor: f = !1,
        } = e,
        [m, h] = i.useState(!1),
        g = i.useRef(null);
    i.useLayoutEffect(() => {
        l && g.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let x = i.useId(),
        v = i.useCallback(() => h((e) => !e), []),
        { text: b, phase: j } = (0, nW.Q)(n),
        y = m ? nz.ChevronSmallDownIcon : nK.ChevronSmallRightIcon,
        w = null != o,
        k = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: nH.hd, children: t }),
                (0, a.jsx)(p.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: u()(nH.qo, { [nH._q]: "exit" === j, [nH.GD]: "enter" === j }),
                    children: b,
                }),
                w ? (0, a.jsx)(y, { size: "xs", color: "currentColor", className: nH.nD }) : null,
            ],
        }),
        A = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: nH.$m, children: k }),
                l
                    ? (0, a.jsx)("span", {
                          className: nH.pw,
                          "aria-hidden": !0,
                          children: (0, a.jsx)("span", { className: u()(nH.$m, nH.Yj), children: k }),
                      })
                    : null,
            ],
        });
    return (0, a.jsxs)("li", {
        ref: g,
        className: nH.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": c,
        "data-connects-down": d,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != s ? { "--custom-conjure-shimmer-tint": s } : void 0,
        children: [
            w
                ? (0, a.jsx)(em.D, {
                      tag: "div",
                      className: u()(nH.ep, nH.EK),
                      "aria-expanded": m,
                      "aria-controls": x,
                      "aria-label": es.intl.formatToPlainString(ei.default.yByAPh, { activity: b }),
                      onClick: v,
                      children: A,
                  })
                : (0, a.jsx)("div", { className: nH.ep, children: A }),
            (0, a.jsx)("div", { id: x, hidden: !m, "data-conjure-entrance": !0, className: nH.BA, children: o }),
        ],
    });
}
var nX = n(738188),
    nY = n(256905),
    nZ = n(922329),
    nQ = n(666476),
    nJ = n(800284),
    n0 = n(986109);
function n1(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(n2),
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback((e) => {
            s((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, a.jsx)("div", {
        className: n0.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, a.jsx)(n3, { name: e.name }, n)
                : n2(e)
                  ? (0, a.jsx)(
                        n4,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: u,
                        },
                        n,
                    )
                  : (0, a.jsx)(n5, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function n2(e) {
    return null != e.id && nQ.XB.has(e.content_type);
}
function n3(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? es.intl.formatToPlainString(ei.default.nd81jR, { name: t }) : t;
    return (0, a.jsx)(nZ.p, { name: l, compact: !0 });
}
function n5(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, s] = i.useState(!1),
        u = i.useCallback(() => {
            (0, nJ.c)(t, n).then(
                (e) => {
                    e || s(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, a.jsx)(n3, { name: l, unavailable: !0 })
        : (0, a.jsx)(nZ.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: es.intl.formatToPlainString(ei.default["g5+7Vs"], { name: l }),
              onClick: u,
          });
}
function n4(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: s } = e,
        { id: u, name: o } = n[l],
        [c, d] = i.useState(null),
        f = r.has(u),
        [m, h] = i.useState(0);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, tZ.PK)(t, u).then(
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
    let p = i.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                r.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, tZ.PK)(t, e.id), alt: e.name, onDownload: (0, nJ.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, nY.R)({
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
        ? (0, a.jsx)(n3, { name: o, unavailable: !0 })
        : (0, a.jsx)(nZ.n, {
              name: o,
              thumbSrc: c,
              ariaLabel: es.intl.formatToPlainString(ei.default.GtNukg, { name: o }),
              onClick: p,
              onThumbError: () => {
                  (d(null),
                      (0, tZ.n6)(t, u).then(
                          (e) => {
                              e ? 0 === m && h(1) : s(u);
                          },
                          () => {},
                      ));
              },
          });
}
var n7 = n(463660),
    n8 = n(730134);
function n6(e) {
    let { userId: t } = e,
        n = (0, o.bG)([b.default], () => b.default.getUser(t), [t]),
        l = (0, ex.tx)(n);
    if (null == n || null == l) return null;
    let r = es.intl.formatToPlainString(ei.default["664n2O"], { name: l });
    return (0, a.jsx)(ef.m, {
        text: r,
        ariaHidden: !0,
        children: (0, a.jsx)("span", {
            className: nH.jz,
            role: "img",
            "aria-label": r,
            children: (0, a.jsx)(n8.A, { user: n, size: ed._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let n9 = /^(.*?)\s*\(([^()]+)\)$/,
    le = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lt = /[[\]{}<>`\xab\xbb;$\\=]/,
    ln = /'[^']*'|"[^"]*"/,
    ll = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lr(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, a.jsxs)("span", { className: nH.SS, children: [(0, a.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(p.E, { tag: "span", variant: ll[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function la(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? le : n9).exec(t);
    return null == r || lt.test(r[2]) || ln.test(r[2])
        ? lr(t, n)
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  lr(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? nH.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? nH.eh
                                  : nH.zH),
                            (0, a.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var li = n(162052);
function ls(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, s] = i.useState(!1),
        o = i.useId(),
        c = i.useCallback(() => s((e) => !e), []),
        d = (0, nq.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        x = u()(nH.iq, { [li.Hz]: l && h }),
        v = "body-md/normal",
        b = "body-sm/normal",
        j = null != t ? n.screenshots : [],
        y = null != t ? n.attachments : [];
    if (0 === f.length && 0 === j.length && 0 === y.length)
        return (0, a.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: nH.Dx,
            children: (0, a.jsx)(p.E, {
                tag: "div",
                variant: v,
                color: g,
                selectable: !0,
                className: x,
                children: (0, a.jsx)(la, { text: d, variant: v, prose: !0 }),
            }),
        });
    let w = r ? nz.ChevronSmallDownIcon : nK.ChevronSmallRightIcon;
    return (0, a.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: nH.Dx,
        children: [
            (0, a.jsxs)(em.D, {
                tag: "div",
                className: nH.kG,
                "aria-expanded": r,
                "aria-controls": o,
                "aria-label": es.intl.formatToPlainString(ei.default["KE1KI+"], { step: d }),
                onClick: c,
                children: [
                    (0, a.jsx)(p.E, {
                        tag: "span",
                        variant: v,
                        color: g,
                        className: x,
                        children: (0, a.jsx)(la, { text: d, variant: v, prose: !0 }),
                    }),
                    (0, a.jsx)(w, { size: "xs", color: "currentColor", className: nH.Ue }),
                ],
            }),
            (0, a.jsxs)("div", {
                id: o,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: nH.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, a.jsxs)(
                            "div",
                            {
                                className: nH.l6,
                                children: [
                                    (0, a.jsx)(p.E, {
                                        tag: "div",
                                        variant: b,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: u()({ [li.Hz]: l && h }),
                                        children: (0, a.jsx)(la, { text: e, variant: b }),
                                    }),
                                    null != r ? (0, a.jsx)(n6, { userId: r }) : null,
                                    null != i
                                        ? (0, a.jsx)(ef.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, a.jsx)("span", {
                                                  className: nH.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, a.jsx)(nX.WarningIcon, {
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
                        ? (0, a.jsx)("div", {
                              className: nH.y8,
                              children: j.map((e) => (0, a.jsx)(lo, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && y.length > 0 ? (0, a.jsx)(n1, { projectId: t, attachments: y }) : null,
                ],
            }),
        ],
    });
}
function lu() {}
function lo(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = i.useState(null),
        [s, u] = i.useState(!1);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, n7.aF)(t, n).then(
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
    let o = es.intl.string(ei.default["5kjnI/"]),
        c = i.useCallback(() => {
            (0, n7.aF)(t, n).then((e) => {
                (0, nY.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lu);
        }, [t, n, o]);
    return s ? null : (0, a.jsx)(nZ.n, { name: o, thumbSrc: l, ariaLabel: o, onClick: c, onThumbError: () => u(!0) });
}
var lc = n(895253);
function ld(e) {
    let { className: t, size: n = 20 } = e;
    return (0, a.jsxs)("svg", {
        className: t,
        width: n,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        focusable: !1,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, a.jsx)("path", { fill: "currentColor", d: lc.fy }),
            (0, a.jsx)("path", { fill: "currentColor", d: lc.tE, className: u()(nH.Z$, nH.KH) }),
            (0, a.jsx)("path", { fill: "currentColor", d: lc.tW, className: u()(nH.Z$, nH.Q_) }),
        ],
    });
}
function lf(e) {
    let {
            projectId: t,
            steps: n,
            fallbackLabel: l,
            live: r,
            durationMs: i,
            connectsDown: s = !1,
            closed: u = !1,
            tier: o,
        } = e,
        c = (0, nq.SY)(n),
        d = (0, nU.Q7)(es.intl.string(ei.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, nB.nY)(f) : null != c ? (0, nq.WQ)(c) : (l ?? es.intl.string(ei.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, a.jsx)(nV, {
        glyph: (0, a.jsx)(nG.u, {
            asset: (0, a.jsx)(ld, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, a.jsx)("span", { className: nH.nC, children: (0, a.jsx)(ld, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && u),
        connectsDown: s,
        detail: h
            ? (0, a.jsx)("ol", {
                  className: nH.dO,
                  children: n.map((e) => (0, a.jsx)(ls, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lm = n(643278),
    lh = n(289873),
    lp = n(140735),
    lg = n(138212);
function lx(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: s, ...o } = e,
        c = u()(lg.wx, null != n && lg.o5, i),
        d = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(p.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, a.jsxs)("section", {
        className: u()(lg.Nr, r),
        ...o,
        children: [
            null != s
                ? (0, a.jsx)(em.D, { className: c, ...s, children: d })
                : (0, a.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var lv = n(148590);
function lb(e) {
    let { children: t } = e;
    return (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lj(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: o, ...c } = e,
        d = i.useId(),
        [f, m] = i.useState(!l),
        [h, p] = i.useState(l);
    h !== l && (p(l), m(!l));
    let g = i.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, a.jsxs)(lx, {
        ...c,
        title: t,
        trailing: x
            ? (0, a.jsxs)("span", {
                  className: lv.ZY,
                  children: [
                      n,
                      l
                          ? (0, a.jsx)(nK.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: u()(lv.vg, f && lv.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: u()(l && lv.y6, !f && lv.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, a.jsx)("div", {
                id: d,
                className: u()(l && lv.PH, !f && lv.yB),
                inert: !f,
                children: (0, a.jsx)("div", {
                    className: lv.p7,
                    children: (0, a.jsx)("div", { className: r, children: o }),
                }),
            }),
        ],
    });
}
n(321073);
var ly = n(883646);
let lw = [];
function lk(e) {
    let { status: t } = e;
    return (0, a.jsxs)("span", {
        className: u()(ly.xL, {
            [ly.Vb]: "in_progress" === t,
            [ly.cT]: "completed" === t,
            [ly.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return es.intl.string(ei.default.KvBdun);
                case "in_progress":
                    return es.intl.string(ei.default["m5G9+S"]);
                case "unfinished":
                    return es.intl.string(ei.default.lRpwhD);
                default:
                    return es.intl.string(ei.default.sPGeWi);
            }
        })(t),
        children: [
            (0, a.jsx)(lh.y, {
                type: lh.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: ly.Qd,
                itemClassName: ly.xB,
                "aria-hidden": !0,
            }),
            (0, a.jsx)("svg", {
                className: ly.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, a.jsx)("path", { className: ly.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lA(e) {
    let { agents: t, active: n } = e,
        l = i.useMemo(() => (n ? t : lw), [n, t]),
        r = i.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        s = l.map((e) => e.key).join("\0"),
        [u, o] = i.useState(l),
        [c, d] = i.useState(s),
        [f, m] = i.useState(!1);
    c !== s && (d(s), o([...l, ...u.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
    let h = u.some((e) => !r.has(e.key));
    if (
        (i.useEffect(() => {
            if (!h) return;
            let e = setTimeout(() => o(l), n ? 200 : 250);
            return () => clearTimeout(e);
        }, [h, l, n]),
        i.useEffect(() => {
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
    return (0, a.jsxs)("span", {
        className: ly.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: s } = n;
                return (0, a.jsx)(
                    nG.u,
                    {
                        asset: (0, a.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, a.jsx)("span", {
                            className: ly.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, a.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            x > 0
                ? (0, a.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: ly.qA,
                      children: `+${x}`,
                  })
                : null,
        ],
    });
}
function lC(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: s = !0 } = e,
        o = (function (e) {
            let t = e.join("\0"),
                [n, l] = i.useState(() => new Set(e)),
                [r, a] = i.useState(t),
                [s, u] = i.useState(() => new Set());
            return (
                r !== t && (a(t), l(new Set(e)), u(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                i.useEffect(() => {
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
        })(i.useMemo(() => n.map((e) => e.id), [n])),
        c =
            ((t = (r ?? lw).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
            i.useMemo(
                () =>
                    (function (e) {
                        let t = new Map();
                        for (let n of e) {
                            if (null == n.todoId || "" === n.todoId) continue;
                            let e = t.get(n.todoId);
                            null != e ? e.push(n) : t.set(n.todoId, [n]);
                        }
                        return t;
                    })(r ?? lw),
                [t],
            ));
    return (0, a.jsxs)("ul", {
        className: ly.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, a.jsxs)(
                    "li",
                    {
                        className: u()(ly.AS, { [ly.J1]: "completed" === n }),
                        "data-arriving": o.has(e.id) ? "true" : void 0,
                        children: [
                            (0, a.jsx)(lk, { status: n }),
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: ly.iV,
                                selectable: !0,
                                children: (0, a.jsx)("span", {
                                    className: ly.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, a.jsx)(lA, { agents: c.get(e.id) ?? lw, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, a.jsxs)("li", {
                      className: ly.AS,
                      "data-provisional": !0,
                      children: [
                          (0, a.jsx)(lk, { status: "pending" }),
                          (0, a.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: ly.iV,
                              selectable: !0,
                              children: (0, a.jsx)("span", { className: ly.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lS(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = es.intl.formatToPlainString(ei.default["P/I+JW"], { completed: u, total: o }),
        d = es.intl.formatToPlainString(ei.default["7tzwKB"], { completed: u, total: o });
    return (0, a.jsx)(lj, {
        title: es.intl.string(ei.default.RtzECX),
        meta: (0, a.jsx)(lb, { children: c }),
        superseded: s,
        className: ly.Nr,
        bodyClassName: ly.rf,
        beforeBody: r && !s ? (0, a.jsx)(lp.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, a.jsx)(lC, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lI = n(903847);
function lN(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: s, agents: o, onJumpToActivity: c } = e,
        d = null != n,
        [f, m] = i.useState(n ?? "top"),
        [h, p] = i.useState(d),
        [g, x] = i.useState(!1),
        [v, b] = i.useState(!1),
        [j, y] = i.useState(d);
    (j !== d && (y(d), null != n ? (m(n), p(!0)) : (x(!1), b(!1))),
        i.useEffect(() => {
            if (d || !h) return;
            let e = setTimeout(() => p(!1), 150);
            return () => clearTimeout(e);
        }, [d, h]),
        i.useEffect(() => {
            if (!h || !d) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => x(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [h, d]));
    let [w, k] = i.useState(!1),
        [A, C] = i.useState(!1),
        [S, I] = i.useState(v);
    (S !== v && (I(v), v ? k(!0) : C(!1)),
        i.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        i.useEffect(() => {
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
        E = i.useCallback(() => b((e) => !e), []);
    return h
        ? (0, a.jsxs)("div", {
              className: lI.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, a.jsxs)("div", {
                      className: u()(lI.vK, { [lI.ho]: g && d, [lI.ET]: !d }),
                      children: [
                          null == c
                              ? (0, a.jsx)("ol", {
                                    className: u()(lI.Rk, nH.pj),
                                    "data-live": "true",
                                    children: (0, a.jsx)(nV, {
                                        glyph: (0, a.jsx)(ld, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, a.jsx)(em.D, {
                                    className: lI.pZ,
                                    onClick: c,
                                    "aria-label": es.intl.string(ei.default.hEK6qu),
                                    children: (0, a.jsx)("ol", {
                                        className: u()(lI.Rk, nH.pj),
                                        "data-live": "true",
                                        children: (0, a.jsx)(nV, {
                                            glyph: (0, a.jsx)(ld, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, a.jsx)(ef.m, {
                                    text: es.intl.string(ei.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, a.jsx)(em.D, {
                                        className: lI.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": es.intl.string(ei.default.RtzECX),
                                        children: (0, a.jsx)(lm.ClipboardListIcon, {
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
                            className: u()(lI.vB, { [lI.pg]: v && A, [lI.ui]: !v }),
                            children: (0, a.jsx)(lS, {
                                todos: l,
                                provisional: s,
                                agents: o,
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
let lE = new Map(),
    l_ = (0, y.D)(() => ({ byMessageKey: {} }));
function lM(e, t) {
    let { [e]: n, ...l } = l_.getState().byMessageKey;
    l_.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lR = n(195880),
    lP = n(287111),
    lT = n(16619);
function lL(e) {
    let t = (0, lT.qh)("ConjureClarificationProjectPicker");
    return i.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var l$ = n(337232),
    lD = n(890497),
    lq = n(103557),
    lO = n(29073),
    lF = n(590077);
function lG(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        o = (function (e, t, n, l, r) {
            let a = lL(e),
                [s, u] = i.useState(null),
                [o, c] = i.useState([]),
                [d, f] = i.useState(t.prompt),
                [m, h] = i.useState(!1),
                [p, g] = i.useState(!1),
                x = i.useRef(new Map()),
                v = i.useRef(!1),
                b = i.useRef(!1),
                j = i.useMemo(() => a.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [a, o]),
                y = i.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                w = i.useMemo(() => {
                    let e = s ?? y;
                    return j.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [s, y, j]),
                k = i.useMemo(() => j.filter((e) => w.includes(e.projectId)), [j, w]),
                A = i.useCallback((e) => {
                    u(e.slice(0, 10));
                }, []),
                C = d.trim(),
                S = n && !m && (k.length > 0 ? "" !== C : o.length > 0),
                I = i.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, lP.RQ)(
                                      e,
                                      (function (e) {
                                          let t = new Map();
                                          for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                          return Array.from(t, (e) => {
                                              let [t, n] = e,
                                                  l = n
                                                      .map((e) =>
                                                          es.intl.formatToPlainString(ei.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = es.intl.formatToPlainString(ei.default.jZlNst, { targets: l });
                                              return `${r}

${t}`;
                                          }).join("\n\n");
                                      })(t),
                                  ));
                    },
                    [r, e],
                ),
                N = i.useCallback(() => {
                    let t, n;
                    if (!S) return;
                    if (0 === k.length) return void I(o);
                    (h(!0), g(!1));
                    let l =
                        ((t = e2.Ay.getProject(e)?.name ?? e),
                        (n = es.intl.formatToPlainString(ei.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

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
                            n = [...o, ...t.map((e) => ({ target: e, prompt: C }))];
                        if (t.length === k.length || v.current) {
                            n.length > 0 && I(n);
                            return;
                        }
                        (c(n), u(k.filter((e) => !t.includes(e)).map((e) => e.projectId)), h(!1), g(!0));
                    });
                }, [S, I, o, e, k, C]),
                E = i.useCallback(() => {
                    ((v.current = !0), o.length > 0 && !m && I(o), l());
                }, [I, o, l, m]);
            return {
                projects: j,
                targetIds: w,
                setTargetIds: A,
                prompt: d,
                setPrompt: f,
                sending: m,
                failed: p,
                canSubmit: S,
                submit: N,
                dismiss: E,
            };
        })(t, n, l, r, s),
        c = i.useMemo(
            () =>
                o.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [o.projects],
        ),
        d = `${n.id}-heading`;
    return (0, a.jsxs)("section", {
        className: u()(lO.nd, lO.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, a.jsxs)("div", {
                className: lO.wx,
                children: [
                    (0, a.jsx)(p.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lO.TK,
                        children: n.summary,
                    }),
                    (0, a.jsx)(tc.K, {
                        icon: nL.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: o.dismiss,
                        "aria-label": es.intl.string(ei.default.KQUuAZ),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: lF.r,
                children: [
                    0 === c.length
                        ? (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: es.intl.string(ei.default.TbbzW5),
                          })
                        : (0, a.jsx)(lD.Z, {
                              label: es.intl.string(ei.default["29gr8j"]),
                              placeholder: es.intl.string(ei.default.twlOb6),
                              options: c,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...o.targetIds],
                              onSelectionChange: o.setTargetIds,
                              disabled: o.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, a.jsx)(lq.f, {
                        label: es.intl.string(ei.default.XZNsDA),
                        value: o.prompt,
                        onChange: o.setPrompt,
                        maxLength: 4e3,
                        disabled: o.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: o.failed ? es.intl.string(ei.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: lO.qr,
                children: (0, a.jsx)("div", {
                    className: lO.zt,
                    children: (0, a.jsx)(g.$, {
                        variant: "primary",
                        size: "sm",
                        text: es.intl.string(ei.default.gG4j6o),
                        disabled: !o.canSubmit,
                        loading: o.sending,
                        onClick: o.submit,
                    }),
                }),
            }),
        ],
    });
}
var lU = n(47167),
    lB = n(734057),
    lz = n(994500),
    lK = n(360047);
function lW(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lH = n(652215);
function lV(e) {
    return 0 === e.options.length && null == e.input;
}
function lX(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lY(e, t, n) {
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
function lZ(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lQ(e, t, n, l) {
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
let lJ = {
    [lH.rbe.GUILD_TEXT]: "text",
    [lH.rbe.GUILD_VOICE]: "voice",
    [lH.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lH.rbe.GUILD_STAGE_VOICE]: "stage",
    [lH.rbe.GUILD_FORUM]: "forum",
    [lH.rbe.GUILD_MEDIA]: "media",
};
function l0(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lB.A.getChannel(t)?.type) ? void 0 : lJ[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = b.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let l1 = { channel: "#", role: "@", user: "@", project: "", server: "" },
    l2 = {
        channel: [ei.default["9+dfPT"], ei.default.pGSJqE],
        role: [ei.default["2VkCoD"], ei.default.c8YlX8],
        user: [ei.default.GZIAxl, ei.default["4bptbQ"]],
        project: [ei.default.twlOb6, ei.default.twlOb6],
        server: [ei.default.ZWXDeI, ei.default.ZWXDeI],
    };
function l3(e, t) {
    return es.intl.string(l2[e][+!!t]);
}
var l5 = n(658675),
    l4 = n(22231),
    l7 = n(123292),
    l8 = n(900797),
    l6 = n(331322),
    l9 = n(771871),
    re = n(700915),
    rt = n(985965),
    rn = n(831819);
function rl(e) {
    let { link: t, disabled: n } = e,
        l = i.useId(),
        [r, s] = i.useState(!1),
        u = i.useRef(null),
        { sentence: o, options: c } = t.data,
        d = c.length > 1,
        f = i.useMemo(() => c.map((e) => ({ name: e.label, value: e.build })), [c]);
    return (
        i.useEffect(() => {
            r && u.current?.querySelector("input:checked")?.focus();
        }, [r]),
        (0, a.jsx)("div", {
            className: rn.Nz,
            children: (0, a.jsxs)(l6.B, {
                gap: 4,
                children: [
                    (0, a.jsx)(re.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, a.jsx)(rt.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, a.jsxs)("div", {
                              className: rn.em,
                              children: [
                                  (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(p.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, a.jsx)(l7.Q, {
                                                    text: es.intl.string(ei.default.I5F6YX),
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
                        ? (0, a.jsxs)("div", {
                              ref: u,
                              className: rn.zM,
                              children: [
                                  (0, a.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, a.jsx)(l9.z, {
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
var rr = n(155078);
function ra(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let ri = [];
function rs(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? es.intl.string(ei.default.ZZ641e)
          : es.intl.string(1 === e.options.length ? ei.default["2g3gk9"] : ei.default.dkzChE);
}
var ru = n(762026);
function ro(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rc(e, t) {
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
var rd = n(682163),
    rf = n(300344),
    rm = n(614733),
    rh = n(904363),
    rp = n(950902),
    rg = n(136722),
    rx = n(778858),
    rv = n(808728),
    rb = n(696451),
    rj = n(71393),
    ry = n(488926),
    rw = n(426035),
    rk = n(246338);
let rA = rg.kg(lH.xBc.VIEW_CHANNEL, lH.xBc.SEND_MESSAGES);
var rC = n(384017);
function rS(e) {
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
    function p(e) {
        return l0(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
    }
    let g = {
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
        className: rC.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, a.jsx)(lD.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, a.jsx)(lD.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function rI(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, rf.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: a, value: s, disabled: u, onChange: c } = e,
            d =
                ((t = null != r && "channel" === a.input && "safety_alerts_channel" === a.default),
                (n = (0, o.bG)(
                    [e2.Ay],
                    () => {
                        let e = t ? e2.Ay.getProject(l) : null;
                        return null == e ? null : (0, rw.ug)(e);
                    },
                    [l, t],
                )),
                i.useEffect(() => {
                    null == r || null == n || rb.Ay.isMember(r, n) || rx.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, o.bG)(
                    [rv.A, rb.Ay, rj.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = rj.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rv.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let i = (0, rk.Lp)(l, a.channel_filter).find((t) => t.id === e);
                        if (null == i) return null;
                        if (null != n && rb.Ay.isMember(r, n))
                            return ry.$3({ permission: rA, user: n, context: i }) ? i : null;
                        let s = i.permissionOverwrites[r]?.deny ?? rg.BY;
                        return rg.X8(s, rA) ? null : i;
                    },
                    [r, n, t, a.channel_filter],
                )),
            f = i.useRef(null),
            m = i.useRef(!1);
        i.useEffect(() => {
            if (!m.current && !u && null != r) {
                if (null == f.current) {
                    if (s.length > 0) m.current = !0;
                    else if (null != d) {
                        var e;
                        ((f.current = d.id),
                            c(((e = []), l0("channel", [d.id], () => (0, lU.m1)(d, b.default, lz.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), c([], r));
            }
        }, [d, u, r, c, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, a.jsx)(rS, { ...r, guildId: n, options: s, placeholder: l3("channel", !0 === r.question.multi_select) });
}
function rN(e) {
    let { guildId: t, ...n } = e,
        l = (0, rh.A)(t);
    return (0, a.jsx)(rS, { ...n, guildId: t, options: l, placeholder: l3("role", !0 === n.question.multi_select) });
}
function rE(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rm.A)(t);
    return (0, a.jsx)(rS, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: l3("user", !0 === n.question.multi_select),
    });
}
function r_(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lL(t),
        s = i.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === s.length ? n : (0, a.jsx)(rS, { ...l, options: s, placeholder: l3("project", !1) });
}
function rM(e) {
    let t = e.target;
    (0, tV.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rR(e) {
    let { fallback: t, ...n } = e,
        l = (0, lT.z9)("ConjureClarificationEntityPicker"),
        r = i.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rd.Ay, { guild: e, size: rd.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, a.jsx)("div", {
              onFocus: rM,
              onMouseUp: rM,
              children: (0, a.jsx)(rS, { ...n, options: r, placeholder: l3("server", !1) }),
          });
}
function rP(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rp.Tj)(t, !0);
    if ("project" === l.question.input) return (0, a.jsx)(r_, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, a.jsx)(rR, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, a.jsx)(rI, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, a.jsx)(rN, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, a.jsx)(rE, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rT = n(87221),
    rL = n(26430),
    r$ = n(750943),
    rD = n(173936),
    rq = n(95477),
    rO = n(490707),
    rF = n(907702);
function rG(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: o, handleError: c } = (0, rO._)(t, n),
        [d, f] = i.useState(null),
        m = null != s && d === s;
    return o
        ? (0, a.jsxs)("span", {
              className: u()(rF.Gt, rF.b6),
              children: [
                  (0, a.jsx)(rT.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, a.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: es.intl.string(ei.default.lhgD88),
                  }),
              ],
          })
        : (0, a.jsx)("span", {
              className: u()(rF.Gt, { [rF.iP]: !m }),
              children:
                  null != s
                      ? (0, a.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rF.Sl,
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
function rU(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: i,
            selected: s,
            disabled: o,
            reachable: c,
            tabbable: d,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: g,
            onRemove: x,
        } = e,
        v = es.intl.formatToPlainString(ei.default.JGjZMs, { answer: r.label });
    return (0, a.jsxs)("div", {
        className: u()(rF.Vs, { [rF.Q9]: s, [rF.RX]: o }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, a.jsxs)(em.D, {
                className: u()(rF.Up, { [rF.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: o ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": es.intl.formatToPlainString(ei.default.AQbxhf, { answer: r.label }),
                "aria-disabled": o,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, a.jsxs)("span", {
                        className: rF.$_,
                        children: [
                            null != r.image
                                ? (0, a.jsx)(rG, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, a.jsx)("span", { className: rF.Gt }),
                            (0, a.jsx)("span", {
                                className: rF.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, a.jsx)(l5.P, { checked: s, disabled: o })
                                    : (0, a.jsx)(l9.T, { checked: s, disabled: o }),
                            }),
                        ],
                    }),
                    (0, a.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rF.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rr.E)(t) : "")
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
                ? (0, a.jsx)("span", {
                      className: rF.B4,
                      children: (0, a.jsx)(ef.m, {
                          text: es.intl.string(ei.default.HQEXJM),
                          children: (0, a.jsx)(tc.K, {
                              icon: nt.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: x,
                              disabled: o,
                              "aria-label": es.intl.string(ei.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, a.jsx)("span", {
                        className: rF.B4,
                        children: (0, a.jsx)(ef.m, {
                            text: es.intl.string(ei.default["4/eeDD"]),
                            children: (0, a.jsx)(tc.K, {
                                icon: rL.MaximizeIcon,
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
function rB(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: s = !0, onPick: o, own: c } = e,
        d = !0 === n.multi_select,
        { options: f } = n,
        m = f.length > 4 ? "gallery" : "row",
        h = i.useRef(null),
        p = i.useRef(new Map()),
        [g, x] = i.useState(null),
        v = null != g && f.some((e) => e.id === g) ? g : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = i.useMemo(() => {
            var e;
            return null == c.image
                ? null
                : ((e = c.image),
                  {
                      id: `own:${e.attachment.id}`,
                      label: es.intl.string(ei.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = i.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, tZ.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, nY.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        a = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, nJ.B)(t, n[l].image.attachment_id),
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
        y = i.useCallback(
            (e, t) => {
                let n = (f.findIndex((t) => t.id === e.id) + t + f.length) % f.length,
                    l = f[n];
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), d || r || o(l));
            },
            [r, d, o, f],
        );
    return (0, a.jsxs)("div", {
        className: rF.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, a.jsxs)("div", {
                      ref: h,
                      className: u()(rF.fF, "gallery" === m ? rF.nV : rF.nM, { [rF.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, a.jsx)(
                                  rU,
                                  {
                                      projectId: t,
                                      option: e,
                                      multi: d,
                                      selected: l.includes(e.id),
                                      disabled: r,
                                      reachable: s,
                                      tabbable: d || e.id === v,
                                      onPick: (e) => {
                                          (x(e.id), o(e));
                                      },
                                      onView: j,
                                      onArrow: y,
                                      onMeasured: (t) => p.current.set(e.id, t),
                                  },
                                  e.id,
                              ),
                          ),
                          null != b
                              ? (0, a.jsx)(
                                    rU,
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
                                        onMeasured: (e) => p.current.set(b.id, e),
                                        onRemove: c.onRemove,
                                    },
                                    b.id,
                                )
                              : null,
                      ],
                  }),
            (0, a.jsx)(rz, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: es.intl.string(/\bicons?\b/i.test(n.question) ? ei.default.qU4WN6 : ei.default.cbMDDB),
            }),
        ],
    });
}
function rz(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = i.useRef(null),
        [o, c] = i.useState(!1),
        [d, f] = i.useState(""),
        m = r ? 0 : -1,
        h = n.busy;
    function x() {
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
        className: rF.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, a.jsxs)("div", {
                className: rF.QJ,
                children: [
                    (0, a.jsx)(g.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: r$.ImagePlusIcon,
                        text: s,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, a.jsx)(g.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: rD.LinkIcon,
                              text: es.intl.string(ei.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, a.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rF.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lP.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, a.jsxs)("div", {
                      className: rF.vG,
                      children: [
                          (0, a.jsx)("div", {
                              className: rF.Hs,
                              children: (0, a.jsx)(rq.k, {
                                  label: es.intl.string(ei.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: es.intl.string(ei.default.AVhvn8),
                                  value: d,
                                  onChange: (e) => f(e),
                                  onKeyDown: (e) => {
                                      "Enter" === e.key
                                          ? (e.preventDefault(), x())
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
                              className: rF.gd,
                              children: [
                                  (0, a.jsx)(g.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: es.intl.string(ei.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: x,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, a.jsx)(l7.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: es.intl.string(ei.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, a.jsx)(p.E, {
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
function rK(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: o } = e,
        c = i.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, a.jsxs)(em.D, {
        className: u()(rC.uK, { [rC.ue]: l, [rC.h4]: !0 === o }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": es.intl.formatToPlainString(d ? ei.default["2p6UFz"] : ei.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != o ? "checkbox" : void 0,
        "aria-checked": o,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != o
                ? (0, a.jsx)("span", { className: rC.dy, children: (0, a.jsx)(l5.P, { checked: o, disabled: l }) })
                : (0, a.jsx)("span", { className: rC.Gy, "aria-hidden": !0, children: n }),
            (0, a.jsxs)("span", {
                className: rC.qO,
                children: [
                    (0, a.jsx)("span", {
                        className: rC.l8,
                        children: (0, a.jsx)(p.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rC.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, a.jsx)(p.E, {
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
                ? (0, a.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: rC.rM,
                      children: es.intl.string(ei.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rW(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return ra(n)
        ? (0, a.jsx)(rB, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: s, own: u })
        : (0, a.jsx)(a.Fragment, {
              children: n.options.map((e, t) =>
                  (0, a.jsx)(
                      rK,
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
let rH = [],
    rV = [];
function rX(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: i,
            disabled: s,
            ownImage: o,
            ownSelected: c,
        } = e,
        d = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? es.intl.string(ei.default.tE8qbz) : rs(n);
    return (0, a.jsxs)("div", {
        className: u()(rC.Ge, rC.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, a.jsx)(p.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rC.aK,
                      children: f,
                  }),
            (0, a.jsx)(rW, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: rc(o, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && ra(n))
                ? null
                : (0, a.jsxs)("div", {
                      className: rC.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rC.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(l4.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, a.jsx)("span", { className: u()(rC.Pu, rC.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, a.jsx)("div", {
                      className: rC.$0,
                      children: (0, a.jsx)(l7.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: es.intl.string(ei.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function rY(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: s } = e,
        [c, d] = i.useState({}),
        [f, m] = i.useState({}),
        [h, x] = i.useState({}),
        [v, b] = i.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [j, y] = i.useState({}),
        { builds: w, linkFor: k } = (function (e, t, n) {
            let l = i.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lW(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, a] = i.useState({}),
                [s, u] = i.useState({}),
                c = i.useRef(new Set());
            i.useEffect(() => {
                for (let e of Object.values(l))
                    c.current.has(e.key) ||
                        (c.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, lK.LW)(e, t);
                                a((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, o.cf)(
                [e2.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e2.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: i.useMemo(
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
                linkFor: i.useCallback(
                    (a) => {
                        let i = l[a],
                            o = null == i ? null : r[i.key],
                            c = n[a]?.[0]?.name,
                            f = d[e]?.name;
                        if (null == i || null == o || null == c || null == f) return null;
                        let m = i.caller === e,
                            h = d[i.caller],
                            p = {
                                caller: m ? f : c,
                                target: m ? c : f,
                                targetLive: o.live,
                                targetHasPreview: o.hasPreview,
                                callerHasPreview: null == h || (0, eK._7)(h),
                                callerHostedExternally: !1,
                            },
                            g = s[i.key] ?? o.build,
                            x = t.questions.find((e) => e.id === a);
                        return {
                            sides: p,
                            callerProject: h ?? null,
                            targetProject: d[i.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, ru.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, ru.Bw)(p, g),
                            value: g,
                            aria: (0, ru.sr)(p),
                            onChange: (e) => u((t) => ({ ...t, [i.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, v),
        [A, C] = i.useState(!1),
        [S, I] = i.useState(0),
        [N, E] = i.useState(null),
        [_, M] = i.useState(null),
        [R, P] = i.useState(null),
        [T, L] = i.useState(!1),
        $ = i.useRef(null),
        [D, q] = i.useState(null),
        O = i.useRef(null),
        F = i.useRef(0),
        G = null == r,
        U = l.questions.length,
        B = Math.min(S, U - 1),
        z = l.questions[B],
        [K, W] = i.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = i.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = ra(z),
        J = Z ? es.intl.string(ei.default.tE8qbz) : rs(z),
        ee = Z
            ? (h[z.id] ?? rH)
            : ((t = c[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : ri),
        et = (function (e, t, n) {
            let [l, r] = i.useState({}),
                [a, s] = i.useState({}),
                [u, o] = i.useState({}),
                c = es.intl.string(ei.default.wTsP5l),
                d = i.useCallback((e) => l[e] ?? null, [l]),
                f = i.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : ro(t[e.id])),
                    [t, l, u],
                ),
                m = i.useCallback(
                    (e) => {
                        let t = l[e.id];
                        return null != t && !0 === u[e.id] ? { attachment: t.attachment, text: c } : void 0;
                    },
                    [c, l, u],
                ),
                h = i.useCallback(
                    (i, u) => {
                        let d = i.id,
                            m = !0 === i.multi_select,
                            h = l[d] ?? null;
                        if (u) return rc(h, f(i));
                        function p(e) {
                            return s((t) => ({ ...t, [d]: e }));
                        }
                        function g(e) {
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
                                p({ busy: null, error: null }),
                                m ? o((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: g(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(i),
                            busy: a[d]?.busy ?? null,
                            error: a[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? o((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: g(h) })));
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
                                        if (m || !ro(e[d])) return e;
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
                                                error: { source: "upload", text: es.intl.string(ei.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                p({ busy: "link", error: null }),
                                (0, tZ.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        p({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : es.intl.string(ei.default.l79PMc),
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
        })(n, c, d),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ea } = (0, nW.Q)(z.question),
        eu = er === z.question,
        eo = eu && V?.id === z.id && V.truncated;
    i.useLayoutEffect(() => {
        if (null == D || H || !eu) return;
        function e() {
            if (null == D) return;
            let e = D.scrollHeight > D.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(D), () => t.disconnect());
    }, [eu, D, z.id, H]);
    let ec = es.intl.string(H ? es.t.iTcuma : es.t.dcl9MQ),
        ed = i.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let a = lZ(t, n);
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
                                              let r = lW(e, t, [n]);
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
                                              return (0, lK.Ol)(t, n, l);
                                          }),
                                      ).then(i));
                        }
                    })(n, l, e, w, r);
            },
            [l, w, r, n],
        ),
        eh = i.useCallback(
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
        ep = i.useCallback(() => {
            let e = $.current,
                t = O.current;
            null != e && null != t && P({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    i.useLayoutEffect(() => {
        let e = $.current,
            t = O.current;
        if (null == e || null == t) return;
        ep();
        let n = new ResizeObserver(ep);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ep]);
    let eg = N?.moves;
    i.useEffect(() => {
        if (null == eg) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [eg]);
    let ex = i.useCallback(
            (e) => {
                let t = lY(l, e, B);
                null == t ? ed(e) : eh(t, t < B ? "back" : "forward");
            },
            [l, B, ed, eh],
        ),
        ev = i.useCallback(
            (e) => {
                if (G) return;
                let t = { ...c, [z.id]: e };
                (d(t), ex(t));
            },
            [ex, c, G, z.id],
        ),
        eb = i.useCallback(() => {
            G || 0 === B || eh(B - 1, "back");
        }, [G, B, eh]),
        ej = B > 0 && !G,
        ey = i.useCallback(
            (e) => {
                m((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? G || d((e) => ({ ...e, [z.id]: t })) : ev(t);
            },
            [G, Q, z.id, ev],
        ),
        ew = i.useCallback(() => {
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: es.intl.string(ei.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = i.useMemo(() => (Z ? lQ(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eC = v[z.id] ?? rV,
        eS = k(z.id),
        eI = i.useMemo(() => {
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
                          ...eC.map((t) => (t.name.startsWith(l1[e]) ? t.name : `${l1[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eC, z.id, z.input]),
        eN = i.useCallback(
            (e, t) => {
                (b((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = i.useCallback(() => C(!0), []),
        e_ = i.useCallback(() => C(!1), []),
        eM = et.controlsFor(z, G),
        eR = i.useMemo(() => {
            var e;
            let t;
            return (
                (e = c[z.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: es.intl.string(ei.default.wTsP5l) };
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
                        ? lQ(z, [t.optionId], Y)
                        : lQ(z, [], Y, t)
            );
        }, [c, Y, z]),
        eP = i.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, eA ?? eR, Y),
            [Y, eA, eR, eI],
        ),
        eT = i.useCallback(() => {
            null != eP && ev(eP);
        }, [eP, ev]),
        [eL, e$] = i.useState(!1),
        [eD, eq] = i.useState(!1);
    i.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => e$(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eO = i.useCallback(() => {
            null != s && (eq(!0), setTimeout(s, 150));
        }, [s]),
        eF = eP ?? (null == eI && null == eA ? (c[z.id] ?? null) : null),
        eG = i.useMemo(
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
                          return null == lY(e, r, n) && "" === lZ(e, r) ? null : r;
                      })(l, c, B)
                    : null,
            [c, l, B, eF],
        ),
        eU = null != eG,
        eB = (null != eF || eU) && !G,
        ez = B === U - 1,
        eW = i.useCallback(() => {
            G || (null != eF ? ev(eF) : null != eG && (d(eG), ex(eG)));
        }, [ex, G, eF, ev, eG]),
        eH = i.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, tV.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tV.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tV.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && eB && (e.preventDefault(), eW())));
            },
            [ej, eB, eb, eW],
        ),
        eV =
            Q && !0 !== z.upload
                ? null
                : (0, a.jsxs)("div", {
                      className: rC.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rC.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(l4.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, a.jsx)(tJ.y, {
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
                              placeholder: es.intl.string(lV(z) ? ei.default.yLN1x6 : ei.default["tOC+tn"]),
                              "aria-label": es.intl.formatToPlainString(ei.default["4JeYPB"], { question: z.question }),
                              disabled: G,
                              rows: 1,
                              className: rC.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, a.jsxs)("section", {
        className: u()(rC.$O, { [rC.fI]: eL && !eD, [rC.Oh]: eD }),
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
            (0, a.jsxs)("div", {
                className: rC.rf,
                style: null == R ? void 0 : { height: R.heading + R.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, a.jsxs)("div", {
                        ref: $,
                        className: rC.wx,
                        children: [
                            (0, a.jsx)(p.E, {
                                ref: q,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: u()(lO.TK, rC.R_, { [rC.TB]: "exit" === ea, [rC.JU]: "enter" === ea }),
                                children: er,
                            }),
                            eo || H
                                ? (0, a.jsx)("div", {
                                      className: lO.Q7,
                                      children: (0, a.jsx)(ef.m, {
                                          text: ec,
                                          children: (0, a.jsx)(tc.K, {
                                              icon: H ? l8.ChevronSmallUpIcon : nz.ChevronSmallDownIcon,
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
                                : (0, a.jsx)(em.D, {
                                      className: u()(lO.gb, lO.Q7),
                                      onClick: eO,
                                      "aria-label": es.intl.string(ei.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, a.jsx)(nL.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: rC.Cg,
                        style: null == R ? void 0 : { insetBlockStart: R.heading },
                        children: (0, a.jsxs)("div", {
                            className: rC.I,
                            children: [
                                (0, a.jsxs)("div", {
                                    ref: O,
                                    className: rC.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, a.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rC.aK,
                                                  children: J,
                                              }),
                                        (0, a.jsx)(rW, {
                                            projectId: n,
                                            question: z,
                                            selected: ee,
                                            disabled: G,
                                            onPick: (e) =>
                                                Z
                                                    ? x((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [z.id]:
                                                                  ((n = t[z.id] ?? rH),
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
                                            ? (0, a.jsx)(rP, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eC,
                                                  disabled: G,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: lX(z) ? null : eV,
                                              })
                                            : null,
                                        null != eS ? (0, a.jsx)(rl, { link: eS, disabled: G }) : null,
                                        null != z.note
                                            ? (0, a.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rC.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        lX(z) ? eV : null,
                                        !0 === z.upload
                                            ? (0, a.jsx)("div", {
                                                  className: rC.$0,
                                                  children: (0, a.jsx)(l7.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: es.intl.string(ei.default.zxSq2q),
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
                                          rX,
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
            U > 1 || Z || Q || null != z.input || !0 === z.optional || lV(z)
                ? (0, a.jsxs)("div", {
                      className: lO.qr,
                      children: [
                          (0, a.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  U > 1
                                      ? es.intl.formatToPlainString(ei.default.yzYUjq, { index: B + 1, total: U })
                                      : null,
                          }),
                          (0, a.jsxs)("div", {
                              className: lO.zt,
                              children: [
                                  ej
                                      ? (0, a.jsx)(l7.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: es.intl.string(ei.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, a.jsx)(g.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? es.intl.string(es.t.geKm7t)
                                          : es.intl.string(eU ? ei.default.ZcrbKz : ei.default.w1nRmT),
                                      disabled: !eB,
                                      onClick: eW,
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
var rZ = n(557744),
    rQ = n(223347),
    rJ = n(611599);
n(205816);
var r0 = n(155718),
    r1 = n(886094);
function r2(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let r3 = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function r5(e) {
    let t = Object.hasOwn(r3, e) ? r3[e] : e;
    return Object.hasOwn(lH.xBc, t) ? lH.xBc[t] : null;
}
function r4(e) {
    return e.type === r0.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === r0.kc.USER || e.type === r0.kc.MESSAGE
          ? ""
          : "/";
}
let r7 = new rJ.Vy("allowConjurePlanPermissions"),
    r8 = new Map();
async function r6(e, t) {
    if (r8.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e2.Ay.getProject(e);
        if (null != n && null == n.guild_id) return;
        if (null == e2.Ay.getIntegrationStatus(e))
            try {
                await (0, t_.U1)(e);
            } catch (e) {
                r7.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e2.Ay.getProject(e),
                r = l?.guild_id == null ? null : rj.A.getGuild(l.guild_id),
                a = e2.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e3.Qq)(a)) return null;
            let i = rg.WQ(rg.iu(a?.approved_bot_permissions ?? "0"), rg.iu(a?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = r5(t);
                    return null == n || rg.aI(n, lH.xBc.ADMINISTRATOR) || rg.X8(i, n) ? e : rg.WQ(e, n);
                }, rg.BY);
            return rg.aI(s, rg.BY) ? null : (0, rw.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, t_.rj)(e, l);
            } catch (e) {
                r7.warn("Could not allow the plan permissions", e);
            }
    })();
    r8.set(e, n);
    try {
        return (await n, !0);
    } finally {
        r8.get(e) === n && r8.delete(e);
    }
}
function r9(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nO.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var ae = n(890698),
    at = n(27232),
    an = n(505930);
let al = [1, 2, 3, 4, 5];
n(786986);
var ar = n(693654);
function aa(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = i.useId(),
        o = i.useId();
    return (0, a.jsxs)("div", {
        className: ar.zm,
        children: [
            (0, a.jsx)(p.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, ae.wy)(t) }),
            (0, a.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: ar.uf,
                children: al.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? at.StarIcon : an.StarOutlineIcon;
                    return (0, a.jsxs)(
                        "label",
                        {
                            className: ar.uK,
                            children: [
                                (0, a.jsx)("input", {
                                    type: "radio",
                                    name: o,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: ar.hF,
                                    "aria-label": (0, ae.MF)(t, e),
                                }),
                                (0, a.jsx)("span", {
                                    className: u()(ar.d4, { [ar.cO]: i }),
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
function ai(e) {
    let { pending: t } = e,
        n = (0, ae.PM)(t),
        l = i.useId();
    return (0, a.jsxs)("section", {
        className: ar.Nr,
        "aria-labelledby": l,
        children: [
            (0, a.jsx)("div", {
                className: ar.X8,
                children: (0, a.jsx)(ef.m, {
                    text: es.intl.string(es.t.WAI6xu),
                    asContainer: !0,
                    children: (0, a.jsx)(tc.K, {
                        "aria-label": es.intl.string(es.t.WAI6xu),
                        icon: nL.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, a.jsxs)(l6.B, {
                gap: 12,
                children: [
                    (0, a.jsxs)(l6.B, {
                        gap: 4,
                        className: ar.wx,
                        children: [
                            (0, a.jsx)(h.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: es.intl.string(ei.default.GVLtfq),
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: es.intl.string(ei.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, a.jsxs)(l6.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, a.jsx)(
                                    aa,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, a.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: es.intl.string(ei.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, a.jsx)(lq.f, {
                        label: es.intl.string(ei.default.d28g0o),
                        placeholder: es.intl.string(ei.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, a.jsx)(l6.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, a.jsx)(g.$, {
                            variant: "primary",
                            size: "sm",
                            text: es.intl.string(ei.default.CYQood),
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
var as = n(894443),
    au = n(525530),
    ao = n(564963),
    ac = n(442331),
    ad = n(513425);
function af(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: es.intl.string(ei.default.F2yVHg) };
}
var am = n(512976),
    ah = n(661095);
let ap = new Set(),
    ag = new Set();
function ax(e) {
    return (
        ag.add(e),
        () => {
            ag.delete(e);
        }
    );
}
function av(e) {
    if (!ap.has(e)) for (let t of ((ap = new Set([...ap, e])), ag)) t();
}
function ab() {
    return i.useSyncExternalStore(ax, () => ap);
}
function aj(e) {
    if ("assistant" !== e.role) return null;
    let t = af(e.projectEvent);
    return null != t ? t : (0, nO.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ay(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let a = e.length - 1; a >= 0; a--) {
        let i = e[a],
            s = null != i ? aj(i) : null;
        if (null == i || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(i.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function aw(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = es.intl.string(ei.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let a = e[r];
                null != a &&
                    ("user" === a.role ? (l = l || a.content.trim() === n) : l && null != aj(a) && t.add(a.id));
            }
            return t;
        })(t).has(e)
    );
}
let ak = [];
function aA(e, t, n) {
    let l = ab(),
        r = (0, o.bG)([ad.A], () => null != n && aw(n, ad.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, o.bG)([ad.A], () => null != n && ay(ad.A.getMessages(e)).has(n), [e, n]),
        summary: (0, o.yK)(
            [ac.A, lB.A],
            () => {
                var n;
                let l = ac.A.getSettings(e);
                return null == t || null == l
                    ? ak
                    : ((n = (e) => lB.A.getChannel(e)?.name ?? null),
                      (0, am.f8)(t, l).flatMap((e) => {
                          let t = (0, am.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: es.intl.formatToPlainString(ei.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? es.intl.string(ei.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return es.intl.string(
                                                                      !0 === t
                                                                          ? ei.default.nXtpn3
                                                                          : ei.default["0vfaMW"],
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
                                                                              : es.intl.string(ei.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? es.intl.string(ei.default.nEv677)
                                                                      : es.intl.string(ei.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return es.intl.string(ei.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, ah.MQ)(l, t.def), n),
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
            let l = (0, am.f8)(e, t);
            return l.length > 0 && 0 === (0, am.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? a
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, am.xn)(n, t),
        needed: (0, am.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let aS = new Set();
function aI(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eL.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, a.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tF.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => av(i) : void 0,
    });
}
var aN = n(694264);
function aE(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = i.useCallback(() => aI(t, n.form), [n, t]),
        s = es.intl.string(ei.default.DLw3tf);
    return (0, a.jsxs)("section", {
        className: aN.M,
        "aria-label": s,
        children: [
            (0, a.jsxs)("div", {
                className: aN.P,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: es.intl.formatToPlainString(ei.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, a.jsx)(g.$, { variant: "primary", size: "sm", text: es.intl.string(ei.default.OCzOAI), onClick: r }),
            (0, a.jsx)(ef.m, {
                text: es.intl.string(ei.default["920tul"]),
                asContainer: !0,
                children: (0, a.jsx)(tc.K, {
                    "aria-label": es.intl.string(ei.default["920tul"]),
                    icon: nL.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var a_ = n(975571),
    aM = n(427123);
let aR = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var aP = n(874421),
    aT = n(932111),
    aL = n(940874);
function a$(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aL.tp)(e, t.id, n);
}
var aD = n(404373),
    aq = n(89222);
function aO(e) {
    return "" !== aq.A.getDraft(e).trim();
}
var aF = n(29080);
function aG(e) {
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
var aU = n(62617),
    aB = n(182368);
let az = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aK = {
        snail: () => ei.default.ABeVsS,
        goat: () => ei.default.dhXay8,
        frog: () => ei.default.SHeweG,
        bunny: () => ei.default.FytFE1,
        cat: () => ei.default["5c+sHs"],
        caterpillar: () => ei.default["/FYcne"],
        butterfly: () => ei.default["Ib/AxK"],
        dog: () => ei.default.zDjBR1,
        spider: () => ei.default["6sxyrN"],
        bee: () => ei.default.cVtefg,
        bot: () => ei.default.MjCw0v,
    },
    aW = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, aU.Z)(),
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
                    u = i.useMemo(
                        () => (0, aU.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, aU.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: aB.u, tint: "var(--illo-purple-40)" },
    };
function aH(e) {
    return { ...aW[e], name: es.intl.string(aK[e]()) };
}
function aV(e) {
    return az.includes(e) ? aH(e) : void 0;
}
function aX(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % az.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, az[(t + n) % az.length]);
            }),
            l
        );
    })(e))
        t.set(n, aH(l));
    return t;
}
function aY(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : es.intl.string(ei.default.KcFvbo);
}
function aZ(e) {
    let t = (0, nq.SY)(e.steps);
    return null != t ? (0, nq.WQ)(t) : aY(e.task);
}
function aQ(e) {
    let t = aX(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? aV(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aY(e.task),
                      todoId: e.task.todoId,
                      line: aZ(e),
                  },
              ];
    });
}
function aJ(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nq.SY)(n.steps),
        d = o
            ? aZ(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aY(e));
                  switch (e.status) {
                      case "failed":
                          return es.intl.formatToPlainString(ei.default.YrVgOf, { task: t });
                      case "cancelled":
                          return es.intl.formatToPlainString(ei.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return es.intl.formatToPlainString(ei.default["++9woZ"], {
                                  task: t,
                                  duration: (0, nB.MB)(e.durationMs),
                              });
                          return es.intl.formatToPlainString(ei.default.nmI9Uh, { task: t });
                      default:
                          return es.intl.formatToPlainString(ei.default.nmI9Uh, { task: t });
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
                                    className: nH.dO,
                                    children: n.steps.map((e) =>
                                        (0, a.jsx)(ls, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, a.jsx)(
                                  "div",
                                  {
                                      className: nH.iq,
                                      children: (0, a.jsx)(la, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, a.jsx)(nV, {
        glyph: (0, a.jsx)(nG.u, {
            asset: (0, a.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: aY(u),
            position: "left",
            children: (0, a.jsx)("span", {
                className: nH.nC,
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
var a0 = n(998445),
    a1 = n(643210),
    a2 = n(648127),
    a3 = n(372795),
    a5 = n(163897);
let a4 = "conjure-browser-viewer";
function a7(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, o.yK)(
            [a1.A],
            () =>
                n.flatMap((e) => {
                    let n = a1.A.getTab(t, e);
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
        className: a5.kR,
        "aria-label": es.intl.string(ei.default.Uvkr1G),
        children: l.map((e) =>
            (0, a.jsx)("li", { children: (0, a.jsx)(a8, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function a8(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [s, o] = (function () {
            let [e, t] = i.useState(null),
                [n, l] = i.useState(!1);
            return (
                i.useEffect(() => {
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
        c = (0, eL.Ry)(a4),
        [d, f] = i.useState(!1),
        m = i.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, a2.i)(l.session);
    return (0, a.jsxs)(em.D, {
        innerRef: s,
        className: u()(a5.Nr, h && a5.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eL.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, a.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: a4 },
                )
            );
        },
        "aria-label": es.intl.formatToPlainString(ei.default.G3a822, { title: g }),
        children: [
            (0, a.jsxs)("div", {
                className: a5.Gt,
                children: [
                    (0, a.jsx)(a3.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !o || c || h,
                        className: a5.Ji,
                        "aria-label": es.intl.formatToPlainString(ei.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, a.jsx)("div", {
                              className: a5.qf,
                              children: (0, a.jsx)(a0.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, a.jsx)("div", {
                              className: a5.HS,
                              children: (0, a.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: es.intl.string(ei.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, a.jsxs)("span", {
                className: a5.pG,
                children: [
                    (0, a.jsx)("span", { className: u()(a5.W9, h && a5.oM) }),
                    (0, a.jsx)(p.E, {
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
var a6 = n(268409);
let a9 = new WeakMap(),
    ie = new WeakMap();
function it(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        s = i.useMemo(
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
        u = (0, o.yK)(
            [ad.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = a9.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = ie.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), ie.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (a9.set(e, n), n);
                })(ad.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, a.jsx)("li", { className: a6.h, children: (0, a.jsx)(a7, { projectId: t, sessionIds: u }) });
}
var il = n(765178),
    ir = n(413334);
function ia(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: s,
            actions: u,
            ownerOnly: c,
            error: d,
        } = (function (e, t, n, l) {
            let r = (0, o.bG)(
                    [e2.Ay],
                    () => {
                        let t = e2.Ay.getProject(e);
                        return null != t && (0, e2.PV)(t);
                    },
                    [e],
                ),
                a = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(e)?.owner_user_id, [e]),
                s = (0, o.bG)(
                    [ad.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = es.intl.string(ei.default.Mt9ElY),
                                a = es.intl.string(ei.default.peWVwI),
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
                        })(ad.A.getMessages(e), t, a),
                    [e, t, a],
                ),
                [u, c] = i.useState(null),
                d = s ?? u,
                f = i.useRef(!1),
                [m, h] = i.useState(!1),
                [p, g] = i.useState(null),
                x = n && null == d,
                v = i.useCallback(async () => {
                    if (null != l && !f.current) {
                        ((f.current = !0), h(!0), g(null));
                        try {
                            await (0, t_.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = es.intl.string(ei.default["xSbZZ/"]);
                            (g(e), il.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            c("allowed"),
                            il.O.announce(es.intl.string(ei.default["3uwqln"]), "polite"),
                            l(es.intl.string(ei.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = i.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        c("declined"),
                        il.O.announce(es.intl.string(ei.default["7xEld5"]), "polite"),
                        l(es.intl.string(ei.default.peWVwI)));
                }, [l]);
            return {
                answer: d,
                actions: x && r && null != l ? { allow: v, decline: b, pending: m } : null,
                ownerOnly: x && !r,
                error: x ? p : null,
            };
        })(t, n, l, r),
        f = i.useRef(null),
        m = i.useRef(!1);
    i.useEffect(() => {
        null != s && m.current && f.current?.focus();
    }, [s]);
    let h = null;
    return (
        "allowed" === s
            ? (h = es.intl.string(ei.default["3uwqln"]))
            : "declined" === s
              ? (h = es.intl.string(ei.default["7xEld5"]))
              : c && (h = es.intl.string(ei.default.h9mXYY)),
        (0, a.jsx)(lx, {
            title: es.intl.string(ei.default["6dsBR+"]),
            children: (0, a.jsx)("div", {
                className: ir.r,
                children: (0, a.jsxs)(l6.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, a.jsx)(p.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, a.jsx)(p.E, { variant: "body-sm/normal", children: es.intl.string(ei.default.VKVKOD) }),
                        (0, a.jsx)(p.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: es.intl.string(ei.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, a.jsxs)(l6.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, a.jsx)(g.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: es.intl.string(ei.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, a.jsx)(g.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: es.intl.string(ei.default["2z/MBc"]),
                                          disabled: u.pending,
                                          onClick: () => {
                                              ((m.current = !0), u.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != d
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: d,
                              })
                            : null,
                        null != h
                            ? (0, a.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, a.jsx)(p.E, {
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
var ii = n(469393);
function is(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, e$.lG)(t.authored_at);
    return (0, a.jsx)(lx, {
        title: es.intl.string(ei.default["t+b0rz"]),
        children: (0, a.jsxs)("div", {
            className: ii.r,
            children: [
                (0, a.jsxs)("div", {
                    className: ii.z,
                    children: [
                        (0, a.jsx)(p.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, a.jsx)(g.$, {
                          variant: "secondary",
                          size: "sm",
                          text: es.intl.string(ei.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var iu = n(288610),
    io = n(493490),
    ic = n(17742);
let id = [];
function im(e) {
    let t = (0, o.bG)([io.A], () => (null != e ? io.A.getCaptures(e) : id)),
        n = (0, o.bG)([io.A], () => (null != e ? io.A.getSelectedCapture(e) : null)),
        [l, r] = i.useState(null),
        a = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        i.useEffect(() => {
            if (null == e || null == n || null == a) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, ic._F)(e, n);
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
var ih = n(714917),
    ip = n(970211);
function ig(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, o.bG)([ih.A], () => (null != e ? ih.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, a] = i.useState(null),
                [s, u] = i.useState(null),
                [c, d] = i.useState(!1);
            (i.useEffect(() => {
                if (null != n) return;
                let e = setTimeout(() => d(!0), 2e3);
                return () => clearTimeout(e);
            }, [n]),
                i.useEffect(() => {
                    if (null == e || null == l) return;
                    let n = !1;
                    return (
                        !(async function (e, l) {
                            let r;
                            try {
                                r = await (0, n7.Mg)(e, l);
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
                m = null == l || (null != f && f === s) ? t : f,
                h = i.useCallback(() => {
                    m === f && u(f);
                }, [m, f]);
            return { src: null == e || null != n || c ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        c = im(n ? t : null);
    return null != c.selected
        ? null != c.src
            ? (0, a.jsx)("img", { className: ip.F1, src: c.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, a.jsx)("img", {
                className: u()(ip.LO, { [ip.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function ix(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let iv = ["command", "user_command", "message_command", "message"],
    ib = new Set([r0.kc.CHAT, r0.kc.USER, r0.kc.MESSAGE]);
function ij(e) {
    return e.type ?? r0.kc.CHAT;
}
function iy(e) {
    return ib.has(ij(e));
}
function iw(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function ik(e, t) {
    let n = iv.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !iw(e)), ...n.filter(iw)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || iw(r) || l.push(r);
    }
    return iv.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function iA(e, t, n) {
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
    let s = e.commands.filter(iy).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (ij(e)) {
                    case r0.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case r0.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(iw),
        o = a.length > 0 ? ik([...a, ...u], !0) : ik("both" === t ? [...s, i] : s, !1);
    return o.length > 0 ? o : [r];
}
var iC = n(377941),
    iS = n.n(iC);
let iI = {
        [eK.q7.APP_CHANNEL]: ei.default["3/aHX6"],
        [eK.q7.VOICE_CHANNEL]: ei.default["3/aHX6"],
        [eK.q7.ACTIVITY]: ei.default["3/aHX6"],
        [eK.q7.OVERLAY]: ei.default["rPpf5/"],
        [eK.q7.PROFILE_WIDGET]: null,
        [eK.q7.AUTOMOD]: null,
        [eK.q7.BOT]: null,
        [eK.q7.APPLICATION_COMMANDS]: null,
    },
    iN = [eK.q7.ACTIVITY, eK.q7.APP_CHANNEL, eK.q7.VOICE_CHANNEL, eK.q7.OVERLAY];
function iE(e) {
    return iN.find((t) => ix(e, t)) ?? null;
}
let i_ = 1920 / 1018;
function iM(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let iR = iM(24, 1018),
    iP = iM(24, 1920);
function iT(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var iL = n(90947),
    i$ = (((l = {}).IMAGE = "image"), l),
    iD = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    iq = n(773669);
let iO = [],
    iF = {},
    iG = {};
function iU(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function iB(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: i$.IMAGE,
        visibility: iD.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var iz = n(127258),
    iK = n(803306),
    iW = n(587895),
    iH = n(432005),
    iV = n(963852),
    iX = n(95701),
    iY = n(619019);
let iZ = new iX.nA({ id: "1337", guild_id: "1337", type: lH.rbe.GUILD_TEXT, name: "preview" });
function iQ(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        a = (0, o.bG)([b.default], () => b.default.getUser(e), [e]);
    return (
        i.useEffect(() => {
            r && a?.username !== t && (0, iK.nj)(new iY.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, a, e, t, l, n]),
        a
    );
}
let iJ = /^@\S+/;
var i0 = n(775602);
let i1 = [ei.default["3eTjcV"], ei.default.l3j5nS];
var i2 = n(486020),
    i3 = n(46054),
    i5 = n(200700);
let i4 = {
        alert: { label: () => es.intl.string(ei.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => es.intl.string(ei.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => es.intl.string(ei.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => es.intl.string(ei.default.RGzFNK), blockedStyle: !1 },
    },
    i7 = {
        blocked: { label: () => es.intl.string(ei.default.YdnZ8q), tone: "red" },
        alert: { label: () => es.intl.string(ei.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => es.intl.string(ei.default.RGzFNK), tone: "green" },
    },
    i8 = ["blocked", "alert", "allowed"],
    i6 = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function i9(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : es.intl.formatToPlainString(es.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, i5.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? es.intl.formatToPlainString(es.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? es.intl.formatToPlainString(es.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? es.intl.formatToPlainString(es.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? es.intl.formatToPlainString(es.t.opVZ9q, { mins: n / 60 })
                                      : es.intl.formatToPlainString(es.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var se = n(984097),
    st = n(13673);
let sn = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sl(e) {
    let { example: t } = e,
        n = i9(t);
    return null == n
        ? null
        : (0, a.jsx)(p.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let sr = ["glazedgamer", "sprinkles", "donutking"];
function sa(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: s } = i4[n.outcome];
    return (0, a.jsxs)("li", {
        className: u()(se.nM, { [u()(se.HV, st.DX)]: s }),
        children: [
            (0, a.jsx)(lp.A, { children: `${i()}: ` }),
            (0, a.jsx)("span", {
                className: se.my,
                children: (0, a.jsx)(eh.eu, {
                    src: (0, i2.AE)(void 0, void 0),
                    size: ed._3.SIZE_24,
                    "aria-label": es.intl.string(ei.default["1yI0xV"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: se.fw,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), i3.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, a.jsx)(sl, { example: n }) : null,
                ],
            }),
        ],
    });
}
function si(e) {
    let { group: t, firstIndex: n } = e,
        l = i.useId(),
        r = i7[t.section],
        s = new Set(t.examples.map(i9)),
        u = 1 === s.size ? t.examples.map(i9)[0] : null;
    return (0, a.jsxs)("div", {
        className: se.UO,
        children: [
            (0, a.jsxs)("div", {
                className: se.RZ,
                children: [
                    (0, a.jsx)(p.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: sn[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(p.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: se.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, a.jsx)(p.E, {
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
                className: se.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, a.jsx)(sa, { example: e, username: sr[(n + t) % sr.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function ss(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            i8
                .map((e) => ({ section: e, examples: t.filter((t) => i6[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, a.jsxs)("div", {
        className: se.Nr,
        children: [
            "" !== r
                ? (0, a.jsx)("div", {
                      className: se.hk,
                      children: (0, a.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, a.jsx)(
                    si,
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
var su = n(276293),
    so = n(460905),
    sc = n(110384),
    sd = n(365199),
    sf = n(633018),
    sm = n(763754),
    sh = n(267508),
    sp = n(194085),
    sg = n(20851),
    sx = n(692508),
    sv = n(798819);
function sb(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, a.jsxs)("div", {
        className: u()(sv.item, sv.labelContainer, sv.colorDefault, {
            [sv.focused]: !0 === t.highlighted,
            [sv.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, a.jsx)("div", {
                      className: sv.iconContainerLeft,
                      children: (0, a.jsx)(n, { color: "currentColor", className: sv.icon }),
                  })
                : null,
            (0, a.jsx)("div", { className: u()(sv.label, sx.Gy), children: t.label }),
            null != l
                ? (0, a.jsx)("div", {
                      className: sv.iconContainer,
                      children: (0, a.jsx)(l, { color: "currentColor", className: sv.icon }),
                  })
                : null,
        ],
    });
}
function sj(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = i.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, a.jsx)("img", { src: l, alt: "", className: u()(t, sx.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: es.intl.string(es.t["5IEsGx"]), icon: sc.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: es.intl.string(es.t.LYju5J), muted: !0 };
    return (0, a.jsx)("div", {
        className: u()(sv.menu, sx.MK),
        "aria-hidden": !0,
        children: (0, a.jsxs)("div", {
            className: sv.scroller,
            children: [
                (0, a.jsx)(sb, { item: s }),
                (0, a.jsx)("div", { className: sv.separator }),
                (0, a.jsx)(sb, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sy() {}
function sw(e) {
    let t,
        n,
        l,
        r,
        s,
        c,
        d,
        f,
        m,
        h,
        g,
        { projectId: x, exchanges: v } = e,
        {
            items: j,
            botIcon: y,
            appIconSrc: w,
        } = ((t = (0, o.bG)([b.default], () => b.default.getCurrentUser())),
        (n = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(x))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, o.bG)([iW.A], () => iW.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? es.intl.string(ei.default.JEYq8M)),
        (c = (0, o.bG)([b.default], () => (null != l ? b.default.getUser(l) : void 0), [l])),
        (f = iQ("31337", s, { bot: !0, enabled: !(d = c?.bot === !0) })),
        (m = d ? c : f),
        (h = iQ("31338", es.intl.string(ei.default["9iAOsw"]), { discriminator: "0003" })),
        (g = iQ("31339", (0, ex.mG)(t) ?? "", { enabled: null != t })),
        {
            items: i.useMemo(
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
                                      i = (0, iH.rh)({
                                          ...(0, iV.Ay)({
                                              channelId: iZ.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lH.lAJ.DEFAULT,
                                          }),
                                          id: a,
                                          state: lH.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: a,
                                                        name: n,
                                                        type: iz.G.APPLICATION_COMMAND,
                                                        user: (0, iV.Vi)(s),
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
                                              messageType: lH.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lH.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(iJ, `<@${i.id}>`)), s),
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
                                  targetMessage: es.intl.string(ei.default["y+QYes"]),
                                  memberMessage: es.intl.string(ei.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === j.length) return null;
    let k = iZ.name;
    return (0, a.jsxs)("div", {
        className: sx.Ix,
        children: [
            (0, a.jsxs)("div", {
                className: sx.ZO,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(su.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, a.jsx)("ol", {
                className: u()(sx.TE, "group-spacing-16"),
                children: j.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, a.jsxs)(
                        "li",
                        {
                            className: null != r ? sx.Rz : void 0,
                            children: [
                                (0, a.jsx)(sg.A, {
                                    message: n,
                                    channel: iZ,
                                    author: (0, sm.FT)(n.author, iZ),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (y ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, a.jsx)(sh.A, { message: n, channel: iZ }) : void 0,
                                    usernameClassName: r?.target === "user" ? sx.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, a.jsx)("div", {
                                          className: sx.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, a.jsxs)(sp.Ay, {
                                              children: [
                                                  (0, a.jsx)(sp.qv, {
                                                      label: es.intl.string(es.t.lfIHs4),
                                                      icon: so.ReactionIcon,
                                                      onClick: sy,
                                                  }),
                                                  (0, a.jsx)(sp.qv, {
                                                      label: es.intl.string(es.t["5IEsGx"]),
                                                      icon: sc.ArrowAngleLeftUpIcon,
                                                      onClick: sy,
                                                  }),
                                                  (0, a.jsx)(sp.qv, {
                                                      label: es.intl.string(es.t["UKOtz+"]),
                                                      icon: sd.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sy,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, a.jsx)("div", {
                                          className: "user" === r.target ? sx.ET : sx.je,
                                          inert: !0,
                                          children: (0, a.jsx)(sj, {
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
                className: sx.DA,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(sf.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: es.intl.formatToPlainString(es.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var sk = n(332173);
function sA(e) {
    let { name: t } = e;
    return (0, a.jsxs)(sk.A, { children: ["/", t] });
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
            i.useMemo(
                () =>
                    (function (e) {
                        if (0 === e.length) return null;
                        let t = [...e].sort((e, t) => t.length - e.length).map(iS());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, a.jsx)(sA, { name: e.name }, e.start) : e.text));
}
n(827669);
var sS = n(757789),
    sI = n(26137),
    sN = n(231483),
    sE = n(558393);
let s_ = { frame: ei.default.Z2bt4u, bot: ei.default.EbvC13, commands: ei.default.EbvC13, automod: ei.default.tiMvei },
    sM = {
        user_widget: { server: ei.default.VlI3et, personal: ei.default.njJ4YL },
        overlay_widget: { server: ei.default.nUcjJ1, personal: ei.default.RDpKqP },
    };
function sR(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sP = n(573634);
let sT = {
    frame: tg.GameControllerIcon,
    overlay_widget: sS.WindowTopIcon,
    user_widget: sI.UserCircleIcon,
    bot: tx.RobotIcon,
    commands: tx.RobotIcon,
    automod: sN.ShieldIcon,
};
function sL(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, a.jsxs)("div", {
        className: u()(sP.e7, l),
        children: [(0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function s$(e) {
    let { labels: t } = e;
    return (0, a.jsx)("ul", {
        className: sP.Ip,
        children: t.map((e) =>
            (0, a.jsx)(
                "li",
                {
                    className: sP.jw,
                    children: (0, a.jsx)(p.E, {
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
function sD(e) {
    let { name: t, description: n } = e;
    return (0, a.jsxs)("li", {
        className: sP.lj,
        children: [
            (0, a.jsx)("span", {
                className: u()(sP.Vo, sP.G),
                children: (0, a.jsx)(tf.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, a.jsxs)("div", {
                className: sP.aV,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sq(e) {
    let { commands: t } = e;
    return (0, a.jsx)("ul", {
        className: sP.wZ,
        children: t.map((e, t) => {
            let n = r4(e),
                l = e.description?.trim() ?? "";
            return (0, a.jsx)(
                "li",
                {
                    children: (0, a.jsxs)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, a.jsx)(sA, { name: e.name })
                                : (0, a.jsx)(sk.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sO(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, a.jsx)("ul", {
        className: sP.p_,
        children: t.map((e, t) =>
            (0, a.jsx)(
                "li",
                {
                    className: sP.Aw,
                    children: (0, a.jsx)(p.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, a.jsx)(sC, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sF(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: s } = e,
        u = sR(t) ? tf.AppsIcon : sT[t.kind],
        o = (function (e, t) {
            if (sR(e)) return es.intl.string(ei.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sM[e.kind];
                return es.intl.string(t ? n.server : n.personal);
            }
            return es.intl.string(s_[e.kind]);
        })(t, n),
        c = n && t.kind in sM ? es.intl.string(ei.default.UXJCSG) : null;
    return (0, a.jsxs)("section", {
        className: sP.s9,
        "aria-label": o,
        children: [
            (0, a.jsxs)("div", {
                className: sP.JQ,
                children: [
                    (0, a.jsx)("span", {
                        className: sP.Vo,
                        children: (0, a.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, a.jsx)(p.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, a.jsx)("div", { className: sP.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, a.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, a.jsx)(sC, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, a.jsx)(sO, { bullets: l, commandNames: s })
                  : null,
            i.length > 0 ? (0, a.jsx)("div", { className: sP.PG, children: i }) : null,
        ],
    });
}
function sG(e) {
    var t;
    let n,
        l,
        r,
        { appName: s, inServer: u, guild: o, intro: c, proposal: d, renderPreview: f, commandNames: m } = e,
        p =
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
                                let n = t.map(iS()).join("|");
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
                p.find((e) => {
                    let { experience: t } = e;
                    return "bot" === t.kind || "commands" === t.kind;
                }) ?? p[0]),
            r?.experience.id);
    return (0, a.jsxs)("div", {
        className: sP.aN,
        children: [
            (0, a.jsxs)("div", {
                className: sP.Lv,
                children: [(0, a.jsx)(h.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            p.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, a.jsxs)(
                    i.Fragment,
                    {
                        children: [
                            (0, a.jsx)("div", { className: sP.yF, role: "separator" }),
                            (0, a.jsx)(sF, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? sE.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ei.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = r5(e)) ? (0, r1.A)(t, r) : r2(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ei.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: r2,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: es.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, a.jsx)(
                                                      sL,
                                                      { caption: n, children: (0, a.jsx)(s$, { labels: l }) },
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
                                                        let n = es.intl.string(ei.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eK.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: eJ(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eK.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eK.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, a.jsx)(
                                                                sL,
                                                                {
                                                                    className: sP.Iw,
                                                                    caption: es.intl.formatToPlainString(
                                                                        ei.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, a.jsx)("ul", {
                                                                        className: sP.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, a.jsx)(
                                                                                sD,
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
                                                            ? [es.intl.string(ei.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [es.intl.string(ei.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, a.jsx)(
                                                                    sL,
                                                                    {
                                                                        caption: es.intl.string(ei.default.MY6UGJ),
                                                                        children: (0, a.jsx)(s$, { labels: r }),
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
                                                              sL,
                                                              {
                                                                  caption: es.intl.string(es.t["0hKkS+"]),
                                                                  children: (0, a.jsx)(sq, { commands: e.commands }),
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
var sU = n(633075),
    sB = n(591410),
    sz = n(27399);
function sK(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, o.bG)([b.default], () => b.default.getCurrentUser()),
        r = i.useMemo(() => new sU.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, a.jsx)("div", {
              className: sz.H,
              children: (0, a.jsx)(sB.A, {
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
var sW = n(443863);
function sH(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: iM(i.width * t, 1920), height: iM(i.height * t, 1018) });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ig, { projectId: n }),
            (0, a.jsx)("div", {
                className: sW.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": iR,
                    "--custom-conjure-plan-overlay-widget-end": iP,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, a.jsx)("img", { src: l, alt: r, className: sW.M7, onError: s }),
            }),
        ],
    });
}
function sV(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, tZ.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, nY.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, nJ.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sX(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sY(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: s } = e,
        o = i.useRef(null);
    return (
        i.useEffect(() => {
            let e = o.current;
            if (null == e) return;
            let t = !1,
                n = [];
            return (
                !(async function (e) {
                    (await (async function (e) {
                        let t = Date.now() + 3e3;
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sX(50);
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
        (0, a.jsx)("div", {
            ref: o,
            className: u()(sW.nj, sW.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(i_) },
            children: (0, a.jsx)(sH, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sZ(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: s, handleError: u } = (0, rO._)(t, r);
    return s
        ? null
        : (0, a.jsx)(em.D, {
              className: sW.xX,
              onClick: () => sV(t, [{ id: r, alt: l }], 0),
              "aria-label": es.intl.string(ei.default.TvAPIm),
              children: null == i ? null : (0, a.jsx)("img", { src: i, alt: l, className: sW.sN, onError: u }),
          });
}
function sQ(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: c, handleError: d } = (0, rO._)(t, r),
        [f, m] = i.useState(!1),
        [h, g] = i.useState(!1),
        {
            slide: x,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, o.bG)([i0.Ay], () => i0.Ay.useReducedMotion),
                [r, a] = i.useState(0),
                [s, u] = i.useState(!1),
                c = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            i.useEffect(() => {
                if (!c) return;
                let e = setInterval(() => a((e) => (e + 1) % i1.length), 4e3);
                return () => clearInterval(e);
            }, [c]);
            let f = i.useCallback((e) => {
                    (u(!0), a(e));
                }, []),
                m = i.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: i1.map((e) => es.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = es.intl.string(ei.default.mjryK4),
        y = es.intl.string(ei.default["rPpf5/"]),
        { generateImage: w } = (0, iu.R)({
            renderComponent: (e) =>
                null == s ? null : (0, a.jsx)(sY, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return c
        ? null
        : (0, a.jsxs)("div", {
              className: sW.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, a.jsx)(em.D, {
                      className: u()(sW.xX, sW.nj, { [sW.qQ]: 0 === x }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(i_) },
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
                                  t = await (0, tZ.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sX(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, nY.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, nJ.B)(n, l) },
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
                              startingIndex: x,
                              captureScene: null == s ? null : w,
                          }),
                      "aria-label": es.intl.string(ei.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === x
                                ? (0, a.jsx)("img", { src: s, alt: j, className: sW.Ac, onError: d })
                                : (0, a.jsx)(sH, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, a.jsx)("div", {
                      className: sW._4,
                      role: "group",
                      "aria-label": es.intl.string(ei.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, a.jsx)(
                              em.D,
                              {
                                  className: u()(sW.c, { [sW.Cw]: x === t }),
                                  "aria-pressed": x === t,
                                  onClick: () => b(t),
                                  children: (0, a.jsx)(p.E, {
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
function sJ(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: s, handleError: u } = (0, rO._)(t, n);
    return s
        ? null
        : (0, a.jsx)("li", {
              children: (0, a.jsx)(em.D, {
                  className: sW.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, a.jsx)("img", { src: i, alt: "", className: sW.rA, onError: u }),
              }),
          });
}
function s0(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: es.intl.formatToPlainString(ei.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, a.jsx)("section", {
              className: sW.Op,
              children: (0, a.jsxs)("div", {
                  className: sW.uW,
                  children: [
                      (0, a.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: es.intl.string(ei.default.ubBJcy),
                      }),
                      (0, a.jsx)("ul", {
                          className: sW.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, a.jsx)(sJ, { projectId: t, id: r, alt: i, onOpen: () => sV(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function s1(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        c,
        d,
        f,
        m,
        h,
        { projectId: x, proposal: v, version: b, onApprove: j } = e,
        [y, w] = i.useState(!1),
        k = i.useRef(!1),
        A = i.useRef(!1),
        C = i.useRef(!0);
    i.useEffect(
        () => (
            (C.current = !0),
            () => {
                C.current = !1;
            }
        ),
        [],
    );
    let S = null != j;
    (i.useEffect(() => {
        S || ((A.current = !1), (k.current = !1), w(!1));
    }, [S]),
        i.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [x, v]));
    let { botExchanges: I } =
            ((n = ix(v, eK.q7.APPLICATION_COMMANDS)),
            (l =
                ix(v, eK.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(iy)
                          ? "commands"
                          : null
                    : null),
            (r = i.useMemo(
                () =>
                    null == l
                        ? []
                        : iA(v, l, {
                              message: es.intl.string(ei.default.J7qggf),
                              reply: es.intl.string(ei.default.nqYtiy),
                              event: es.intl.string(ei.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = iG } = t,
                r = (0, o.bG)([iq.default], () => iq.default.locale),
                a = (0, o.bG)([e2.Ay], () => {
                    let t = e2.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = i.useState(iF);
                    return (
                        i.useEffect(() => {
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
                u = i.useMemo(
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
                                                          ...iU(n),
                                                          ...(null != n.fallback ? { fallback: iU(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let a = iL.uW.safeParse(r);
                                  if (!a.success) return null;
                                  let i = a.data;
                                  return null == i[e7.m.WIDGET_TOP] || null == i[e7.m.WIDGET_BOTTOM]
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
                                                                    type: iL.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof a
                                                                ? (r[e] = { type: iL.oG.NUMBER, value: a })
                                                                : (r[e] = { type: iL.oG.STRING, value: a });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(iB),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: iO,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return i.useMemo(() => (null == a || null == u ? null : { applicationId: a, rendererProps: u }), [a, u]);
        })(x, v),
        E = b?.superseded === !0,
        _ = i.useRef({ projectId: x, proposal: v, superseded: E, onApprove: j });
    _.current = { projectId: x, proposal: v, superseded: E, onApprove: j };
    let M = v.what_changed?.trim() ?? "",
        R =
            ((t = v.commands),
            i.useMemo(
                () =>
                    t
                        .filter((e) => "/" === r4(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        P =
            ((u =
                null == (s = iE(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (c = v.design_image) && c.id !== iT(v)?.id ? c : null),
            (f = iT(v)),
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
                    null != f && null != h ? { experienceId: h, design: f, size: eH(v.overlay_widget ?? null) } : null,
            }),
        T = i.useMemo(
            () =>
                v.commands.some(iy)
                    ? iA({ ...v, bot: void 0 }, "commands", {
                          message: es.intl.string(ei.default.J7qggf),
                          reply: es.intl.string(ei.default.nqYtiy),
                          event: es.intl.string(ei.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        L = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(x)?.name, [x]),
        $ = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(x)?.install_scope === "guild", [x]),
        D = (0, o.bG)(
            [e2.Ay, rj.A],
            () => {
                let e = e2.Ay.getProject(x)?.guild_id;
                return null != e ? (rj.A.getGuild(e) ?? null) : null;
            },
            [x],
        ),
        q =
            E && null != b
                ? es.intl.formatToPlainString(ei.default.YZ3qJs, { version: b.version })
                : es.intl.string(ei.default["3b6e7o"]),
        O = E ? (0, a.jsx)(lb, { children: es.intl.string(ei.default.hF2c41) }) : null;
    return (0, a.jsxs)(lj, {
        title: q,
        meta: O,
        superseded: E,
        bodyClassName: sW.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, a.jsx)("div", {
                className: sW.Qs,
                children: (0, a.jsx)(sG, {
                    appName: L ?? v.experiences?.[0]?.name ?? "",
                    inServer: $,
                    guild: D,
                    intro: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(p.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, a.jsx)(sC, { text: v.summary, commandNames: R }),
                            }),
                            (0, a.jsx)(s0, { projectId: x, proposal: v }),
                            "" !== M
                                ? (0, a.jsxs)("section", {
                                      className: sW.uW,
                                      children: [
                                          (0, a.jsx)(p.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: es.intl.string(ei.default.iNS4dl),
                                          }),
                                          (0, a.jsx)(p.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, a.jsx)(sC, { text: M, commandNames: R }),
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
                                        e.id === P.ui?.experienceId
                                            ? (0, a.jsx)(sZ, {
                                                  projectId: x,
                                                  design: P.ui.design,
                                                  alt: es.intl.string(
                                                      null == (t = iE(v)) ? ei.default["3/aHX6"] : iI[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === P.overlay?.experienceId
                                            ? (0, a.jsx)(sQ, {
                                                  projectId: x,
                                                  design: P.overlay.design,
                                                  size: P.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, a.jsxs)(a.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, a.jsx)(sK, { ...N }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, a.jsx)(ss, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || iw(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, I, T);
                                return t.length > 0 ? (0, a.jsx)(sw, { projectId: x, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: R,
                }),
            }),
            null == j || E
                ? null
                : (0, a.jsxs)("div", {
                      className: sW.qr,
                      children: [
                          (0, a.jsx)(g.$, {
                              variant: "primary",
                              size: "sm",
                              text: es.intl.string(ei.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await r6(x, v),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !C.current ||
                                              t.projectId !== x ||
                                              t.proposal !== v ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === x &&
                                              e.proposal === v &&
                                              ((k.current = !1), C.current && !A.current && w(!1));
                                      }
                                  }
                              },
                          }),
                          (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: es.intl.string(ei.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function s2(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function s3(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && s2(t, e.status);
}
let s5 = new WeakMap();
var s4 = n(752605);
function s7(e) {
    let { projectId: t, publish: n } = e,
        l = (0, s4.A)(t, n);
    return (0, a.jsx)(g.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function s8(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e5.Ay)(t);
    return null != l && s3(l, n)
        ? (0, a.jsxs)(l6.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, a.jsx)(s7, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, a.jsx)(p.E, {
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
var s6 = n(303345),
    s9 = n(416473),
    ue = n(289830);
function ut(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, o.bG)(
                    [e2.Ay],
                    () => {
                        let t = e2.Ay.getProject(e);
                        return null != t && (0, e2.jf)(t);
                    },
                    [e],
                ),
                [r, a] = i.useState("idle"),
                [s, u] = i.useState(null),
                c = i.useCallback(async () => {
                    (a("sending"), u(null));
                    try {
                        (await (0, s9.Du)(e, t.trigger), a("on"));
                    } catch (e) {
                        (u(e instanceof s6.A ? e.message : es.intl.string(ei.default.EXceox)), a("error"));
                    }
                }, [e, t.trigger]),
                [d] = i.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? es.intl.formatToPlainString(ei.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return es.intl.formatToPlainString(ei.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? es.intl.formatToPlainString(ei.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? es.intl.formatToPlainString(ei.default["q4AgE/"], { count: t / 60 })
                          : es.intl.formatToPlainString(ei.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? c : void 0,
            };
        })(t, n, l);
    return (0, a.jsx)(lx, {
        title: es.intl.string(ei.default.ZtfX9V),
        children: (0, a.jsxs)("div", {
            className: ue.r,
            children: [
                (0, a.jsxs)("div", {
                    className: ue.z,
                    children: [
                        (0, a.jsx)(p.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, a.jsx)(p.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: es.intl.string(ei.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: es.intl.string(ei.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, a.jsx)(g.$, {
                          variant: "secondary",
                          size: "sm",
                          text: es.intl.string(ei.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var un = n(478016),
    ul = n(989271);
function ur(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = i.useId(),
        s = null == l;
    return (0, a.jsxs)(em.D, {
        className: u()(ul.nM, { [ul.f1]: s, [ul.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": es.intl.formatToPlainString(ei.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, a.jsxs)("div", {
                className: ul.jo,
                children: [
                    n
                        ? (0, a.jsx)(un.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: ul.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, a.jsx)(p.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: ul.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, a.jsx)(p.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function ua(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, a.jsx)(lx, {
        title: es.intl.string(ei.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, a.jsx)(
                ur,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var ui = n(313537),
    us = n(125372);
let uu = {
        add_to_server: ei.default["7SD3ul"],
        remove_from_server: ei.default.ErhKil,
        change_server: ei.default["1E5/ay"],
    },
    uo = {
        add_to_server: ei.default["Wy+mGW"],
        remove_from_server: ei.default.vUWHZe,
        change_server: ei.default.MfnSEe,
    };
var uc = n(404938),
    ud = n(733791),
    uf = n(680032),
    um = n(624048),
    uh = n(947275),
    up = n(127062),
    ug = n(280645),
    ux = n(177953),
    uv = n(950305),
    ub = n(152367),
    uj = n(664121),
    uy = n(32924);
let uw = {
    bots: tx.RobotIcon,
    channels: tf.AppsIcon,
    test_app: up.BeakerIcon,
    profile_widget: ug.IdCardIcon,
    overlay: tg.GameControllerIcon,
    automod: sN.ShieldIcon,
    collaboration: ux.GroupIcon,
    only_you: uv.UserIcon,
    location: ub.MagicWandIcon,
    server: uj.ServerIcon,
    settings: d.SettingsIcon,
};
function uk(e) {
    let { rows: t } = e;
    return (0, a.jsxs)(l6.B, {
        gap: 8,
        children: [
            (0, a.jsx)(p.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: es.intl.string(ei.default["kG/2e8"]),
            }),
            (0, a.jsx)("div", {
                className: uy.aP,
                children: t.map((e) => {
                    let t = uw[e.key];
                    return (0, a.jsxs)(
                        "div",
                        {
                            className: uy.nM,
                            children: [
                                (0, a.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: uy.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function uA(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = i.useState(!1),
                [l, r] = i.useState(null);
            i.useEffect(() => (0, t_.GO)(e.id), [e.id]);
            let a = (0, ud.Bs)(e.id),
                s = (0, o.bG)(
                    [e2.Ay, t$.A],
                    () => {
                        let t = t$.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e2.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
                                (e.preview_supported_surfaces?.length ?? 0) > 0 ||
                                (e.supported_surfaces?.length ?? 0) > 0)
                        );
                    },
                    [e.id, e.preview_supported_surfaces, e.supported_surfaces],
                ),
                [u, c] = i.useState(null),
                d = null == u ? a : u.target,
                f = null == u ? s : u.hasPreviewBuild,
                m = null != d || f,
                h = d?.appName ?? e.name,
                p = i.useMemo(() => (0, uf.wJ)(e, d, f), [e, d, f]),
                g = i.useCallback(async () => {
                    (n(!0), r(null), c({ target: a, hasPreviewBuild: s }), (0, um.u6)(e.id));
                    try {
                        await (0, t_.kY)(e.id);
                    } catch {
                        return ((0, um.MX)(e.id), r(es.intl.string(ei.default["d+wTRF"])), c(null), n(!1), null);
                    }
                    (n(!1), (0, uh.Ay)(e, "removed"));
                    let t = e2.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return es.intl.formatToPlainString(t ? ei.default.tOu7uv : ei.default.TWYUzf, { app: h });
                }, [h, s, a, e]);
            return {
                appName: h,
                rows: p,
                destructive: m,
                keptChannels: null == d ? null : (0, ud.Mi)(d),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: s, rows: u, destructive: d, keptChannels: f, pending: m, error: h } = r;
    return (0, a.jsx)(uc.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: es.intl.formatToPlainString(ei.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: es.intl.string(es.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: es.intl.string(ei.default.ErhKil),
                variant: d ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, c.P0)({ text: e, variant: "success" }),
                        (0, eL.s7)(),
                        (0, eO.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, a.jsxs)(l6.B, {
            gap: 12,
            children: [
                (0, a.jsx)(uk, { rows: u }),
                null != f ? (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var uC = n(691885);
function uS(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, us.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: d, rows: f, pending: m, error: h } = r,
        p = i.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rd.Ay, { guild: e, size: rd.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, a.jsx)(uc.a, {
        transitionState: n,
        onClose: l,
        title: es.intl.formatToPlainString(u ? ei.default.M4jq44 : ei.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: es.intl.string(es.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: es.intl.string(u ? ei.default.MHSKBb : ei.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != d &&
                        ((0, c.P0)({ text: e, variant: "success" }),
                        (0, eL.s7)(),
                        (0, eO.n0)(t, s, { kind: "server", guildId: d.id, name: d.name }));
                },
                loading: m,
                disabled: null == d || m,
            },
        ],
        children: (0, a.jsxs)(l6.B, {
            gap: 16,
            children: [
                null != d
                    ? (0, a.jsx)(uC.l, {
                          label: es.intl.string(ei.default.Uq5hU9),
                          options: p,
                          value: d.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, a.jsx)(uk, { rows: f }) : null,
            ],
        }),
    });
}
function uI(e) {
    var t;
    let n,
        l,
        r,
        i,
        s,
        u,
        c,
        d,
        f,
        m,
        h,
        x,
        v,
        { projectId: b, change: j, current: y, onReply: w } = e,
        {
            project: k,
            action: A,
            latest: C,
            done: S,
            note: I,
        } = ((n = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(b), [b])),
        (l = (0, ui.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (i = (0, o.bG)([rj.A], () => rj.A.getGuild(t)?.name, [t]) ?? es.intl.string(ei.default["6bhivN"])),
        (s = (0, us.Y3)(b).length > 0),
        (u = (0, o.bG)(
            [ad.A],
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
                })(ad.A.getMessages(b), j),
            [b, j],
        )),
        (c =
            (0, o.bG)(
                [ad.A],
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
                    })(ad.A.getMessages(b), j, l),
                [b, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (d = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && d && !c),
        (m = null != n && (0, e2.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (x = f && m ? { kind: j.action, label: es.intl.string(uu[j.action]), disabled: h && !s } : null),
        (v = null),
        f && !m
            ? (v = es.intl.string(ei.default.Kt9exT))
            : x?.disabled === !0 && (v = es.intl.string(ei.default.NXvmoQ)),
        {
            project: n,
            action: x,
            latest: u,
            done: c ? es.intl.formatToPlainString(uo[j.action], { server: i }) : null,
            note: v,
        }),
        N = j.keep_label,
        E = y || C,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        R = S ?? (E ? I : null);
    return null != R || _
        ? (0, a.jsxs)(l6.B, {
              gap: 8,
              children: [
                  _
                      ? (0, a.jsxs)(l6.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, a.jsx)(g.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, eL.qf)((t) => (0, a.jsx)(uA, { ...t, ...e })))
                                                : ((t = { projectId: b }),
                                                  (0, eL.qf)((e) => (0, a.jsx)(uS, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, a.jsx)(g.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != R ? (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: R }) : null,
              ],
          })
        : null;
}
var uN = n(431527),
    uE = n(530557),
    u_ = n(628284),
    uM = n(290713),
    uR = n(383668),
    uP = n(782973),
    uT = n(971824),
    uL = n(114339);
function u$(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, o.bG)([ac.A], () => ac.A.getSettings(e), [e]),
                a = aA(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: es.intl.string(ei.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          es.intl.formatToPlainString(ei.default["Z+FC3j"], {
                                              label: e,
                                              value: es.intl.string(ei.default["w0Pnu+"]),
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
                                  body: es.intl.string(ei.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: i.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, a),
                u = aC(s.ask, r),
                c = (0, ao.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = i.useCallback(() => {
                    null != d && av(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && m?.length === 1 && m[0] === uP.B;
            return {
                state: u,
                copy: {
                    title: es.intl.string(ei.default["jZjP+I"]),
                    open: es.intl.string(ei.default.d49riY),
                    saved: es.intl.string(ei.default.AxBLLy),
                    superseded: es.intl.string(ei.default["+uXDk+"]),
                },
                awaiting: s.awaiting,
                note: h ?? (p ? null : s.body),
                tags: s.tags,
                summary: s.summary,
                editForm: { kind: "settings", request: { keys: m } },
                entering: c && "open" !== u.status && "pending" !== u.status,
                transitionId: s.transitionId,
                markSaved: f,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: s, form: c } = l.state,
        { copy: d } = l,
        f = u()(uL.Nr, li.XR, { [uT.O]: l.awaiting }),
        m = u()(f, { [uL.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, a.jsx)(uN.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: uE.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, a.jsx)(
            "article",
            {
                className: m,
                children: (0, a.jsx)(p.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: d.superseded,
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
                    (0, a.jsx)(p.E, {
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
    if ("pending" === r) return (0, a.jsx)("article", { className: f, children: h }, r);
    if ("saved" === r)
        return (0, a.jsxs)(
            "article",
            {
                className: m,
                children: [
                    (0, a.jsxs)("div", {
                        className: uL.Ol,
                        children: [
                            (0, a.jsx)("span", {
                                className: uL.bG,
                                "aria-hidden": !0,
                                children: (0, a.jsx)(u_.CircleCheckIcon, {
                                    size: "xs",
                                    color: nl.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, a.jsx)("div", {
                        className: uL.o1,
                        children: (0, a.jsx)(g.$, {
                            variant: "secondary",
                            size: "sm",
                            text: es.intl.string(es.t.bt75uw),
                            onClick: () => aI(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let x = (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, a.jsx)(uR.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === s
        ? (0, a.jsxs)("article", {
              className: f,
              children: [
                  x,
                  (0, a.jsx)("div", {
                      className: uL.o1,
                      children: (0, a.jsx)(g.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => aI(t, c),
                      }),
                  }),
              ],
          })
        : (0, a.jsx)(uM.A, {
              projectId: t,
              scopeKeys: c.request.keys,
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
                          x,
                          t,
                          null != r
                              ? (0, a.jsx)(p.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, a.jsx)("div", {
                              className: uL.o1,
                              children: (0, a.jsx)(g.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: es.intl.string(ei.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var uD = n(642789),
    uq = n(165648);
function uO(e) {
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
            closed: p = !1,
            segmentDurationMs: g,
        } = e,
        x = i.useMemo(() => (0, nq.Jf)(n, l), [n, l]),
        v = i.useMemo(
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
            className: nH.pj,
            "data-live": !1,
            children: (0, a.jsx)(nV, {
                glyph: (0, a.jsx)(aF.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: es.intl.string(ei.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nq.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = aX(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        C = aQ(w);
    return (0, a.jsxs)("ol", {
        className: nH.pj,
        "data-live": A,
        children: [
            (0, a.jsx)(lf, {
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
                let l = null != e.task.helperMark ? aV(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, a.jsx)(
                          aJ,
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
            (0, a.jsx)(it, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, a.jsx)("li", {
                      className: nH.YO,
                      children: (0, a.jsx)(lS, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uF(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: s,
            ideas: c,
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
            hoistedAttachmentsHost: S,
            restoreProposal: I,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: M,
            serverChangeCurrent: R = !1,
            discordAccessRequest: P,
            discordAccessRequestCurrent: T = !1,
            onCardReply: L,
        } = e,
        $ = i.useMemo(
            () => aG({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: D, lastStreamedMessage: q, showsClosingMessage: O, closingContent: F } = $,
        G = (0, o.bG)([ac.A], () => null != ac.A.getSettings(t), [t]),
        U = (C ? S : void 0) ?? $.attachmentsHost,
        B = O && !C,
        z = null == d ? null : (0, a.jsx)(n1, { projectId: t, attachments: d }),
        K = null == z ? null : (0, a.jsx)("div", { className: nH.MT, children: z }),
        W = k
            ? (0, a.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return es.intl.string(ei.default.Mv5OmK);
                          case "queued":
                              return es.intl.string(ei.default["Po/2mi"]);
                          case "restarting":
                              return es.intl.string(ei.default.Vj0woh);
                          default:
                              return es.intl.string(ei.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, a.jsxs)("div", {
        className: nH.ue,
        children: [
            D.length > 0 && !C
                ? (0, a.jsx)("ol", {
                      className: nH.dO,
                      children: D.filter((e) => "todos" !== e.type).map((e) =>
                          (0, a.jsxs)(
                              "li",
                              {
                                  className: nH.DV,
                                  children: [
                                      (0, a.jsx)("div", {
                                          className: uq.PT,
                                          children: (0, uD.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === U && e === q ? K : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, a.jsx)(s1, { projectId: t, proposal: r, version: s, onApprove: w })
                : B
                  ? (0, a.jsxs)("div", {
                        className: u()(nH.ky, li.XR),
                        children: [
                            (0, a.jsx)("div", {
                                className: u()(uq.PT, nH.cW),
                                children: (0, uD.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, a.jsx)(u$, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != x && G ? (0, a.jsx)(u$, { projectId: t, kind: "settings", request: x, askId: v ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || B) ? null : z,
            null != b ? (0, a.jsx)(s8, { projectId: t, cta: b }) : null,
            null != c && c.length > 0 ? (0, a.jsx)(ua, { ideas: c, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, a.jsx)(is, { proposal: I, onRestore: N }) : null,
            null != M ? (0, a.jsx)(uI, { projectId: t, change: M, current: R, onReply: L }) : null,
            null != P ? (0, a.jsx)(ia, { projectId: t, request: P, current: T, onReply: L }) : null,
            null != E ? (0, a.jsx)(ut, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var uG = n(408634),
    uU = n(783977),
    uB = n(140177),
    uz = n(339200),
    uK = n(234320),
    uW = n(191023),
    uH = n(285796),
    uV = n(153171);
function uX(e) {
    let { projectId: t } = e;
    return (0, a.jsx)(nZ.p, {
        name: es.intl.string(ei.default.xhFsEP),
        thumb: (0, a.jsxs)("span", {
            className: no.PA,
            "aria-hidden": !0,
            children: [
                (0, a.jsx)(uW.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, a.jsx)("span", {
                    className: no.OY,
                    children: (0, a.jsx)(l4.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, a.jsx)(p.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: es.intl.string(ei.default["9y+Dae"]),
        }),
        children: (0, a.jsx)("button", {
            type: "button",
            className: uV.o1,
            onClick: () => {
                W(t)?.active === !1 ? Z(t) : H(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": es.intl.string(ei.default.N852dj),
            children: (0, a.jsx)(uH.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uY(e) {
    let { send: t } = e;
    return (0, a.jsxs)(nZ.p, {
        compact: !0,
        name: es.intl.string(ei.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, a.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: es.intl.string(ei.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, a.jsx)(lh.y, { type: lh.t.SPINNING_CIRCLE_SIMPLE, className: uV.Rk }) : null,
            "failed" === t.status
                ? (0, a.jsx)(l7.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: es.intl.string(ei.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uZ = n(495642);
function uQ(e) {
    let { onDone: t } = e,
        n = null != t,
        l = i.useRef(t);
    return (
        i.useLayoutEffect(() => {
            l.current = t;
        }),
        i.useEffect(() => {
            if (!n) return;
            let e = setTimeout(() => l.current?.(), 2400);
            return () => clearTimeout(e);
        }, [n]),
        (0, a.jsx)("span", { className: u()(uZ.hN, { [uZ.Oo]: n }), "aria-hidden": !0 })
    );
}
var uJ = n(950189),
    u0 = n(347111),
    u1 = n(120234),
    u2 = n(901173),
    u3 = n(161431),
    u5 = n(695184),
    u4 = n(661191),
    u7 = n(611555);
function u8(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(e), [e]),
        { creator: r, collaborators: a } = (0, u7.y)(l),
        s = (0, o.bG)([tt.default], () => tt.default.getId()),
        u = null != l && (0, eK.pL)(l) ? l.guild_id : void 0,
        c = t?.toLowerCase() ?? null;
    return (
        i.useEffect(() => {
            n && null != u && null != c && u5.A.requestMembers(u, c, 100);
        }, [n, u, c]),
        (0, o.yK)(
            [rb.Ay, rj.A, b.default],
            () => {
                if (null == c) return [];
                let e = null != u ? rj.A.getGuild(u) : null,
                    t = (t) => (0, u2.mO)(t, c, null != e ? rb.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    i = null != e && n.has(u4.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    o =
                        null == e
                            ? []
                            : rb.Ay.getMemberIds(e.id)
                                  .map((e) => b.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (i ||
                                              (rb.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              ry.$3({ permission: lH.xBc.MANAGE_GUILD, user: l, context: e })),
                                  ),
                    d = new Set();
                return [...[...(null != r ? [r] : []), ...a].filter(t), ...o].filter(
                    (e) => !(e.id === s || e.bot || d.has(e.id)) && (d.add(e.id), !0),
                );
            },
            [l, u, c, r, a, s],
        )
    );
}
var u6 = n(957071),
    u9 = n(927659),
    oe = n(351906),
    ot = n(407653),
    on = n(322915);
function ol(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: s } = e,
        u = (0, o.bG)([oe.A], () => oe.A.hidePersonalInformation ?? !1),
        c = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, a.jsx)(
                      u9.Ay.User,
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
                      u9.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, a.jsx)(ot.A, { projectId: n, file: e.file, className: on.Vk }),
                          selected: t === r,
                          onHover: i,
                          onClick: s,
                      },
                      e.file.id,
                  ),
        ),
        m = l.findIndex((e) => "file" === e.kind),
        h = -1 === m ? f : f.slice(0, m),
        p = -1 === m ? [] : f.slice(m);
    return (0, a.jsx)(u9.Ay, {
        id: t,
        className: on.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, a.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": es.intl.string(ei.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, a.jsx)(or, { titleId: c, title: es.intl.string(ei.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, a.jsx)(or, { titleId: d, title: es.intl.string(ei.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function or(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, a.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(p.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: on.Gf, children: n }),
            l,
        ],
    });
}
var oa = n(50583),
    oi = n(719442),
    os = n(355622),
    ou = n(408018),
    oo = n(186306),
    oc = n(323350),
    od = n(35277),
    of = n(306749),
    om = n(267102),
    oh = n(259691);
let op = (0, iX.createChannelRecord)({ id: "1", type: lH.rbe.DM });
function og(e) {
    let t = uz.VW.end(e, []);
    return { anchor: t, focus: t };
}
function ox(e) {
    return (0, oc.WO)(uz.VW.richValue(e), { mode: "raw" });
}
function ov(e, t) {
    ((e.children = (0, ou.x7)(t)), (e.selection = og(e)), e.onChange());
}
function ob(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(aT.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, a.jsxs)("span", { ...t, contentEditable: !1, children: [(0, a.jsx)(oh.A, { attachmentId: r }), n] });
}
var oj = n(366811);
function oy(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function ow(e) {
    let t = oj.A.getState().path;
    return oy(window.location.pathname, e) && (null == t || oy(t, e));
}
function ok(e, t) {
    return null != t && (0, tV.vq)(e) && t.contains(e);
}
var oA = n(497437),
    oC = n(465410);
let oS = null;
function oI(e) {
    let { text: t, typed: n } = e;
    return (0, a.jsx)(uG.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: u()(oA.xM, { [oA.s2]: n }),
    });
}
let oN = i.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: s,
                aiPaused: c = !1,
                running: d,
                restoring: f = !1,
                onSend: m,
                onInterrupt: h,
                escapeScopeRef: p,
                onUploadFile: g,
                onApprove: x,
                onImport: v,
                onSendToOtherProjects: b,
                questionOpen: j = !1,
                secretPending: y = !1,
                onDraftHasTextChange: k,
                modelSettings: C,
                onModelSettingsChange: S,
                visible: I = !0,
            } = e,
            N = s && !c,
            E = (function (e) {
                let t = i.useContext(om.Ay),
                    [n] = i.useState(() => {
                        let n = (0, oi.ie)();
                        return (
                            (n.children = (0, ou.x7)(e)),
                            (n.selection = og(n)),
                            (0, of.a)({
                                editor: n,
                                chatInputType: os.oU.GENERIC_RICH_TEXTAREA,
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
                                    for (let [t, l] of uz.VW.nodes(e, { at: [], match: uz.l5.isText }))
                                        for (let e of t.text.matchAll(aT.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        oo.o.withMergedEntry(e, () =>
                                            uz.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: a } of n.reverse())
                                                    od.b.textToVoid(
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
                return (i.useLayoutEffect(() => n.onChange(), [n]), n);
            })(aq.A.getDraft(r)),
            [_, R] = i.useState(() => ox(E));
        (0, u1.N$)(_);
        let P = i.useRef(_),
            [T, L] = i.useState(null),
            $ = i.useCallback(() => {
                let e = ox(E);
                (e !== P.current && ((P.current = e), (0, u0.I)(r, e), R(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uz.ZF.isCollapsed(t)) return null;
                            let [n] = uz.VW.node(e, t.anchor.path);
                            return uz.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            D = i.useCallback((e) => ov(E, e), [E]),
            q = "" !== _.trim();
        i.useEffect(() => k?.(q), [q, k]);
        let O = i.useRef(r);
        i.useLayoutEffect(() => {
            O.current !== r && ((O.current = r), ov(E, aq.A.getDraft(r)));
        }, [E, r]);
        let G = (0, o.bG)([i0.Ay], () => i0.Ay.isSubmitButtonEnabled),
            [U, B] = i.useState(!1),
            [K, V] = i.useState(!1);
        (i.useEffect(() => {
            d ? V(!1) : (U && V(!0), B(!1));
        }, [d, U]),
            i.useEffect(() => {
                if (!K) return;
                let e = setTimeout(() => V(!1), o_);
                return () => clearTimeout(e);
            }, [K]));
        let {
                drafts: Q,
                addFiles: J,
                pasteFiles: ee,
                removeDraft: et,
                settled: en,
                takeRefs: el,
            } = (0, t0.FM)({ projectId: r, surface: "chat", onUploadFile: g }),
            er = z.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && F(t);
            }),
            ea = z.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            eo = i.useRef(ea);
        i.useEffect(() => {
            let e = eo.current;
            ((eo.current = ea), N && null != e && null != ea && ea !== e && uz.VW.focus(E));
        }, [ea, N, E]);
        let ed = i.useRef(0),
            [em, eh] = i.useState(0),
            ep = i.useRef(0),
            eg = i.useCallback(() => {
                ((ep.current += 1), eh(ep.current));
            }, []),
            ex = i.useCallback(() => eh(0), []);
        ((t = (e) => {
            var t;
            let n;
            (D(
                ((t = P.current),
                "" === (n = t.trimEnd())
                    ? e
                    : `${n}
${e}`),
            ),
            N)
                ? (cancelAnimationFrame(ed.current),
                  (ed.current = requestAnimationFrame(() => {
                      (uz.VW.focus(E), (E.selection = og(E)), E.onChange(), eg());
                  })))
                : eg();
        }),
            (n = i.useSyncExternalStore(ec, () => eu)),
            (l = i.useRef(t)),
            i.useLayoutEffect(() => {
                l.current = t;
            }),
            i.useEffect(() => {
                I && null != n && n === eu && n.projectId === r && ((eu = null), l.current(n.text));
            }, [n, r, I]),
            i.useEffect(() => () => cancelAnimationFrame(ed.current), []));
        let ev = "" !== _.trim() || Q.length > 0 || er,
            eb = N && ev && en,
            [ej, ey] = i.useState(null);
        i.useEffect(() => {
            if (null == ej) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ey(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ej]);
        let ew = (0, u3.rU)(r),
            [ek, eA] = i.useState(null),
            [eC, eI] = i.useState(0),
            eN = i.useMemo(() => (null != T && N ? (0, u2.OG)(T, T.length) : null), [T, N]),
            eE = eN?.start ?? null;
        i.useEffect(() => {
            null == eE ? eA(null) : (0, u3.IP)(r);
        }, [eE, r]);
        let e_ = eE === ek ? null : eN,
            eM = u8(r, e_?.text ?? null),
            eR = u8(r, _.includes("@") ? "" : null, !1),
            eP = i.useMemo(() => (null == e_ ? [] : (0, u2.l$)(eM, ew, e_.text)), [e_, eM, ew]),
            eT = e_?.text;
        i.useEffect(() => eI(0), [eT]);
        let eL = eP.length > 0,
            e$ = Math.min(eC, Math.max(0, eP.length - 1)),
            eD = i.useId(),
            eq = i.useCallback(
                (e) => {
                    let t = eP[e];
                    null != e_ &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: a } = l.anchor;
                            (od.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: a } }),
                                od.b.insertText(e, `${n} `));
                        })(E, e_.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eP, e_, E],
            ),
            eO = i.useCallback(() => {
                if (!eb) return;
                let e = el(),
                    t = er
                        ? (function (e) {
                              let t = W(e);
                              if (null == t || !F(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? X(e);
                              return (
                                  W(e)?.active === !1
                                      ? Z(e)
                                      : H(e, (e) => ({ ...e, history: M, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: a, messageKey: i } = (0, eS.Wx)(e, t, r),
                                          s = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                      (lE.set(i, s),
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
                                              capture: (t) => (0 === t ? l : X(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = nS(e),
                                                              r = nS(e);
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
                                              send: (n) => (0, eS.dv)(e, t, [...r, n], { nonce: a }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lM(i, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (lE.delete(i),
                                                          window.setTimeout(() => {
                                                              (lM(i, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, u2.wl)(_, eR), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        a = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === a) return a;
                    null == oS && (oS = document.createElement("canvas").getContext("2d"));
                    let i = oS;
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
                })(oR(eK.current), e0.current, (0, u2.Lj)(_));
                ("" !== n && ey(n), D(""), eA(null));
            }, [eb, er, r, _, eR, m, el, D]),
            eF = i.useCallback(
                (e) => {
                    (e.preventDefault(), eO());
                },
                [eO],
            ),
            eG = i.useCallback(() => {
                null != h && !U && (B(!0), h(), N && uz.VW.focus(E));
            }, [h, U, N, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                a = i.useRef(r);
            (i.useEffect(() => {
                a.current = r;
            }),
                i.useEffect(() => {
                    if (!t) return;
                    let e = ok(document.activeElement, l?.current);
                    function r(t) {
                        e = ok(t.target, l?.current);
                    }
                    function i(t) {
                        var r, i, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !ow(n) ||
                            W(n)?.active === !0 ||
                            (A.get(n) ?? w).active ||
                            ((r = t.target),
                            (i = l?.current),
                            (s = e),
                            ((0, tV.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!ok(r, i) &&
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
        })({ active: d && null != h && I, projectId: r, scopeRef: p, onEscape: eG });
        let eU = (d && null != h) || K,
            eB = i.useCallback(
                (e) => {
                    if (eL && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eP.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eI((e$ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eq(e$));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eA(e_?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && W(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), Y(r));
                        return;
                    }
                    if ("Escape" === e.key && d && null != h && ow(r)) {
                        (e.preventDefault(), e.stopPropagation(), eG());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != x && (e.preventDefault(), x());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eO());
                },
                [eO, x, d, h, eG, eL, eP.length, e$, eq, e_, r],
            ),
            ez = i.useCallback(
                (e) => {
                    N && ee(e);
                },
                [N, ee],
            );
        (0, uK.Vo)({
            event: lH.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return ez(t);
            },
        });
        let eK = i.useRef(null),
            eW = i.useCallback(() => {
                let e = P.current;
                b?.((0, u2.Lj)(e), () => {
                    P.current === e && D("");
                });
            }, [b, D]),
            [eH, eV] = i.useState(0),
            [eX, eY] = i.useState(!1);
        i.useEffect(() => {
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
            let t = setTimeout(() => eY(!1), oE);
            return () => clearTimeout(t);
        }, [_]);
        let eZ = i.useMemo(() => ({ "--custom-glow-x": `${eH}px` }), [eH]),
            eQ = eX ? ` ${oA.EB}` : "",
            eJ = f
                ? es.intl.string(ei.default.qqlUiW)
                : c
                  ? es.intl.string(ei.default.Z0hyNL)
                  : N
                    ? er
                        ? es.intl.string(ei.default["6rXxwa"])
                        : y
                          ? es.intl.string(ei.default.VxH5vv)
                          : j
                            ? es.intl.string(ei.default.IevBEw)
                            : es.intl.string(d ? ei.default["0BJa/0"] : ei.default.TEeU7z)
                    : es.intl.string(ei.default.zZ9NgM),
            e0 = i.useRef(0),
            e1 = i.useRef(null),
            e2 = i.useCallback((e) => {
                if ((e1.current?.disconnect(), null == e)) return;
                e0.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    e0.current = e.clientWidth;
                });
                (t.observe(e), (e1.current = t));
            }, []),
            e3 = i.useId(),
            e5 = i.useId(),
            e4 = ej ?? eJ,
            e7 = "" === _ && "" !== e4;
        return (0, a.jsxs)("form", {
            onSubmit: eF,
            className: oA.DA,
            children: [
                eL
                    ? (0, a.jsx)(ol, {
                          id: eD,
                          projectId: r,
                          suggestions: eP,
                          selectedIndex: e$,
                          onHover: eI,
                          onSelect: eq,
                      })
                    : null,
                Q.length > 0 || er
                    ? (0, a.jsxs)("div", {
                          className: oA.lN,
                          children: [
                              Q.map((e) => (0, a.jsx)(t0.Nl, { draft: e, onRemove: et }, e.localId)),
                              er ? (0, a.jsx)(uX, { projectId: r }) : null,
                          ],
                      })
                    : null,
                em > 0
                    ? (0, a.jsx)("span", {
                          className: oA.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, a.jsx)(uQ, { onDone: ex }, em),
                      })
                    : null,
                (0, a.jsx)("span", { className: `${oA.wg} ${oA.LP}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsx)("span", { className: `${oA.wg} ${oA.L3}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsxs)("div", {
                    className: oA.VA,
                    ref: eK,
                    children: [
                        (0, a.jsx)(u6.A, {
                            navId: "conjure-composer-attach",
                            disabled: !N,
                            buttonClassName: `${oA.Y0} ${oA.nu}`,
                            iconClassName: oA.Qu,
                            onAddFiles: J,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eW : void 0,
                        }),
                        e7
                            ? (0, a.jsx)("div", {
                                  ref: e2,
                                  className: oA.ar,
                                  "aria-hidden": "true",
                                  children: (0, a.jsx)(oI, { text: e4, typed: null != ej }, I ? "visible" : "hidden"),
                              })
                            : null,
                        (0, a.jsx)(lp.A, { id: e5, children: es.intl.string(ei.default.ldNl9x) }),
                        (0, a.jsx)(aT.Fu.Provider, {
                            value: r,
                            children: (0, a.jsx)(uB.A, {
                                editor: E,
                                containerClassName: u()(oA.sq, oC.dv),
                                className: oA.jp,
                                readOnly: !N,
                                canFocus: N,
                                onChange: $,
                                onBlur: () => L(null),
                                onKeyDown: eB,
                                onPaste: ez,
                                renderExtraElement: ob,
                                "aria-labelledby": e5,
                                "aria-describedby": e7 ? e3 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? eD : void 0,
                                "aria-activedescendant": eL ? ((0, u9.aI)(e$) ?? void 0) : void 0,
                            }),
                        }),
                        e7 ? (0, a.jsx)(lp.A, { id: e3, children: eJ }) : null,
                        (0, a.jsx)("div", {
                            className: oA.Sz,
                            onMouseDown: eU ? oM : void 0,
                            children: eU
                                ? (0, a.jsx)(ef.m, {
                                      text: es.intl.string(ei.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)("button", {
                                          type: "button",
                                          className: `${oA.Y0} ${oA.$E} ${oA.PG}`,
                                          disabled: U || !d,
                                          onClick: eG,
                                          "aria-label": es.intl.string(ei.default.wiguT0),
                                          children: (0, a.jsx)(aF.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != C && null != S
                                  ? (0, a.jsx)(uJ.A, {
                                        settings: C.tierSettings,
                                        tiers: C.tiers,
                                        choices: C.choices,
                                        disabled: !N,
                                        onChange: S,
                                        className: `${oA.Y0} ${oA.$E}`,
                                        icon: (0, a.jsx)(uU.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        G
                            ? (0, a.jsx)("div", {
                                  className: oA.fF,
                                  children: (0, a.jsx)(oa.A, { type: "submit", disabled: !eb }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    oE = 1500,
    o_ = 1e3;
function oM(e) {
    e.preventDefault();
}
function oR(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oP = n(772461),
    oT = n(825484);
function oL(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, a.jsxs)(l6.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": es.intl.string(ei.default.W4DsVo),
        children: [
            (0, a.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: es.intl.string(ei.default.W4DsVo),
            }),
            (0, a.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: es.intl.format(ei.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, a.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: es.intl.format(ei.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, a.jsxs)(oT.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, a.jsx)(g.$, {
                        variant: "primary",
                        onClick: () => (0, oP.kA)(t, l, "once"),
                        text: es.intl.string(ei.default.B05C3K),
                    }),
                    (0, a.jsx)(g.$, {
                        variant: "secondary",
                        onClick: () => (0, oP.kA)(t, l, "always"),
                        text: es.intl.string(ei.default["rGv+om"]),
                    }),
                    (0, a.jsx)(g.$, {
                        variant: "secondary",
                        onClick: () => (0, oP.kA)(t, l, "deny"),
                        text: es.intl.string(ei.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let o$ = i.createContext(null);
function oD(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: o = !1,
            onContextMenu: c,
        } = e,
        d = i.useContext(o$),
        [f, m] = i.useState(() => i0.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
        h = i.useCallback((e) => {
            e.target === e.currentTarget && m(!0);
        }, []);
    return (0, a.jsx)("li", {
        onContextMenu: c,
        onAnimationEnd: f ? void 0 : h,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: u()(n0.xk, { [n0.g5]: f, [n0.Qo]: s, [n0.q3]: o }),
        children: n,
    });
}
function oq(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oO(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oq(e) || r);
}
var oF = n(165963);
let oG = {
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
            if (!t || n || r || a || i || oO(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oU = new Map(),
    oB = "live_behind";
var oz = n(880084),
    oK = n(722268);
function oW(e, t, n) {
    let l = i.useMemo(() => af(t), [t]),
        { saved: r, superseded: a } = aA(e, l, n),
        s = (0, o.bG)(
            [ac.A],
            () => {
                let t = ac.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : aC({ kind: "settings", request: l, askId: n, saved: r, superseded: a }, t).status;
            },
            [l, n, e, r, a],
        );
    return i.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oH = n(985751);
function oV(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oX(e) {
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
function oY(e) {
    return oX(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oZ = [6e4, 9e4, 12e4];
var oQ = n(292771);
function oJ(e) {
    let { presentation: t, render: n } = e,
        l = (0, o.bG)([i0.Ay], () => i0.Ay.useReducedMotion),
        [r, s] = i.useState([{ presentation: t, leaving: !1 }]),
        c = r.find((e) => !e.leaving)?.presentation;
    c !== t &&
        s([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let d = i.useRef(null),
        f = i.useRef(null),
        m = i.useRef(null),
        h = i.useRef(c);
    i.useLayoutEffect(() => {
        let e,
            t,
            n = d.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            a = r?.querySelector("[data-conjure-tip-icon]"),
            i = f.current,
            s = m.current,
            u = r?.offsetHeight ?? 0,
            o =
                null != a
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = a.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = o), (m.current = u));
        let p = h.current !== c;
        if (((h.current = c), !p || l || null == s || null == i || null == a || null == o)) return;
        let g = i.width / Math.max(1, o.width);
        (a.animate(
            [
                {
                    transform: `translate(${i.left - o.left}px, ${i.top - o.top}px) scale(${g})`,
                    transformOrigin: "top left",
                },
                { transform: "none", transformOrigin: "top left" },
            ],
            { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        ),
            n.animate([{ height: `${s}px` }, { height: `${u}px` }], {
                duration: 260,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
            }));
    });
    let p = r.some((e) => e.leaving);
    return (
        i.useEffect(() => {
            if (!p) return;
            let e = setTimeout(() => s((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [p, r]),
        (0, a.jsx)("div", {
            ref: d,
            className: oQ.wg,
            children: r.map((e) =>
                (0, a.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: u()(oQ.qd, e.leaving ? oQ.dv : oQ.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var o0 = n(247171);
function o1(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, a.jsxs)("div", {
        className: u()(o0.row, r),
        children: [
            (0, a.jsx)(p.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: u()(o0.gutter, o0[n]),
                "aria-hidden": !0,
                children: (0, a.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, a.jsx)("div", { className: o0.content, children: i }),
        ],
    });
}
var o2 = n(830205);
function o3(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o1, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: o2.aK,
        children: (0, a.jsxs)("div", {
            className: o2.n8,
            children: [
                (0, a.jsx)(p.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: o2.Qq,
                    children: l,
                }),
                null != n
                    ? (0, a.jsx)("div", {
                          className: o2.X8,
                          children: (0, a.jsx)(ef.m, {
                              text: es.intl.string(es.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tc.K, {
                                  "aria-label": es.intl.string(es.t.WAI6xu),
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
function o5(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = i.useRef(!1),
        u = i.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        d = (0, e3.PR)(o),
        f = d.join(", "),
        m = d.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e3.Zu)(await (0, t_.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e3.PR)(n)),
                            r = (0, e3.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eS.dv)(
                                e,
                                es.intl.formatToPlainString(ei.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, c.P0)({ text: es.intl.string(ei.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        p = () => {
            !u.current &&
                ((u.current = !0),
                (0, eS.dv)(
                    t,
                    es.intl.formatToPlainString(ei.default.tPn7DK, { permissions: (0, e3.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, a.jsx)(o3, {
        icon: sN.ShieldIcon,
        children:
            "turned_off" === r
                ? es.intl.format(ei.default["R/h9HT"], { permissions: f, count: m, onRemove: p })
                : "remove" === r
                  ? es.intl.format(ei.default.SKdPYf, { permissions: f, count: m, onRemove: p })
                  : "allow_or_remove" === r
                    ? es.intl.format(ei.default.cfst54, { permissions: f, onAllow: h, onRemove: p })
                    : es.intl.format(ei.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var o4 = n(443865),
    o7 = n(716502);
function o8(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o1, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: o7.Nr,
        children: (0, a.jsxs)("section", {
            className: o7.Qs,
            children: [
                l,
                null != n
                    ? (0, a.jsx)("div", {
                          className: o7.X8,
                          children: (0, a.jsx)(ef.m, {
                              text: es.intl.string(es.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tc.K, {
                                  "aria-label": es.intl.string(es.t.WAI6xu),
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
function o6(e) {
    let { children: t } = e;
    return (0, a.jsx)(p.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: o7.DD,
        children: t,
    });
}
function o9(e) {
    let { children: t } = e;
    return (0, a.jsx)(p.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: o7.rf,
        children: t,
    });
}
function ce(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: o7.o1, children: t });
}
let ct = {
    ...oG,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, a.jsxs)(o8, {
            icon: o4.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, a.jsx)(o6, { children: es.intl.string(ei.default.OJlbhX) }),
                (0, a.jsx)(o9, { children: es.intl.string(ei.default["3vJBni"]) }),
                (0, a.jsx)(ce, {
                    children: (0, a.jsx)(g.$, {
                        variant: "primary",
                        size: "sm",
                        text: es.intl.string(ei.default["U/bLzU"]),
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
var cn = n(95635);
function cl(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, s4.A)(t, n);
    return (0, a.jsx)(o3, {
        icon: cn.UploadIcon,
        onDismiss: l,
        children: es.intl.format(ei.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let cr = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oO(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, a.jsx)(o5, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oq(n),
                copy: (function (e) {
                    if (!oO(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oq(e);
                    return null != t && null != n && rg.aI(rg.iu(t), rg.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rg.aI(rg.iu(l), rg.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oB,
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
                (null != n.publishCta && s3(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oB)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, a.jsx)(cl, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    ct,
];
var ca = n(817921);
function ci(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let a,
                s = (function (e, t, n, l, r) {
                    let a,
                        s = (0, e5.Ay)(e),
                        u = (0, o.bG)([b.default], () => b.default.getCurrentUser()?.id),
                        c = t.at(-1),
                        d = null != c ? Math.max(c.created_at, c.finished_at ?? 0, c.settled_at ?? 0) : null,
                        f = (0, oK.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, oH.r)(d, r), (0, oH.r)(m, r)),
                        p = null != (0, ae.pL)(e),
                        g = (0, oK.$p)(e),
                        x = (0, o.bG)(
                            [t$.A],
                            () => t$.A.isProjectPublishing(e) || t$.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, o.bG)(
                            [t$.A],
                            () => {
                                let t = t$.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tG.lE)(t);
                            },
                            [e],
                        ),
                        [j, y] = (0, o.yK)(
                            [e2.Ay, oz.Ay],
                            () => {
                                if (e2.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e3.Zu)(e2.Ay.getIntegrationStatus(e)),
                                    n = oz.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e3.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = i.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || oV(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nO.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!oV(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nO.BL)(n)) return n;
                                    if (!(0, nO.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != r9(t),
                        C = null == k || oY(k) ? null : k,
                        S = null == k || oX(k) || A ? null : k,
                        I = c?.projectEvent?.type === "remixed" ? c.projectEvent : null,
                        N = oW(e, I, c?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, o.bG)([ac.A], () => E > 0 && null == ac.A.getSettings(e), [E, e]),
                        M = (0, oP.WT)(e);
                    return {
                        projectId: e,
                        turn: C,
                        settledTurn: S,
                        publish: s,
                        pendingBotPermissions: j,
                        turnedOffBotPermissions: y,
                        draftHasText: n,
                        agentIdle:
                            (null == (a = (0, nO.Ji)(t)) || !!(0, nO.B0)(t, t.lastIndexOf(a))) &&
                            (null == k || !oY(k)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != d ? Math.max(0, h - d) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != I,
                        publishEvalPending: p,
                        publishEvalShown: g,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: w,
                        messagesSinceShown: (n) => {
                            let l = oU.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oF.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oZ);
            ((0, oF.$p)(),
                (a = i.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                i.useEffect(() => {
                    a && (0, oF.qv)(oG, t);
                }, [a, t]));
            let { callout: u, hint: c } = (function (e, t, n) {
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
                d = [u, c].filter((e) => null != e);
            return (
                i.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of d)
                        0 !== s.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oU.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, oF.qv)(e.tip, t) : void 0 },
                }))
            );
        })(cr, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, a.jsx)(oD, {
              role: "assistant",
              continuation: !0,
              children: (0, a.jsx)("div", {
                  className: ca.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, a.jsx)(oJ, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var cs = n(52133),
    cu = n(345942),
    co = n(727419),
    cc = n(576705);
function cd(e) {
    let { guildId: t, update: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            " ",
            es.intl.format(n ? ei.default.esEGL5 : ei.default["XrN+Bg"], {
                onOpen: () => co.A.open(t, lH.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var cf = n(521277);
function cm(e) {
    return (0, o.bG)([e2.Ay, iW.A], () => {
        let t = e2.Ay.getProject(e);
        return null == t ? "" : (iW.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var ch = n(951465),
    cp = n(591836);
function cg(e) {
    var t, n, l;
    let r,
        i,
        { projectId: s, notice: u } = e,
        c = cm(s),
        d =
            null ==
            (i = (0, o.bG)([e2.Ay, rj.A], () => {
                let e = e2.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (rj.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        f = (0, o.cf)([e2.Ay, t$.A, rj.A, cc.A], () => {
            let e = e2.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eK.q7.AUTOMOD) === !0 ||
                    t$.A.getPublishStatus(s)?.surface === "automod",
                n = rj.A.getGuild(e.guild_id),
                l = null != n && cc.A.can(lH.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, a.jsxs)(p.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            es.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ei.default.ESu5eZ
                        : ei.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ei.default.ZnQW4S
                          : ei.default.ev23Cw
                      : t.update
                        ? r
                            ? ei.default["LuS8a/"]
                            : ei.default.gQzuLC
                        : l
                          ? ei.default.KORRGl
                          : r
                            ? ei.default["/npn7F"]
                            : ei.default.MOrR29),
                {
                    name: c,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, cu.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, a.jsx)(cd, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, a.jsx)(cx, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cx(e) {
    let { projectId: t, notice: n } = e,
        l = (0, cf.Ay)(t, n);
    return null == l
        ? null
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? es.intl.format(ei.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, a.jsx)(
                                    em.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cp.Z,
                                        onClick: () => (0, cf.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : es.intl.format(ei.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, cf.tA)(t, l);
                                null != e && (0, ch.A)(e);
                            },
                        }),
              ],
          });
}
var cv = n(73153),
    cb = n(505527),
    cj = n(367790),
    cy = n(354777),
    cw = n(491182),
    ck = n(74096),
    cA = n(549587),
    cC = n(448368),
    cS = n(21299),
    cI = n(538355),
    cN = n(715628),
    cE = n(752636),
    c_ = n(9842),
    cM = n(589022),
    cR = n(967198),
    cP = n(531685);
let cT = Object.freeze({ x: 0.5, y: 0.5 });
function cL(e) {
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
let cD = "[conjure:selected] ",
    cq = " \u2014 ";
function cO(e) {
    if (!e.startsWith(cD)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cD.length),
        a = r.indexOf(cq),
        i = (-1 === a ? r : r.slice(0, a)).trim();
    return "" === i ? null : { label: i, body: l };
}
var cF = n(863071);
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
        l = (0, o.bG)([i0.Ay], () => i0.Ay.useReducedMotion),
        r = n && !l,
        [a, s] = i.useState(() => ({ target: e, length: e.length })),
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
        u !== a && s(u));
    let c = r && u.length < e.length,
        d = i.useRef(u);
    i.useLayoutEffect(() => {
        d.current = u;
    });
    let f = i.useRef(0),
        m = i.useRef(0);
    (i.useEffect(() => {
        if (c)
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
                        l !== e.length && s({ target: e.target, length: l });
                    }
                    f.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(f.current)
            );
    }, [c]),
        i.useEffect(() => {
            if (c)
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
        }, [c]));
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
        : (0, a.jsx)("div", {
              className: u()(cY.QE, { [cY.Rn]: t }),
              children: (0, a.jsx)(sp.Ay, {
                  children: n.map((e) =>
                      (0, a.jsx)(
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
        ? [{ id: "copy-text", label: es.intl.string(es.t.JrGD7E), icon: cW.CopyIcon, onClick: () => (0, cX.C)(e) }]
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
                          label: es.intl.string(ei.default.CXtLD2),
                          tooltip: es.intl.string(ei.default.DOb1HM),
                          icon: cH.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: es.intl.string(ei.default.urZwpN),
                          icon: nL.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, a.jsx)(cZ, { groupStart: n, actions: [...r, ...cQ(t)] });
}
function c0(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        i =
            null == l
                ? []
                : [{ id: "restore-version", label: es.intl.string(ei.default.H8Jfhu), icon: t9.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cV.BugIcon, onClick: r }];
    return (0, a.jsx)(cZ, { groupStart: n, actions: [...i, ...cQ(t), ...s] });
}
var c1 = n(767059);
let c2 = (0, iX.createChannelRecord)({ id: "conjure-builder", type: lH.rbe.DM }),
    c3 = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function c5(e, t) {
    return null == e ? e : (0, a.jsx)("div", { className: u()(cY.Yq, { [cY.x1]: t }), children: e });
}
function c4(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let c7 = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function c8(e, t, n) {
    let { content: l } = (0, cI.A)(e, c7),
        r =
            i.useMemo(
                () => ((0, aT.aW)(e.content) || (0, cF.m)(e.content) ? (0, cy.z2)(uD.U, e, c7).content : null),
                [e],
            ) ?? l,
        s = i.useMemo(() => ({ message: e, channel: c2, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, a.jsx)(ck.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cN.A)(s, r);
}
function c6(e) {
    let [t, n] = i.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = i.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = i.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cS.m)(e, c2, t.usernameProfile, l),
        u = (0, cS.Jo)(t.avatarProfile, l),
        c = (0, o.bG)([cR.A], () => cR.A.getGuildId()),
        d = (0, o.bG)([b.default], () => b.default.getCurrentUser()),
        f = i.useCallback(
            (t) => {
                let n = b.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, a.jsx)(cM.A, { ...t, user: n, currentUser: d, guildId: c ?? void 0 });
            },
            [d, c, e.author],
        );
    return {
        showAvatarPopout: t.avatarProfile,
        showUsernamePopout: t.usernameProfile,
        onClickAvatar: u,
        onClickUsername: s,
        onPopoutRequestClose: r,
        renderPopout: f,
        guildId: c ?? void 0,
    };
}
let c9 = { formatInline: !0, allowGameMentions: !0 };
function de(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cI.A)(n, c9),
        u = i.useMemo(() => {
            let e =
                "" === n.content
                    ? null
                    : (0, aT.aW)(n.content) || (0, cF.m)(n.content)
                      ? (0, cy.z2)(uD.U, n, c9).content
                      : s;
            return null == l
                ? e
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsxs)("span", {
                              className: cY.GV,
                              children: [
                                  (0, a.jsx)(m.ExperimentalDirectSelectIcon, {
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
        }, [n, s, l]),
        { isReplyAuthorBlocked: c, isReplyAuthorIgnored: d } = (0, o.cf)(
            [lz.A],
            () => ({
                isReplyAuthorBlocked: lz.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lz.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, sm.X4)(n),
        h = (0, sm.X4)(t),
        p = c6(n);
    return (0, a.jsx)(cC.A, {
        repliedAuthor: f,
        baseAuthor: h,
        baseMessage: t,
        channel: c2,
        referencedMessage: { state: c_.a.LOADED, message: n },
        content: u,
        compact: !1,
        isReplyAuthorBlocked: c,
        isReplyAuthorIgnored: d,
        isReplySpineClickable: null != r,
        showReplySpine: !0,
        renderPopout: p.renderPopout,
        showAvatarPopout: p.showAvatarPopout,
        showUsernamePopout: p.showUsernamePopout,
        onClickAvatar: p.onClickAvatar,
        onClickUsername: p.onClickUsername,
        onClickReply: r,
        onPopoutRequestClose: p.onPopoutRequestClose,
    });
}
function dt(e) {
    let { message: t, author: n } = e,
        l = c6(t);
    return (0, a.jsx)(cA.Ay, {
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
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, ev.vm)(l),
        c = i.useMemo(() => (0, sm.FT)(o, null), [o]),
        d = i.useMemo(() => cO(t), [t]),
        f = d?.body ?? t,
        m = (0, u2.Qu)(f),
        h = i.useMemo(() => {
            if (null == o) return null;
            let e = (0, iV.Ay)({ channelId: c2.id, content: f, author: o });
            return (0, iH.rh)({ ...e, timestamp: c4(n, e.timestamp), state: lH.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, a.jsx)(
              dl,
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
function dl(e) {
    let { message: t, author: n, content: l, selected: r, accessories: i, groupStart: s = !0, onQueuedAction: u } = e,
        o = c8(t, l);
    return (0, a.jsx)(cw.A, {
        className: cY.yE,
        author: n,
        childrenHeader: s ? (0, a.jsx)(dt, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, a.jsxs)("div", {
                      className: cY.zq,
                      children: [
                          (0, a.jsxs)("span", {
                              className: cY.GV,
                              children: [
                                  (0, a.jsx)(m.ExperimentalDirectSelectIcon, {
                                      className: cY.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, a.jsx)("span", { className: cY.WO, children: o }),
                      ],
                  }),
        childrenAccessories: c5(i, "" !== l),
        childrenButtons: (0, a.jsx)(cJ, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function dr(e) {
    let {
            content: t,
            createdAt: n,
            accessories: l,
            replyTo: r,
            onJumpToReplied: s,
            groupStart: u = !0,
            streaming: c = !1,
            buttons: d,
        } = e,
        { text: f, revealing: m } = cK(t, { streaming: (0, o.bG)([cP.A], () => c && cP.A.isFocused(), [c]) }),
        h = i.useMemo(() => (0, sm.FT)(null, null), []),
        p = i.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        g = r?.userId,
        x = (0, ev.vm)(g),
        v = i.useMemo(() => (null == r ? null : cO(r.content)), [r]),
        b = i.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, iV.Ay)({ channelId: c2.id, content: v?.body ?? r.content, author: x });
            return (0, iH.rh)({ ...e, id: r.id, timestamp: c4(r.createdAt, e.timestamp), state: lH.cmJ.SENT });
        }, [r, v, x]),
        j = i.useMemo(() => (null == r ? void 0 : { channel_id: c2.id, message_id: r.id }), [r]),
        [y] = i.useState(() => (0, iV.Ay)({ channelId: c2.id, content: "", author: c3 })),
        w = i.useMemo(
            () =>
                (0, iH.rh)({
                    ...y,
                    timestamp: c4(n, y.timestamp),
                    state: lH.cmJ.SENT,
                    ...(null != j ? { type: lH.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = i.useMemo(() => w.set("content", f), [w, f]),
        A = i.useMemo(
            () => (0, cE.A)({ message: w, channel: c2, author: p, guildId: void 0, isGroupStart: u }),
            [w, p, u],
        ),
        C = c8(k, f, cY.OS);
    return (0, a.jsxs)("div", {
        className: cY.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, a.jsx)(cw.A, {
                className: cY.yE,
                author: p,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, a.jsx)(de, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: c5(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, a.jsx)("img", { className: cY.st, src: c1, alt: "" }) : null,
        ],
    });
}
var da = n(981879);
function di(e) {
    let { messageId: t, reaction: n } = e,
        l = i.useMemo(
            () =>
                (0, iH.rh)(
                    { ...(0, iV.Ay)({ channelId: c2.id, content: "" }), id: `conjure:${t}`, state: lH.cmJ.SENT },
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
        i.useEffect(() => {
            let e = { id: n.emojiId, name: n.emoji };
            function t() {
                (cv.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: c2.id,
                    messageId: l.id,
                    users: [c3],
                    emoji: e,
                    reactionType: cb.v6.NORMAL,
                }),
                    cv.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: c2.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cb.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cv.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cv.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, a.jsx)("div", {
            className: da.H,
            children: (0, a.jsx)(cj.A, {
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
    return (0, a.jsx)(ts.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": es.intl.string(es.t.ogxXGq),
        onSelect: t,
        children: (0, a.jsxs)(tu.rX, {
            children: [
                null != l
                    ? (0, a.jsx)(tu.Dr, {
                          id: "restore-version",
                          label: es.intl.string(ei.default.H8Jfhu),
                          icon: t9.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, a.jsx)(tu.Dr, { id: "view-trace", label: "View Trace", icon: cV.BugIcon, action: r })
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
            onJumpTo: i,
            planVersion: s,
            pickedIdeaIds: u,
            secretRequestAwaiting: c,
            secretRequestStatus: d,
            isNewest: f = !1,
            onPickIdea: m,
            onApprovePlan: h,
            onRestoreVersion: p,
            onCardReply: g,
        } = e,
        x = n.message,
        v =
            null != p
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
        b = null != v && null != p ? () => dm(v, p) : void 0,
        j =
            ((t =
                (0, e_.BQ)() && "assistant" === x.role && (0, nO.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, o.bG)(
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
                          for (let n of ((eN = { projectId: e, traceId: t }), [...eI])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, a.jsx)(oD, {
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
                          void (0, ds.jA)(t, (e) => (0, a.jsx)(dd, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, a.jsx)(dr, {
            groupStart: n.groupStart,
            buttons: (0, a.jsx)(c0, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != i ? () => i(w) : void 0,
            accessories: (0, a.jsx)(uF, {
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
                secretRequestAwaiting: c,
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
                onCardReply: g,
                onRestoreProposal:
                    null != k && null != p && f
                        ? () =>
                              dm(
                                  {
                                      sha: k.sha,
                                      authorName: "",
                                      authorEmail: "",
                                      authoredAt: k.authored_at,
                                      subject: k.subject,
                                  },
                                  p,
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
    dp = n(677683),
    dg = n(677690),
    dx = n(159711);
function dv(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, o.bG)([dp.A], () => dp.A.getOutcome(l))),
            (n = (0, o.bG)(
                [lB.A, b.default, lz.A],
                () => {
                    let e = t?.status === "pinned" ? lB.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lU.m1)(e, b.default, lz.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = es.intl.string(ei.default.UGAfl9);
    return null != r
        ? (0, a.jsx)(lx, {
              title: s,
              children: (0, a.jsx)(p.E, {
                  className: dx.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? es.intl.formatToPlainString(ei.default.gKe6Lw, { channelName: i ?? "" })
                          : es.intl.string(ei.default["+kpQ3v"]),
              }),
          })
        : (0, a.jsx)(lx, { title: s, children: (0, a.jsx)(db, { projectId: l }) });
}
function db(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: s,
            pinning: u,
            failed: c,
            pin: d,
            skip: f,
        } = (function (e) {
            var t;
            let n = (0, o.bG)([e2.Ay], () => e2.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, o.yK)(
                        [rv.A, cc.A],
                        () =>
                            null == t
                                ? []
                                : rv.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lH.rbe.GUILD_VOICE && cc.A.can(lH.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, a] = i.useState(null),
                [s, u] = i.useState(!1),
                [c, d] = i.useState(!1),
                f = l.find((e) => e.id === r) ?? null,
                m = n?.application_id,
                h = i.useCallback(async () => {
                    if (null == f || null == m) return;
                    (u(!0), d(!1));
                    let t = await (0, dg.pk)(f.id, m);
                    (u(!1), t ? (0, dg.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                p = i.useCallback(() => (0, dg.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: f,
                setPicked: a,
                pinning: s,
                failed: c,
                pin: h,
                skip: p,
            };
        })(t),
        m = (0, rf.A)(n, "voice"),
        h = i.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, a.jsx)("div", {
        className: dx.r,
        children: (0, a.jsxs)(l6.B, {
            gap: 12,
            children: [
                (0, a.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: es.intl.string(ei.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, a.jsx)(lD.Z, {
                          selectionMode: "single",
                          label: es.intl.string(ei.default.peOi1H),
                          placeholder: es.intl.string(ei.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: c ? es.intl.string(ei.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, a.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: es.intl.string(ei.default.JVUsIY),
                      }),
                (0, a.jsxs)("div", {
                    className: dx.o,
                    children: [
                        (0, a.jsx)(g.$, {
                            variant: "secondary",
                            size: "sm",
                            text: es.intl.string(ei.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, a.jsx)(g.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: es.intl.string(ei.default.FYI3qr),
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
function dj(e, t, n) {
    return (0, a.jsx)(dh.A, { userId: e, content: `@${t}` }, n);
}
function dy(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            i.useEffect(() => {
                (0, ev.Y_)(l);
            }, [l]);
            let r = (0, o.bG)([b.default], () => (null == l ? null : b.default.getUser(l)), [l]),
                a = (0, ex.tx)(r),
                s = cm(e),
                u =
                    (0, o.bG)([rj.A], () => (null == t.guild_id ? null : rj.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    es.intl.string(ei.default.R1tPlP),
                c = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, o.bG)([rj.A], () => (null == c ? null : rj.A.getGuild(c)?.name), [c]),
                f = null == r || null == a ? null : { user: a, userHook: (e, t) => n(r.id, a, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != c) {
                        let e = d ?? t.moved_to_guild_name ?? es.intl.string(ei.default.R1tPlP);
                        return null == f
                            ? es.intl.format(ei.default.NVM0sD, { app: s, server: u, newServer: e })
                            : es.intl.format(ei.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? es.intl.format(ei.default.Lwsrhg, { app: s, server: u })
                        : es.intl.format(ei.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? es.intl.format(ei.default.mT7EQG, { app: s, server: u })
                        : es.intl.format(ei.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? es.intl.format(ei.default["4LVIeo"], { app: s, server: u })
                        : es.intl.format(ei.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? es.intl.format(ei.default["4VQfid"], { channel: e, server: u })
                        : es.intl.format(ei.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return es.intl.format(ei.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return es.intl.string(ei.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, dj),
        s = oW(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, a.jsx)(dv, { projectId: t });
    let u = (0, a.jsx)(p.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, a.jsxs)(l6.B, {
              gap: 8,
              children: [u, (0, a.jsx)(u$, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let dw = i.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: i, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    l_.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, aT.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dn, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              null != t ? (0, a.jsx)(n1, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, a.jsx)(uY, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, a.jsx)(di, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: a$(l, u, i),
                        }),
                    });
                }
                case "prose":
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, a.jsx)(n1, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uO, {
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
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, a.jsx)(cg, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dr, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, a.jsx)(dy, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uO, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, a.jsx)(oD, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uO, {
                            projectId: l,
                            steps: dk,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, a.jsx)(df, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, cs.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, cs.A)(e.row, t.row, ["message"]) &&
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
                (0, cs.A)(e.replyTo, t.replyTo) &&
                (0, cs.A)(e.planVersion, t.planVersion) &&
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
    dC = new WeakMap();
function dS(e, t, n) {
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
let d_ = i.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: s,
            draftHasText: c,
            onApprovePlan: d,
            liveClarificationId: f,
            onRestoreVersion: m,
            onCardReply: h,
            scrollerRef: g,
            stickToBottomRef: x,
            pinned: v,
            onUnpin: j,
            onPinToBottom: y,
            onScrollToBottom: w,
            handleRef: k,
            onShowsLatestChange: A,
        } = e,
        C = i.useRef(null),
        [S, I] = i.useState(null),
        N = i.useCallback((e) => {
            ((C.current = e), I(e));
        }, []),
        [E, _] = i.useState(null),
        M = i.useRef(0);
    i.useEffect(() => () => window.clearTimeout(M.current), []);
    let R = i.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        P = (0, o.bG)([t$.A], () => t$.A.getPublishStatus(t)),
        T = (0, o.bG)([b.default], () => b.default.getCurrentUser()?.id),
        L = i.useMemo(() => {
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
                        i = dC.get(r);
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
                                (0, nO.ST)(e) ||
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
                        let a = !(0, nO.BL)(e),
                            i = aG({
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
                                        turnActive: nF(e),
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
                    (dC.set(r, { superseded: e, liveCard: a, planned: s }), n.push(...s));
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
                        if (null != l) return s2(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, P)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = s5.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), s5.set(t, n)), n);
                      })),
                f,
            );
        }, [n, P, f]),
        $ = i.useMemo(() => L.map((e) => e.key), [L]),
        [D, q] = i.useState(null),
        O = (function (e, t, n) {
            if (null == t) return dS(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dI(e, t.endKey, t.end - 1) + 1,
                a = dI(e, t.startKey, t.start);
            return (l && n && r - a > 120 && (a = r - 60), dS(e, a, r));
        })($, D, v),
        F = i.useRef(O),
        G = i.useRef($),
        U = i.useRef(L),
        B = i.useRef(null),
        z = i.useRef(null),
        K = i.useRef(new Set()),
        W = i.useRef(null),
        H = i.useRef(!1),
        V = i.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = H.current ? dE(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    i.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == S) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of dN) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dN) e.removeEventListener(n, t);
        };
    }, [g, S]);
    let X = i.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = C.current;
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
        Y = i.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: a } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), dS(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!a && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), dS(e, n, l));
                }
                let i = Math.max(t.start - 30, t.end - 120);
                return i < t.start ? dS(e, i, t.end) : null;
            })(G.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: x.current,
            });
            "older" === n ? (0, eS.P6)(t) : null != n && q(n);
        }, [g, x, t]);
    i.useImperativeHandle(
        k,
        () => ({
            handleScroll() {
                (X(),
                    q((e) => {
                        let t = F.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    Y());
            },
            recordAnchor: X,
            showLatest(e) {
                if (((H.current = !1), null == F.current.endKey)) {
                    ((z.current = null), q(null), e?.());
                    return;
                }
                ((z.current = e ?? null), q(null));
            },
            snapshot() {
                let e = B.current;
                return null == e ? null : { window: F.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!G.current.includes(n.key)) return !1;
                (j(), (B.current = n));
                let l = F.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = g.current?.getScrollerNode(),
                        t = C.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else q(t);
                return !0;
            },
        }),
        [X, Y, j, g],
    );
    let Z = i.useRef(null),
        Q = i.useCallback(
            (e) => {
                var n;
                let l;
                ((Z.current = null), (H.current = !1));
                let r = C.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (j(), q(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let a = U.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === a) {
                    (0, eS.P6)(t) && (Z.current = e);
                    return;
                }
                (j(),
                    (z.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            R(e));
                    }),
                    q(((n = G.current), dS(n, (l = Math.max(0, a - 30)), l + 60))));
            },
            [R, j, t],
        );
    i.useEffect(() => {
        let e = Z.current;
        null != e && Q(e);
    }, [L, Q]);
    let J = i.useCallback(() => {
        null != w ? w() : g.current?.scrollToBottom();
    }, [w, g]);
    i.useLayoutEffect(() => {
        if (null == S) return;
        let e = S.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), x.current)) return void J();
                    (V(), X());
                }
            });
        return (t.observe(S), () => t.disconnect());
    }, [S, V, X, J, x]);
    let ee = null == O.endKey;
    (i.useLayoutEffect(() => A?.(ee), [ee, A]),
        i.useLayoutEffect(() => {
            ((F.current = O), (G.current = $), (U.current = L));
        }),
        i.useLayoutEffect(() => {
            let e = g.current?.getScrollerNode(),
                l = C.current,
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
                if (r && x.current && null != dE(l)) (j(), q(F.current), (H.current = !0), V());
                else if (i || s) ((H.current = !1), y?.(), q(null), J());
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
        }, [t, n, L, $, O.start, O.end, T, g, J, x, j, y, V, X, Y]));
    let et = i.useMemo(() => r9(n), [n]),
        en = i.useMemo(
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
        el = i.useMemo(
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
        er = i.useMemo(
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
        eu =
            (ea?.role !== "assistant" || null == ea.awaitingUser || null == ea.secretRequest
                ? null
                : (0, nO.BL)(ea)
                  ? ea.awaitingUser
                  : null) ?? void 0,
        eo = (0, o.bG)([ac.A], () => ac.A.getSettings(t)?.secrets, [t]),
        ec = (0, oP.WT)(t),
        ed = i.useMemo(() => (0, ao.Mv)(n, eo), [n, eo]);
    if (!(0, nO.i_)(n)) {
        if ("loading" === l)
            return (0, a.jsx)("ol", {
                className: u()(n0.x7, n0.jH),
                "aria-busy": !0,
                children: (0, a.jsx)("li", { className: n0.Ub, children: (0, a.jsx)(lh.y, {}) }),
            });
        let e = "unavailable" === l ? ei.default.Td4Sf4 : ei.default.V1QiNz;
        return (0, a.jsx)("ol", {
            className: n0.x7,
            children: (0, a.jsx)(oD, { role: "assistant", children: (0, a.jsx)(dr, { content: es.intl.string(e) }) }),
        });
    }
    return (0, a.jsx)(o$.Provider, {
        value: K,
        children: (0, a.jsxs)("ol", {
            ref: N,
            className: n0.x7,
            children: [
                L.slice(O.start, O.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, a.jsx)(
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
                    return (0, a.jsx)(
                        dw,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? eu : void 0,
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
                          (0, a.jsx)(
                              oD,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, a.jsx)(dr, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, a.jsx)(oL, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eu && ee
                    ? (0, a.jsx)(oD, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, a.jsx)(dr, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, a.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: es.intl.string(ei.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, a.jsx)(ci, { projectId: t, messages: n, draftHasText: !0 === c, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dM = n(731084),
    dR = n(336288),
    dP = n(187447);
function dT(e) {
    let { activity: t, id: n } = e,
        l = (0, nD.j)(),
        { text: r, revealing: s } = cK(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        o = i.useRef(null),
        c = i.useRef(!0),
        d = i.useRef(0),
        f = i.useCallback(() => {
            let e = o.current,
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
        i.useLayoutEffect(() => {
            if (!c.current) return;
            let e = o.current;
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
            className: dP.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, a.jsx)(nP.Ch, {
                ref: o,
                onScroll: f,
                className: dP.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, a.jsx)("div", {
                    className: u()(uq.PT, dP.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: i3.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dL = n(53659);
function d$(e) {
    let {
            activity: t,
            compacting: n = !1,
            saving: l = !1,
            restoring: r = !1,
            remixing: s = !1,
            recalling: o = !1,
            controlling: c = !1,
            publishPending: d = !1,
            publishing: f = !1,
            publishAdds: m = !1,
            spoken: h,
            onSpokenChange: g,
        } = e,
        x = i.useRef(null),
        v = i.useId(),
        [b, j] = i.useState(null),
        y = (0, dM.xu)({
            activity: t,
            compacting: n,
            saving: l,
            restoring: r,
            remixing: s,
            recalling: o,
            controlling: c,
            publishPending: d,
            publishing: f,
            publishAdds: m,
        }),
        w = es.intl.string(y),
        k = y === dM.kx["0"],
        [A, C] = i.useState(h ?? w),
        S = (0, nD.j)();
    (l || (0, dM.E4)(w, A) || (!S && !k)) && A !== w && C(w);
    let I = i.useRef(w);
    (i.useEffect(() => {
        I.current = w;
    }, [w]),
        i.useEffect(() => {
            g?.(A);
        }, [A, g]));
    let N = i.useRef(null),
        E = i.useRef(A);
    i.useEffect(() => {
        E.current = A;
    }, [A]);
    let _ = i.useRef(k),
        M = i.useRef(0);
    (i.useEffect(() => {
        ((_.current = k), !k && (0, dM.E8)(E.current) && C(I.current));
    }, [k]),
        i.useEffect(() => {
            if (!S) return;
            let e = 0,
                t = 0;
            function n() {
                _.current
                    ? ((M.current = (0, dM.E8)(E.current) ? M.current + 1 : 0), C((0, dM.Ov)(M.current)))
                    : I.current !== E.current
                      ? C(I.current)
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
        }, [S]));
    let R = null != t && "" !== t.text,
        P = t?.session ?? null,
        T = R && null != P && b === P,
        L = i.useCallback(() => {
            R && null != P && j((e) => (e === P ? null : P));
        }, [R, P]),
        $ = i.useCallback(() => j(null), []);
    return (0, a.jsx)(to.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: T,
        onRequestClose: $,
        renderPopout: () => (0, a.jsx)(dT, { id: v, activity: t }),
        children: () =>
            (0, a.jsxs)(em.D, {
                innerRef: x,
                className: u()(dL.hF, R && dL.Xd),
                "aria-label": es.intl.string(
                    r
                        ? ei.default.qqlUiW
                        : y === ei.default.j8tmjK
                          ? ei.default.j8tmjK
                          : k
                            ? dM.kx["0"]
                            : ei.default["Uuj/gh"],
                ),
                "aria-expanded": T,
                "aria-describedby": T ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": es.intl.string(y),
                onClick: L,
                children: [
                    (0, a.jsx)("span", {
                        className: dL.bl,
                        children: (0, a.jsx)(dR.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, a.jsx)("span", {
                        className: dL.xu,
                        "aria-hidden": !!c || !!k || void 0,
                        children: S
                            ? (0, a.jsx)(uG.o, {
                                  ref: N,
                                  text: A,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dL.yE,
                              })
                            : (0, a.jsx)(p.E, {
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
let dD = { second: 1e3, minute: 6e4 };
function dq(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = i.useState(() => Date.now());
    return (
        i.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dD[t];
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
var dO = n(719374);
function dF(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dq(t);
    return (0, a.jsx)(p.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dO.$,
        "data-conjure-turn-timer": !0,
        children: (0, nB.C7)(l),
    });
}
function dG(e) {
    let { startedAt: t } = e,
        n = dq(t, "minute");
    return (0, a.jsx)(lp.A, { role: "timer", children: (0, nB.Us)(n) });
}
var dU = n(885574),
    dB = n(242779),
    dz = n(436804);
function dK(e) {
    return e.toLocaleString();
}
function dW(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, a.jsxs)("div", {
        className: dz.Q$,
        children: [
            (0, a.jsxs)("div", {
                className: dz.mf,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, a.jsxs)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dK((0, dB.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, a.jsxs)(p.E, {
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
        i = (0, dB.wV)(t.orchestrator, t.codegen),
        s = (0, dB.wV)(i, n);
    return (0, a.jsxs)("div", {
        className: dz.si,
        role: "dialog",
        "aria-label": es.intl.string(ei.default.p5EGzq),
        children: [
            (0, a.jsx)("div", {
                className: dz.Q$,
                children: (0, a.jsxs)("div", {
                    className: dz.mf,
                    children: [
                        (0, a.jsx)(p.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: es.intl.formatToPlainString(ei.default.gMuw5d, {
                                mp: dK((0, dB.a7)(t.cost_usd)),
                            }),
                        }),
                        (0, a.jsxs)(p.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, a.jsx)(dW, { label: es.intl.string(ei.default["9Sj3SX"]), usage: i }),
            (0, a.jsx)(dW, { label: es.intl.string(ei.default.ANCEo3), usage: n }),
            (0, a.jsx)(dW, { label: es.intl.string(ei.default.ugL6D4), usage: l, cached: !1 }),
            (0, a.jsx)(dW, { label: es.intl.string(ei.default.DHr5On), usage: r, cached: !1 }),
            (0, a.jsxs)("div", {
                className: dz.mf,
                children: [
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: es.intl.string(ei.default["8OUg09"]),
                    }),
                    (0, a.jsx)(p.E, {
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
        n = i.useRef(null);
    return (0, a.jsx)(to.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(dH, { project: t }),
        children: (e) =>
            (0, a.jsx)(em.D, {
                innerRef: n,
                className: dz.Y$,
                "aria-label": es.intl.string(ei.default.Z96gxQ),
                ...e,
                children: (0, a.jsx)(dU.CircleInformationIcon, {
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
        l = (0, o.bG)([b.default], () => b.default.getCurrentUser()?.id),
        r = (0, o.bG)([ad.A], () => !ad.A.isSaving(t), [t]),
        i = es.intl.string(ei.default.hzgPbZ);
    return (0, a.jsxs)("div", {
        className: dX.nd,
        role: "dialog",
        "aria-label": i,
        "data-testid": "conjure-queued-card",
        children: [
            (0, a.jsxs)("div", {
                className: dX.wx,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-md/semibold", color: "text-default", children: i }),
                    (0, a.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, a.jsx)(nP.Ch, {
                className: dX.XG,
                children: (0, a.jsx)("ul", {
                    className: dX.p_,
                    children: n.map((e) =>
                        (0, a.jsx)(dZ, { content: e.content, steerable: r, onAction: a$(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function dZ(e) {
    let { content: t, steerable: n, onAction: l } = e,
        r = i.useId(),
        s = i.useRef(null),
        [u, o] = i.useState(!1),
        [c, d] = i.useState(!1);
    i.useLayoutEffect(() => {
        let e = s.current;
        null == e || u || d(e.scrollHeight > e.clientHeight);
    }, [t, u]);
    let f =
        null == l
            ? null
            : (0, a.jsxs)("div", {
                  className: dX.o1,
                  children: [
                      n
                          ? (0, a.jsx)(l7.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: es.intl.string(ei.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, a.jsx)(l7.Q, {
                          variant: "secondary",
                          textVariant: "body-xs/medium",
                          text: es.intl.string(ei.default.urZwpN),
                          "aria-describedby": r,
                          onClick: () => l("cancel"),
                      }),
                  ],
              });
    return "" === t
        ? (0, a.jsxs)("li", {
              className: dX.AS,
              children: [
                  (0, a.jsx)(p.E, {
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: es.intl.string(ei.default["07XimM"]),
                  }),
                  f,
              ],
          })
        : (0, a.jsxs)("li", {
              className: dX.AS,
              children: [
                  (0, a.jsx)(p.E, {
                      id: r,
                      ref: s,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: u ? void 0 : 3,
                      className: dX.Qs,
                      children: t,
                  }),
                  c
                      ? (0, a.jsx)(l7.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: es.intl.string(u ? ei.default.nEMoeN : ei.default["W+la29"]),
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
        r = i.useRef(null),
        s = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : es.intl.string(ei.default["07XimM"]);
        })(n);
    return (0, a.jsx)(to.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(dY, { projectId: t, queued: n }),
        children: (e) =>
            (0, a.jsxs)(em.D, {
                innerRef: r,
                className: l,
                "aria-haspopup": "dialog",
                "data-testid": "conjure-queued-pill",
                ...e,
                children: [
                    (0, a.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: es.intl.formatToPlainString(ei.default.REnNUn, { count: n.length }),
                    }),
                    null == s || "" === s
                        ? null
                        : (0, a.jsx)(p.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-default",
                              lineClamp: 1,
                              className: dQ.V,
                              children: s,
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
            remixStartedAt: s,
            recalling: c = !1,
            thinkingActivity: d,
            compacting: f,
            saving: m,
            projectUsage: h,
            connState: g,
            queued: x,
        } = e,
        v = (0, eM.Zv)(t),
        b = (0, o.bG)([t$.A], () => t$.A.getPublishStatus(t)?.publishing === !0, [t]),
        j = (0, o.bG)([t$.A], () => (0, tG.fc)(t$.A.getPublishStatus(t), t$.A.getPublishAdds(t)), [t]),
        [y, w] = i.useState(null),
        k = i.useCallback(
            (e) =>
                w(
                    (0, dM.E8)(e) || e === es.intl.string(ei.default.mKK6wB) || e === es.intl.string(ei.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        A = null == h ? null : (0, dM.uc)(h),
        C = null != s,
        S = s ?? (n ? l : void 0),
        I = n || r || C || !0 === m;
    return (0, a.jsxs)("div", {
        className: d0.jf,
        children: [
            (0, a.jsxs)("div", {
                className: d0.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    I || c || v || b
                        ? (0, a.jsx)(d$, {
                              activity: d,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: C,
                              recalling: c,
                              controlling: v,
                              publishPending: b && I,
                              publishing: b,
                              publishAdds: j,
                              spoken: y,
                              onSpokenChange: k,
                          })
                        : null,
                    null != S ? (0, a.jsx)(dF, { startedAt: S }) : null,
                ],
            }),
            null != S ? (0, a.jsx)(dG, { startedAt: S }) : null,
            0 === x.length ? null : (0, a.jsx)(dJ, { projectId: t, queued: x, className: u()(d0.BP, d0.A1) }),
            null == h || null == A
                ? null
                : (0, a.jsxs)("span", {
                      className: d0.BP,
                      children: [
                          (0, a.jsx)(p.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": A.aria,
                              children: A.text,
                          }),
                          (0, a.jsx)(dV, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, a.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": es.intl.formatToPlainString(ei.default["tCo+ZM"], { status: (0, dM.Db)(g) }),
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
            projectId: s,
            restoreState: u,
            onRestoreVersion: d,
            onImportProject: f,
            escapeScopeRef: m,
            visible: h = !0,
        } = e,
        p = (0, o.bG)([ad.A], () => ad.A.getMessages(s), [s]),
        g = (0, o.bG)([eS.Ay], () => eS.Ay.getConnState(s), [s]),
        x = (0, o.bG)([ad.A], () => ad.A.getProjectUsage(s), [s]),
        v = (0, o.bG)([ad.A], () => ad.A.getThinkingActivity(s), [s]),
        b = (0, o.bG)([ad.A], () => ad.A.isCompacting(s), [s]),
        j = (0, o.bG)([ad.A], () => ad.A.isSaving(s), [s]),
        y = (0, o.bG)([rZ.A], () => rZ.A.getModelSettings(s), [s]),
        w = i.useRef(null),
        k = i.useRef(null),
        A = i.useRef(null),
        C = i.useRef(null),
        {
            stickToBottomRef: S,
            pinned: I,
            atBottom: N,
            unpin: E,
            pinToBottom: _,
            scrollToBottom: M,
            releasePinHold: R,
            showsLatest: P,
            showsLatestRef: T,
            handleShowsLatestChange: L,
            updatePin: $,
        } = (function (e) {
            let t = i.useRef(!0),
                [n, l] = i.useState(!0),
                [r, a] = i.useState(!0),
                s = i.useRef(!1),
                u = i.useRef(!1),
                o = i.useRef(0),
                c = i.useCallback(() => {
                    ((u.current = !1), (s.current = !0), (t.current = !1), l(!1));
                }, []),
                d = i.useCallback(() => {
                    ((s.current = !1), (t.current = !0), a(!0), l(!0));
                }, []),
                f = i.useCallback(() => {
                    ((s.current = !1), (u.current = !1));
                }, []),
                m = i.useCallback(() => {
                    let t = e.current;
                    if (null == t) return;
                    ((u.current = !0), t.scrollToBottom());
                    let n = t.getScrollerNode();
                    null != n && (o.current = n.scrollTop);
                }, [e]),
                [h, p] = i.useState(!0),
                g = i.useRef(!0),
                x = i.useCallback((e) => {
                    ((g.current = e), p(e));
                }, []);
            i.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of dN) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dN) t.removeEventListener(e, f);
                    };
                }
            }, [e, f]);
            let v = i.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getScrollerNode(),
                    i = r?.scrollTop ?? 0,
                    c = i < o.current;
                o.current = i;
                let d = n.getDistanceFromBottom();
                if (u.current) {
                    if (!c && t.current && g.current) return;
                    u.current = !1;
                }
                let f = !s.current && d < 32 && g.current;
                t.current = f;
                let m = d > 1 || !g.current;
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
                showsLatestRef: g,
                handleShowsLatestChange: x,
                updatePin: v,
            };
        })(k),
        D = i.useCallback(() => {
            (_(), A.current?.showLatest(M));
        }, [_, M]),
        q = i.useCallback(() => {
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
            (R(), T.current ? e() : A.current?.showLatest(e));
        }, [R, T]),
        O = i.useCallback(() => {
            ($(), A.current?.handleScroll());
            let e = C.current;
            null != e && (e.position = S.current ? null : (A.current?.snapshot() ?? null));
        }, [$, S]),
        F = i.useContext(eF.A) === s;
    i.useLayoutEffect(() => {
        if (!F) return;
        let e = { position: eU.A.getProjectView(s).chatScroll };
        return ((C.current = e), () => (0, eG.g7)(s, { chatScroll: e.position }));
    }, [F, s]);
    let G = i.useRef(!F);
    (i.useLayoutEffect(() => {
        if (G.current || !(0, nO.i_)(p)) return;
        G.current = !0;
        let e = eU.A.getProjectView(s).chatScroll;
        null != e && A.current?.restore(e) !== !0 && null != C.current && (C.current.position = null);
    }, [p, s]),
        i.useLayoutEffect(() => {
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
                    r && (S.current ? M() : A.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [M, S]),
        i.useEffect(() => {
            (0, eS.ensureConnection)(s);
        }, [s]),
        (0, aD.E1)(s, (0, nD.j)()));
    let U = (function (e) {
            let t = (0, e5.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, o.bG)([rj.A], () => (null == n ? null : (rj.A.getGuild(n)?.name ?? null))),
                [r, a] = i.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: es.intl.format("channel" === s ? ei.default["1cm4fj"] : ei.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(s),
        B = (function (e) {
            let t = (0, o.bG)([aM.A], () => aM.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : aR.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = a_.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? es.intl.format(ei.default["bw/n4C"], { helpdeskURL: e })
                            : es.intl.format(ei.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: es.intl.formatToPlainString(ei.default.GHgG2B, { percent: l, limit: n }) };
        })(s),
        z =
            ((t = (0, o.bG)([as.A], () => as.A.getFailure(s))),
            (n = i.useCallback(() => (0, au.CM)(s), [s])),
            null == t
                ? null
                : {
                      message: es.intl.format(ei.default.Up6Ssw, { reason: t }),
                      retry: { text: es.intl.string(ei.default["ywA+ET"]), onClick: n },
                  }),
        K = (0, o.bG)([as.A], () => as.A.getSetupStartedAt(s), [s]),
        W = i.useCallback(
            (e, t) => {
                (D(), (0, eS.dv)(s, e, t));
            },
            [D, s],
        ),
        H = i.useCallback(
            (e, t, n) => {
                (null != n && D(), (n ?? W)(e, t));
            },
            [D, W],
        ),
        V = i.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lE)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eS.re)(e, l.nonce),
                        (function (e) {
                            let t = lE.get(e);
                            (lE.delete(e), lM(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(s) ||
                ad.A.isThinking(s)) &&
                (0, eS.fu)(s);
        }, [s]),
        X = i.useCallback(
            (e) => {
                (D(), (0, lP.RQ)(s, e.implementation_prompt));
            },
            [D, s],
        ),
        Y = i.useCallback(
            (e) => {
                (D(), (0, lP.RQ)(s, e));
            },
            [D, s],
        ),
        [Z, Q] = (function (e) {
            let [t, n] = i.useState(() => aO(e)),
                [l, r] = i.useState(e),
                a = l !== e,
                s = a ? aO(e) : t;
            return (a && (r(e), n(s)), [s, n]);
        })(s),
        J = i.useCallback(() => W(es.intl.string(ei.default["t5CN3+"])), [W]),
        ee = i.useCallback(
            (e, t, n) => {
                (D(), (0, lP.RQ)(s, e, { clarificationAnswers: t, attachments: n }));
            },
            [D, s],
        ),
        et = i.useCallback((e) => (0, rQ.X)(s, e), [s]),
        en = i.useCallback((e) => (0, tZ.vX)(s, e), [s]),
        el = i.useCallback((e) => (0, t0.gn)(s, "chat", Array.from(e), en), [s, en]),
        er = u?.status === "restoring",
        ea = "open" === g && !er,
        eu = p[p.length - 1],
        eo = eu?.render_id ?? null,
        ec = null != eu && "assistant" === eu.role && null != eu.proposal,
        ed = eu?.role === "assistant" ? (eu.proposal ?? null) : null,
        em = null != ed ? eu.id : null,
        eh = i.useMemo(() => r9(p), [p]),
        ep = i.useRef(!1),
        eg = i.useRef(null),
        ex = i.useRef(!0);
    (i.useEffect(
        () => (
            (ex.current = !0),
            () => {
                ex.current = !1;
            }
        ),
        [],
    ),
        i.useEffect(() => {
            eg.current = null;
        }, [s]),
        i.useEffect(() => {
            (ea && null != eh) || (eg.current = null);
        }, [ea, eh]));
    let ev = i.useRef({
        canSend: ea,
        pendingProposalMessageId: em,
        pendingPlanId: eh,
        lastMessageKey: eo,
        projectId: s,
    });
    i.useLayoutEffect(() => {
        ev.current = { canSend: ea, pendingProposalMessageId: em, pendingPlanId: eh, lastMessageKey: eo, projectId: s };
    }, [ea, em, eh, eo, s]);
    let eb = i.useCallback(async () => {
            let e = eh ?? em,
                t = null != e && eg.current?.key === e && eg.current.lastMessageKey === eo;
            if (!ep.current && ea && !t) {
                ep.current = !0;
                try {
                    if ((D(), null != ed && !(await r6(s, ed)))) return;
                    let e = ev.current;
                    if (!ex.current || !e.canSend || e.projectId !== s || e.pendingProposalMessageId !== em) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eg.current?.key === t && eg.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eg.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lP.RQ)(s, es.intl.string(ei.default.Zc7gML)));
                } finally {
                    ep.current = !1;
                }
            }
        }, [ea, D, s, ed, em, eh, eo]),
        [ej, ey] = i.useState(null),
        ew = i.useMemo(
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
                                    !(0, nO.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nO.BL)(t) ||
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
                })(p),
            [p],
        ),
        ek = null != ew && ew.id !== ej ? ew : null,
        eA = i.useCallback(() => {
            null != ek && ey(ek.id);
        }, [ek]),
        [eC, eI] = i.useState(null),
        eN = (function (e) {
            let [t, n] = i.useState(null),
                l = i.useRef(null),
                r = i.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                a = t?.projectId === e ? t : null,
                s = i.useCallback(
                    (t, n) =>
                        r({
                            projectId: e,
                            request: {
                                id: `manual:${e}:${Date.now()}`,
                                summary: es.intl.string(ei.default["o2++BO"]),
                                prompt: t.trim().slice(0, 4e3),
                            },
                            clearComposer: n,
                        }),
                    [e, r],
                ),
                u = i.useCallback(() => r(null), [r]),
                o = i.useCallback(
                    (e) => {
                        let t = l.current;
                        t?.request.id === e && (t.clearComposer(), r(null));
                    },
                    [r],
                );
            return { request: a?.request ?? null, open: s, close: u, sent: o };
        })(s),
        eE = eu?.appBuildRequest != null && (0, nO.BL)(eu) && eu.appBuildRequest.id !== eC ? eu.appBuildRequest : null,
        e_ = eN.request ?? (null == ek ? eE : null),
        eM = null == eN.request ? ek : null,
        eR = null != e_ && e_ === eN.request,
        { close: eP, sent: eT } = eN,
        eL = eN.request?.id,
        e$ = i.useCallback(() => {
            eR ? eP() : null != e_ && eI(e_.id);
        }, [e_, eR, eP]),
        eD = i.useCallback(
            (e) => {
                (null != eL && eT(eL),
                    (0, c.P0)({
                        text: es.intl.formatToPlainString(ei.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eL, eT],
        ),
        eq = (function (e, t) {
            let n = (0, o.bG)([ac.A], () => ac.A.getSettings(e), [e]),
                l = ab(),
                r = i.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aS;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let a = (function (e, t, n, l) {
                                    let r = (0, nO.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, ao.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let a = aj(e);
                                    return null == a
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: a,
                                              askId: e.id,
                                              saved: aw(e.id, t, l),
                                              superseded: ay(t).has(e.id),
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
                [a, s] = i.useState(null),
                u = r?.id,
                c = i.useCallback(() => {
                    null != u && s(u);
                }, [u]);
            return { ask: null != r && r.id !== a ? r : null, dismiss: c };
        })(s, p),
        [eO, eB] = i.useState(null),
        ez = eM?.id ?? e_?.id,
        eK = null != ek || null != e_;
    i.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = eO?.firstElementChild;
        if (null == eO || null == e || !(0, tV.vq)(t, HTMLElement) || null == ez) return;
        function n() {
            S.current && M();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eO.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eO, ez, k, M, S]);
    let eW = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, o.bG)([ad.A], () => ad.A.hasLoadedHistory(s), [s]),
            historyUnavailable: (0, o.bG)([ad.A], () => ad.A.isHistoryUnavailable(s), [s]),
            connState: g,
        }),
        eH = !(0, nO.i_)(p),
        eV = "loading" === eW && eH,
        eX = i.useMemo(() => {
            for (let e = p.length - 1; e >= 0; e--) {
                let t = p[e];
                if ("assistant" === t.role && !(0, nO.BL)(t)) return t;
            }
        }, [p]),
        eY = null != eX,
        eZ = (0, ae.XY)(s, h, eY, Z),
        eQ =
            ((l = (0, o.bG)([ad.A], () => ad.A.getMessages(s), [s])),
            (r = (0, o.bG)([ad.A], () => ad.A.getQueuedMessages(s), [s])),
            i.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(l, r),
                [l, r],
            )),
        eJ = null != eX ? (0, aP.S)(eX) : void 0,
        e0 = ec && ea ? eb : void 0,
        e1 = i.useCallback(() => {
            let e = ev.current;
            ex.current &&
                e.canSend &&
                e.projectId === s &&
                null != e.pendingPlanId &&
                (eg.current?.key !== e.pendingPlanId || eg.current.lastMessageKey !== e.lastMessageKey) &&
                ((eg.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                D(),
                (0, lP.RQ)(s, es.intl.string(ei.default.EMgIuY)));
        }, [D, s]),
        [e2, e3] = i.useState(null),
        [e4, e7] = i.useState(eY);
    (e4 !== eY && (e7(eY), eY || e3(null)),
        i.useEffect(() => {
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
        }, [eY, eX?.steps, P]));
    let e8 = P ? e2 : "bottom",
        e6 = i.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), (0, nq.w)(e) ?? es.intl.string(ei.default.t8skVB)) : "";
        }, [eX]),
        e9 = i.useMemo(() => (null != eX ? ((0, nq.lt)(eX.steps) ?? eX.todos) : void 0), [eX]),
        te = eX?.provisionalTodo,
        tt = null != eX && nF(eX),
        tn = i.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), aQ((0, nq.Jf)(e, !0).tasks)) : void 0;
        }, [eX]);
    return (0, a.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: d3.TE,
        children: [
            ea
                ? (0, a.jsx)(n$.A, {
                      title: es.intl.string(ei.default.gy7byi),
                      description: es.intl.string(ei.default["dkv/WO"]),
                      icons: d2.ir,
                      onDrop: el,
                  })
                : null,
            (0, a.jsx)(lN, {
                onJumpToActivity: q,
                line: e6,
                placement: eY && "top" === e8 ? "top" : null,
                todos: e9,
                todosLive: tt,
                provisionalTodo: te,
                agents: tn,
            }),
            (0, a.jsxs)("div", {
                className: d3.JX,
                children: [
                    (0, a.jsx)(nP.Ch, {
                        ref: k,
                        onScroll: O,
                        scrollbarGutter: eV ? "both-edges" : "stable",
                        className: N ? d3.N$ : `${d3.N$} ${d3.hB}`,
                        children: (0, a.jsx)(aT.Fu.Provider, {
                            value: s,
                            children: (0, a.jsx)(d_, {
                                projectId: s,
                                messages: p,
                                emptyState: eW,
                                liveClarificationId: eM?.id,
                                onPickIdea: ea ? X : void 0,
                                onAskForIdeas: ea ? J : void 0,
                                draftHasText: Z,
                                onApprovePlan: ea ? e1 : void 0,
                                onRestoreVersion: er || eY ? void 0 : d,
                                onCardReply: ea ? Y : void 0,
                                scrollerRef: k,
                                stickToBottomRef: S,
                                pinned: I,
                                onUnpin: E,
                                onPinToBottom: _,
                                onScrollToBottom: M,
                                handleRef: A,
                                onShowsLatestChange: L,
                            }),
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: d3.NJ,
                        children: (0, a.jsx)(d1, {
                            projectId: s,
                            thinking: eY,
                            turnStartedAt: eJ,
                            restoring: er,
                            remixStartedAt: K,
                            recalling: eV,
                            thinkingActivity: v,
                            compacting: b,
                            saving: j,
                            projectUsage: x,
                            connState: g,
                            queued: eQ,
                        }),
                    }),
                    null == eM
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eB,
                              className: d3.B5,
                              children: (0, a.jsx)(
                                  rY,
                                  { projectId: s, clarification: eM, onSubmit: ea ? ee : void 0, onDismiss: eA },
                                  eM.id,
                              ),
                          }),
                    null == e_
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eB,
                              className: d3.B5,
                              children: (0, a.jsx)(
                                  lG,
                                  { projectId: s, request: e_, canSend: ea, onDismiss: e$, onSent: eR ? eD : void 0 },
                                  e_.id,
                              ),
                          }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: d3.Jx,
                children: [
                    (0, a.jsx)(lN, {
                        onJumpToActivity: q,
                        line: e6,
                        placement: eY && "bottom" === e8 ? "bottom" : null,
                        todos: e9,
                        todosLive: tt,
                        provisionalTodo: te,
                        agents: tn,
                    }),
                    null == eZ ? null : (0, a.jsx)(ai, { pending: eZ }, eZ.publishTurnId),
                    null == z
                        ? null
                        : (0, a.jsx)("div", {
                              className: d3.qB,
                              children: (0, a.jsx)(nT.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: z.message,
                                  action: z.retry,
                              }),
                          }),
                    null == U
                        ? null
                        : (0, a.jsxs)("div", {
                              className: d3.Db,
                              children: [
                                  (0, a.jsx)(nT.w, { type: "warning", role: "status", message: U.message }),
                                  (0, a.jsx)("div", {
                                      className: d3.jU,
                                      children: (0, a.jsx)(ef.m, {
                                          text: es.intl.string(es.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, a.jsx)(tc.K, {
                                              "aria-label": es.intl.string(es.t.WAI6xu),
                                              icon: nL.XSmallIcon,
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
                        : (0, a.jsx)("div", {
                              className: d3.qB,
                              children: (0, a.jsx)(nT.w, {
                                  type: B.blocked ? "critical" : "warning",
                                  role: B.blocked ? "alert" : "status",
                                  message: B.message,
                              }),
                          }),
                    null == eq.ask ? null : (0, a.jsx)(aE, { projectId: s, ask: eq.ask, onDismiss: eq.dismiss }),
                    (0, a.jsx)(oN, {
                        projectId: s,
                        escapeScopeRef: m,
                        canSend: ea,
                        running: eY,
                        restoring: er,
                        onSend: H,
                        onInterrupt: ea ? V : void 0,
                        onUploadFile: en,
                        onImport: f,
                        onSendToOtherProjects: eK ? void 0 : eN.open,
                        onApprove: e0,
                        questionOpen: eK,
                        secretPending: eq.ask?.form.kind === "keys",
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
        l = (0, o.bG)(
            [e2.Ay],
            () => {
                let e = e2.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e2.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = i.useRef(null);
    if (null == l) return null;
    let s = es.intl.string(ei.default["08CnFY"]);
    return (0, a.jsx)(to.Q, {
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
            return (0, a.jsx)(tK.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: d4.UserPlusIcon,
                "aria-label": s,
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
    return es.intl.string("preview" === e ? ei.default["2yLYlG"] : ei.default.eiAi57);
}
let fa = ["all", "preview", "stable", "web"];
function fi(e) {
    switch (e.reason) {
        case "local":
            return es.intl.string(ei.default.mUeKML);
        case "unconfigured":
            return es.intl.string(ei.default.bGefb5);
        case "unauthorized":
            return es.intl.string(ei.default.KLx6Bb);
        default:
            return null != e.detail
                ? es.intl.formatToPlainString(ei.default.t09Q6q, { detail: e.detail })
                : es.intl.string(ei.default["t+tG59"]);
    }
}
function fs(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : es.intl.formatToPlainString(ei.default["XO/bN4"], {
              p50: d9(e.memory_p50_bytes ?? 0),
              p999: d9(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fu = {
    db: () => ei.default["7l+DFG"],
    db_preview: () => ei.default.FAuffi,
    runtime: () => ei.default["Gkl+ab"],
    runtime_preview: () => ei.default.ynpJzv,
    bot: () => ei.default["5/i0cj"],
    bot_preview: () => ei.default.m2jsnw,
};
var fo = n(911608),
    fc = n(177427),
    fd = n(400154);
function ff(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: fd.Mf, children: t });
}
function fm(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)("div", {
        className: fc.KE,
        children: [
            (0, a.jsx)("div", {
                className: fc.IQ,
                children:
                    "loading" === n
                        ? (0, a.jsx)(lh.y, { type: lh.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, a.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: es.intl.string(ei.default.ZVByPX),
                            })
                          : null != t
                            ? (0, a.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: es.intl.formatToPlainString(ei.default.INVO50, { time: fn(t) }),
                              })
                            : null,
            }),
            (0, a.jsx)(g.$, { variant: "secondary", size: "sm", text: es.intl.string(ei.default.oKEgiu), onClick: l }),
        ],
    });
}
function fh(e) {
    let { children: t } = e;
    return (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function fp(e) {
    let { title: t, children: n } = e;
    return (0, a.jsxs)("section", {
        className: fc.uW,
        "aria-label": t,
        children: [
            (0, a.jsx)(p.E, { variant: "body-xs/semibold", color: "text-muted", className: fc.Gf, children: t }),
            n,
        ],
    });
}
function fg(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: s } = e;
    return (0, a.jsxs)("div", {
        className: fc.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fc.x7,
                children: [
                    (0, a.jsxs)("span", {
                        className: fc.kS,
                        children: [i, (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, a.jsxs)("span", {
                        className: fc.kS,
                        children: [
                            s,
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, a.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function fx(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = i >= 0.9;
    return (0, a.jsxs)("div", {
        className: fc.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fc.x7,
                children: [
                    (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, a.jsx)(fo.z, {
                value: 100 * i,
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
        return (0, a.jsx)(fg, {
            label: es.intl.string(ei.default.SXP7pD),
            value: es.intl.string(ei.default.E5hKVi),
            hint: fi(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, a.jsx)(fg, {
            label: es.intl.string(ei.default.SXP7pD),
            value: "\u2014",
            hint: es.intl.string(ei.default.AGvoMJ),
        });
    let l = fs(n);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fg, { label: es.intl.string(ei.default["H/X+FI"]), value: fe(n.cpu_ms) }),
            null != l ? (0, a.jsx)(fg, { label: es.intl.string(ei.default.lmFmMO), value: l }) : null,
        ],
    });
}
function fb(e) {
    let { analytics: t } = e,
        n = es.intl.string(ei.default.LoZwWn);
    if ("ok" !== t.status) return (0, a.jsx)(fp, { title: n, children: (0, a.jsx)(fh, { children: fi(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fu[t] : null) ? es.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, a.jsx)(fp, {
        title: n,
        children:
            0 === l.length
                ? (0, a.jsx)(fh, { children: es.intl.string(ei.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, a.jsx)(
                          fg,
                          {
                              label: n,
                              value: es.intl.formatToPlainString(ei.default["w/2voO"], { cpu: fe(t.cpu_ms) }),
                              hint: fs(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function fj(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, a.jsx)(i.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, a.jsx)(i.Fragment, { children: r("stable", l) }, "stable")),
        (0, a.jsx)(fp, {
            title: t,
            children: s.length > 0 ? s : (0, a.jsx)(fh, { children: es.intl.string(ei.default.umcjif) }),
        })
    );
}
function fy(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(fg, {
                      label: es.intl.formatToPlainString(ei.default["01ZMS4"], { env: fr(n) }),
                      value: ((t = l.connected), es.intl.string(t ? ei.default.Wv025I : ei.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, a.jsx)(fg, {
                      label: es.intl.string(ei.default["z1dh+F"]),
                      value: ft(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fn(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, a.jsx)(fg, { label: es.intl.string(ei.default.Iz5GnJ), value: ft(l.guild_count) }),
                  (0, a.jsx)(fg, {
                      label: es.intl.string(ei.default["7UqtNv"]),
                      value: ft(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? es.intl.formatToPlainString(ei.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fn(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default["x3+JXJ"]),
                            value: ft(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, a.jsx)(fg, { label: fr(n), value: es.intl.string(ei.default.lTHQss) });
}
function fw(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, a.jsx)(fg, {
        label: fr(t),
        value: es.intl.formatToPlainString(ei.default["Xq+wHT"], {
            requests: ft(n.requests),
            failures: ft(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? es.intl.formatToPlainString(ei.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fn(n.last_failure.at),
                  })
                : es.intl.formatToPlainString(ei.default["7KlGT6"], { time: fn(n.since) }),
    });
}
function fk(e) {
    let { env: t, runtime: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fg, {
                label: es.intl.formatToPlainString(ei.default["92gVTm"], { env: fr(t) }),
                value: ft(n.connections),
            }),
            n.schedules.map((e) =>
                (0, a.jsx)(
                    fg,
                    {
                        label: es.intl.formatToPlainString(ei.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? es.intl.formatToPlainString(ei.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? es.intl.formatToPlainString(ei.default.wxAWNv, { time: fn(e.next_run_at) })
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
    return (0, a.jsx)(fg, {
        label: fr(t),
        value: es.intl.formatToPlainString(ei.default.suAOj9, { calls: ft(n.calls), errors: ft(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fC(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, a.jsx)(fp, {
            title: t,
            children: (0, a.jsx)(fh, { children: es.intl.string(ei.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, a.jsxs)(fp, {
        title: t,
        children: [
            (0, a.jsx)(fg, {
                label: es.intl.string(ei.default.xtD4Zp),
                value: ft(n.requests),
                hint: es.intl.formatToPlainString(ei.default["7KlGT6"], { time: fn(n.since) }),
            }),
            (0, a.jsx)(fg, { label: es.intl.string(ei.default.gfRhR3), value: ft(n.errors), critical: n.errors > 0 }),
            r
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fx, {
                              label: es.intl.string(ei.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fe,
                          }),
                          (0, a.jsx)(fg, {
                              label: es.intl.string(ei.default.mSKImM),
                              value: fe(n.cpu_ms_total / n.requests),
                              hint: es.intl.formatToPlainString(ei.default.JqMU05, {
                                  total: fe(n.cpu_ms_total),
                                  wall: fe(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, a.jsx)(fg, {
                      label: es.intl.string(ei.default.LEJ5r3),
                      value: es.intl.string(ei.default["2Ekb2b"]),
                      hint: es.intl.string(ei.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, a.jsx)(fg, { label: es.intl.string(ei.default.xvmL1D), value: fe(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, a.jsx)(fg, {
                      label: es.intl.string(ei.default["4sQYwH"]),
                      value: ft(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, a.jsx)(fg, {
                label: es.intl.string(ei.default.bQenOy),
                value: ft(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: es.intl.formatToPlainString(ei.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, a.jsx)(fg, { label: es.intl.string(ei.default.xgpn4Y), value: fl(n.build) }) : null,
        ],
    });
}
function fS(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: es.intl.string(ei.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fr("preview"), metrics: l },
                  { key: "stable", label: fr("stable"), metrics: n },
              ];
    return (0, a.jsx)(fp, {
        title: es.intl.string(ei.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, a.jsx)(fg, { label: n, value: "\u2014" }, t)
                : (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)(fg, {
                                  label: es.intl.formatToPlainString(ei.default.u7kJJ4, { env: n }),
                                  value: d9(l.r2_bytes),
                                  hint: es.intl.formatToPlainString(
                                      l.r2_truncated ? ei.default.lH0oQw : ei.default.m9h02S,
                                      { count: ft(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, a.jsx)(fx, {
                                        label: es.intl.formatToPlainString(ei.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: s.db_bytes,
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
    return (0, a.jsxs)(ff, {
        children: [
            (0, a.jsx)(fm, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fC, {
                              title: es.intl.string(ei.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fC, {
                              title: es.intl.string(ei.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fS, { status: t }),
                          null != t.bot
                              ? (0, a.jsx)(fj, {
                                    title: es.intl.string(ei.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fy, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, a.jsx)(fj, {
                                    title: es.intl.string(ei.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fw, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, a.jsx)(fj, {
                                    title: es.intl.string(ei.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fk, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, a.jsx)(fj, {
                                    title: es.intl.string(ei.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fA, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, a.jsx)(fb, { analytics: t.analytics }) : null,
                          (0, a.jsxs)(fp, {
                              title: es.intl.string(ei.default.fQMpFp),
                              children: [
                                  (0, a.jsx)(fg, {
                                      label: fr("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fl(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, a.jsx)(fg, {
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
    fR = n(667931);
function fP(e, t) {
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
    f$ = n(747653),
    fD = n(880449);
function fq(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var fO = n(296032),
    fF = n(872892);
let fG = { running: fF.Vf, ok: fF.mo, error: fF.Sr };
function fU(e) {
    let { status: t } = e;
    return (0, a.jsx)("span", { className: `${fF.Om} ${fG[t]}`, role: "img", "aria-label": fM.Pv[t] });
}
function fB(e, t) {
    (0, eL.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, a.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fz(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, a.jsxs)(em.D, {
        className: fF.nM,
        onClick: n,
        children: [
            (0, a.jsxs)("div", {
                className: fF.sU,
                children: [
                    (0, a.jsx)(fU, { status: (0, fR.lQ)(t) }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: fF._k,
                        children: t.name,
                    }),
                    (0, a.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, fM.LK)(t),
                    }),
                ],
            }),
            (0, a.jsx)(p.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, fM.Tl)(t),
            }),
            null == l
                ? null
                : (0, a.jsx)(p.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fK(e) {
    let { projectId: t, traces: n } = e,
        l = i.useRef(null),
        r = i.useCallback(() => {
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
    return (0, a.jsx)(to.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(ts.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tu.rX, {
                    children: (0, a.jsx)(tu.Dr, {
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
            return (0, a.jsx)(tc.K, {
                ...e,
                buttonRef: l,
                icon: sd.MoreHorizontalIcon,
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
        s,
        u,
        c,
        d,
        f,
        { projectId: m } = e,
        [h, g] = i.useState(""),
        x =
            ((t = (0, o.yK)([du.A], () => du.A.getTimingTraces(m), [m])),
            (l = (0, o.yK)(
                [e2.Ay],
                () => {
                    let e = e2.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, o.bG)([f$.A], () => f$.A.getRecords())),
            (s = i.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, fD.x)(e) })),
                [l, r],
            )),
            (u = i.useMemo(() => fP(t, h), [t, h])),
            (c = i.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        fP(
                            s.map((e) => e.trace),
                            h,
                        ),
                    )),
                    s.filter((t) => e.has(t.trace))
                );
            }, [s, h])),
            (d = i.useMemo(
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
                            for (; i < r.length && r[i].trace.started_at > e.started_at;) (a.push(fq(r[i])), (i += 1));
                            a.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(i)) a.push(fq(e));
                        return a;
                    })(u, c),
                [u, c],
            )),
            (f = i.useMemo(() => (0, fL.J)(fT.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return x.isEmpty
        ? (0, a.jsxs)("div", {
              className: fF.Ie,
              children: [
                  (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, a.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: fF.nd,
              children: [
                  (0, a.jsxs)("div", {
                      className: fF.Ko,
                      children: [
                          (0, a.jsx)("div", {
                              className: fF.fH,
                              children: (0, a.jsx)(fE.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, a.jsx)(fK, { projectId: m, traces: x.workerTraces }),
                      ],
                  }),
                  (0, a.jsxs)(nP.Ch, {
                      className: fF.XG,
                      children: [
                          (0, a.jsx)(fO.A, { stats: x.workerStats }),
                          0 === x.entries.length
                              ? (0, a.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, a.jsx)("ul", {
                                    className: fF.p_,
                                    "aria-label": "Traces",
                                    children: x.entries.map((e) =>
                                        (0, a.jsx)(
                                            "li",
                                            {
                                                children: (0, a.jsx)(fz, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eL.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, a.jsx)(e, { ...t, launchId: l });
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
        edit: l4.PencilIcon,
        remote: fV.CloudIcon,
        commits: fX.ListNumberedIcon,
        calendar: fY.CalendarIcon,
        save: fZ.SaveIcon,
        objects: uj.ServerIcon,
        download: fQ.CloudDownloadIcon,
        size: fJ.SpeedometerIcon,
        file: f0.FileIcon,
    },
    mi = {
        ok: [u_.CircleCheckIcon, nl.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [nX.WarningIcon, nl.A.colors.ICON_FEEDBACK_WARNING],
        error: [uH.CircleXIcon, nl.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [f1.ArrowSmallUpIcon, nl.A.colors.ICON_MUTED],
        behind: [f2.ArrowSmallDownIcon, nl.A.colors.ICON_MUTED],
    };
function ms(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, o.bG)([du.A], () => du.A.getGitInfoState(t), [t]),
            load: i.useCallback(() => (0, fN.DK)(t), [t]),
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
    return (0, a.jsxs)(fp, {
        title: "Git",
        children: [
            (0, a.jsx)("div", {
                className: fd.Lj,
                children:
                    "" !== l.line &&
                    (0, a.jsx)(p.E, {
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
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        s = ma[r],
                        [u, o] = null != i ? mi[i] : [null, void 0];
                    return (0, a.jsx)(
                        fg,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, a.jsx)(s, { size: "xs", color: nl.A.colors.ICON_MUTED }),
                            state: null != u ? (0, a.jsx)(u, { size: "xs", color: o }) : void 0,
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
            setClearAlarm: s,
            confirmCopy: u,
            restart: c,
        } = (function (e) {
            let t = (0, o.bG)([du.A], () => du.A.getRestartAgentState(e), [e]),
                [n, l] = i.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                a = "restarted" === t.phase ? t.instanceSince : null,
                s = i.useRef(a);
            (i.useEffect(() => {
                null != a && a !== s.current && ((s.current = a), (0, fN.DK)(e));
            }, [e, a]),
                i.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = du.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, fN.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cv.h.dispatch({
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
            let u = i.useCallback(() => (0, fN.VW)(e, n), [e, n]);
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
        d = i.useCallback(() => {
            (0, en.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: c });
        }, [u, c]);
    return (0, a.jsxs)("div", {
        className: fd.Lj,
        children: [
            (0, a.jsxs)("div", {
                className: fd.nM,
                children: [
                    (0, a.jsx)(f3.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, a.jsx)(g.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: f5.RetryIcon,
                        text: f4,
                        loading: l,
                        disabled: l,
                        onClick: d,
                    }),
                ],
            }),
            (0, a.jsx)(p.E, {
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
    return (0, a.jsx)(fg, {
        label: e,
        value: es.intl.formatToPlainString(ei.default.yHJxuP, { count: ft((0, dB.aM)(t)) }),
        hint: `${ft(t.input_tokens)} in \xb7 ${ft(t.output_tokens)} out \xb7 ${ft(t.cache_read_input_tokens)} cache read`,
    });
}
function mc(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        c,
        d,
        f,
        m,
        { projectId: h, status: x, fetchState: v, onRefresh: b } = e,
        {
            lastTurn: j,
            lastCompaction: y,
            lastDecline: w,
            forceState: k,
            restartState: A,
            turnRunning: C,
            handleForceCompaction: S,
            handleForceCompactionOverride: I,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: R,
        } = ((t = (0, o.bG)([du.A], () => du.A.getLastTurnUsage(h), [h])),
        (n = (0, o.bG)([du.A], () => du.A.getLastCompaction(h), [h])),
        (l = (0, o.bG)([du.A], () => du.A.getLastCompactionDecline(h), [h])),
        (r = (0, o.bG)([du.A], () => du.A.getForceCompactionState(h), [h])),
        (s = (0, o.bG)([du.A], () => du.A.getSandboxRestartState(h), [h])),
        (u = (0, o.bG)([ad.A], () => ad.A.isThinking(h), [h])),
        (c = i.useCallback(() => (0, fN.Lj)(h), [h])),
        (d = i.useCallback(() => (0, fN.Lj)(h, !0), [h])),
        (f = i.useCallback(() => (0, fN.bq)(h), [h])),
        (m = x?.agent?.limits ?? null),
        {
            lastTurn: t,
            lastCompaction: n,
            lastDecline: l,
            forceState: r,
            restartState: s,
            turnRunning: u,
            handleForceCompaction: c,
            handleForceCompactionOverride: d,
            handleRestartWorkspace: f,
            lifetime: x?.agent?.lifetime ?? null,
            limits: m,
            session: x?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? m?.context_window_tokens ?? null,
        });
    return (0, a.jsxs)("div", {
        className: fd.Mf,
        children: [
            (0, a.jsx)(fm, { generatedAt: x?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, a.jsx)(fp, {
                title: es.intl.string(ei.default.JghNal),
                children:
                    null == E
                        ? (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: es.intl.string(ei.default.s0U5Fv),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(fg, {
                                      label: es.intl.string(ei.default["9nqym2"]),
                                      value: ft((0, dB.a7)(E.cost_usd)),
                                      hint: es.intl.formatToPlainString(ei.default.NCdUIh, { count: ft(E.turns) }),
                                  }),
                                  mo(es.intl.string(ei.default.xtxP0e), E.orchestrator),
                                  mo(es.intl.string(ei.default["9Sj3SX"]), E.codegen),
                                  mo(es.intl.string(ei.default.ANCEo3), (0, dB.wU)(E.compaction)),
                                  x?.agent?.outcomes != null &&
                                      Object.keys(x.agent.outcomes).length > 0 &&
                                      (0, a.jsx)(fg, {
                                          label: es.intl.string(ei.default.SQHm7C),
                                          value: Object.entries(x.agent.outcomes)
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
            (0, a.jsx)(fp, {
                title: es.intl.string(ei.default.dZHPE5),
                children:
                    null == j
                        ? (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: es.intl.string(ei.default.DfVjal),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  mo(es.intl.string(ei.default["7X3i9d"]), j.total),
                                  (0, a.jsx)(fg, {
                                      label: es.intl.string(ei.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dB.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, a.jsxs)(fp, {
                title: es.intl.string(ei.default.NbRk9a),
                children: [
                    null != y && null != R
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(fx, {
                                      label: es.intl.string(ei.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: R,
                                      formatValue: ft,
                                  }),
                                  (0, a.jsx)(fg, {
                                      label: es.intl.string(ei.default.mRbSns),
                                      value: `${ft(y.tokensBefore)} \u{2192} ${ft(y.tokensAfter)}`,
                                      hint: es.intl.formatToPlainString(ei.default.Vq3skS, {
                                          count: ft(y.retainedMessages),
                                          time: fn(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, a.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != R
                                      ? es.intl.formatToPlainString(ei.default.GMLCNv, { ceiling: ft(R) })
                                      : es.intl.string(ei.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default["4BX5KK"]),
                            value: `${ft(w.projected)} / ${ft(w.threshold)}`,
                            critical: !0,
                            hint: es.intl.formatToPlainString(ei.default["6ngCax"], { time: fn(w.observedAt) }),
                        }),
                    (0, a.jsxs)("div", {
                        className: fd.Lj,
                        children: [
                            (0, a.jsx)(g.$, {
                                variant: "secondary",
                                size: "sm",
                                text: es.intl.string(ei.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: S,
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return es.intl.string(ei.default.wox6Ev);
                                    if ("pending" === e) return es.intl.string(ei.default.OcPHQ1);
                                    let t = fn(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return es.intl.formatToPlainString(ei.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ei.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ei.default.YZb4hK
                                              : ei.default.ZoUSVK;
                                    return es.intl.formatToPlainString(n, {
                                        reason: e.reason ?? "no reason given",
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(g.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: es.intl.string(ei.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, a.jsx)(p.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: es.intl.string(ei.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, a.jsxs)("div", {
                        className: fd.Lj,
                        children: [
                            (0, a.jsx)(g.$, {
                                variant: "secondary",
                                size: "sm",
                                text: es.intl.string(ei.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || C,
                                onClick: N,
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return es.intl.string(ei.default.mlok8D);
                                    if ("pending" === e) return es.intl.string(ei.default["1ugSyK"]);
                                    let t = fn(e.observedAt);
                                    return es.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ei.default["76mfqO"] : ei.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, a.jsx)(mu, { projectId: h }),
                ],
            }),
            (0, a.jsx)(ms, { projectId: h }),
            (null != M || x?.analytics != null) &&
                (0, a.jsxs)(fp, {
                    title: es.intl.string(ei.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(fg, {
                                        label: es.intl.string(ei.default.CLXHAs),
                                        value: fn(M.instance_since),
                                        hint: es.intl.string(ei.default.UCwUEX),
                                    }),
                                    (0, a.jsx)(fg, {
                                        label: es.intl.string(ei.default["8V8e1Z"]),
                                        value: ft(M.sockets),
                                    }),
                                    (0, a.jsx)(fg, {
                                        label: es.intl.string(ei.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? es.intl.string(ei.default.Wv025I)
                                            : es.intl.string(ei.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, a.jsx)(fg, {
                                            label: es.intl.string(ei.default["3oUYnv"]),
                                            value: ft(M.queued_messages),
                                        }),
                                ],
                            }),
                        x?.analytics != null && (0, a.jsx)(fv, { analytics: x.analytics }),
                    ],
                }),
            null != _ &&
                (0, a.jsxs)(fp, {
                    title: es.intl.string(ei.default["LEIhp/"]),
                    children: [
                        (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default.IlDBN3),
                            value: ft(_.max_subagent_iterations),
                        }),
                        (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default["ZdzKR+"]),
                            value: es.intl.formatToPlainString(ei.default.yHJxuP, {
                                count: ft(_.context_window_tokens),
                            }),
                        }),
                        (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default.cIhN2W),
                            value: es.intl.formatToPlainString(ei.default.yHJxuP, {
                                count: ft(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, a.jsx)(fg, {
                            label: es.intl.string(ei.default["+fOn/q"]),
                            value: ft(_.max_user_message_chars),
                        }),
                        (0, a.jsx)(fg, { label: es.intl.string(ei.default.kIHga0), value: ft(_.max_build_attempts) }),
                        (0, a.jsx)(fg, { label: es.intl.string(ei.default.Iw03yW), value: ft(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var md = n(237528),
    mf = n(629584),
    mm = n(697361),
    mh = n(531893);
function mp(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, a.jsx)("div", {
              className: mh.ut,
              children: (0, a.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: es.intl.string(ei.default.h1SE6R),
              }),
          });
}
function mg(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, a.jsxs)("div", {
              className: mh.qf,
              children: [
                  (0, a.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: es.intl.string(ei.default.h1SE6R),
                  }),
                  (0, a.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: es.intl.string(ei.default["8SErdg"]),
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: mh.qf,
              children: [
                  (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, a.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function mx(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, a.jsx)("div", {
              className: mh.ps,
              children: (0, a.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: es.intl.string(ei.default.V7Ri8H),
              }),
          })
        : null;
}
var mv = n(109079);
let mb = i.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, s] = i.useState(!1),
        u = i.useId(),
        o = i.useMemo(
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
    return (0, a.jsxs)("div", {
        className: mv.vK,
        children: [
            (0, a.jsx)(p.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: mv.Mt,
                selectable: !0,
                children: (0, mm.R)(n.ts) ?? n.ts,
            }),
            (0, a.jsx)(p.E, {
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
            (0, a.jsxs)("div", {
                className: mv.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, a.jsx)("span", { className: mv.Cq, children: (0, a.jsx)(md.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, a.jsx)("span", {
                            className: mv.Cq,
                            title: n.build ?? void 0,
                            children: (0, a.jsx)(md.v, {
                                text: es.intl.string(ei.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, a.jsxs)(p.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, a.jsxs)(em.D, {
                                      className: mv.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": es.intl.string(ei.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, a.jsx)(nz.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, a.jsx)(nK.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, a.jsxs)(p.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  es.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? ei.default.kUhyUv
                                                          : ei.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, a.jsx)(p.E, {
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
                        : (0, a.jsx)(p.E, {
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
        n = (0, o.bG)([d6.A], () => d6.A.getLogs(t), [t]),
        l = (0, o.bG)([d6.A], () => d6.A.getHistoryState(t, "logs")),
        [r, s] = i.useState("all"),
        [u, c] = i.useState(""),
        d = i.useMemo(() => {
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
        f = i.useRef(null),
        m = i.useRef(!0);
    i.useEffect(() => {
        m.current && f.current?.scrollToBottom();
    }, [d]);
    let h = i.useCallback(() => {
            let e = f.current;
            null != e && (m.current = 32 > e.getDistanceFromBottom());
        }, []),
        g = i.useMemo(
            () =>
                fa.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fr(e);
                            case "web":
                                return es.intl.string(ei.default.IVzfVV);
                            default:
                                return es.intl.string(ei.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, a.jsxs)("div", {
        className: mv.$F,
        children: [
            (0, a.jsxs)("div", {
                className: mv.y4,
                children: [
                    (0, a.jsx)(mf.I, {
                        look: "pill",
                        "aria-label": es.intl.string(ei.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, a.jsx)("div", {
                        className: mv.KT,
                        children: (0, a.jsx)(fE.I, {
                            query: u,
                            onChange: c,
                            onClear: () => c(""),
                            size: "sm",
                            placeholder: es.intl.string(ei.default["m2+37Y"]),
                            "aria-label": es.intl.string(ei.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, a.jsx)(mp, { state: l }),
            (0, a.jsxs)(nP.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: mv.sx,
                children: [
                    (0, a.jsx)(mx, { state: l }),
                    0 === n.length
                        ? (0, a.jsx)(mg, {
                              state: l,
                              emptyTitle: es.intl.string(ei.default.S7qlPG),
                              emptyBody: es.intl.string(ei.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, a.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: es.intl.string(ei.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, a.jsx)(mb, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var my = n(592465);
function mw(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, e_.BQ)(),
        [r, s] = i.useState(() => (l && eN?.projectId === t ? "trace" : "logs")),
        u = (0, o.bG)([du.A], () => du.A.getStatus(t), [t]),
        d = (0, o.bG)([du.A], () => du.A.getFetchState(t), [t]),
        f = i.useCallback(() => {
            ((0, fN.R7)(t), (0, fN.DK)(t));
        }, [t]);
    (i.useEffect(() => f(), [f]), i.useEffect(() => (0, eS.Rw)(t), [t]));
    let m = i.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eN || eN.projectId !== e) return null;
            let { traceId: t } = eN;
            return ((eN = null), t);
        })(t);
        return null != e && (fB(t, e), !0);
    }, [t, l]);
    (i.useEffect(() => {
        m();
    }, [m]),
        eE(t, () => {
            m() && s("trace");
        }));
    let h = i.useCallback(() => {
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
                () => (0, c.P0)({ text: es.intl.string(ei.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = es.intl.string(ei.default["Q4FN+H"]);
    return (0, a.jsxs)("section", {
        className: my.nd,
        "aria-label": p,
        children: [
            (0, a.jsxs)(tK.Ay, {
                "aria-label": p,
                toolbar: (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(tK.Ay.Icon, {
                            icon: cW.CopyIcon,
                            tooltip: es.intl.string(ei.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, a.jsx)(tK.Ay.Icon, {
                            icon: nL.XSmallIcon,
                            tooltip: es.intl.string(es.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, a.jsx)(tK.Ay.ChannelIcon, { icon: cV.BugIcon, "aria-hidden": !0 }),
                    (0, a.jsx)(tK.Ay.Title, { children: p }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: my.rf,
                children: [
                    (0, a.jsxs)(d8.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": es.intl.string(ei.default.RvvWIh),
                        className: my.vR,
                        children: [
                            (0, a.jsx)(d8.V.Item, { id: "logs", children: es.intl.string(ei.default["+VRYCm"]) }),
                            (0, a.jsx)(d8.V.Item, { id: "worker", children: es.intl.string(ei.default["50D0FZ"]) }),
                            (0, a.jsx)(d8.V.Item, { id: "agent", children: es.intl.string(ei.default.UkbTK1) }),
                            l ? (0, a.jsx)(d8.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, a.jsx)(mj, { projectId: t })
                        : "worker" === r
                          ? (0, a.jsx)(fI, { status: u, fetchState: d, onRefresh: f })
                          : "trace" === r && l
                            ? (0, a.jsx)(fW, { projectId: t })
                            : (0, a.jsx)(mc, { projectId: t, status: u, fetchState: d, onRefresh: f }),
                ],
            }),
        ],
    });
}
var mk = n(365912),
    mA = n(873715);
n(884868);
let mC = Object.freeze({ x: -1, y: -1 });
function mS(e) {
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
    ).then(mS, () => ({ status: "failed" }));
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
function mR(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: c } = _(u),
        d = (0, eM.Zv)(u),
        f = (0, eL.Rv)(),
        [m, h] = i.useState(null),
        [g, x] = i.useState(!1),
        [v, b] = i.useState(!1),
        [j, y] = i.useState(null),
        [w, k] = i.useState(!1),
        A = i.useRef(null),
        C = i.useRef(null),
        S = i.useRef(null),
        [I, E] = i.useState(null),
        [M, R] = i.useState(!1),
        [P, T] = i.useState(null),
        [L, $] = i.useState(null),
        D = i.useRef(!1),
        [q, O] = i.useState(!1),
        F = (0, o.bG)([tY.A], () => tY.A.hasLayers()),
        G = c && !d && !f && !F;
    null == P || (G && P.projectId === u) || T(null);
    let U = P?.projectId ?? null;
    i.useEffect(() => {
        if (null != U) return () => (0, lP.xJ)(U, "design");
    }, [U]);
    let B = t4(r, G);
    i.useEffect(() => {
        if (!G || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void b(!0);
        (x(!0), b(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mA.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    x(!1);
                    let n = "completed" === t.status ? mM(t.response) : null;
                    null == n ? b(!0) : h(n);
                },
                () => {
                    e && (x(!1), b(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [G, r, u]);
    let z = i.useRef(null);
    (i.useEffect(() => {
        if (!G || null == B || null == u) return;
        if (null == m) {
            z.current = B;
            return;
        }
        if (t5(z.current, B)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((z.current = B),
                (0, mA.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !X.current) return;
                    let t = mM(e.response);
                    null != t && h(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [G, B, m, u, r]),
        i.useEffect(() => {
            if (!G)
                return () => {
                    (y(null), T(null), h(null));
                };
        }, [G]));
    let K = i.useRef(null),
        H = i.useRef(null),
        V = i.useRef(!1),
        X = i.useRef(!1);
    i.useEffect(() => {
        ((X.current = G), G || ((K.current = null), (H.current = null), (S.current = null), k(!1)));
    }, [G]);
    let Z = i.useCallback(
            function e() {
                if (V.current) return;
                let t = K.current;
                if (null == t) return;
                K.current = null;
                let n = r();
                null != n &&
                    ((V.current = !0),
                    mN(n, t).then((t) => {
                        if (((V.current = !1), X.current)) {
                            if ("picked" !== t.status || m$(t.target, en.current.rect, en.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && R(!0);
                            else {
                                let e = c$(t.target);
                                (E((t) => (mL(t, e) ? t : e)),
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
        Q = i.useCallback(() => {
            if (null == P) return;
            let e = !D.current;
            ($({ at: P.at, label: P.label, draft: P.draft, instant: e }), O(e), T(null));
        }, [P]);
    (i.useEffect(() => {
        if (!q) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => O(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [q]),
        i.useEffect(() => {
            if (null == L) return;
            let e = setTimeout(() => $(null), mP);
            return () => clearTimeout(e);
        }, [L]));
    let J = null == m || null == B || m.viewport.width < 1 ? 1 : B.width / m.viewport.width,
        ee = null != m || v,
        et = i.useMemo(() => m?.elements ?? [], [m]),
        en = i.useRef({ rect: null, scale: 1 });
    i.useLayoutEffect(() => {
        en.current = { rect: B, scale: J };
    }, [B, J]);
    let el = i.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lP.xJ)(u, "design"),
                    (D.current = !1),
                    T({ projectId: u, target: e, anchor: t, draft: "", at: n, label: c$(e) }));
            },
            [u],
        ),
        er = i.useCallback((e, t) => ({ x: (e.clientX - t.left) / J, y: (e.clientY - t.top) / J }), [J]),
        ea = i.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = A.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = C.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    i.useLayoutEffect(ea);
    let eu = i.useCallback(
            (e) => {
                if (null == B) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), ea(), k(!0), null != P)) {
                    (Math.abs(e.clientX - P.at.x) > mT || Math.abs(e.clientY - P.at.y) > mT) && (D.current = !0);
                    return;
                }
                if (!ee) return void y(null);
                let t = er(e, B);
                if (M) {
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
                        })(et, t.x, t.y),
                        n = null != e && m$(e, B, J) ? null : e;
                    if (null != n) {
                        let e = c$(n);
                        E((t) => (mL(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = H.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((H.current = n), (K.current = n), Z());
            },
            [B, J, ee, er, M, et, P, ea, Z],
        ),
        eo = G && (w || P?.target.marker != null);
    i.useEffect(() => {
        if (eo)
            return () => {
                let e = r();
                null != e && mN(e, mC);
            };
    }, [eo, r]);
    let ec = i.useCallback(() => {
        (k(!1), y(null), (H.current = null), (K.current = null));
    }, []);
    i.useEffect(() => {
        if (!G || !w || !ee || M || null != P) return;
        let e = S.current,
            { rect: t, scale: n } = en.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((H.current = l), (K.current = l), Z());
    }, [G, w, ee, M, P, Z]);
    let ed = i.useCallback(
            (e) => {
                if (null != P) return void Q();
                if (null == j || null == B) return;
                let t = er(e, B);
                el(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: a, height: i } = e.rect;
                        return a < 1 || i < 1
                            ? cT
                            : { x: Math.min(1, Math.max(0, (t - l) / a)), y: Math.min(1, Math.max(0, (n - r) / i)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, B, er, P, el, Q],
        ),
        ef = i.useCallback(() => {
            null != u && (y(null), W(u)?.active === !0 ? Y(u) : N(u));
        }, [u]),
        em = i.useCallback(() => {
            null != u && (null != P ? Q() : ef());
        }, [u, P, Q, ef]),
        eh = i.useRef(em),
        ep = i.useRef(u),
        eg = i.useRef(ef);
    i.useLayoutEffect(() => {
        ((eh.current = em), (ep.current = u), (eg.current = ef));
    });
    let ex = i.useRef(null);
    i.useEffect(() => {
        if (G)
            return (
                tX.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        tX.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eh.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tV.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, mk.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ep.current || W(ep.current)?.active !== !0) && eg.current());
        }
    }, [G, s]);
    let ev = i.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), em());
                    return;
                }
                if (null != P || 0 === et.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == j ? -1 : et.findIndex((e) => e.ref === j.ref);
                    y(et[(n + (t ? 1 : -1) + et.length) % et.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != j &&
                    (e.preventDefault(),
                    el(j, cT, { x: (B?.left ?? 0) + j.rect.x * J, y: (B?.top ?? 0) + j.rect.y * J }));
            },
            [u, P, et, j, el, em, B, J],
        ),
        eb = i.useCallback(
            (e) => {
                null == u ||
                    null == P ||
                    ((cL(P.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eS.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: a } = c$(e),
                                    i = [r, a].filter((e) => "" !== e).join(": ");
                                return `${cD}${i}${cq}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(P.target, P.draft),
                            e,
                        ),
                        Q(),
                        y(null)));
            },
            [u, P, Q],
        ),
        ej = i.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, tZ.vX)(u, e)), [u]),
        ey = c
            ? g
                ? es.intl.string(ei.default["Eb/YV9"])
                : v
                  ? es.intl.string(ei.default.FD30bh)
                  : es.intl.string(ei.default.dTSqLF)
            : "",
        ew = G && null != B,
        ek = P?.target ?? null,
        eA = P ?? L,
        eC = P ?? (L?.instant === !0 ? null : L);
    return (0, tH.createPortal)(
        (0, a.jsxs)("div", {
            ref: ex,
            className: mE.Li,
            children: [
                (0, a.jsx)(lp.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: ey,
                }),
                ew
                    ? (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: mE.MT,
                                  style: { left: B.left, top: B.top, width: B.width, height: B.height },
                                  "data-plain-cursor": w ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": es.intl.string(ei.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: eu,
                                  onMouseLeave: ec,
                                  onClick: ed,
                                  onKeyDown: ev,
                              }),
                              null != j && null == j.marker && null == P ? (0, a.jsx)(mD, { box: m_(j, B, J) }) : null,
                              (0, a.jsx)("div", {
                                  ref: A,
                                  className: mE.aZ,
                                  children: (0, a.jsx)("div", {
                                      className: mE.xz,
                                      "data-shown": null != j && null == P ? "" : void 0,
                                      "data-instant": q ? "" : void 0,
                                      children: (0, a.jsxs)(p.E, {
                                          variant: "body-xs/medium",
                                          className: mE.Ux,
                                          children: [
                                              null == I
                                                  ? null
                                                  : (0, a.jsx)("span", { className: mE.Tl, children: I.kind }),
                                              null == I || "" === I.name
                                                  ? null
                                                  : (0, a.jsxs)("span", { className: mE.kh, children: [" ", I.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, a.jsx)("div", {
                                  ref: C,
                                  className: mE.Y,
                                  children: w ? (0, a.jsx)("div", { className: mE.u }) : null,
                              }),
                              null == eC
                                  ? null
                                  : (0, a.jsx)("div", {
                                        className: mE.aZ,
                                        style: { transform: `translate3d(${eC.at.x + 20}px, ${eC.at.y + 20}px, 0)` },
                                        children: (0, a.jsx)("div", {
                                            className: mE.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == P ? "" : void 0,
                                            children: (0, a.jsxs)(p.E, {
                                                variant: "body-xs/medium",
                                                className: mE.Ux,
                                                children: [
                                                    (0, a.jsx)("span", { className: mE.Tl, children: eC.label.kind }),
                                                    "" === eC.label.name
                                                        ? null
                                                        : (0, a.jsxs)("span", {
                                                              className: mE.kh,
                                                              children: [" ", eC.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, a.jsx)("div", { className: mE.D0, style: m_(ek, B, J), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == u
                                  ? null
                                  : (0, a.jsx)(t2, {
                                        projectId: u,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: B,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != P && cL(eA.draft),
                                        onChange: (e) => {
                                            null != P && T({ ...P, draft: e });
                                        },
                                        onSubmit: eb,
                                        onDismiss: Q,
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
let mP = 300,
    mT = 2;
function mL(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function m$(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mD(e) {
    let { box: t } = e;
    return (0, a.jsx)("div", { className: mE.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mq = n(318774),
    mO = n(91242),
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
            i.useEffect(() => {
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
            let l = (0, nD.j)();
            return (
                i.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = mF.Q_.useSetting();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, a.jsx)(p.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, a.jsx)("div", {
                className: mK.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, a.jsx)(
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
                ? (0, a.jsx)(p.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function mH(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, o.bG)([mB.A], () => (s ? mB.A.getLiveReload(t) : null), [s, t]),
        c = (0, tP.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mz.dv)(e),
                [r, a] = i.useState(null),
                [s, u] = i.useState(l),
                [c, d] = i.useState(t);
            s !== l && (u(l), d(t), a(null != l || c ? null : (0, mz.QP)(e, s)));
            let f = (0, o.bG)(
                    [mO.A],
                    () => {
                        let e = mO.A.getFrame(n);
                        return (0, tL.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                m = i.useRef(f),
                h = i.useRef(!1);
            return (
                i.useEffect(() => {
                    ((m.current = f), f && (h.current = !0));
                }, [f]),
                i.useEffect(() => {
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
        })(d, f, c),
        h = f ? null : (0, mz.h_)(d, u?.step ?? null, m);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(lp.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, a.jsx)("div", {
                      className: mK.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, a.jsx)(mW, { progress: h }),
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
    m2 = n(240666),
    m3 = n(306788);
function m5() {
    let e = null,
        t = 0,
        n = -1 / 0;
    return {
        take: () => (t > 0 || Date.now() - n < 2e3 ? e : null),
        save: (t) => {
            e = t;
        },
        hold: () => (
            (t += 1),
            () => {
                0 == (t -= 1) && (n = Date.now());
            }
        ),
    };
}
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var m4 = n(462887),
    m7 = n(38021),
    m8 = n(927066);
let m6 = [hn(1184276), hn(1710622), hn(2500140), hn(3158072)],
    m9 = [hn(0xfbfbfc), hn(0xf2f3f5), hn(0xe8e9ed), hn(0xdcdee3)],
    he = 1e3 / 30,
    ht = m5();
function hn(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
let hl = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    hr = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_colors[4];
uniform float u_grain;

out vec4 fragColor;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 stopPosition(float i, float t) {
  return vec2(0.5) + vec2(
    0.42 * sin(t * (1.1 + 0.27 * i) + i * 1.9),
    0.38 * cos(t * (0.9 + 0.31 * i) + i * 2.6)
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  float t = u_time * 3.0;

  vec2 p = uv;
  p += 0.09 * vec2(sin(p.y * 3.1 + t * 0.7), cos(p.x * 2.7 - t * 0.6));
  p += 0.04 * vec2(sin(p.y * 6.3 - t * 0.5), cos(p.x * 5.9 + t * 0.4));
  p.x *= aspect;

  vec3 color = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 s = stopPosition(float(i), t);
    s.x *= aspect;
    float d = distance(p, s);
    float w = 1.0 / (d * d * d + 0.002);
    color += u_colors[i] * w;
    total += w;
  }
  color /= total;

  float grain = (hash(gl_FragCoord.xy + fract(u_time) * 613.0) - 0.5) * u_grain;
  fragColor = vec4(color + grain, 1.0);
}`;
function ha(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function hi(e) {
    let { className: t } = e,
        { theme: n } = (0, m7.wR)(),
        l = (0, m4.M)(n),
        r = (0, o.bG)([i0.Ay], () => i0.Ay.useReducedMotion),
        s = (0, nD.j)() && !r,
        c = i.useRef(null),
        [d] = i.useState(() => ht.take() ?? 7),
        f = i.useRef(d),
        [m, h] = i.useState(!1);
    return (i.useLayoutEffect(() => ht.hold(), []),
    i.useLayoutEffect(() => {
        let e = c.current;
        if (null == e || m) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = ha(t, t.VERTEX_SHADER, hl),
                l = null != n ? ha(t, t.FRAGMENT_SHADER, hr) : null,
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
                c = t.getUniformLocation(r, "u_colors"),
                d = t.getUniformLocation(r, "u_grain");
            return {
                draw(n, l, a) {
                    let s = Math.min(window.devicePixelRatio > 0 ? window.devicePixelRatio : 1, 1.5),
                        f = Math.max(1, Math.round(e.clientWidth * s)),
                        m = Math.max(1, Math.round(e.clientHeight * s));
                    ((e.width !== f || e.height !== m) && ((e.width = f), (e.height = m)),
                        t.viewport(0, 0, f, m),
                        t.useProgram(r),
                        t.uniform2f(u, f, m),
                        t.uniform1f(o, n),
                        t.uniform3fv(c, l.flat()),
                        t.uniform1f(d, a),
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
        if (null == t) return void h(!0);
        let n = l ? m6 : m9,
            r = l ? 0.03 : 0.022,
            a = () => t.draw(f.current, n, r),
            i = null,
            u = null;
        (a(),
            ht.save(f.current),
            s &&
                (i = requestAnimationFrame(function e(t) {
                    ((i = requestAnimationFrame(e)),
                        (null != u && t - u < he) ||
                            (null != u && ((f.current += ((t - u) / 1e3) * 0.1), ht.save(f.current)), (u = t), a()));
                })));
        let o = new ResizeObserver(() => {
            s || a();
        });
        o.observe(e);
        let d = (e) => {
            (e.preventDefault(), h(!0));
        };
        return (
            e.addEventListener("webglcontextlost", d),
            () => {
                (null != i && cancelAnimationFrame(i),
                    o.disconnect(),
                    e.removeEventListener("webglcontextlost", d),
                    t.dispose());
            }
        );
    }, [s, l, m]),
    m)
        ? (0, a.jsx)("div", { className: u()(t, m8.N), "aria-hidden": !0 })
        : (0, a.jsx)("canvas", { ref: c, className: u()(t, m8.J), "aria-hidden": !0 });
}
var hs = n(178630),
    hu = n(798556);
let ho = [
        [ei.default["3eDPxr"], ei.default["9roTln"]],
        [ei.default.swzUJ3, ei.default.h9rT1n],
        [ei.default["UNrBO+"], ei.default["S/2dV7"]],
        [ei.default["5BJABd"], ei.default.jJEtPS],
        [ei.default.UIr83d, ei.default["3MFXfs"]],
    ],
    hc = m5();
function hd(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        s = (0, nD.j)(),
        c = (0, o.bG)([ad.A], () => null != r && null != r9(ad.A.getMessages(r)), [r]) && !l,
        [d, f] = i.useState(!1),
        [m, h] = i.useState(!1),
        g = d || m || !s || c,
        { rotation: x, continued: v } = (function (e) {
            let [t] = i.useState(hc.take),
                [n, l] = i.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * ho.length),
                    previous: null,
                })),
                r = i.useRef(t?.nextRotateAt ?? null),
                { index: a } = n;
            return (
                i.useLayoutEffect(() => hc.hold(), []),
                i.useEffect(() => {
                    if (e) {
                        ((r.current = null), hc.save({ index: a, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 5e3;
                    ((r.current = t), hc.save({ index: a, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % ho.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, a]),
                { rotation: n, continued: null != t }
            );
        })(g),
        [b, j] = i.useState(v);
    c && (b || d || m) && (j(!1), f(!1), h(!1));
    let y = i.useCallback((e) => {
        e.target.matches(":focus-visible") && h(!0);
    }, []);
    return (0, a.jsxs)("div", {
        className: u()(t, hu.zr, { [hs.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, a.jsx)(hi, { className: hu.Tp }),
            c
                ? (0, a.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: u()(hu.Qs, hu.Hu),
                      children: [
                          (0, a.jsx)("div", {
                              className: hu.L0,
                              children: (0, a.jsx)(m3.TopicsIcon, {
                                  size: "md",
                                  color: nl.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, a.jsx)(p.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: es.intl.string(ei.default.YkMlvW),
                          }),
                          (0, a.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: es.intl.string(ei.default["6JvkWE"]),
                          }),
                      ],
                  })
                : (0, a.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: u()(hu.Qs, hu.Xq, { [hu.Hu]: !b }),
                      "aria-label": es.intl.string(ei.default.apJvcn),
                      "aria-live": g ? "polite" : "off",
                      tabIndex: 0,
                      onMouseOver: () => f(!0),
                      onMouseLeave: () => f(!1),
                      onFocus: y,
                      onBlur: () => h(!1),
                      children: [
                          (0, a.jsx)(p.E, {
                              className: hu.UP,
                              variant: "body-xs/semibold",
                              color: "text-muted",
                              children: es.intl.string(ei.default["J/dKqN"]),
                          }),
                          (0, a.jsx)("div", {
                              className: hu.t$,
                              children: ho.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, x);
                                  return (0, a.jsxs)(
                                      "div",
                                      {
                                          className: hu.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, a.jsx)(p.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-default",
                                                  children: es.intl.string(n),
                                              }),
                                              (0, a.jsx)(p.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: es.intl.string(l),
                                              }),
                                          ],
                                      },
                                      t,
                                  );
                              }),
                          }),
                      ],
                  }),
            l ? (0, a.jsx)(lp.A, { tag: "div", role: "status", children: es.intl.string(es.t.ZTNur7) }) : null,
        ],
    });
}
let hf = { width: 1 / 0, height: 1 / 0 };
function hm(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hf;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var hh = n(685364),
    hp = n(944100);
function hg(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let hx = { opacity: "", visibility: "", clipPath: "" };
var hv = n(924464);
function hb(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: c, landscape: d } = (0, o.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
        })),
        f = i.useRef(null),
        m = i.useRef(null),
        h = i.useRef(null),
        p = i.useRef(null),
        g = i.useRef(null),
        [x, v] = i.useState(null),
        [b, j] = i.useState({ mobile: c, landscape: d });
    i.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = hx;
        function a(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function i() {
            (null != l && a(l, hx), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = hp.A.getFrameEntry(n)?.container ?? null,
                        u = hp.A.getWinningTarget(n),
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
                                        null != l && ((n *= hg(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, hg(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = hp.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), i());
            }
        );
    }, [n, m]);
    let y = b.mobile !== c || b.landscape !== d,
        w = y && !s && !r;
    y && !w && j({ mobile: c, landscape: d });
    let k = l && !b.mobile;
    (i.useLayoutEffect(() => {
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
        i.useLayoutEffect(() => {
            let e = m.current;
            if (null != e)
                return (
                    s || (g.current = (0, hh.Tr)(e)),
                    () => {
                        e.classList.contains(hs.I0) || (0, hh.jp)(e);
                    }
                );
        }, [s]),
        i.useLayoutEffect(() => {
            if (!w) return;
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
                ((g.current = e), j({ mobile: c, landscape: d }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, hh.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function a(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", a);
            let i = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", a), window.clearTimeout(i));
            };
        }, [w, c, d]),
        i.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && null != x && ((g.current = null), (0, hh.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        C = b.mobile
            ? hm(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        S = null == C ? void 0 : { width: C.width + (A?.borderWidth ?? 0), height: C.height + (A?.borderHeight ?? 0) };
    return (0, a.jsx)("div", {
        ref: f,
        className: hv.dw,
        children: (0, a.jsx)("div", {
            ref: m,
            className: u()(hv.hq, { [hs.Gt]: l, [hs.kH]: !s, [hs.I0]: r, [hs.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: S,
            children: (0, a.jsx)("div", { ref: p, className: u()(hv.R9, hs.hv), children: t }),
        }),
    });
}
var hj = n(347927);
function hy(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, a.jsxs)("div", {
        className: u()(hj.Bf, l && hj.Qx),
        children: [
            (0, a.jsxs)("div", {
                className: hj.Ux,
                children: [
                    (0, a.jsx)(h.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, a.jsx)(p.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var hw = n(332383),
    hk = n(957272);
let hA = u()(hk.qs, hs.Gt);
function hC(e) {
    let [t, n] = i.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        s = `${t}:${r}`;
    return !0 === e.moved ? (0, a.jsx)(hS, { ...e, onRetry: l }, s) : (0, a.jsx)(hI, { ...e, onRetry: l }, s);
}
function hS(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, tL.VA)(t, n),
        o = null != (0, mJ.A)(u),
        { data: c, isLoading: d } = (0, e6.YY)(t),
        f = null != c && !(0, mY.D)(c),
        m = f || (null == c && d),
        [h, p] = i.useState(!1),
        [g, x] = i.useState(!1),
        v = i.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, t_.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && s());
        }, [t, s]),
        b = i.useRef({ surface: n, launch: l });
    return (i.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    i.useEffect(() => {
        if (m || null != mO.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tR.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
                } catch {
                    e || p(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, u, m]),
    o)
        ? (0, a.jsx)(hI, { ...e })
        : f
          ? (0, a.jsx)(hE, { state: m1.n.Error, framed: r, onRetry: v, retrying: g })
          : (0, a.jsx)(hE, { state: h ? m1.n.Error : m1.n.Loading, framed: r, onRetry: s });
}
function hI(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: s = !0,
            screenExpected: u = !1,
            isAutomod: o = !1,
            projectId: c,
            onRetry: d,
        } = e,
        { frame: f, state: m } = (0, m1.A)({ applicationId: t, surface: n, launch: l }),
        [h, p] = i.useState(!1),
        g = i.useCallback(async () => {
            p(!0);
            let e = !1;
            try {
                (await (0, t_.$N)(t), (e = !0));
            } catch {}
            (p(!1), e && d());
        }, [t, d]);
    if (((0, m2.A)(t, n), m === m1.n.Launched)) {
        let e = (0, a.jsx)(m0.A, { frameId: f.id, level: mQ.A.WithinAppContent, className: hk.Z7, overlay: r });
        return (0, tl.Q5)(n) ? (0, a.jsx)(hN, { frame: f, framed: s, children: e }) : e;
    }
    return u && m === m1.n.DoesNotSupportSurface
        ? (0, a.jsx)(hE, { state: m1.n.Error, framed: s, onRetry: g, retrying: h })
        : (0, a.jsx)(hE, { state: m, framed: s, isAutomod: o, projectId: c, onRetry: d });
}
function hN(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: i, nativeView: s } = (0, hw.X7)(t),
        u = r || i;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            u
                ? null
                : (0, a.jsx)("div", {
                      className: hk.bX,
                      children: (0, a.jsx)(hd, { className: hk.qs, framed: n, loading: !0 }),
                  }),
            (0, a.jsx)(hb, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function hE(e) {
    let { state: t, framed: n, isAutomod: l = !1, projectId: r, onRetry: i, retrying: s = !1 } = e,
        u = n ? hA : hk.qs;
    switch (t) {
        case m1.n.RenderingElsewhere:
            return (0, a.jsx)("div", {
                className: u,
                children: (0, a.jsx)(hy, {
                    title: es.intl.string(ei.default["9kpdo7"]),
                    body: es.intl.string(ei.default.iIA8Nj),
                }),
            });
        case m1.n.NoApplication:
            return (0, a.jsx)(hd, { className: hk.qs, framed: n, projectId: r });
        case m1.n.DoesNotSupportSurface:
            return (0, a.jsx)("div", {
                className: u,
                children: (0, a.jsx)(hy, {
                    wide: l,
                    title: es.intl.string(l ? ei.default.JZvIcM : ei.default["7k4GyN"]),
                    body: es.intl.string(l ? ei.default.VXcQmF : ei.default.zdIy3R),
                }),
            });
        case m1.n.Error:
            return (0, a.jsxs)("div", {
                className: u,
                children: [
                    (0, a.jsx)(h.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: es.intl.string(ei.default.lTPbnG),
                    }),
                    (0, a.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: hk.tj,
                        children: es.intl.string(ei.default.e6GiAZ),
                    }),
                    (0, a.jsx)("div", {
                        className: hk.pb,
                        children: (0, a.jsx)(g.$, {
                            size: "sm",
                            variant: "secondary",
                            text: es.intl.string(ei.default["WFJ/vb"]),
                            onClick: i,
                            loading: s,
                        }),
                    }),
                ],
            });
        case m1.n.AwaitingLaunch:
        case m1.n.Loading:
            return n
                ? (0, a.jsx)(hd, { className: hk.qs, framed: !0, loading: !0 })
                : (0, a.jsx)("div", { className: u, children: (0, a.jsx)(lh.y, {}) });
    }
}
var h_ = n(308528),
    hM = n(334738),
    hR = n(5206),
    hP = n(365971);
let hT = null,
    hL = new Map();
var h$ = n(703462);
function hD(e) {
    let { message: t } = e;
    return (0, a.jsxs)("div", {
        className: u()(h$.fB, hs.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, a.jsx)(tf.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hq(e) {
    let { channel: t } = e,
        n = i.useRef(null);
    return (
        (0, hh.Ay)(n),
        (0, a.jsx)("div", {
            ref: n,
            className: u()(h$.gK, hs.Gt, hs.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, a.jsx)("div", {
                className: u()(h$.$w, hs.hv),
                children: (0, a.jsx)(hR.A, { channel: t, guild: null, chatInputType: os.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hO(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eR.f)("ConjureDmPreview"),
        [u, c] = i.useState(null),
        d = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, o.bG)(
            [lB.A, tt.default],
            () =>
                null != d
                    ? lB.A.getChannel(d)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== hT) return null;
                            let l = hL.get(`${t}:${n}`),
                                r = null != l ? lB.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tt.default.getId(), l, r)
                      : null,
            [d, s, l, r],
        );
    ((t = f?.id ?? null),
        i.useEffect(() => {
            null != t && h_.A.preload(lH.ME, t);
        }, [t]),
        (n = (0, o.bG)([cP.A], () => cP.A.isFocused())),
        i.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hP.Xg)();
            return (
                (0, hM.yl)(t, e),
                () => {
                    (0, hM.dm)(t, e);
                }
            );
        }, [t, n]));
    let [m, h] = i.useState(null),
        p = m === r;
    return (i.useEffect(() => {
        if (null != f || p) return;
        let e = !1;
        return (
            (s
                ? (async function (e, t) {
                      let n = tt.default.getId(),
                          l = await (0, eB.CN)(e);
                      if (null == n || tt.default.getId() !== n) return l;
                      hT !== n && (hL.clear(), (hT = n));
                      let r = `${e}:${t}`;
                      (hL.delete(r), hL.set(r, l));
                      let a = hL.keys().next();
                      return (hL.size > 8 && !0 !== a.done && hL.delete(a.value), l);
                  })(l, r)
                : (0, eB.CN)(l)
            ).then(
                (t) => {
                    e || c({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || h(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, f, p, s]),
    p)
        ? (0, a.jsx)(hD, { message: es.intl.string(ei.default["VP/O8s"]) })
        : null == f
          ? (0, a.jsx)(hd, { className: h$.fB, framed: !0, loading: !0 })
          : (0, a.jsx)(hq, { channel: f });
}
var hF = n(765671),
    hG = n(596977),
    hU = n(921853),
    hB = n(582063);
function hz(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eB.vX)(t, n?.id ?? null);
    }
    let u = es.intl.string(ei.default.Gl3XtE),
        o = es.intl.string(ei.default["3FvcrY"]);
    return (0, a.jsxs)("div", {
        className: hB.aF,
        children: [
            (0, a.jsx)(ef.m, {
                text: u,
                position: "top",
                children: (0, a.jsx)(tc.K, {
                    icon: hU.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, a.jsx)("div", {
                className: hB.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, a.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: es.intl.formatToPlainString(ei.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, a.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: es.intl.string(ei.default.wVJL0P),
                          }),
            }),
            (0, a.jsx)(ef.m, {
                text: o,
                position: "top",
                children: (0, a.jsx)(tc.K, {
                    icon: nK.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
let hK = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hW() {
    (0, c.P0)({ text: es.intl.string(ei.default.jj3abP), variant: "critical" });
}
function hH(e) {
    let { projectId: t } = e,
        n = i.useRef(null),
        l = i.useRef(null),
        r = es.intl.string(ei.default["xd/1IW"]);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(to.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsx)(hV, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, a.jsx)("div", {
                        ref: n,
                        className: hB.m2,
                        children: (0, a.jsx)(ef.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, a.jsx)(tc.K, {
                                "aria-label": r,
                                icon: d.SettingsIcon,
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
                accept: hK.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hK.includes(n.type)
                                ? n.size > nQ.aI
                                    ? (0, c.P0)({ text: es.intl.string(ei.default.T8Spiu), variant: "critical" })
                                    : (0, n7.M$)(t, n).catch(hW)
                                : (0, c.P0)({ text: es.intl.string(ei.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hV(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, o.bG)([ih.A], () => ih.A.getBackground(t)),
        i = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, a.jsxs)(ts.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": es.intl.string(ei.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, a.jsxs)(tu.rX, {
                children: [
                    (0, a.jsx)(tu.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: es.intl.string(ei.default.uQpDky),
                        icon: r$.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, a.jsx)(tu.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: es.intl.string(ei.default.AiAz8J),
                        icon: f5.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, n7.Og)(t).catch(hW));
                        },
                    }),
                ],
            }),
            (0, a.jsx)(tu.rX, {
                children: (0, a.jsx)(tu.fP, {
                    id: "conjure-overlay-background-blur",
                    label: es.intl.string(ei.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, n7.Y1)(t, !i) || hW();
                    },
                }),
            }),
        ],
    });
}
function hX(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: o, height: c } = (0, hF.Ay)(),
        { captures: d, selected: f } = im(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eV({ width: l - 48, height: r - 48 }, n) };
            let a = t.width / t.height,
                i = Math.min(l, r * a),
                s = i / 1920,
                u = eV({ width: 1872, height: 1920 / a - 48 }, n);
            return { top: (r - i / a) / 2 + 24 * s, end: (l - i) / 2 + 24 * s, scale: u * s };
        })({ width: o, height: c }, f, l),
        h = i.useRef(null);
    return (
        (0, hh.Tf)(h),
        i.useEffect(() => (0, hG.L0)(), []),
        (0, a.jsxs)("div", {
            ref: h,
            className: u()(hB.JH, hs.Gt),
            children: [
                (0, a.jsx)(ig, { projectId: n, gameCaptures: !0 }),
                (0, a.jsx)("div", {
                    ref: s,
                    className: hB.dw,
                    children: (0, a.jsx)("div", {
                        className: hB.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, a.jsx)(hC, {
                            applicationId: t,
                            surface: tl.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, a.jsx)(hH, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, a.jsx)(hz, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hY = n(869146),
    hZ = n(187645);
let hQ = [],
    hJ = u()(hZ.t, hZ.L);
function h0(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hQ } = e;
    !(function (e, t, n) {
        let l = (0, o.yK)([mO.A], () => (0, tl.Mm)(e, mO.A.getAllFrames()), [e]),
            r = (0, hw.Fh)(l, t),
            a = (0, o.bG)([hY.A], () => hY.A.getWindowOpen(lH.MLl.ACTIVITY_POPOUT)),
            [s] = i.useState(() => new Set()),
            u =
                l.some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                r &&
                !a &&
                l.length <= 3
                    ? n.find((t) => {
                          let n = (0, tL.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            c = null == u ? null : (0, tL.VA)(e, u),
            d = i.useRef(u);
        (i.useLayoutEffect(() => {
            d.current = u;
        }),
            i.useEffect(() => {
                if (null == c) return;
                let t = setTimeout(async function () {
                    let t = d.current;
                    if (null == t || null == c) return;
                    s.add(c);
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
            }, [e, s, c]));
    })(t, n, l);
    let r = (0, o.yK)(
        [mO.A],
        () =>
            (0, tl.Mm)(t, mO.A.getAllFrames())
                .filter((e) => (0, tL.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tH.createPortal)(
        (0, a.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, a.jsx)(m0.A, { frameId: e, level: mQ.A.Backstage, className: hJ }, e)),
        }),
        document.body,
    );
}
function h1(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, a.jsx)(hy, {
        title: es.intl.string(ei.default.xlEjZ8),
        body: es.intl.string(ei.default["4ByPbd"]),
        children: (0, a.jsx)(g.$, {
            size: "sm",
            variant: "primary",
            text: es.intl.string(ei.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var h2 = n(187097),
    h3 = n(388664),
    h5 = n(384739);
function h4(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: s,
        } = (function (e, t) {
            let [n, l] = i.useState(!1),
                [r, a] = i.useState(!1),
                s = i.useRef(!0);
            i.useEffect(
                () => (
                    (s.current = !0),
                    () => {
                        s.current = !1;
                    }
                ),
                [],
            );
            let u = i.useCallback(async () => {
                if (!n) {
                    (l(!0), a(!1));
                    try {
                        await (0, t_.qQ)(e);
                    } catch {
                        s.current && (a(!0), l(!1));
                        return;
                    }
                    ((0, h3.A)(await (0, h5.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, a.jsxs)(hy, {
        wide: !0,
        title: es.intl.string(ei.default.HSmn1d),
        body: es.intl.string(ei.default["5ptUPz"]),
        children: [
            (0, a.jsx)(g.$, {
                size: "sm",
                variant: "primary",
                text: es.intl.string(ei.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, a.jsx)("div", {
                      role: "alert",
                      children: (0, a.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: es.intl.string(ei.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var h7 = n(652227);
let h8 = u()(h7.qs, hs.Gt);
function h6(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: s,
            previewReady: c,
            previewGate: d,
            availability: f,
            activeMode: m,
            widgetApplicationId: h,
            overlayWidgetSize: g = eW,
            projectId: x,
            renderFrameOverlay: v,
            paused: b = !1,
            onResume: j,
        } = e,
        y = (0, o.bG)([as.A], () => null != x && null != as.A.getSetupStartedAt(x), [x]),
        w = (0, o.bG)([as.A], () => null != x && as.A.isStarting(x), [x]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, e6.YY)(n ? t : null),
                a = null != l && (0, mY.D)(l),
                s = n && null != t && (null != l ? !a : null == r);
            return (
                i.useEffect(() => {
                    a && null != e && cv.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [a, e]),
                i.useEffect(() => {
                    if (s && null != t)
                        return (
                            cv.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cv.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, t_.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (y || w) && "frame" === m && f.modes.includes("frame")),
        A = (0, o.bG)(
            [e2.Ay, t$.A],
            () => {
                if (null == x) return !1;
                let e = t$.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : e2.Ay.getProject(x)?.preview_supported_surfaces?.includes(eK.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        C = (0, um.ss)(x),
        S = "settling" === C;
    if (d?.type === "checking") return (0, a.jsx)(hd, { className: h7.qs, framed: !0, loading: !0 });
    if (d?.type === "bot_install" && !S)
        return (0, a.jsx)("div", {
            className: h8,
            children: (0, a.jsx)(h1, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!c) return (0, a.jsx)(hd, { className: h7.qs, framed: !0, loading: y, projectId: x });
    if (null == t) return null;
    if (S)
        return (0, a.jsxs)("div", {
            className: u()(h8, h7.Lk),
            role: "status",
            children: [
                (0, a.jsx)(lh.y, {}),
                (0, a.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: es.intl.string(ei.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, a.jsx)(hd, { className: h7.qs, framed: !0, loading: !0 });
    let I = (0, eZ.yf)(f, m);
    return (0, a.jsxs)(h9, {
        children: [
            (0, tl.Q5)(l) && !b
                ? (0, a.jsx)(h0, {
                      applicationId: t,
                      shownFrameId: I ? (0, tL.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            I
                ? b
                    ? (0, a.jsx)(pe, { projectId: x, onResume: j })
                    : (0, a.jsx)(hC, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: v?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === C && f.modes.includes("frame"),
                          isAutomod: A,
                          projectId: x,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, a.jsx)("div", {
                          className: h8,
                          children: (0, a.jsx)(hy, {
                              wide: !0,
                              title: es.intl.string(ei.default["08U+YO"]),
                              body: es.intl.string(ei.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, a.jsx)("div", {
                            className: h7.qs,
                            children: (0, a.jsx)(h4, { projectId: x, applicationId: h }),
                        })
                      : (0, a.jsx)(h2.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, a.jsx)(hX, { applicationId: t, projectId: x, size: g, frameOverlay: v?.(tL.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, a.jsx)(hO, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function h9(e) {
    let { children: t } = e,
        [n] = i.useState(() => null == hc.take());
    return (0, a.jsx)("div", { "data-conjure-entrance": !0, className: u()(h7.RG, { [h7.Lj]: n }), children: t });
}
function pe(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mZ.Pu)(t),
        (0, a.jsx)("div", {
            className: h8,
            children: (0, a.jsx)(hy, {
                wide: !0,
                title: es.intl.string(ei.default.MMWEH2),
                body: es.intl.string(ei.default.iKSu55),
                children:
                    null != n
                        ? (0, a.jsx)(g.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mX.PlayIcon,
                              text: es.intl.string(ei.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var pt = n(175841),
    pn = n(156548),
    pl = n(750506),
    pr = n(867193),
    pa = n(539197),
    pi = n(977020);
function ps(e) {
    let { projectId: t } = e,
        n = (0, pa.X2)(t),
        l = (function (e) {
            let [t, n] = i.useState(null);
            return (
                i.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, pa.Ie)(e);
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
    let { left: r, top: s, width: o, height: c, scale: d } = l;
    function f(e, t) {
        return { "--custom-conjure-cursor-x": `${e * d}px`, "--custom-conjure-cursor-y": `${t * d}px` };
    }
    return (0, a.jsxs)("div", {
        className: pi.$Q,
        style: { left: r, top: s, width: o, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [pa.t$]: "",
        children: [
            n.presses > 0
                ? (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)("div", { className: u()(pi.hN, pi.vW), style: f(n.pressX, n.pressY) }),
                              (0, a.jsx)("div", { className: u()(pi.hN, pi.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, a.jsx)("svg", {
                className: u()(pi.UE, { [pi.SP]: n.shown, [pi.Vq]: n.pressed, [pi.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, a.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var pu = n(417760);
function po(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, o.bG)([ad.A], () => null != e && ad.A.isThinking(e)),
                [n, l] = i.useState(!1),
                [r, a] = i.useState(t);
            (t !== r && (a(t), t || l(!1)),
                i.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = i.useCallback(() => {
                null != e && (l(!0), (0, eS.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        c = (0, eM.CU)(n),
        d = "controlling" === t,
        f = es.intl.string(d ? (c ? ei.default["VJW/5P"] : ei.default["+hD2Iz"]) : ei.default["h+i1r9"]),
        m =
            null != r
                ? (0, a.jsx)(g.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: es.intl.string(ei.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, a.jsxs)("div", {
              className: u()(pu.M0, pu.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, a.jsx)(dR.i, { size: 12, color: "currentColor" })
                      : (0, a.jsx)(pt.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, a.jsx)(p.E, { variant: "body-sm/semibold", color: "none", className: pu.ID, children: f }),
                  d ? (0, a.jsx)(lp.A, { children: es.intl.string(ei.default.fg1sor) }) : null,
                  d ? (0, a.jsx)("div", { className: pu.lC, children: m }) : null,
              ],
          })
        : (0, a.jsxs)("div", {
              className: pu.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, a.jsxs)("div", {
                      className: pu.sp,
                      children: [
                          (0, a.jsx)(pt.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, a.jsx)(dR.i, { size: 12, color: "currentColor" }) : null,
                          (0, a.jsxs)("div", {
                              className: pu.f4,
                              children: [
                                  (0, a.jsx)(p.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: pu.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, a.jsx)(p.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: pu.Rb,
                                            children: es.intl.string(ei.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, a.jsx)("div", { className: pu.lC, children: m }) : null,
              ],
          });
}
function pc(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eM.Zv)(null != n && n === l ? t : null),
        o = (function (e) {
            let [t, n] = i.useState(e),
                [l, r] = i.useState(!1);
            return (e !== t && (n(e), r(!e)),
            i.useEffect(() => {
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
        c = (0, eL.Rv)(),
        d = (0, pn.cR)(s);
    i.useEffect(() => {
        u && d && null != s && (0, pn.BL)(s);
    }, [u, d, s]);
    let [f, m] = i.useState(null),
        [h, p] = i.useState(null),
        [g, x] = i.useState(null),
        v = "idle" !== o;
    i.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t3(r());
            m((t) => (t5(t, e) ? t : e));
            let t = null == h ? null : t3(h);
            (x((e) => (t5(e, t) ? e : t)), null != h && (0, pr.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, pr.C)(0));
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
                  })(f, g),
        A = (function () {
            let [e] = i.useContext(pl.uY),
                [t] = i.useState(() => document.createElement("div"));
            return (
                i.useLayoutEffect(() => {
                    if (null != e) return (e.prepend(t), () => t.remove());
                }, [e, t]),
                null == e ? document.body : t
            );
        })();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            b
                ? (0, a.jsx)("div", {
                      ref: p,
                      className: pu.D,
                      "data-phase": o,
                      children: (0, a.jsx)("div", {
                          className: pu.QF,
                          children: (0, a.jsx)(po, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tH.createPortal)(
                (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(lp.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? es.intl.string(ei.default.oWcemF)
                                : "handoff" === o
                                  ? es.intl.string(ei.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, tH.createPortal)(
                      (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: pu.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, a.jsx)(uQ, {}),
                              }),
                              (0, a.jsx)("div", {
                                  className: pu.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, a.jsx)(ps, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var pd = n(621884),
    pf = n(853555),
    pm = n(327152);
let ph = { width: 1280, height: 720 },
    pp = new Map(),
    pg = !1;
function px() {
    let e = new Map();
    for (let t of new Set([...ad.A.getActivityOrderedProjectIds(), ...(0, eM.T7)()])) {
        if (!(ad.A.isThinking(t) || (0, eM.wK)(t)) || ez.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e2.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tl.Rc)(t), (0, tl.Th)(t)].find(tL.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...pp]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            pp.delete(t),
            n.unregisterLookup(),
            hp.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, pm.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        pp.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hZ.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    pv(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (pp.set(e, l),
                    (l.unregisterLookup = (0, pf.Ng)(e, () => (0, mG.n5)(n, t))),
                    hp.A.registerFrameTarget(t, n, mQ.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of pp) pv(t.element, e, t.frameId);
}
function pv(e, t, n) {
    if (mO.A.getFrame(n)?.surface.type === eQ.U.OVERLAY) {
        let l = eX(e2.Ay.getProject(t));
        (e.classList.remove(hZ.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, pm.Pn)(n, l));
        return;
    }
    let l = tT.A.isBuilderPreviewMobile();
    e.classList.toggle(hZ.L, !l);
    let r = l ? hm(tT.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, pm.Pn)(n, r ?? ph));
}
var pb = n(873727),
    pj = n(47671),
    py = n(418842),
    pw = n(413599);
let pk = 0;
var pA = n(487887);
let pC = null;
var pS = n(780338),
    pI = n(782603),
    pN = n(189714);
function pE(e) {
    let { projectId: t } = e,
        n = (0, pN.iI)(t),
        l = i.useRef(null),
        r = es.intl.string(es.t.h850Ss);
    return (0, a.jsx)(to.Y, {
        targetElementRef: l,
        animation: to.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(ts.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tu.rX, {
                    children: (0, a.jsx)(tu.Dr, {
                        id: n ? "unmute" : "mute",
                        label: es.intl.string(n ? ei.default.s9rCuH : ei.default["a+i/As"]),
                        action: () => (0, pN.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: s } = t;
            return (0, a.jsx)(tK.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: s ? null : r,
                icon: n ? pS.BellSlashIcon : pI.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var p_ = n(541940);
function pM(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: s,
            mainClassName: c,
            header: d,
            controlBar: f,
            solidToolbar: m,
            previewPanelId: h,
            previewPanelLabelledBy: p,
            content: g,
            sidebar: x,
            showsFrame: v,
            paused: b,
        } = e,
        [j, y] = i.useState(null),
        w = (0, tP.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, o.bG)([pw.A], () => (0, pb.x4)(pw.A.theme)),
            l = (0, o.bG)([pj.A], () => pj.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: a,
                highContrast: s,
                forcedColors: u,
                underlineLinks: c,
            } = (0, o.cf)([i0.Ay], () => ({
                reducedMotion: i0.Ay.useReducedMotion,
                fontScale: (0, pb.U0)(),
                highContrast: i0.Ay.isHighContrastModeEnabled,
                forcedColors: i0.Ay.useForcedColors,
                underlineLinks: i0.Ay.alwaysShowLinkDecorations,
            })),
            d = mF.hH.useSetting(),
            f = (0, o.bG)([oe.A], () => oe.A.hidePersonalInformation),
            m = (0, py.C)(),
            h = (0, o.bG)(
                [mO.A, tT.A],
                () =>
                    tT.A.isBuilderPreviewMobile() &&
                    mO.A.getFrame(t)?.applicationId === tT.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            p = i.useRef(!1),
            g = i.useRef(!1),
            x = i.useRef(null),
            v = i.useCallback(() => {
                let l = (0, mG.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let i = {
                    revision: ++pk,
                    baseTheme: n,
                    customTheme: (0, pb.Lq)(),
                    uiDensity: m,
                    messageDisplayCompact: d,
                    fontScale: a,
                    reducedMotion: r,
                    highContrast: s,
                    forcedColors: u,
                    underlineLinks: c,
                    formFactor: h,
                    hidePersonalInformation: f,
                };
                (0, mI.W)(l, "set-env", i, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, u, a, h, t, f, s, d, e, r, m, c]),
            b = i.useRef(v);
        i.useLayoutEffect(() => {
            b.current = v;
        });
        let j = i.useCallback(() => {
            p.current ||
                ((p.current = !0),
                queueMicrotask(() => {
                    ((p.current = !1), g.current || b.current());
                }));
        }, []);
        (i.useEffect(
            () => (
                (g.current = !1),
                () => {
                    g.current = !0;
                }
            ),
            [],
        ),
            i.useEffect(() => {
                j();
            }, [l, j]),
            i.useLayoutEffect(() => {
                (v(), j());
            }, [j, v]),
            i.useLayoutEffect(() => {
                let n = (0, mG.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            i.useEffect(() => {
                function n(n) {
                    n.target === (0, mG.n5)(e, t) && ((x.current = null), j());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, j]),
            i.useEffect(() => {
                let e = new MutationObserver(j);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [j]));
    })(j, k),
        i.useEffect(() => {
            if (null != t) return (0, pf.Ng)(t, () => (0, mG.n5)(j, k));
        }, [t, j, k]));
    let A = i.useCallback(() => (0, mG.ow)(j, k), [j, k]),
        C = i.useCallback(() => (v ? (0, mG.ow)(j, k) : j), [v, j, k]),
        S = null == f ? null : (0, a.jsx)("div", { className: p_.Fr, children: f });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: u()(p_.Mh, c),
                children: [
                    d,
                    (0, a.jsxs)("div", {
                        className: p_.dw,
                        children: [
                            m ? S : null,
                            (0, a.jsxs)("div", {
                                className: u()(p_.Ji, { [p_.g3]: m }),
                                "data-conjure-full-bleed-canvas": m ? "" : void 0,
                                children: [
                                    (0, a.jsx)("div", { className: p_.qj }),
                                    (0, a.jsx)("div", { className: p_.p0 }),
                                    m ? null : S,
                                    (0, a.jsxs)("div", {
                                        className: p_.jN,
                                        children: [
                                            b
                                                ? null
                                                : (0, a.jsx)(pc, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: C,
                                                      frameId: k,
                                                  }),
                                            (0, a.jsx)("div", {
                                                ref: y,
                                                id: h,
                                                role: null == h ? void 0 : "tabpanel",
                                                "aria-labelledby": p,
                                                className: p_.fm,
                                                children: g,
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
                          (0, a.jsx)(mR, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, a.jsx)(n_, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function pR(e) {
    var t, n;
    let l,
        r,
        {
            projectId: s,
            designFeedbackToggleRef: c,
            applicationId: d,
            previewApplicationId: f,
            surface: m,
            frameLaunchParams: h,
            backgroundPreviewSurfaces: p,
            header: g,
            controlBar: x,
            solidToolbar: v = !1,
            previewPanelId: b,
            previewPanelLabelledBy: j,
            chatOpen: y,
            onCloseChat: w,
            onRestoreVersion: k,
            onImportProject: A,
            debugOpen: C = !1,
            onCloseDebug: S,
            restoreState: I,
            previewReady: N,
            previewGate: E,
            availability: _,
            activeMode: M,
            widgetApplicationId: R,
            overlayWidgetSize: P,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, pd.k)(s, R);
    let $ = m.type === eQ.U.MAIN || (0, tl.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, o.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
        }));
        i.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? pA.aX.LANDSCAPE : pA.aX.PORTRAIT), (pC = e));
                else {
                    if (pC !== e) return;
                    ((l = pA.aX.UNHANDLED), (pC = null));
                }
                cv.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = i.useRef(null),
        [q, O] = i.useState(0);
    i.useEffect(() => {
        if (null == s) return;
        (0, nR.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nR.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, eZ.yf)(_, M),
        G = null != d && (0, tl.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, tL.VA)(d, m) : null),
        (l = i.useRef(n)),
        i.useEffect(() => {
            l.current = n;
        }),
        i.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, tl.Mm)(t)) e.id !== l.current && (0, e9.r)(e.id);
                };
        }, [t]),
        (r = i.useRef(0)),
        i.useLayoutEffect(() => {
            $ && ((r.current = ++mV), (0, eB.HV)(d));
        }, [d, $]),
        i.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mV && (0, eB.HV)(null);
            };
        }, [d, $]),
        i.useEffect(() => {
            if (null != s)
                return (
                    pg ||
                        ((pg = !0),
                        ad.A.addChangeListener(px),
                        e2.Ay.addChangeListener(px),
                        mO.A.addChangeListener(px),
                        tT.A.addChangeListener(px),
                        ez.A.addChangeListener(px),
                        (0, eM.W3)(px),
                        px()),
                    (0, eS.y5)(s)
                );
        }, [s]),
        i.useLayoutEffect(() => {
            let e = D.current;
            if (null == e) return;
            function t() {
                null != e && O(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let U = Math.max(450, q - 320),
        B = (0, tW.P)({ maxWidth: U, minWidth: 450 }),
        z = y || $;
    return (0, a.jsx)("div", {
        className: p_.cL,
        children: (0, a.jsx)("div", {
            ref: D,
            className: p_.LB,
            children: (0, a.jsx)(pM, {
                projectId: s,
                designFeedbackToggleRef: c,
                applicationId: d,
                previewApplicationId: f,
                surface: m,
                header: g,
                controlBar: x,
                solidToolbar: v,
                previewPanelId: b,
                previewPanelLabelledBy: j,
                showsFrame: F,
                paused: T,
                mainClassName: null == g ? void 0 : u()(p_.ez, { [p_.zt]: y }),
                content: (0, a.jsx)(h6, {
                    applicationId: d,
                    previewApplicationId: f,
                    surface: m,
                    frameLaunchParams: h,
                    backgroundPreviewSurfaces: p,
                    previewReady: N,
                    previewGate: E,
                    availability: _,
                    activeMode: M,
                    widgetApplicationId: R,
                    overlayWidgetSize: P,
                    projectId: s,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, a.jsx)(mH, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && z
                        ? (0, a.jsx)("div", {
                              className: y ? u()(p_.v7, { [p_.z4]: B, [p_.iu]: B && null != x }) : p_.LL,
                              children: (0, a.jsx)(tz.A, {
                                  sidebarType: tz.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, a.jsx)("div", {
                                      className: p_.cO,
                                      children: C
                                          ? (0, a.jsx)(mw, { projectId: s, onClose: S ?? (() => {}) }, s)
                                          : (0, a.jsxs)(a.Fragment, {
                                                children: [
                                                    (0, a.jsx)(mq.Ay, { projectId: s }),
                                                    (0, a.jsx)(pP, { projectId: s, onClose: w }),
                                                    (0, a.jsx)("div", {
                                                        className: p_.cb,
                                                        children: (0, a.jsx)(
                                                            d5,
                                                            {
                                                                projectId: s,
                                                                restoreState: I,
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
function pP(e) {
    let { projectId: t, onClose: n } = e,
        l = es.intl.string(ei.default.vLoFRs),
        r = es.intl.string(ei.default.JD6Oit);
    return (0, a.jsx)(tK.Ay, {
        "aria-label": l,
        toolbar: (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(d7, { projectId: t }),
                (0, a.jsx)(pE, { projectId: t }),
                (0, a.jsx)(tK.Ay.Icon, { icon: tB.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, a.jsx)(tK.Ay.Title, { children: l }),
    });
}
var pT = n(473935),
    pL = n(785389),
    p$ = n(421682),
    pD = n(860402);
let pq = new Set();
var pO = n(530165),
    pF = n(127139),
    pG = n(167483),
    pU = n(256616),
    pB = n(719588),
    pz = n(273569);
function pK(e) {
    (0, c.P0)({ text: e, variant: "critical" });
}
function pW(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: s,
            onHistory: u,
            onConnectTool: c,
            onToggleDebug: d,
            debugOpen: f,
            onRemix: m,
            onCloseMenu: h,
        } = e,
        p = (0, pB.A)(t, n),
        g = (0, ud.CU)(t),
        x = (0, ud.nO)(t),
        v = (0, pO.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = i.useState(pq),
                r = i.useRef(pq),
                a = i.useCallback((e) => {
                    ((r.current = (0, pL.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: i.useCallback(
                    (n) => {
                        if (null == e) return;
                        let i = (0, pL.K9)(r.current, n.type);
                        null != i &&
                            ((r.current = i),
                            l(i),
                            (async function () {
                                let l = await (0, pD.JI)(e, n.type);
                                (a(n.type), "url" === l.type)
                                    ? (0, p$.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, pL.rq)(l.error)
                                              ? es.intl.string(ei.default["jCQ/1B"])
                                              : es.intl.string(ei.default.POxkSh),
                                      );
                            })().catch(() => a(n.type)));
                    },
                    [t, e, a],
                ),
            };
        })(t, pK),
        y = (0, o.bG)([ac.A], () => ac.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                a = [];
            for (let { connection: e, offer: i } of (t &&
                a.push({
                    id: "preview-refresh",
                    label: es.intl.string(ei.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                a.push(
                    "authorize" === i
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: es.intl.formatToPlainString(ei.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: es.intl.formatToPlainString(ei.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return a;
        })({ canRefresh: !1, refreshPending: !1, offers: i.useMemo(() => (0, pL.Xl)(y), [y]), connectPending: b }),
        k = i.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, a.jsxs)(ts.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": es.intl.string(es.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, a.jsx)(tu.rX, {
                      children: (0, a.jsx)(tu.Dr, { id: "remix", label: es.intl.string(ei.default.SKQZHi), action: m }),
                  })
                : null,
            (0, a.jsxs)(tu.rX, {
                children: [
                    r
                        ? (0, a.jsx)(tu.Dr, {
                              id: "move",
                              label: es.intl.string(ei.default.J9OF2X),
                              action: () => (0, pz.A)(t, l),
                          })
                        : null,
                    (0, a.jsx)(tu.Dr, { id: "export", label: es.intl.string(ei.default.WsEEP7), action: s }),
                    (0, a.jsx)(tu.Dr, { id: "history", label: es.intl.string(ei.default["3hIVou"]), action: u }),
                ],
            }),
            cX.p5 || null != d
                ? (0, a.jsxs)(tu.rX, {
                      children: [
                          cX.p5
                              ? (0, a.jsx)(tu.Dr, {
                                    id: "copy-link",
                                    label: es.intl.string(es.t.WqhZss),
                                    icon: rD.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rD.LinkIcon },
                                    action: () => (0, pF.V)(l, t),
                                })
                              : null,
                          cX.p5
                              ? (0, a.jsx)(tu.Dr, {
                                    id: "copy-project-id",
                                    label: es.intl.string(ei.default["nm/zuU"]),
                                    icon: pT.IdIcon,
                                    leadingAccessory: { type: "icon", icon: pT.IdIcon },
                                    action: () => (0, pF.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, a.jsx)(tu.sL, {
                                    id: "debug",
                                    label: es.intl.string(ei.default.Mt5k9d),
                                    leftIcon: cV.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cV.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != c || w.length > 0
                ? (0, a.jsxs)(tu.rX, {
                      children: [
                          null != c
                              ? (0, a.jsx)(tu.Dr, {
                                    id: "connect-tool",
                                    label: es.intl.string(ei.default.yOIql5),
                                    action: c,
                                })
                              : null,
                          w.map((e) =>
                              (0, a.jsx)(
                                  tu.Dr,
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
                ? (0, a.jsxs)(tu.rX, {
                      children: [
                          g
                              ? (0, a.jsx)(tu.Dr, {
                                    id: "unpublish",
                                    label: es.intl.string(ei.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e2.Ay.getProject(t);
                                        null != e && (0, pU.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, a.jsx)(tu.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: es.intl.string(ei.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e2.Ay.getProject(t);
                                        null != e && (0, pU.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, a.jsx)(tu.Dr, {
                              id: "delete",
                              label: es.intl.string(es.t.oyYWHE),
                              color: "danger",
                              action: p,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, a.jsx)(tu.rX, {
                      children: (0, a.jsx)(tu.Dr, {
                          id: "unpublish-from-server",
                          label: es.intl.string(ei.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e2.Ay.getProject(t);
                              null != e && (0, pG.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function pH(e) {
    let t = i.useRef(null),
        n = es.intl.string(es.t["UKOtz+"]);
    return (0, a.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(pW, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)(v.A.Icon, {
                ref: t,
                icon: sd.MoreHorizontalIcon,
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
var pV = n(663417),
    pX = n(31300),
    pY = n(646270),
    pZ = n(831453),
    pQ = n(358618),
    pJ = n(70688),
    p0 = n(80291),
    p1 = n(64656),
    p2 = n(152916),
    p3 = n(899434),
    p5 = n(65051),
    p4 = n(51906),
    p7 = n(851767),
    p8 = n(555755),
    p6 = n(150981),
    p9 = n(113494),
    ge = n(86147),
    gt = n(729475),
    gn = n(12470),
    gl = n(811893),
    gr = n(387758),
    ga = n(715482),
    gi = n(429582),
    gs = n(475815);
function gu(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: i,
            fullscreenFrame: s,
            onTogglePopout: u,
            poppedOut: c,
            onCloseMenu: d,
        } = e,
        f = (function (e, t) {
            let n = (0, pn.cR)(e?.id ?? null),
                l = (0, eM.Zv)(t),
                r = (0, o.bG)(
                    [hY.A, mO.A],
                    () => null != e && hY.A.getWindowOpen(lH.MLl.ACTIVITY_POPOUT) && mO.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tL.x1)(e) || r || l) return null;
            let a = (0, pn.fl)(e.id);
            return null != a && (0, gs.Ub)(a) ? { active: n, toggle: () => (0, pn.U8)(e.id) } : null;
        })(s, t),
        m = n ? mX.PlayIcon : p9.PauseIcon,
        h = f?.active === !0 ? ge.FullscreenExitIcon : gt.FullscreenEnterIcon,
        p = c ? gn.WindowReturnIcon : gl.WindowLaunchIcon,
        g = es.intl.string(ei.default.WjdaFw),
        x = (0, pf.UJ)(t),
        v = null != x ? (0, gi.FO)(x) : null;
    return (0, a.jsx)(ts.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": es.intl.string(es.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, a.jsxs)(tu.rX, {
            children: [
                (0, a.jsx)(tu.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: es.intl.string(n ? ei.default.ZKd2Cw : ei.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != f
                    ? (0, a.jsx)(tu.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: es.intl.string(f.active ? es.t.Z7MyNB : es.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, a.jsx)(tu.Dr, {
                          id: "toggle-popout",
                          icon: p,
                          leadingAccessory: { type: "icon", icon: p },
                          label: es.intl.string(c ? es.t["NKV/MO"] : es.t["3Zypbv"]),
                          subtext: i && !c ? g : void 0,
                          disabled: i && !c,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, a.jsx)(tu.Dr, {
                          id: "open-devtools",
                          icon: gr.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gr.AngleBracketsIcon },
                          label: es.intl.string(ei.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function go(e) {
    let t = i.useRef(null),
        n = es.intl.string(es.t["UKOtz+"]);
    return (0, a.jsx)(to.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: to.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gu, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: s } = r;
            return (0, a.jsx)(tK.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nz.ChevronSmallDownIcon : ga.ChevronLargeDownIcon,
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
var gc = n(705609);
function gd(e) {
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
function gf(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(tK.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gm(e) {
    var t;
    let n,
        l,
        r,
        s,
        d,
        f,
        m,
        h,
        p,
        x,
        v,
        j,
        y,
        w,
        k,
        A,
        {
            project: C,
            toolbar: S,
            activeMode: I,
            activeTarget: N,
            onCloseApp: E,
            onAdd: _,
            widgetRefreshApplicationId: M,
            previewPaused: R,
            onTogglePreviewPaused: P,
            onTogglePopout: T,
            poppedOut: L,
            agentDrivingPreview: $,
            previewControlsBlocked: D,
            blockedPreviewControlLabel: q,
            previewPanelId: O,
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
        } = S,
        ee = "frame" === I,
        en = (0, p1.A)(z?.id),
        { pending: el, refresh: er } = (0, p0.A)(M),
        ea = et(C.id) && !R,
        eu =
            ((n = (0, tD.A)(C)),
            (l = (0, ui.fL)(C)),
            (r = C?.application_id ?? null),
            (s = C?.id ?? null),
            (f = null != (d = N?.mode === "frame" && N.surface === eQ.U.APP_CHANNEL ? N : null)),
            (m = d?.view?.id ?? null),
            (h = d?.appChannel ?? null),
            (p = (0, o.bG)(
                [lB.A, cc.A, b.default, lz.A, t$.A],
                () => {
                    if (!n || !f || null == l || null == r || null == s) return null;
                    let e = t$.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lB.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lH.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    cc.A.can(lH.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lU.m1)(e, b.default, lz.A) === (0, p5.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, p5.A)(h);
                        return t.find((t) => (0, lU.m1)(t, b.default, lz.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, f, l, r, s, m, h],
            )),
            n
                ? N?.mode === "widget"
                    ? { type: "profile" }
                    : null != l && null != p
                      ? { type: "app_channel", guildId: l, channelId: p }
                      : null
                : null),
        eo =
            ((t = N?.mode === "widget"),
            (x = (0, tD.A)(C)),
            (v = (0, o.bG)([tt.default], () => tt.default.getId())),
            (j = t && ("guild" === C.install_scope || C.owner_user_id === v)),
            (y = x && C.supported_surfaces?.includes(eK.q7.PROFILE_WIDGET) === !0),
            (w = (0, o.bG)(
                [e2.Ay, tM.A],
                () =>
                    "user" === C.install_scope &&
                    (e2.Ay.getIntegrationStatus(C.id) ?? tM.A.getIntegrationStatus(C.id))
                        ?.owner_authorization_revoked === !0,
                [C.id, C.install_scope],
            )),
            (k = j && y && !w),
            i.useEffect(() => {
                k && (0, p4.yO)((0, iK.eO)(v));
            }, [k, v]),
            (A = (0, o.bG)(
                [p7.A],
                () => {
                    if (!k) return !1;
                    let e = p7.A.getUserProfile(v);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, sU.E)(e, C.application_id));
                },
                [k, v, C.application_id],
            )),
            t ? (j && !k ? "publish_first" : x && null != A ? (A ? "add" : "open") : null) : null),
        ec = i.useCallback(
            () =>
                (0, p3.D5)({
                    type: "profile_widget",
                    guildId: "guild" === C.install_scope ? (C.guild_id ?? void 0) : void 0,
                    applicationId: C.application_id,
                }),
            [C.application_id, C.guild_id, C.install_scope],
        ),
        ed = (0, p8.A)(C, ec, { showToast: c.P0, turnOnServerWidget: p6.A }),
        em = ee ? (0, p2.A)(z) : null,
        eh = es.intl.string(ei.default.B6hJQC),
        ep = null;
    if ("publish_first" === eo) {
        let e = es.intl.string(ei.default.kDnsfQ);
        ep = (0, a.jsx)(ef.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, a.jsx)(g.$, {
                variant: "primary",
                size: "sm",
                text: eh,
                "aria-label": `${eh}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eo
            ? (ep = (0, a.jsx)(g.$, {
                  variant: "primary",
                  size: "sm",
                  text: eh,
                  loading: ed.adding,
                  disabled: ed.disabled,
                  onClick: ed.add,
              }))
            : "open" === eo
              ? (ep = (0, a.jsx)(g.$, {
                    variant: "secondary",
                    size: "sm",
                    text: es.intl.string(ei.default["+W6q0F"]),
                    onClick: ec,
                }))
              : eu?.type === "app_channel" &&
                (ep = (0, a.jsx)(g.$, {
                    variant: "secondary",
                    size: "sm",
                    text: es.intl.string(ei.default.BNaTA3),
                    onClick: () => (0, p3.D5)(eu),
                }));
    let eg = null;
    "widget" === I
        ? null != M &&
          (eg = (0, a.jsx)(gf, {
              icon: pV.RefreshIcon,
              label: es.intl.string(ei.default["/nOi5n"]),
              disabled: el,
              onClick: er,
          }))
        : (0, tL.x1)(K) &&
          (eg = (0, a.jsx)(gf, {
              icon: pV.RefreshIcon,
              label: es.intl.string(ei.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ex = q(X),
        ev = q(Q),
        eb =
            null != F || null != eg || ee || en
                ? (0, a.jsxs)("div", {
                      className: G ? gc.RL : gc.Io,
                      children: [
                          F,
                          ee
                              ? (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(gf, {
                                            icon: V ? pX.ScreenIcon : pY.MobilePhoneIcon,
                                            label: ex,
                                            disabled: D,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, a.jsx)(tK.Ay.Icon, {
                                                  icon: pZ.RotateIcon,
                                                  tooltip: ev,
                                                  "aria-label": ev,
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
                          null != em
                              ? (0, a.jsx)(gf, {
                                    icon: em.muted ? pQ.VoiceXIcon : tm.VoiceNormalIcon,
                                    label: em.label,
                                    onClick: em.toggle,
                                })
                              : null,
                          en
                              ? (0, a.jsx)(gf, {
                                    icon: pJ.DoorExitIcon,
                                    label: es.intl.string(ei.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, a.jsx)(go, {
                                    projectId: C.id,
                                    previewPaused: R,
                                    pauseDisabled: !R && $,
                                    onTogglePreviewPaused: P,
                                    drawing: ea,
                                    fullscreenFrame: R ? null : z,
                                    onTogglePopout: T,
                                    poppedOut: L,
                                    smallChevron: G,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, a.jsxs)("div", {
        className: u()(gc.M0, { [gc.fR]: G }),
        onFocus: G ? gd : void 0,
        children: [
            (0, a.jsx)(tN, {
                targets: U,
                activeTarget: N,
                projectName: C.name,
                onSelect: B,
                onAdd: _,
                panelId: O,
                solid: G,
            }),
            (0, a.jsxs)("div", { className: gc.o1, children: [G ? null : ep, eb, G ? ep : null] }),
        ],
    });
}
var gh = n(962998),
    gp = n(278416),
    gg = n(456106),
    gx = n(995273),
    gv = n(580342),
    gb = n(134431),
    gj = n(118512),
    gy = n(78921),
    gw = n(98329);
let gk = {
        ...gy.P,
        name: gp.TagIcon,
        description: dU.CircleInformationIcon,
        icon: uW.ImageIcon,
        cover: gg.ImageTextIcon,
        permission: sN.ShieldIcon,
    },
    gA = [
        { group: "added", label: () => es.intl.string(ei.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => es.intl.string(ei.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => es.intl.string(ei.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => es.intl.string(ei.default.TK2mQq), color: "text-feedback-warning" },
    ];
function gC(e) {
    let { change: t } = e,
        n = gk[t.icon];
    if ("cant_add" === t.group)
        return (0, a.jsxs)("li", {
            className: gw.ml,
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: gw.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: gw.xZ,
                    children: (0, a.jsx)(p.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, a.jsx)("div", {
                          className: gw.qn,
                          children: (0, a.jsx)(p.E, {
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
        className: gw.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: gw.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: l ? gw.Ep : gw.xZ,
                children: (0, a.jsx)(p.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, a.jsx)("div", {
                      className: gw.qn,
                      children: (0, a.jsx)(p.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function gS(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, e5.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: d,
            pendingBotPermissions: f,
            viewPlacement: m,
            appChannelsLimitCaption: x,
            removedAppChannelIds: v,
        } = (0, gb._k)(l),
        b = o.length > 0 || d,
        j = u.length > 0,
        y = o.length > 0 || u.some((e) => "cant_add" !== e.group),
        w = y || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        k = i.useId(),
        A = `${k}-summary`,
        C = i.useRef(null);
    ((0, gv.A)(l),
        i.useEffect(() => {
            C.current?.focus({ preventScroll: !0 });
        }, []));
    let S = s?.status?.publishedAt,
        I = null == S ? 0 / 0 : Date.parse(S);
    return (0, a.jsxs)("div", {
        ref: C,
        className: gw.SW,
        role: "dialog",
        "aria-labelledby": k,
        tabIndex: -1,
        children: [
            (0, a.jsxs)("div", {
                className: gw.Qs,
                children: [
                    (0, a.jsxs)("div", {
                        className: gw.wx,
                        children: [
                            (0, a.jsx)(h.D, {
                                id: k,
                                variant: "heading-md/semibold",
                                children: es.intl.string(ei.default.XhR1Pu),
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: es.intl.string(y ? ei.default.VkrhaO : ei.default.zujdWF),
                            }),
                        ],
                    }),
                    b || j
                        ? (0, a.jsxs)("div", {
                              className: gw.TN,
                              children: [
                                  b
                                      ? (0, a.jsxs)("section", {
                                            className: gw.Os,
                                            "aria-labelledby": A,
                                            children: [
                                                (0, a.jsx)(p.E, {
                                                    id: A,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: es.intl.string(ei.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, a.jsx)("ul", {
                                                          className: gw.QW,
                                                          children: o.map((e, t) =>
                                                              (0, a.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: gw.lW,
                                                                      children: [
                                                                          (0, a.jsx)("span", {
                                                                              className: gw.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, a.jsx)("div", {
                                                                              className: gw.g5,
                                                                              children: (0, a.jsx)(p.E, {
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
                                                          className: gw.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, a.jsx)(p.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: es.intl.string(ei.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  gA.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${k}-${t}`;
                                      return (0, a.jsxs)(
                                          "section",
                                          {
                                              className: gw.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, a.jsx)(p.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, a.jsx)("ul", {
                                                      className: gw.Ge,
                                                      children: r.map((e) => (0, a.jsx)(gC, { change: e }, e.key)),
                                                  }),
                                                  "cant_add" === t && null != x
                                                      ? (0, a.jsx)(p.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-feedback-warning",
                                                            children: x,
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
                className: gw.qr,
                children: [
                    (0, a.jsx)("div", {
                        className: gw.Ub,
                        children: Number.isNaN(I)
                            ? null
                            : (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: es.intl.formatToPlainString(ei.default.NuKw7I, { time: (0, gx.jb)(I) }),
                              }),
                    }),
                    (0, a.jsx)(g.$, {
                        variant: w ? "primary" : "secondary",
                        text: es.intl.string(ei.default["120EFN"]),
                        disabled: null == s || s.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: a, entryPoint: i } = e;
                                    (0, gj.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, t_.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, c.P0)({
                                                    text: es.intl.string(ei.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, e5.FZ)(
                                            r,
                                            i,
                                            a,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, gj.zv)(r, !1);
                                    }
                                })(t, f, m, v));
                        },
                    }),
                ],
            }),
        ],
    });
}
function gI(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, gj.d8)(t),
        s = i.useCallback(() => {
            ((0, gj.GC)(), n.current?.focus());
        }, [n]);
    return (0, a.jsx)(to.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, tV.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, gj.GC)();
        },
        renderPopout: () => (null == r ? null : (0, a.jsx)(gS, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var gN = n(323140);
function gE() {
    return (0, a.jsx)(lh.y, { type: lh.t.SPINNING_CIRCLE_SIMPLE, className: gN.Hv, itemClassName: gN.C5 });
}
function g_(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: u, text: o, hint: c } = n,
        d = (0, s4.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, gb._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, gj.sB)(t.id),
        h = (0, gj.ZJ)(t.id),
        p = (0, pO.UC)(t.id),
        x = i.useRef(null),
        v = m || "publishing" === s,
        b = c ?? ("up_to_date" === s ? es.intl.string(ei.default.fkonYz) : null);
    return null != r && ("guild" === t.install_scope || "secondary" !== f || v || h)
        ? (0, a.jsx)("div", {
              className: gN.As,
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, gh.dx)(t.id);
                        },
              onContextMenu:
                  null == p
                      ? void 0
                      : (e) => {
                            (0, ds.jA)(e, () =>
                                (0, a.jsx)(ts.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": es.intl.string(es.t.ogxXGq),
                                    onClose: ds.Z_,
                                    onSelect: ds.Z_,
                                    children: (0, a.jsx)(tu.Dr, {
                                        id: "unpublish-from-server",
                                        label: es.intl.string(ei.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, pG.A)({ project: t, target: p, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, a.jsx)(gI, {
                  projectId: t.id,
                  buttonRef: x,
                  children: (e) =>
                      (0, a.jsx)(ef.m, {
                          text: e ? null : b,
                          targetElementRef: x,
                          children: (0, a.jsx)(g.$, {
                              buttonRef: x,
                              size: "sm",
                              variant: v ? "primary" : f,
                              icon: v ? gE : void 0,
                              text:
                                  m && "publishing" !== s
                                      ? es.intl.string(ei.default.Rhx0rn)
                                      : "secondary" === u
                                        ? es.intl.string(ei.default["120EFN"])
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
var gM = n(845079),
    gR = n(631417);
function gP(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: s = !1 } = e,
        u = es.intl.string(ei.default.FzfmQ8);
    return (0, a.jsx)(v.A, {
        hideSearch: !0,
        toolbar: n,
        className: gR.wx,
        "aria-label": t,
        children: (0, a.jsxs)("div", {
            className: gR.QF,
            children: [
                null == r
                    ? (0, a.jsx)(ub.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nl.A.colors.ICON_STRONG,
                          className: gR.Kk,
                      })
                    : null,
                null != l
                    ? (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)(v.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, a.jsx)(v.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r && null != i
                    ? (0, a.jsx)(ef.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, a.jsx)(em.D, {
                              className: gR.FF,
                              onClick: i,
                              "aria-label": u,
                              children: (0, a.jsx)(gM.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, a.jsx)(v.A.Title, { className: gR.Qw, wrapperClassName: gR.DD, children: t }),
                s
                    ? (0, a.jsxs)(p.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: gR.qY,
                          children: [
                              (0, a.jsx)(l4.PencilIcon, {
                                  size: "xxs",
                                  color: nl.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              es.intl.string(ei.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var gT = n(606128);
function gL(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: y, onBack: w, guildId: k } = e,
        A = i.useContext(eF.A),
        [C] = i.useState(() => (null != A ? eU.A.getProjectView(A) : null)),
        [S, E] = i.useState(C?.chatOpen ?? !0),
        [M, R] = i.useState(C?.debugOpen ?? !1);
    i.useEffect(() => {
        null != A && (0, eG.g7)(A, { chatOpen: S, debugOpen: M });
    }, [A, S, M]);
    let P = i.useCallback(
            (e) => {
                null != A && (0, eG.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        T = (0, e_.Qy)(),
        L = (0, eR.f)("ConjureSelectedProjectScreen"),
        $ = i.useCallback(() => E(!0), []),
        D = i.useCallback(() => {
            (R(!1), E(!0));
        }, []),
        { restoreState: q, handleRestoreVersion: O } = (function (e, t) {
            let [n, l] = i.useState(null),
                r = e?.id ?? null,
                a = i.useRef(r),
                s = i.useRef(!0),
                u = i.useRef(!1);
            return (
                (a.current = r),
                i.useEffect(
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
                    handleRestoreVersion: i.useCallback(
                        function (n) {
                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (null == e || u.current) return;
                            let o = e.id;
                            function d() {
                                return s.current && a.current === o;
                            }
                            ((u.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eD.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (i &&
                                                    d() &&
                                                    (0, c.P0)({
                                                        text: es.intl.formatToPlainString(ei.default.Z4n6LX, {
                                                            title: (0, e$.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eq.c)(o, r);
                                                null != e && (0, c.P0)({ text: e, variant: "critical" });
                                            }
                                            d() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            d() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, c.P0)({
                                                    text: es.intl.string(ei.default["PSdo+w"]),
                                                    variant: "critical",
                                                }));
                                        },
                                    )
                                    .finally(() => {
                                        d() && (u.current = !1);
                                    }));
                        },
                        [e, t],
                    ),
                }
            );
        })(s, D),
        F = s?.id ?? null,
        G = (0, eO.bP)(),
        U = G?.blocking === !0 && G.projectId === F,
        {
            integrationStatus: B,
            isPreviewApplicationLoading: V,
            checkingIntegration: X,
            previewReady: J,
            hasFrame: ee,
        } = (function (e) {
            let [t, n] = i.useState(null),
                l = e?.id ?? null,
                r = i.useRef(l),
                a = i.useRef(null);
            r.current = l;
            let s = (0, o.bG)(
                    [e2.Ay, tM.A],
                    () => (null == l ? null : (e2.Ay.getIntegrationStatus(l) ?? tM.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: c } = (0, e6.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                p = (0, eZ.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: f,
                    integrationInstalled: s?.integration_installed ?? null,
                    botPermissionsChanged: h,
                });
            i.useEffect(() => {
                p &&
                    !d &&
                    null != u &&
                    (async function (e) {
                        try {
                            await (0, e6.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, p, u]);
            let g = i.useCallback(async () => {
                if (null == l || r.current !== l) return;
                a.current?.abort();
                let e = new AbortController();
                ((a.current = e), n(null));
                try {
                    await ((0, t_.CG)(l)?.catch(() => (0, t_.U1)(l, e.signal)) ?? (0, t_.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || a.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                i.useEffect(
                    () => (
                        g(),
                        () => {
                            (a.current?.abort(), (a.current = null));
                        }
                    ),
                    [g],
                ),
                {
                    integrationStatus: s,
                    isPreviewApplicationLoading: c,
                    checkingIntegration: d,
                    previewReady: f,
                    hasFrame: m,
                }
            );
        })(s),
        ec =
            (0, o.bG)([t$.A], () => (null == F ? void 0 : t$.A.getPublishStatus(F)?.previewAppChannels), [F]) ??
            B?.preview_app_channels,
        ed = (0, o.bG)([t$.A], () => (null == F ? void 0 : t$.A.getPublishStatus(F)?.views?.views), [F]),
        ef = (0, o.bG)([t$.A], () => (null == F ? null : (t$.A.getPublishStatus(F)?.publishState ?? null)), [F]),
        em = (0, o.bG)(
            [eS.Ay],
            () => {
                if (null == F) return !1;
                let e = eS.Ay.getConnState(F);
                return "failed" === e || "closed" === e;
            },
            [F],
        ),
        eh = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, o.cf)(
                [t$.A],
                () => {
                    let t = null == e ? null : t$.A.getPublishStatus(e);
                    return {
                        externalApp: t?.externalApp ?? null,
                        externalAppDisabled: t?.externalAppDisabled === !0,
                        externalAppTitle: t?.externalAppTitle ?? null,
                        externalAppBody: t?.externalAppBody ?? null,
                    };
                },
                [e],
            );
            return i.useMemo(
                () =>
                    null == t
                        ? null
                        : {
                              title: l ?? es.intl.string(ei.default.sU2td9),
                              body: r ?? es.intl.format(ei.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(F),
        ep = (0, o.bG)([b.default], () => b.default.getCurrentUser()?.id),
        eg = (0, o.bG)([eS.Ay], () => null != F && eS.Ay.isAccessRefused(F, ep), [F, ep]),
        {
            availability: ex,
            activeMode: ev,
            setMode: eb,
            frameSurface: ej,
            frameSurfaceOptions: ey,
            setFrameSurface: ew,
            appChannel: eA,
            setAppChannel: eC,
            view: eI,
            setView: eN,
            frameLaunchParams: eW,
            widgetApplicationId: eH,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: a,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: c = !1,
                    supportsOverlay: d = !1,
                    previewAppChannels: f = tr,
                    previewViews: m = ta,
                    initialSelection: h,
                    onSelectionChange: p,
                } = e,
                [g, x] = i.useState(h?.mode ?? null),
                [v, b] = i.useState(h?.frameSurface ?? null),
                [j, y] = i.useState(h?.appChannel ?? null),
                [w, k] = i.useState(h?.view ?? null),
                [A, C] = i.useState(t);
            A !== t && (C(t), null != A && (x(null), b(null), y(null), k(null)));
            let S = i.useRef(p);
            (i.useLayoutEffect(() => {
                S.current = p;
            }),
                i.useEffect(() => {
                    S.current?.({ mode: g, frameSurface: v, appChannel: j, view: w });
                }, [g, v, j, w]));
            let I = null != n && n === t ? n : null,
                N = (0, o.bG)([tt.default], () => tt.default.getId()),
                { applicationWidgetConfig: E } = (0, e8.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, eZ.yZ)({
                    widgetTop: _?.[e7.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[e7.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[e7.m.MINI_PROFILE] != null,
                }),
                R = null != I && (c ? M.hasMainCard : M.hasAny),
                { data: P } = (0, e6.YY)(n ?? void 0),
                T = null != n && P?.bot?.id != null,
                { data: L, isLoading: $ } = (0, e6.YY)(t ?? void 0),
                D = l || (0, te.X)(L),
                q = null != t && $ && null == L,
                O = (0, eZ.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: R, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eZ.Xm)({
                    installScope: a,
                    ...O,
                    hasFrame: O.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = i.useMemo(() => (0, tn.ku)(r, m), [r, m]),
                {
                    frameSurface: B,
                    view: z,
                    appChannel: K,
                } = (0, tn.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = z?.id ?? K,
                H = i.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                i.useEffect(() => {
                    null != t && (0, tl.sY)(t, B, W);
                }, [t, B, W]),
                i.useEffect(() => {
                    if (null == t) return;
                    let e = F
                            ? m.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : f.length > 1
                              ? f
                              : [],
                        n = U.map(tn.BR),
                        l = !F && (0 === e.length || U.includes(eQ.U.MAIN));
                    for (let r of (0, tl.Mm)(t)) {
                        let t = (0, tl._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === eQ.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e9.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: q,
                    activeMode: q ? null : (0, eZ.Qs)(g, G),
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
            applicationId: s?.preview_application_id ?? null,
            previewApplicationId: s?.preview_application_id ?? null,
            declaredActivity: ee,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: B?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: B?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(eK.q7.OVERLAY) === !0,
            previewAppChannels: ec,
            previewViews: ed,
            initialSelection: C?.previewSelection,
            onSelectionChange: P,
        }),
        eV = eX(s);
    ((0, eY.x)(F, (e) => {
        ex.modes.includes(e) && eb(e);
    }),
        eE(F, () => {
            (E(!0), R(!0));
        }));
    let eJ = ex.modes.includes("frame"),
        e0 = (0, o.bG)([ez.A], () => ez.A.isPaused(F), [F]),
        e1 = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: a,
                    previewAppChannels: s,
                    previewViews: u,
                    frameLaunchParams: c,
                    setMode: d,
                    setFrameSurface: f,
                    setAppChannel: m,
                    setView: h,
                } = e,
                p = i.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return e.flatMap((e) =>
                                "frame" === e && l.length > 0
                                    ? l.map((t) => ({
                                          mode: e,
                                          surface: eQ.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === eQ.U.APP_CHANNEL && n.length > 1
                                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                                : [{ mode: e, surface: t }],
                                        )
                                      : [{ mode: e }],
                            );
                        })(n, a, s, u),
                    [n, a, s, u],
                ),
                g = i.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (f(e.surface), null != e.appChannel && m?.(e.appChannel), null != e.view && h?.(e.view.id)),
                            d(e.mode));
                    },
                    [m, f, d, h],
                ),
                x = (0, o.bG)([tT.A], () => tT.A.isBuilderPreviewMobile()),
                v = es.intl.string(x ? ei.default.tKGF0Q : ei.default.peqEOY),
                b = i.useCallback(() => (0, eB.GG)(!x), [x]),
                j = (0, o.bG)([tT.A], () => tT.A.isBuilderPreviewLandscape()),
                y = es.intl.string(j ? ei.default.tunI2l : ei.default.DoNdjA),
                w = i.useCallback(() => (0, eB.Lw)(!j), [j]),
                k = (0, tl.jS)(t),
                A = c?.customId,
                C = i.useMemo(() => (0, tl.Op)(k, r, A), [k, r, A]),
                S = i.useMemo(
                    () =>
                        p.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, tl.Op)(k, e.surface, t)];
                        }),
                    [p, k, A],
                ),
                I = (0, tP.A)(t?.preview_application_id ?? null, C),
                N = (0, tP.A)(t?.preview_application_id ?? null, tL.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, tL.x1)(E) && E.data.proxyTicketRefreshing,
                M = i.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, tl.Mm)(E.applicationId))
                            (0, tL.x1)(e) && !e.data.proxyTicketRefreshing && tR.A.refreshProxyTicket(e.id);
                }, [l, E, _]);
            return {
                previewTargetOptions: p,
                handleSelectPreviewTarget: g,
                mobilePreview: x,
                mobilePreviewLabel: v,
                handleToggleMobilePreview: b,
                landscapePreview: j,
                rotatePreviewLabel: y,
                handleRotatePreview: w,
                previewSurface: C,
                backgroundPreviewSurfaces: S,
                previewFrame: I,
                refreshFrame: E,
                isRefreshing: _,
                handleRefresh: M,
            };
        })({
            project: s,
            modes: ex.modes,
            activeMode: ev,
            frameSurface: ej,
            frameSurfaceOptions: ey,
            previewAppChannels: ec,
            previewViews: ed,
            frameLaunchParams: eW,
            setMode: eb,
            setFrameSurface: ew,
            setAppChannel: eC,
            setView: eN,
        }),
        { previewSurface: ti, backgroundPreviewSurfaces: ts, previewFrame: tu } = e1,
        to = (0, x.A)(tu),
        tc = eJ && !e0,
        td = et(F),
        tf = to.isPoppedOut ? ei.default.pmkK8i : e0 ? ei.default.Yet11p : null,
        tm = null != tf;
    function th(e) {
        return null == tf ? e : es.intl.formatToPlainString(tf, { label: e });
    }
    let tp = i.useCallback(() => E(!1), []),
        {
            designFeedbackActive: tg,
            designFeedbackToggleRef: tx,
            agentDrivingPreview: tv,
            designFeedbackLabel: tb,
            handleToggleDesignFeedback: tj,
        } = (function (e, t, n) {
            let { active: l } = _(e);
            i.useEffect(() => {
                null != e && l && !t && N(e);
            }, [e, l, t]);
            let r = i.useRef(null),
                a = (0, eM.Zv)(e),
                s = es.intl.string(a ? ei.default.Sme0T0 : l ? ei.default.vn5Rzu : ei.default["cl/Jyl"]),
                u = i.useCallback(() => {
                    if (null != e) {
                        if (l) return void N(e);
                        (n(), I(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: a,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(F, tc && (!to.isPoppedOut || td), D),
        [ty] = i.useState(() => j.isPlatformEmbedded && (0, tE.qM)());
    i.useEffect(() => {
        null != F && td && !tc && Z(F);
    }, [F, td, tc]);
    let tw = i.useCallback(() => {
            null != F &&
                (D(),
                (function (e) {
                    let t = W(e);
                    if (null != t) {
                        t.active || H(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = z.getState();
                    z.setState({ byProject: { ...n, [e]: K } });
                })(F),
                Q(F, "marker"));
        }, [F, D]),
        tk = i.useCallback(
            (e) => {
                if (null != F) {
                    D();
                    for (let t of ((eu = { projectId: F, text: e }), eo)) t();
                }
            },
            [F, D],
        ),
        tA = i.useCallback(() => {
            null != F && Y(F);
        }, [F]),
        tC =
            tm && !td
                ? th(es.intl.string(ei.default["XWU+XF"]))
                : es.intl.string(td ? ei.default.tuQ5f3 : tv ? ei.default.agwlrD : ei.default["XWU+XF"]),
        tI = tm ? th(es.intl.string(ei.default["cl/Jyl"])) : tb,
        tN = i.useCallback(() => {
            R((e) => !e && (E(!0), !0));
        }, []),
        tG = i.useCallback(() => R(!1), []),
        tB = i.useCallback(() => {
            null != F && (0, eB._j)(F);
        }, [F]),
        tz = i.useCallback(() => {
            null != F && (e0 ? (0, eB._j)(F) : (0, eB.di)(F, tu?.id));
        }, [F, e0, tu?.id]),
        tK = i.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = tu?.id), (0, eS.Bn)(e), (0, e9.r)(t), (0, eB.rO)(e)), w());
        }, [s, tu?.id, w]),
        tW =
            ((t = (0, ea.z)(s)),
            (l = i.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, er.vt)(e);
                    null != n
                        ? (0, c.P0)({ text: n, variant: "critical" })
                        : (0, en.A)({
                              title: es.intl.formatToPlainString(ei.default["Gm+u1+"], { name: s.name }),
                              subtitle: es.intl.string(ei.default.M7H3sJ),
                              confirmText: es.intl.string(ei.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  $();
                                  try {
                                      await (0, el.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, c.P0)({ text: (0, el.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, $],
            )),
            { onExport: t, onImport: (r = (0, er.yN)(l)).open, importInput: r.input }),
        tH = i.useCallback(async () => {
            null == F ||
                (await (async function (e, t) {
                    return (0, e3.Qq)(e2.Ay.getIntegrationStatus(e))
                        ? (await (0, e4.b)(e), e2.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, e5.vL)(e, t)) !== "failed";
                })(F, k)) ||
                (0, c.P0)({ text: es.intl.string(ei.default.ThLkCA), variant: "critical" });
        }, [F, k]),
        tV = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eK._7)(e),
                a = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && a && t?.preview_ready === !0 && (0, e3.Qq)(t),
                u = (0, o.bG)([eS.Ay], () => null != l && eS.Ay.isPreviewBotReady(l), [l]),
                [c, d] = i.useState(null);
            u && null != l && c !== l && d(l);
            let f = s && c !== l;
            return (
                i.useEffect(() => {
                    if (!f || null == l) return;
                    let e = setTimeout(() => d(l), 5e3);
                    return () => clearTimeout(e);
                }, [f, l]),
                f
            );
        })(s, B, ev)
            ? (0, eZ.aN)(ev, {
                  installScope: s?.install_scope ?? null,
                  previewReady: J,
                  integrationInstalled: B?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: tH, loading: V }
                : X && null == B
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        tX = (0, o.bG)([e2.Ay], () => null != F && e2.Ay.isProjectDeleting(F), [F]);
    i.useEffect(() => {
        ((null == s && y) || tX) && w();
    }, [s, y, tX, w]);
    let tY = (0, tq.A)(F, k, X || V),
        { publishOptions: tZ, pendingChanges: tQ } = tY,
        tJ = (0, tD.A)(s),
        t0 = i.useCallback(() => {
            null != s && (0, tO.A)(s, k);
        }, [s, k]),
        t1 = "frame" === ev && !e0 && (0, tL.x1)(tu) && (to.isPoppedOut || to.canPopout),
        t2 = i.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: q?.status === "restoring",
                    onRestoreVersion: (e, t) => O(e, t, !0),
                }),
                    (0, eL.mM)(async () => {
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
        }, [s, q?.status, O]);
    (0, eT.z)(F, t2);
    let t3 = null == s || eg ? void 0 : () => (0, tF.A)(s.id, { guildId: k, isPreview: !0, onOpenChat: $ }),
        t5 = ex.modes.includes("widget") && "available" === ex.profileState ? eH : null,
        t4 = null != eh,
        t7 = null == s || t4 ? null : (0, a.jsx)(g_, { project: s, button: tY }),
        t8 = es.intl.string(ei.default.FzfmQ8),
        t6 = es.intl.string(ei.default.xjJAQm),
        t9 = (0, a.jsx)(gP, {
            title: s?.name ?? es.intl.string(ei.default.G1WwgK),
            project: s,
            onOpenProjectSettings: t3,
            draft: tQ && !t4,
            actions:
                null == s
                    ? null
                    : (0, a.jsxs)("div", {
                          className: gN.FO,
                          children: [
                              (0, a.jsx)(ek, { projectId: s.id, guildId: k }),
                              null != t3
                                  ? (0, a.jsx)(v.A.Icon, {
                                        icon: d.SettingsIcon,
                                        tooltip: t8,
                                        "aria-label": t8,
                                        onClick: t3,
                                    })
                                  : null,
                              (0, a.jsx)(pH, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, e2.PV)(s),
                                  onExport: tW.onExport,
                                  onHistory: t2,
                                  onConnectTool: L ? () => (0, eP.A)(s.id) : void 0,
                                  onToggleDebug: T ? tN : void 0,
                                  debugOpen: M,
                                  onRemix: tJ && (null == eh || eh.disabled) && (0, e2.H_)(s) ? t0 : void 0,
                              }),
                              (0, a.jsxs)("div", {
                                  className: gN.Cl,
                                  children: [(0, a.jsx)(tU, { projectId: s.id }), t7],
                              }),
                              S || eg
                                  ? null
                                  : (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            (0, a.jsx)("div", { className: gN.YJ, "aria-hidden": !0 }),
                                            (0, a.jsx)(v.A.Icon, {
                                                icon: f.PanelOpenIcon,
                                                tooltip: t6,
                                                "aria-label": t6,
                                                onClick: $,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        ne = i.useId(),
        nt = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: eQ.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(ev, ej, eA, eI),
        nn = eJ
            ? ty
                ? (0, a.jsx)(v.A.Icon, {
                      icon: m.ExperimentalDirectSelectIcon,
                      tooltip: tC,
                      "aria-label": tC,
                      role: "switch",
                      "aria-checked": td,
                      selected: td,
                      disabled: (tm || tv) && !td,
                      onClick: td ? tA : tw,
                  })
                : (0, a.jsx)(v.A.Icon, {
                      ref: tx,
                      icon: m.ExperimentalDirectSelectIcon,
                      tooltip: tI,
                      "aria-label": tI,
                      role: "switch",
                      "aria-checked": tg,
                      selected: tg,
                      disabled: tm || tv,
                      onClick: tj,
                  })
            : null,
        nl =
            null != s && (null == ef ? em : "nothing_built" !== ef)
                ? (0, a.jsx)(gm, {
                      solid: L,
                      editToggle: nn,
                      project: s,
                      toolbar: e1,
                      activeMode: ev,
                      activeTarget: nt,
                      onCloseApp: tK,
                      onAdd: tk,
                      widgetRefreshApplicationId: t5,
                      previewPaused: e0,
                      onTogglePreviewPaused: tz,
                      onTogglePopout: t1 ? (to.isPoppedOut ? to.popIn : to.popOut) : void 0,
                      poppedOut: to.isPoppedOut,
                      agentDrivingPreview: tv,
                      previewControlsBlocked: tm,
                      blockedPreviewControlLabel: th,
                      previewPanelId: ne,
                  })
                : null;
    return (0, a.jsxs)("div", {
        className: u()(gN.nj, gT.T),
        children: [
            tW.importInput,
            (0, a.jsx)("main", {
                className: gN.JX,
                children: U
                    ? (0, a.jsx)("div", {
                          className: gN.j5,
                          children: (0, a.jsx)("div", {
                              className: gN.sD,
                              children: (0, a.jsx)(h.D, {
                                  variant: "heading-lg/semibold",
                                  children: es.intl.string(ei.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, a.jsxs)("div", {
                            className: gN.j5,
                            children: [
                                t9,
                                (0, a.jsxs)("div", {
                                    className: gN.sD,
                                    children: [
                                        (0, a.jsx)(h.D, {
                                            variant: "heading-lg/semibold",
                                            children: es.intl.string(ei.default.G1WwgK),
                                        }),
                                        (0, a.jsx)(p.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: es.intl.string(ei.default.fINulo),
                                        }),
                                        (0, a.jsx)(g.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: es.intl.string(ei.default["WFJ/vb"]),
                                            onClick: () => (0, t_.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : eg
                        ? (0, a.jsxs)("div", {
                              className: gN.j5,
                              children: [
                                  t9,
                                  (0, a.jsx)("div", {
                                      className: gN.sD,
                                      children: (0, a.jsx)(h.D, {
                                          variant: "heading-lg/semibold",
                                          children: es.intl.string(ei.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : null != eh
                          ? (0, a.jsx)(e5.bI.Provider, {
                                value: tZ,
                                children: (0, a.jsxs)("div", {
                                    className: gN.j5,
                                    children: [
                                        t9,
                                        (0, a.jsxs)("div", {
                                            className: gN.$b,
                                            children: [
                                                (0, a.jsx)(h.D, { variant: "heading-lg/semibold", children: eh.title }),
                                                (0, a.jsx)(p.E, {
                                                    variant: "body-md/normal",
                                                    color: "text-muted",
                                                    children: eh.body,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            })
                          : (0, a.jsx)(e5.bI.Provider, {
                                value: tZ,
                                children: (0, a.jsx)(
                                    pR,
                                    {
                                        projectId: s.id,
                                        designFeedbackToggleRef: tx,
                                        applicationId: s.preview_application_id,
                                        previewApplicationId: s.preview_application_id,
                                        surface: ti,
                                        frameLaunchParams: eW,
                                        backgroundPreviewSurfaces: ts,
                                        header: t9,
                                        controlBar: nl,
                                        solidToolbar: L,
                                        previewPanelId: null == nl ? void 0 : ne,
                                        previewPanelLabelledBy: null == nl || null == nt ? void 0 : tS(ne, nt),
                                        chatOpen: S,
                                        onCloseChat: tp,
                                        debugOpen: T && M,
                                        onCloseDebug: tG,
                                        onRestoreVersion: O,
                                        onImportProject: (0, e2.PV)(s) ? tW.onImport : void 0,
                                        restoreState: q,
                                        previewReady: J,
                                        previewGate: tV,
                                        availability: ex,
                                        activeMode: ev,
                                        widgetApplicationId: eH,
                                        overlayWidgetSize: eV,
                                        previewPaused: e0,
                                        onResumePreview: tB,
                                    },
                                    s.id,
                                ),
                            }),
            }),
        ],
    });
}
