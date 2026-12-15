n.d(t, { A: () => xm });
var l,
    r,
    i = n(477900),
    a = n(582128),
    s = n(503698),
    u = n.n(s),
    o = n(991690),
    c = n(855986),
    d = n(858899),
    f = n(663417),
    m = n(70688),
    h = n(625903),
    g = n(43990),
    p = n(259730),
    x = n(604525),
    v = n(534514),
    b = n(834730),
    j = n(64656),
    y = n(646973),
    w = n(742589),
    k = n(723702),
    A = n(839214);
let I = Object.freeze({ active: !1 }),
    S = Object.freeze({ active: !0 }),
    C = new Map(),
    N = new Set();
function E() {
    for (let e of [...N])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function _(e) {
    C.has(e) || (C.set(e, S), E());
}
function P(e) {
    C.delete(e) && E();
}
function M(e) {
    return (
        N.add(e),
        () => {
            N.delete(e);
        }
    );
}
function R(e) {
    let t = a.useCallback(() => (null == e ? I : (C.get(e) ?? I)), [e]);
    return a.useSyncExternalStore(M, t, t);
}
(n(134528), n(947204));
let T = { past: [], present: [], future: [] };
function L(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function D(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function O(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => D(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: D(e.from, t, n), to: D(e.to, t, n) };
        case "text":
            return { ...e, at: D(e.at, t, n) };
    }
}
function q(e) {
    return e.some((e) => "erase" !== e.kind);
}
function F(e, t) {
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
function $(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function G(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function U(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => G(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = G(e.from, t),
                l = G(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = G(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function B(e) {
    return q(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let z = [3, 6, 12],
    K = [10, 20, 40],
    W = new Map(),
    H = (0, A.D)(() => ({ byProject: {} })),
    V = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: T,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function X(e) {
    return H.getState().byProject[e] ?? null;
}
function Y(e, t) {
    let n = X(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = H.getState();
    H.setState({ byProject: { ...r, [e]: l } });
}
function Z(e, t) {
    null == t ? W.delete(e) : W.set(e, t);
}
function Q(e) {
    return W.get(e)?.() ?? Promise.resolve(null);
}
function J(e) {
    let t = X(e);
    if (null != t) {
        if (!B(t)) return void ee(e);
        (t.active && Y(e, (t) => ({ ...t, active: !1, keptStill: Q(e) })), P(e));
    }
}
function ee(e) {
    if (null == X(e)) return;
    let { [e]: t, ...n } = H.getState().byProject;
    (H.setState({ byProject: n }), P(e));
}
function et(e, t) {
    null != X(e) &&
        (Y(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? _(e) : P(e));
}
function en(e, t) {
    Y(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return L(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return L(
                        e,
                        e.present.map((e) => (e.id === t.id ? O(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : L(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : L(e, []);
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
function el(e) {
    Y(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function er(e) {
    return H.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var ei = n(314116),
    ea = n(716594),
    es = n(949757),
    eu = n(800202),
    eo = n(258576),
    ec = n(146587),
    ed = n(536608),
    ef = n(778712),
    em = n(866665),
    eh = n(939249),
    eg = n(97808),
    ep = n(573435),
    ex = n(342296),
    ev = n(427262),
    eb = n(287809),
    ej = n(503275),
    ey = n(315780),
    ew = n(497147);
let ek = ef._3.SIZE_24,
    eA = (0, ef.FT)(ek);
function eI(e) {
    let t,
        n,
        { projectId: l, guildId: r } = e,
        s =
            ((t = (0, c.bG)([ey.A], () => ey.A.getActiveUserIds(l), [l])),
            (n = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()?.id)),
            a.useEffect(() => {
                for (let e of t) e !== n && (0, ej.Y_)(e);
            }, [t, n]),
            (0, c.yK)(
                [eb.default],
                () =>
                    t
                        .filter((e) => e !== n)
                        .map((e) => eb.default.getUser(e))
                        .filter((e) => null != e),
                [t, n],
            ));
    if (0 === s.length) return null;
    let u = s.length > 4 ? s.slice(0, 3) : s,
        o = s.length - u.length;
    return (0, i.jsxs)("div", {
        className: ew.WM,
        role: "group",
        "aria-label": ec.intl.string(eo.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let n = t < u.length - 1 || o > 0;
                return (0, i.jsx)(
                    ep.Ay,
                    {
                        className: n ? ew.RO : void 0,
                        width: eA,
                        height: eA,
                        mask: n ? ep.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, i.jsx)(eS, { user: e, guildId: r }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, i.jsxs)(b.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: ew.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function eS(e) {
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
            return (0, i.jsx)(eC, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: a });
        },
    });
}
function eC(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: a } = e,
        s = (0, ev.mG)(t);
    return (0, i.jsx)(em.m, {
        text: a ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, i.jsx)(eh.D, {
            ...r,
            innerRef: l,
            className: ew.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, i.jsx)(eg.eu, { src: t.getAvatarURL(n, (0, ef.FT)(ek)), size: ek, "aria-hidden": !0 }),
        }),
    });
}
var eN = n(596556),
    eE = n(2177);
let e_ = new Set(),
    eP = null;
function eM(e, t) {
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
                e_.add(t),
                () => {
                    e_.delete(t);
                }
            );
        }, [e]));
}
var eR = n(253932);
function eT() {
    return eR.Q_.useSetting() || !1;
}
var eL = n(573083),
    eD = n(899434),
    eO = n(971079),
    eq = n(61577),
    eF = n(686507),
    e$ = n(380682),
    eG = n(128761),
    eU = n(517222),
    eB = n(967008),
    ez = n(227007),
    eK = n(398773),
    eW = n(735769),
    eH = n(513845),
    eV = n(802905),
    eX = n(951178);
let eY = { width: 320, height: 240 };
function eZ(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eY;
}
function eQ(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eJ(e) {
    return eZ(e?.preview_overlay_widget ?? null);
}
var e0 = n(855859),
    e1 = n(238490);
function e2(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var e3 = n(696645);
function e5(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e4 = n(71393),
    e7 = n(576705),
    e6 = n(260498),
    e8 = n(814662),
    e9 = n(738604),
    te = n(378749),
    tt = n(652215),
    tn = n(598748),
    tl = n(294323),
    tr = n(627363),
    ti = n(457827),
    ta = n(25451),
    ts = n(46653),
    tu = n(373677),
    to = n(754027);
let tc = [],
    td = [];
var tf = n(52724),
    tm = n(165862),
    th = n(477782),
    tg = n(265872),
    tp = n(408278),
    tx = n(499373),
    tv = n(323384),
    tb = n(983851),
    tj = n(794083),
    ty = n(861004),
    tw = n(687966),
    tk = n(430392);
let tA = { [o.U.APP_CHANNEL]: tv.AppsIcon, [o.U.VOICE_CHANNEL]: tb.VoiceNormalIcon, [o.U.MAIN]: tj.ActivitiesIcon };
function tI(e) {
    switch (e.mode) {
        case "frame":
            return tA[e.surface];
        case "widget":
            return ty.UserSquareIcon;
        case "overlay":
            return tw.GameControllerIcon;
        case "bot":
            return tk.RobotIcon;
    }
}
var tS = n(989171);
let tC = [
    {
        id: "app-channel",
        icon: tI({ mode: "frame", surface: o.U.APP_CHANNEL }),
        label: eo.default.giV2I7,
        prompt: eo.default.cmSEup,
    },
    { id: "bot", icon: tI({ mode: "bot" }), label: eo.default.hPEQqZ, prompt: eo.default.we48he },
    { id: "profile-widget", icon: tI({ mode: "widget" }), label: eo.default.UZRBAV, prompt: eo.default.fQjSfg },
    { id: "overlay-widget", icon: tI({ mode: "overlay" }), label: eo.default.SvQFfA, prompt: eo.default["2mTz98"] },
];
function tN(e) {
    return ec.intl.string(!0 === e ? eo.default.SWSZlt : eo.default.h2z6Lc);
}
function tE(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, i.jsx)(tm.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tN(l),
        onClose: r,
        onSelect: r,
        children: (0, i.jsx)(th.rX, {
            children: tC.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    th.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: ec.intl.string(r),
                        action: () => t(`${ec.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function t_(e) {
    let t = a.useRef(null),
        n = tN(e.solid);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tg.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tE, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tS.W,
                children: (0, i.jsx)(em.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(tp.K, {
                        icon: tx.PlusMediumIcon,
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
var tP = n(388155);
function tM(e, t) {
    return `${e}-tab-${e5(t).replace(/\s+/g, "-")}`;
}
function tR(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tT(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: c, solid: d = !1 } = e,
        f = null == n ? null : e5(n),
        m = t.some((e) => e5(e) === f) ? f : t.length > 0 ? e5(t[0]) : null,
        h = a.useRef(null),
        g = a.useRef(null),
        p = a.useRef(null);
    a.useEffect(() => {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tP.Mf}`))) a.observe(e);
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
        let l = (0, tf.C)({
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
    function j(e) {
        let t = h.current,
            n = e.currentTarget.closest(`.${tP.Mf}`);
        null != t && null != n && tR(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = h.current,
                t = p.current;
            null != e && null != t && tR(e, t);
        }, [f]),
        (0, i.jsxs)("div", {
            className: u()(tP.Os, { [tP.F$]: d }),
            children: [
                (0, i.jsx)("div", {
                    ref: h,
                    className: u()(tP.vR, { [tP.e$]: x.left, [tP.Rh]: x.right }),
                    children: (0, i.jsx)("div", {
                        ref: g,
                        className: tP.gj,
                        role: "tablist",
                        "aria-label": ec.intl.string(eo.default.I2ucou),
                        children: t.map((e) => {
                            let t = e5(e),
                                n = t === f,
                                a = (function (e, t) {
                                    if ("bot" === e.mode) return ec.intl.string(eo.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === o.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e2(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e3.X)(e.surface)
                                                : ec.intl.formatToPlainString(eo.default["6xVl+N"], {
                                                      surface: (0, e3.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return ec.intl.string(eo.default.y5GiL1);
                                        case "overlay":
                                            return ec.intl.string(eo.default["2940LX"]);
                                        case "bot":
                                            return ec.intl.string(eo.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tI(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? p : void 0,
                                    className: u()(tP.Mf, { [tP.yR]: n, [tP.Vh]: d }),
                                    children: (0, i.jsxs)(eh.D, {
                                        id: tM(c, e),
                                        className: tP.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? c : void 0,
                                        tabIndex: t === m ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: j,
                                        children: [
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: tP.Ll }),
                                            (0, i.jsx)(b.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tP.Gn,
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
                (0, i.jsx)(t_, { onAdd: s, panelId: c, solid: d }),
            ],
        })
    );
}
var tL = n(27184),
    tD = n(9039),
    tO = n(233470),
    tq = n(153207),
    tF = n(625180),
    t$ = n(672929),
    tG = n(111534),
    tU = n(165610),
    tB = n(426035),
    tz = n(401549),
    tK = n(722701),
    tW = n(811587),
    tH = n(557175),
    tV = n(827813),
    tX = n(331779),
    tY = n(697712),
    tZ = n(137801),
    tQ = n(95264),
    tJ = n(616334),
    t0 = n(606128);
function t1(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [e6.Ay, tq.A, tK.A, tz.A],
            () => {
                let e = e6.Ay.getProject(t),
                    n = e6.Ay.getIntegrationStatus(t) ?? tq.A.getIntegrationStatus(t),
                    l = (0, tW.YF)(tK.A.getPublishStatus(t), tz.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, e6.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tW.lE)(l)) };
            },
            [t],
        ),
        [r] = a.useState(l),
        s = a.useRef(null),
        u = a.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(991335),
                n.e(749354),
                n.e(422716),
                n.e(909915),
                n.e(268622),
            ]).then(n.bind(n, 140445));
            return () => (0, i.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, i.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : t0.CI,
              children: (0, i.jsx)(tg.Q, {
                  targetElementRef: s,
                  position: "bottom",
                  animationPosition: "top",
                  align: "right",
                  ignoreModalClicks: !0,
                  renderPopout: u,
                  children: (e) =>
                      (0, i.jsx)(g.$, {
                          ...e,
                          buttonRef: s,
                          variant: "secondary",
                          size: "sm",
                          text: ec.intl.string(ec.t.RDE0Sc),
                      }),
              }),
          })
        : null;
}
var t2 = n(450030),
    t3 = n(812771),
    t5 = n(58736),
    t4 = n(743898),
    t7 = n(333007),
    t6 = n(621466),
    t8 = n(192308),
    t9 = n(775121),
    ne = n(186111),
    nt = n(989145),
    nn = n(81369),
    nl = n(826745),
    nr = n(34595),
    ni = n(470779);
function na(e) {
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
        } = (0, nr.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        I = a.useRef(null),
        S = (f || b.length > 0) && k && !m,
        C = a.useCallback(() => {
            if (!S) return;
            let e = A();
            c(e.length > 0 ? e : void 0);
        }, [S, A, c]),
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
        [P, M] = a.useState(null);
    a.useLayoutEffect(() => {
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
    return (0, i.jsxs)("div", {
        ref: _,
        className: u()(ni.M0, { [ni.ho]: N && !m, [ni.ET]: m }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            p
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: ni.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(em.m, {
                              position: "bottom",
                              text: ec.intl.string(eo.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: ni.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": ec.intl.string(eo.default.lgvqSB),
                                  children: (0, i.jsx)(nn.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: ni.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(nl.y, {
                autoFocus: !0,
                rows: 1,
                className: ni.hF,
                value: s,
                placeholder: x ?? ("" === r ? ec.intl.string(eo.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? ec.intl.string(eo.default.KCYqWL),
                onChange: (e) => o(e.target.value),
                onPaste: m || !p ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), d());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), C());
                },
            }),
            b.length > 0
                ? (0, i.jsx)("div", {
                      className: ni.ZO,
                      children: b.map((e) => (0, i.jsx)(nr.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function ns(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nu(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function no(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? ns(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = ns(e());
                l((e) => (nu(e, t) ? e : t));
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
var nc = n(876798),
    nd = n(48507),
    nf = n(193885),
    nm = n(744898),
    nh = n(803656),
    ng = n(241326),
    np = n(972213),
    nx = n(646514);
function nv(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nb(e, t, n) {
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
let nj = nb("red", nv(nx.A.unsafe_rawColors.RED_400), () => ec.intl.string(eo.default.tvXfjt)),
    ny = [
        nj,
        nb("yellow", nv(nx.A.unsafe_rawColors.YELLOW_300), () => ec.intl.string(eo.default.FYuaJ1)),
        nb("green", nv(nx.A.unsafe_rawColors.GREEN_360), () => ec.intl.string(eo.default["Vv+paS"])),
        nb("blue", nv(nx.A.unsafe_rawColors.BLUE_345), () => ec.intl.string(eo.default.k9b1QJ)),
        nb("white", nv(nx.A.unsafe_rawColors.WHITE), () => ec.intl.string(eo.default["1sOXwH"])),
    ];
function nw(e) {
    return ny.find((t) => t.id === e) ?? nj;
}
var nk = n(39416);
function nA(e) {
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
function nI(e) {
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
function nS(e) {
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
function nC(e) {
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
let nN = z.map((e) => nC(Math.min(16, e + 3))),
    nE = K.map((e) => nC(Math.min(16, e / 2.5))),
    n_ = [eo.default.jZtZUr, eo.default.cTQdD0, eo.default.J3ucEg],
    nP = {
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
            label: () => ec.intl.string(eo.default.oIZQbm),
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
            label: () => ec.intl.string(eo.default.ARNVr7),
        },
    };
function nM(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(em.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nk.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(nc.k, {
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
function nR(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(em.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(tp.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nT(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nk.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: nk.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nL(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nw(n.colorId),
        h = nP[o],
        g = ec.intl.string(eo.default.hUm825),
        p = ec.intl.string(eo.default.n5IA3a),
        x = ec.intl.string(eo.default.r5dX6t),
        v = ec.intl.string(eo.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nk.t$,
        children: [
            (0, i.jsx)("div", {
                className: nk.NT,
                children: (0, i.jsx)(nM, {
                    icon: nI,
                    label: ec.intl.string(eo.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => et(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nk.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ec.intl.string(eo.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nM, {
                        icon: nA,
                        label: ec.intl.string(eo.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => et(t, "move"),
                    }),
                    (0, i.jsx)(nM, {
                        icon: nd.LettersIcon,
                        label: ec.intl.string(eo.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => et(t, "text"),
                    }),
                    (0, i.jsx)(nT, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nM, {
                                icon: nf.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (et(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nN.map((n, l) =>
                                (0, i.jsx)(
                                    nM,
                                    {
                                        icon: n,
                                        label: ec.intl.string(n_[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (Y(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nT, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nM, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (et(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nP).map((n) =>
                                (0, i.jsx)(
                                    nM,
                                    {
                                        icon: nP[n].icon,
                                        label: nP[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (et(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nT, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nM, {
                                icon: nS,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (et(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nE.map((n, l) =>
                                (0, i.jsx)(
                                    nM,
                                    {
                                        icon: n,
                                        label: ec.intl.string(n_[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (Y(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nT, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nR, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            ny.map((n) =>
                                (0, i.jsx)(
                                    nM,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                Y(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)("div", { className: nk.Gz, role: "separator" }),
                    (0, i.jsx)(nR, {
                        icon: nm.UndoIcon,
                        label: ec.intl.string((0, k.cX)() ? eo.default["j/XmBQ"] : eo.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nR, {
                        icon: nh.RedoIcon,
                        label: ec.intl.string((0, k.cX)() ? eo.default.C7jhpn : eo.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nR, {
                        icon: ng.TrashIcon,
                        label: ec.intl.string(eo.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nk.Gz, role: "separator" }),
                    (0, i.jsx)(nR, { icon: np.XLargeIcon, label: ec.intl.string(eo.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nD = nx.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nO = nx.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nq = nx.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nF(e, t, n) {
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
                    (e.strokeStyle = nq),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function n$(e) {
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
let nG = { dx: 0, dy: 0 },
    nU = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nB = 1;
function nz(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = H.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = R(s),
        d = (0, t8.Rv)(),
        f = (0, c.bG)([ne.A], () => ne.A.hasLayers()),
        [m, h] = a.useState(!1);
    a.useEffect(() => {
        if (null != s)
            return () => {
                X(s)?.active === !0 && ee(s);
            };
    }, [s]);
    let g = u?.active === !0 && "pick" === u.tool;
    a.useEffect(() => {
        null == s || !g || o || d || f || _(s);
    }, [s, g, o, d, f]);
    let p = a.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tL.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, t7.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tL.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (Z(s, p), () => Z(s, null));
    }, [s, p]),
    null == s || null == u || !u.active || d || f)
        ? null
        : (0, i.jsx)(nK, { projectId: s, state: u, capturing: m, resolveIframe: r });
}
function nK(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = no(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nG),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = nw(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? z[n.markerSize] : "eraser" === n.tool ? K[n.eraserSize] : null,
        S = "eraser" === y ? null : k.value,
        C = a.useMemo(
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
                                  i(n, `fill="none" stroke="${nO}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nD}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nD}" stroke="${nO}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(I, S),
            [I, S],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E =
            null != s &&
            s.left + s.width > 0 &&
            s.top + s.height > 0 &&
            s.left < window.innerWidth &&
            s.top < window.innerHeight;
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
            a = null == i ? w.present : w.present.map((e) => (e.id === i.id ? O(e, h.dx, h.dy) : e)),
            u = v.current;
        nF(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
    }, [s, w.present, h]);
    a.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let P = a.useCallback(
            (e) =>
                null == s ? { x: 0, y: 0 } : { x: (e.clientX - s.left) / s.width, y: (e.clientY - s.top) / s.height },
            [s],
        ),
        M = a.useCallback(() => {
            let e = j.current;
            if (null == e || null == s) return;
            j.current = null;
            let n = {
                id: `mark-${nB++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (F(n, s) && en(t, { type: "commit", shape: n }), o(null), el(t));
        }, [t, k, s]),
        R = a.useCallback(() => {
            ((j.current = null), o(null), el(t));
        }, [t]),
        T = a.useCallback(
            (e) => {
                if (0 !== e.button || null == s) return;
                if (null != j.current) return void M();
                let t = P(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * s.width, y: t.y * s.height },
                            l = null == N ? null : U(N, s),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = G(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => G(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if ($(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = G(e.from, n),
                                                                  r = G(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => $(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = G(e.from, n),
                                                                  r = G(e.to, n),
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
                                                              let t = U(e, n);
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
                        if (!q(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nB++}`,
                                kind: "erase",
                                width: K[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nB++}`,
                                kind: "marker",
                                color: k.value,
                                width: z[n.markerSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nB++}`,
                                kind: y,
                                color: k.value,
                                width: 4 / s.width,
                                from: t,
                                to: t,
                            }));
                }
                _();
            },
            [s, y, k, N, w.present, n.markerSize, n.eraserSize, P, M, _],
        ),
        L = a.useCallback(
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
        D = a.useCallback(() => {
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nG), en(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && F(n, s) ? (en(t, { type: "commit", shape: n }), el(t)) : _());
        }, [t, s, h, _]),
        B = a.useCallback(() => J(t), [t]),
        W = a.useCallback(() => en(t, { type: "undo" }), [t]),
        H = a.useCallback(() => en(t, { type: "redo" }), [t]),
        V = a.useCallback(() => en(t, { type: "clear" }), [t]),
        X = a.useRef({ tool: y, selected: N, exit: B, undo: W, redo: H });
    if (
        (a.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: B, undo: W, redo: H };
        }),
        a.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t6.Cw)((0, t6.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), en(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nU[s];
                null != u && (e.preventDefault(), et(t, u));
            }
        }, [t, E]),
        a.useEffect(() => {
            if (A && E) return (t9.A.disable(), () => t9.A.enable());
        }, [A, E]),
        !E || null == s)
    )
        return null;
    let Y = Math.max(8, s.left - c - 8),
        Z = null == N ? null : U(null == b.current ? N : O(N, h.dx, h.dy), s);
    return (0, t7.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nk.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nk.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: nk.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": ec.intl.string(eo.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : C },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: D,
                            onPointerCancel: D,
                        }),
                        null == Z
                            ? null
                            : (0, i.jsxs)("div", {
                                  className: nk.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nk.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nk.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nk.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nk.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(na, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: ec.intl.string(eo.default["8gX1lw"]),
                          label: ec.intl.string(eo.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: M,
                          onUploadFile: (e) => (0, nt.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nk.ej,
                    style: { left: Y, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nL, { projectId: t, state: n, onExit: B, onUndo: W, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nW = n(308081),
    nH = n(516521),
    nV = n(683071),
    nX = n(789645),
    nY = n(65593),
    nZ = n(218394),
    nQ = n(115982),
    nJ = n(886540);
function n0(e) {
    return !(0, nJ.BL)(e) && !0 !== e.stopRequested;
}
var n1 = n(683063),
    n2 = n(56681),
    n3 = n(615839),
    n5 = n(847374),
    n4 = n(320448),
    n7 = n(344587),
    n6 = n(59678);
function n8(e) {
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
        [m, h] = a.useState(!1),
        g = a.useRef(null);
    a.useLayoutEffect(() => {
        l && g.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let p = a.useId(),
        x = a.useCallback(() => h((e) => !e), []),
        { text: v, phase: j } = (0, n7.Q)(n),
        y = m ? n5.ChevronSmallDownIcon : n4.ChevronSmallRightIcon,
        w = null != o,
        k = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("span", { className: n6.hd, children: t }),
                (0, i.jsx)(b.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: u()(n6.qo, { [n6._q]: "exit" === j, [n6.GD]: "enter" === j }),
                    children: v,
                }),
                w ? (0, i.jsx)(y, { size: "xs", color: "currentColor", className: n6.nD }) : null,
            ],
        }),
        A = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("span", { className: n6.$m, children: k }),
                l
                    ? (0, i.jsx)("span", {
                          className: n6.pw,
                          "aria-hidden": !0,
                          children: (0, i.jsx)("span", { className: u()(n6.$m, n6.Yj), children: k }),
                      })
                    : null,
            ],
        });
    return (0, i.jsxs)("li", {
        ref: g,
        className: n6.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": c,
        "data-connects-down": d,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != s ? { "--custom-conjure-shimmer-tint": s } : void 0,
        children: [
            w
                ? (0, i.jsx)(eh.D, {
                      tag: "div",
                      className: u()(n6.ep, n6.EK),
                      "aria-expanded": m,
                      "aria-controls": p,
                      "aria-label": ec.intl.formatToPlainString(eo.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, i.jsx)("div", { className: n6.ep, children: A }),
            (0, i.jsx)("div", { id: p, hidden: !m, "data-conjure-entrance": !0, className: n6.BA, children: o }),
        ],
    });
}
var n9 = n(738188),
    le = n(256905),
    lt = n(922329),
    ln = n(666476),
    ll = n(800284),
    lr = n(986109);
function li(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(la),
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback((e) => {
            s((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, i.jsx)("div", {
        className: lr.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, i.jsx)(ls, { name: e.name }, n)
                : la(e)
                  ? (0, i.jsx)(
                        lo,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: u,
                        },
                        n,
                    )
                  : (0, i.jsx)(lu, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function la(e) {
    return null != e.id && ln.XB.has(e.content_type);
}
function ls(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? ec.intl.formatToPlainString(eo.default.nd81jR, { name: t }) : t;
    return (0, i.jsx)(lt.p, { name: l, compact: !0 });
}
function lu(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, s] = a.useState(!1),
        u = a.useCallback(() => {
            (0, ll.c)(t, n).then(
                (e) => {
                    e || s(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, i.jsx)(ls, { name: l, unavailable: !0 })
        : (0, i.jsx)(lt.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: ec.intl.formatToPlainString(eo.default["g5+7Vs"], { name: l }),
              onClick: u,
          });
}
function lo(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: s } = e,
        { id: u, name: o } = n[l],
        [c, d] = a.useState(null),
        f = r.has(u),
        [m, h] = a.useState(0);
    a.useEffect(() => {
        let e = !1;
        return (
            (0, nt.PK)(t, u).then(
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
    let g = a.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                r.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, nt.PK)(t, e.id), alt: e.name, onDownload: (0, ll.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, le.R)({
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
        ? (0, i.jsx)(ls, { name: o, unavailable: !0 })
        : (0, i.jsx)(lt.n, {
              name: o,
              thumbSrc: c,
              ariaLabel: ec.intl.formatToPlainString(eo.default.GtNukg, { name: o }),
              onClick: g,
              onThumbError: () => {
                  (d(null),
                      (0, nt.n6)(t, u).then(
                          (e) => {
                              e ? 0 === m && h(1) : s(u);
                          },
                          () => {},
                      ));
              },
          });
}
var lc = n(463660),
    ld = n(730134);
function lf(e) {
    let { userId: t } = e,
        n = (0, c.bG)([eb.default], () => eb.default.getUser(t), [t]),
        l = (0, ev.tx)(n);
    if (null == n || null == l) return null;
    let r = ec.intl.formatToPlainString(eo.default["664n2O"], { name: l });
    return (0, i.jsx)(em.m, {
        text: r,
        ariaHidden: !0,
        children: (0, i.jsx)("span", {
            className: n6.jz,
            role: "img",
            "aria-label": r,
            children: (0, i.jsx)(ld.A, { user: n, size: ef._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let lm = /^(.*?)\s*\(([^()]+)\)$/,
    lh = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lg = /[[\]{}<>`\xab\xbb;$\\=]/,
    lp = /'[^']*'|"[^"]*"/,
    lx = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lv(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, i.jsxs)("span", { className: n6.SS, children: [(0, i.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(b.E, { tag: "span", variant: lx[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lb(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lh : lm).exec(t);
    return null == r || lg.test(r[2]) || lp.test(r[2])
        ? lv(t, n)
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  lv(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? n6.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? n6.eh
                                  : n6.zH),
                            (0, i.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lj = n(162052);
function ly(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, s] = a.useState(!1),
        o = a.useId(),
        c = a.useCallback(() => s((e) => !e), []),
        d = (0, nQ.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        g = l && h ? "none" : r && h ? "currentColor" : m,
        p = u()(n6.iq, { [lj.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        j = null != t ? n.screenshots : [],
        y = null != t ? n.attachments : [];
    if (0 === f.length && 0 === j.length && 0 === y.length)
        return (0, i.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: n6.Dx,
            children: (0, i.jsx)(b.E, {
                tag: "div",
                variant: x,
                color: g,
                selectable: !0,
                className: p,
                children: (0, i.jsx)(lb, { text: d, variant: x, prose: !0 }),
            }),
        });
    let w = r ? n5.ChevronSmallDownIcon : n4.ChevronSmallRightIcon;
    return (0, i.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: n6.Dx,
        children: [
            (0, i.jsxs)(eh.D, {
                tag: "div",
                className: n6.kG,
                "aria-expanded": r,
                "aria-controls": o,
                "aria-label": ec.intl.formatToPlainString(eo.default["KE1KI+"], { step: d }),
                onClick: c,
                children: [
                    (0, i.jsx)(b.E, {
                        tag: "span",
                        variant: x,
                        color: g,
                        className: p,
                        children: (0, i.jsx)(lb, { text: d, variant: x, prose: !0 }),
                    }),
                    (0, i.jsx)(w, { size: "xs", color: "currentColor", className: n6.Ue }),
                ],
            }),
            (0, i.jsxs)("div", {
                id: o,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: n6.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            a = n.detailError[t] ?? null;
                        return (0, i.jsxs)(
                            "div",
                            {
                                className: n6.l6,
                                children: [
                                    (0, i.jsx)(b.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: u()({ [lj.Hz]: l && h }),
                                        children: (0, i.jsx)(lb, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, i.jsx)(lf, { userId: r }) : null,
                                    null != a
                                        ? (0, i.jsx)(em.m, {
                                              text: a,
                                              ariaHidden: !0,
                                              children: (0, i.jsx)("span", {
                                                  className: n6.n9,
                                                  role: "img",
                                                  "aria-label": a,
                                                  children: (0, i.jsx)(n9.WarningIcon, {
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
                              className: n6.y8,
                              children: j.map((e) => (0, i.jsx)(lk, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && y.length > 0 ? (0, i.jsx)(li, { projectId: t, attachments: y }) : null,
                ],
            }),
        ],
    });
}
function lw() {}
function lk(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = a.useState(null),
        [s, u] = a.useState(!1);
    a.useEffect(() => {
        let e = !1;
        return (
            (0, lc.aF)(t, n).then(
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
    let o = ec.intl.string(eo.default["5kjnI/"]),
        c = a.useCallback(() => {
            (0, lc.aF)(t, n).then((e) => {
                (0, le.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lw);
        }, [t, n, o]);
    return s ? null : (0, i.jsx)(lt.n, { name: o, thumbSrc: l, ariaLabel: o, onClick: c, onThumbError: () => u(!0) });
}
var lA = n(895253);
function lI(e) {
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
            (0, i.jsx)("path", { fill: "currentColor", d: lA.fy }),
            (0, i.jsx)("path", { fill: "currentColor", d: lA.tE, className: u()(n6.Z$, n6.KH) }),
            (0, i.jsx)("path", { fill: "currentColor", d: lA.tW, className: u()(n6.Z$, n6.Q_) }),
        ],
    });
}
function lS(e) {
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
        c = (0, nQ.SY)(n),
        d = (0, n2.Q7)(ec.intl.string(eo.default.uk6jhJ), o),
        f = r ? void 0 : a,
        m = null != f ? (0, n3.nY)(f) : null != c ? (0, nQ.WQ)(c) : (l ?? ec.intl.string(eo.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, i.jsx)(n8, {
        glyph: (0, i.jsx)(n1.u, {
            asset: (0, i.jsx)(lI, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, i.jsx)("span", { className: n6.nC, children: (0, i.jsx)(lI, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && u),
        connectsDown: s,
        detail: h
            ? (0, i.jsx)("ol", {
                  className: n6.dO,
                  children: n.map((e) => (0, i.jsx)(ly, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lC = n(643278),
    lN = n(289873),
    lE = n(140735),
    l_ = n(138212);
function lP(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, headerButtonProps: s, ...o } = e,
        c = u()(l_.wx, null != n && l_.o5, a),
        d = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(b.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, i.jsxs)("section", {
        className: u()(l_.Nr, r),
        ...o,
        children: [
            null != s
                ? (0, i.jsx)(eh.D, { className: c, ...s, children: d })
                : (0, i.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var lM = n(148590);
function lR(e) {
    let { children: t } = e;
    return (0, i.jsx)(b.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lT(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: o, ...c } = e,
        d = a.useId(),
        [f, m] = a.useState(!l),
        [h, g] = a.useState(l);
    h !== l && (g(l), m(!l));
    let p = a.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, i.jsxs)(lP, {
        ...c,
        title: t,
        trailing: x
            ? (0, i.jsxs)("span", {
                  className: lM.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(n4.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: u()(lM.vg, f && lM.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: u()(l && lM.y6, !f && lM.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, i.jsx)("div", {
                id: d,
                className: u()(l && lM.PH, !f && lM.yB),
                inert: !f,
                children: (0, i.jsx)("div", {
                    className: lM.p7,
                    children: (0, i.jsx)("div", { className: r, children: o }),
                }),
            }),
        ],
    });
}
n(321073);
var lL = n(883646);
let lD = [];
function lO(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: u()(lL.xL, {
            [lL.Vb]: "in_progress" === t,
            [lL.cT]: "completed" === t,
            [lL.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return ec.intl.string(eo.default.KvBdun);
                case "in_progress":
                    return ec.intl.string(eo.default["m5G9+S"]);
                case "unfinished":
                    return ec.intl.string(eo.default.lRpwhD);
                default:
                    return ec.intl.string(eo.default.sPGeWi);
            }
        })(t),
        children: [
            (0, i.jsx)(lN.y, {
                type: lN.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lL.Qd,
                itemClassName: lL.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: lL.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: lL.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lq(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : lD), [n, t]),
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
        p = u.length - g.length;
    return (0, i.jsxs)("span", {
        className: lL.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    n1.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: lL.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, i.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            p > 0
                ? (0, i.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: lL.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function lF(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: s = !0 } = e,
        o = (function (e) {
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
            ((t = (r ?? lD).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lD),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: lL.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: u()(lL.AS, { [lL.J1]: "completed" === n }),
                        "data-arriving": o.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(lO, { status: n }),
                            (0, i.jsx)(b.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lL.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: lL.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(lq, { agents: c.get(e.id) ?? lD, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: lL.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(lO, { status: "pending" }),
                          (0, i.jsx)(b.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lL.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: lL.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function l$(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ec.intl.formatToPlainString(eo.default["P/I+JW"], { completed: u, total: o }),
        d = ec.intl.formatToPlainString(eo.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(lT, {
        title: ec.intl.string(eo.default.RtzECX),
        meta: (0, i.jsx)(lR, { children: c }),
        superseded: s,
        className: lL.Nr,
        bodyClassName: lL.rf,
        beforeBody: r && !s ? (0, i.jsx)(lE.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(lF, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var lG = n(903847);
function lU(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: s, agents: o, onJumpToActivity: c } = e,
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
        [A, I] = a.useState(!1),
        [S, C] = a.useState(v);
    (S !== v && (C(v), v ? k(!0) : I(!1)),
        a.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        a.useEffect(() => {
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
        E = a.useCallback(() => b((e) => !e), []);
    return h
        ? (0, i.jsxs)("div", {
              className: lG.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: u()(lG.vK, { [lG.ho]: p && d, [lG.ET]: !d }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: u()(lG.Rk, n6.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(n8, {
                                        glyph: (0, i.jsx)(lI, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(eh.D, {
                                    className: lG.pZ,
                                    onClick: c,
                                    "aria-label": ec.intl.string(eo.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: u()(lG.Rk, n6.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(n8, {
                                            glyph: (0, i.jsx)(lI, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, i.jsx)(em.m, {
                                    text: ec.intl.string(eo.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(eh.D, {
                                        className: lG.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": ec.intl.string(eo.default.RtzECX),
                                        children: (0, i.jsx)(lC.ClipboardListIcon, {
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
                            className: u()(lG.vB, { [lG.pg]: v && A, [lG.ui]: !v }),
                            children: (0, i.jsx)(l$, {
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
let lB = new Map(),
    lz = (0, A.D)(() => ({ byMessageKey: {} }));
function lK(e, t) {
    let { [e]: n, ...l } = lz.getState().byMessageKey;
    lz.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lW = n(195880),
    lH = n(287111),
    lV = n(16619);
function lX(e) {
    let t = (0, lV.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lY = n(337232),
    lZ = n(73153);
let lQ = new Map(),
    lJ = new Set(),
    l0 = !1;
function l1() {
    for (let e of lJ) e();
}
function l2(e) {
    let t = lQ.get(e);
    null != t && (clearTimeout(t.timer), lQ.delete(e), l1());
}
function l3(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...lQ.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? l2(e.callerProjectId)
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
                                              ? l2(t.callerProjectId)
                                              : ((t.phase = "connecting"), l1()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => l2(t.callerProjectId), 36e4)),
                                          l1());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, lY.p)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (lQ.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), l1());
                                          return;
                                      }
                                      if (lQ.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void l1());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), l1());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? l2(t.callerProjectId)
                                          : ((t.phase = "connecting"), l1());
                                  })(e)
                                : ((e.phase = "connecting"), l1())));
                })(e, t));
    }
}
function l5(e) {
    let t = lQ.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var l4 = n(515883);
function l7(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = a.useState(() => l5(e));
            return (
                a.useEffect(() => {
                    function t() {
                        n(l5(e));
                    }
                    return (
                        t(),
                        lJ.add(t),
                        () => {
                            lJ.delete(t);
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
                return ec.intl.formatToPlainString(eo.default.OMUkXO, { names: t });
            case "publishing":
                return ec.intl.formatToPlainString(eo.default.sKTdqC, { names: t });
            case "connecting":
                return ec.intl.string(eo.default.DP2PAp);
            case "publish_failed":
                return ec.intl.formatToPlainString(eo.default.lIpyky, { names: t });
        }
    })(n);
    return "publish_failed" === n.phase
        ? (0, i.jsx)("div", {
              className: l4.lm,
              children: (0, i.jsx)(nV.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, i.jsxs)("div", {
              className: l4.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, i.jsx)(lN.y, { type: lN.t.SPINNING_CIRCLE_SIMPLE, className: l4.u1 }),
                  (0, i.jsx)(b.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: l4.Pf,
                      children: l,
                  }),
                  (0, i.jsx)(tp.K, {
                      icon: nX.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": ec.intl.string(eo.default.KQUuAZ),
                      onClick: () => {
                          l2(t);
                      },
                  }),
              ],
          });
}
var l6 = n(890497),
    l8 = n(103557),
    l9 = n(331322),
    re = n(150934),
    rt = n(123292),
    rn = n(845079),
    rl = n(29073),
    rr = n(590077);
function ri(e) {
    var t, n, l, r, s, o;
    let { projectId: d, request: f, canSend: m, onDismiss: h, onSent: p } = e,
        x = (function (e, t, n, l, r) {
            let i = lX(e),
                [s, u] = a.useState(null),
                [o, d] = a.useState([]),
                [f, m] = a.useState(t.prompt),
                [h, g] = a.useState(!0),
                [p, x] = a.useState(!1),
                [v, b] = a.useState(!1),
                j = a.useRef(new Map()),
                y = a.useRef(!1),
                w = a.useRef(!1),
                k = a.useMemo(() => i.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [i, o]),
                A = a.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                I = a.useMemo(() => {
                    let e = s ?? A;
                    return k.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [s, A, k]),
                S = a.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                C = (0, c.cf)(
                    [e6.Ay],
                    () => Object.fromEntries(S.map((e) => [e.projectId, e6.Ay.getProject(e.projectId) ?? null])),
                    [S],
                ),
                N = (0, c.cf)(
                    [tK.A],
                    () => Object.fromEntries(S.map((e) => [e.projectId, tK.A.getPublishStatus(e.projectId)])),
                    [S],
                ),
                E = a.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = a.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                P = a.useMemo(
                    () =>
                        null != r
                            ? []
                            : S.filter((e) => {
                                  let t = C[e.projectId];
                                  if (null == t || !(0, e6.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, C, N, S],
                ),
                M = a.useMemo(
                    () => P.filter((e) => _.has(e.projectId) || N[e.projectId]?.publishState === "live_outdated"),
                    [_, P, N],
                ),
                R = P.length > 0,
                T = a.useCallback((e) => {
                    u(e.slice(0, 10));
                }, []),
                L = f.trim(),
                D = n && !p && (S.length > 0 ? "" !== L : o.length > 0),
                O = a.useCallback(
                    (t) => {
                        if (!w.current)
                            if (((w.current = !0), x(!0), null != r)) r(t.map((e) => e.target));
                            else {
                                let n = new Set(M.map((e) => e.projectId)),
                                    l = new Set(P.filter((e) => h || !n.has(e.projectId)).map((e) => e.projectId)),
                                    r = l.size > 0;
                                (!(function (e, t, n) {
                                    let { publishAfterUpdate: l, publishProjectIds: r } = n;
                                    if (0 === t.length) return;
                                    (l0 ||
                                        ((l0 = !0),
                                        lZ.h.subscribe("CONJURE_TURN_SETTLED", l3),
                                        lZ.h.subscribe("CONJURE_TURN_NOTIFICATION", l3),
                                        lZ.h.subscribe("CONJURE_CHAT_TURN_FINISHED", l3)),
                                        l2(e));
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
                                        timer: setTimeout(() => l2(e), 6e5),
                                    };
                                    (lQ.set(e, i), l1());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, lH.RQ)(
                                        e,
                                        (function (e) {
                                            let t = new Map();
                                            for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                            return Array.from(t, (e) => {
                                                let [t, n] = e,
                                                    l = n
                                                        .map((e) =>
                                                            ec.intl.formatToPlainString(eo.default.tcDZw9, {
                                                                name: e.name,
                                                                projectId: e.projectId,
                                                            }),
                                                        )
                                                        .join(", "),
                                                    r = ec.intl.formatToPlainString(eo.default.jZlNst, { targets: l });
                                                return `${r}

${t}`;
                                            }).join("\n\n");
                                        })(t),
                                    ));
                            }
                    },
                    [M, r, e, h, P],
                ),
                q = a.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === S.length) return void O(o);
                    (x(!0), b(!1));
                    let l =
                        ((t = e6.Ay.getProject(e)?.name ?? e),
                        (n = ec.intl.formatToPlainString(eo.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        S.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lW.m)() }), j.current.set(e.projectId, t)),
                                (0, lY.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = S.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === S.length || y.current) {
                            n.length > 0 && O(n);
                            return;
                        }
                        (d(n), u(S.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, O, o, e, S, L]),
                F = a.useCallback(() => {
                    ((y.current = !0), o.length > 0 && !p && O(o), l());
                }, [O, o, l, p]);
            return {
                projects: k,
                targets: S,
                targetProjects: C,
                targetIds: I,
                setTargetIds: T,
                prompt: f,
                setPrompt: m,
                canPublishTargets: R,
                driftTargets: M,
                publishAfterUpdate: h,
                setPublishAfterUpdate: g,
                sending: p,
                failed: v,
                canSubmit: D,
                submit: q,
                dismiss: F,
            };
        })(d, f, m, h, p),
        v = x.targets.length > 0 && "" !== x.prompt.trim() && null == p,
        [j, y] = a.useState(!v),
        w = j || !v || x.failed,
        k = x.driftTargets.length > 0,
        A = x.canPublishTargets && x.publishAfterUpdate,
        I = a.useMemo(
            () =>
                x.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [x.projects],
        ),
        S = `${f.id}-heading`,
        C =
            w && 0 === x.targets.length
                ? f.summary
                : ((t = x.targets),
                  (n = f.summary),
                  1 === t.length
                      ? ec.intl.formatToPlainString(eo.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? ec.intl.formatToPlainString(eo.default["xFr/Q+"], { count: t.length })
                        : n),
        N =
            null == p
                ? 1 === (l = x.targets).length
                    ? ec.intl.formatToPlainString(eo.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? ec.intl.string(eo.default["8uZLia"])
                      : null
                : null;
    return (0, i.jsxs)("section", {
        className: u()(rl.nd, rl.jx),
        "aria-labelledby": S,
        "data-conjure-app-build-request": f.id,
        children: [
            (0, i.jsxs)("div", {
                className: rl.wx,
                children: [
                    (0, i.jsx)(b.E, {
                        tag: "span",
                        id: S,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rl.TK,
                        children: C,
                    }),
                    (0, i.jsx)(tp.K, {
                        icon: nX.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: x.dismiss,
                        "aria-label": ec.intl.string(eo.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: rr.rf,
                children: [
                    w
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  0 === I.length
                                      ? (0, i.jsx)(b.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: ec.intl.string(eo.default.TbbzW5),
                                        })
                                      : (0, i.jsx)(l6.Z, {
                                            label: ec.intl.string(eo.default["29gr8j"]),
                                            placeholder: ec.intl.string(eo.default.twlOb6),
                                            options: I,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...x.targetIds],
                                            onSelectionChange: x.setTargetIds,
                                            disabled: x.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, i.jsx)(l8.f, {
                                      label: ec.intl.string(eo.default.XZNsDA),
                                      value: x.prompt,
                                      onChange: x.setPrompt,
                                      maxLength: 4e3,
                                      disabled: x.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: x.failed ? ec.intl.string(eo.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, i.jsxs)(l9.B, {
                              gap: 10,
                              children: [
                                  (0, i.jsx)("div", {
                                      className: rr.zV,
                                      children: x.targets.map((e) => {
                                          let t = x.targetProjects[e.projectId];
                                          return (0, i.jsxs)(
                                              "div",
                                              {
                                                  className: rr.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, i.jsx)(rn.A, { project: t, size: "header" })
                                                          : (0, i.jsx)("span", {
                                                                className: rr.Pz,
                                                                children: (0, i.jsx)(tv.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: nx.A.colors.INTERACTIVE_ICON_DEFAULT,
                                                                }),
                                                            }),
                                                      (0, i.jsx)(b.E, {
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
                                  (0, i.jsx)(b.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: f.summary,
                                  }),
                              ],
                          }),
                    k
                        ? (0, i.jsxs)(l9.B, {
                              gap: 4,
                              children: [
                                  (0, i.jsx)(re.S, {
                                      label:
                                          1 === (r = x.driftTargets).length
                                              ? ec.intl.formatToPlainString(eo.default.lOHlck, { name: r[0].name })
                                              : ec.intl.string(eo.default["6rbn4J"]),
                                      checked: x.publishAfterUpdate,
                                      disabled: x.sending,
                                      onChange: x.setPublishAfterUpdate,
                                  }),
                                  A
                                      ? (0, i.jsx)(b.E, {
                                            variant: "body-xs/normal",
                                            color: "text-feedback-warning",
                                            children:
                                                1 === (s = x.driftTargets).length
                                                    ? ec.intl.formatToPlainString(eo.default.am3RPD, {
                                                          name: s[0].name,
                                                      })
                                                    : ec.intl.string(eo.default.PpgWc1),
                                        })
                                      : null != N
                                        ? (0, i.jsx)(b.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: N,
                                          })
                                        : null,
                              ],
                          })
                        : x.canPublishTargets || w || null == N
                          ? null
                          : (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: N }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: rl.qr,
                children: [
                    v
                        ? (0, i.jsx)(rt.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: w
                                  ? ec.intl.string(eo.default["h/6q4B"])
                                  : ((o = x.targets),
                                    ec.intl.string(1 === o.length ? eo.default.Yj0oT9 : eo.default.hGUZMk)),
                              disabled: x.sending,
                              onClick: () => y((e) => !e),
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: rl.zt,
                        children: (0, i.jsx)(g.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                x.targets.length > 0
                                    ? ec.intl.string(eo.default.huArw2)
                                    : ec.intl.string(eo.default.gG4j6o),
                            disabled: !x.canSubmit,
                            loading: x.sending,
                            onClick: x.submit,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var ra = n(47167),
    rs = n(734057),
    ru = n(994500),
    ro = n(360047);
function rc(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function rd(e) {
    return 0 === e.options.length && null == e.input;
}
function rf(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function rm(e, t, n) {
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
function rh(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function rg(e, t, n, l) {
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
let rp = {
    [tt.rbe.GUILD_TEXT]: "text",
    [tt.rbe.GUILD_VOICE]: "voice",
    [tt.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [tt.rbe.GUILD_STAGE_VOICE]: "stage",
    [tt.rbe.GUILD_FORUM]: "forum",
    [tt.rbe.GUILD_MEDIA]: "media",
};
function rx(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = rs.A.getChannel(t)?.type) ? void 0 : rp[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = eb.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rv = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rb = {
        channel: [eo.default["9+dfPT"], eo.default.pGSJqE],
        role: [eo.default["2VkCoD"], eo.default.c8YlX8],
        user: [eo.default.GZIAxl, eo.default["4bptbQ"]],
        project: [eo.default.twlOb6, eo.default.twlOb6],
        server: [eo.default.ZWXDeI, eo.default.ZWXDeI],
    };
function rj(e, t) {
    return ec.intl.string(rb[e][+!!t]);
}
var ry = n(658675),
    rw = n(22231),
    rk = n(900797),
    rA = n(762026),
    rI = n(921853),
    rS = n(377626);
function rC(e) {
    let { flow: t, play: n } = e;
    return (0, i.jsxs)("span", {
        className: rS.M3,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: rS.n8 }),
            "gets" === t || "both" === t
                ? (0, i.jsx)("span", {
                      className: rS.xk,
                      children: (0, i.jsx)(rI.ChevronSmallLeftIcon, { size: "xxs", color: nx.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, i.jsx)("span", {
                      className: rS.WO,
                      children: (0, i.jsx)(n4.ChevronSmallRightIcon, { size: "xxs", color: nx.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, i.jsx)("span", { className: rS.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rN = n(900276);
function rE(e) {
    let { name: t, project: n } = e;
    return (0, i.jsxs)("div", {
        className: rN.yA,
        children: [
            null != n
                ? (0, i.jsx)(rn.A, { project: n, size: "header" })
                : (0, i.jsx)("div", {
                      className: rN.Pz,
                      children: (0, i.jsx)(tv.AppsIcon, { size: "xxs", color: nx.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, i.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function r_(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: s } = e,
        [u, o] = a.useState(0);
    return (0, i.jsxs)("div", {
        className: rN.wx,
        role: "img",
        "aria-label": (0, rA.XK)({ caller: t, target: n }, s),
        onMouseEnter: () => o((e) => e + 1),
        children: [
            (0, i.jsx)(rE, { name: t, project: l }),
            (0, i.jsx)(rC, { flow: s, play: u }),
            (0, i.jsx)(rE, { name: n, project: r }),
        ],
    });
}
var rP = n(985965),
    rM = n(831819);
function rR(e) {
    let { link: t } = e;
    return (0, i.jsx)("div", {
        className: rM.N,
        children: (0, i.jsxs)(l9.B, {
            gap: 4,
            children: [
                (0, i.jsx)(r_, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, i.jsx)(rP.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rT = n(155078);
function rL(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rD = [];
function rO(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ec.intl.string(eo.default.ZZ641e)
          : ec.intl.string(1 === e.options.length ? eo.default["2g3gk9"] : eo.default.dkzChE);
}
let rq = {};
function rF(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function r$(e, t) {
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
var rG = n(682163),
    rU = n(300344),
    rB = n(614733),
    rz = n(904363),
    rK = n(950902),
    rW = n(136722),
    rH = n(778858),
    rV = n(808728),
    rX = n(696451),
    rY = n(488926),
    rZ = n(246338);
let rQ = rW.kg(tt.xBc.VIEW_CHANNEL, tt.xBc.SEND_MESSAGES);
var rJ = n(384017);
function r0(e) {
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
        return rx(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rJ.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(l6.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(l6.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function r1(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, rU.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [e6.Ay],
                    () => {
                        let e = t ? e6.Ay.getProject(l) : null;
                        return null == e ? null : (0, tB.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || rX.Ay.isMember(r, n) || rH.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [rV.A, rX.Ay, e4.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = e4.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rV.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, rZ.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && rX.Ay.isMember(r, n))
                            return rY.$3({ permission: rQ, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? rW.BY;
                        return rW.X8(s, rQ) ? null : a;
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
                            o(((e = []), rx("channel", [d.id], () => (0, ra.m1)(d, eb.default, ru.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(r0, { ...r, guildId: n, options: s, placeholder: rj("channel", !0 === r.question.multi_select) });
}
function r2(e) {
    let { guildId: t, ...n } = e,
        l = (0, rz.A)(t);
    return (0, i.jsx)(r0, { ...n, guildId: t, options: l, placeholder: rj("role", !0 === n.question.multi_select) });
}
function r3(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, rB.A)(t);
    return (0, i.jsx)(r0, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: rj("user", !0 === n.question.multi_select),
    });
}
function r5(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lX(t),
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
    return 0 === s.length ? n : (0, i.jsx)(r0, { ...l, options: s, placeholder: rj("project", !1) });
}
function r4(e) {
    let t = e.target;
    (0, t6.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function r7(e) {
    let { fallback: t, ...n } = e,
        l = (0, lV.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(rG.Ay, { guild: e, size: rG.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: r4,
              onMouseUp: r4,
              children: (0, i.jsx)(r0, { ...n, options: r, placeholder: rj("server", !1) }),
          });
}
function r6(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rK.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(r5, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(r7, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(r1, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(r2, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(r3, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var r8 = n(87221),
    r9 = n(771871),
    ie = n(26430),
    it = n(750943),
    il = n(173936),
    ir = n(95477),
    ii = n(490707),
    ia = n(907702);
function is(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: o, handleError: c } = (0, ii._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return o
        ? (0, i.jsxs)("span", {
              className: u()(ia.Gt, ia.b6),
              children: [
                  (0, i.jsx)(r8.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ec.intl.string(eo.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: u()(ia.Gt, { [ia.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: ia.Sl,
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
function iu(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: a,
            selected: s,
            disabled: o,
            reachable: c,
            tabbable: d,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: g,
            onRemove: p,
        } = e,
        x = ec.intl.formatToPlainString(eo.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: u()(ia.Vs, { [ia.Q9]: s, [ia.RX]: o }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(eh.D, {
                className: u()(ia.Up, { [ia.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: o ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": ec.intl.formatToPlainString(eo.default.AQbxhf, { answer: r.label }),
                "aria-disabled": o,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: ia.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(is, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, i.jsx)("span", { className: ia.Gt }),
                            (0, i.jsx)("span", {
                                className: ia.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(ry.P, { checked: s, disabled: o })
                                    : (0, i.jsx)(r9.T, { checked: s, disabled: o }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(b.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: ia.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rT.E)(t) : "")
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
                      className: ia.B4,
                      children: (0, i.jsx)(em.m, {
                          text: ec.intl.string(eo.default.HQEXJM),
                          children: (0, i.jsx)(tp.K, {
                              icon: ng.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: p,
                              disabled: o,
                              "aria-label": ec.intl.string(eo.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: ia.B4,
                        children: (0, i.jsx)(em.m, {
                            text: ec.intl.string(eo.default["4/eeDD"]),
                            children: (0, i.jsx)(tp.K, {
                                icon: ie.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => m(r),
                                "aria-label": x,
                                tabIndex: c && d ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function io(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: s = !0, onPick: o, own: c } = e,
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
                      label: ec.intl.string(eo.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = a.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, nt.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, le.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, ll.B)(t, n[l].image.attachment_id),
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
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), d || r || o(l));
            },
            [r, d, o, f],
        );
    return (0, i.jsxs)("div", {
        className: ia.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: u()(ia.fF, "gallery" === m ? ia.nV : ia.nM, { [ia.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  iu,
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
                                      onMeasured: (t) => g.current.set(e.id, t),
                                  },
                                  e.id,
                              ),
                          ),
                          null != b
                              ? (0, i.jsx)(
                                    iu,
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
            (0, i.jsx)(ic, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ec.intl.string(/\bicons?\b/i.test(n.question) ? eo.default.qU4WN6 : eo.default.cbMDDB),
            }),
        ],
    });
}
function ic(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = a.useRef(null),
        [o, c] = a.useState(!1),
        [d, f] = a.useState(""),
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
    return (0, i.jsxs)("div", {
        className: ia.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: ia.QJ,
                children: [
                    (0, i.jsx)(g.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: it.ImagePlusIcon,
                        text: s,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, i.jsx)(g.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: il.LinkIcon,
                              text: ec.intl.string(eo.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: ia.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lH.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: ia.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: ia.Hs,
                              children: (0, i.jsx)(ir.k, {
                                  label: ec.intl.string(eo.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: ec.intl.string(eo.default.AVhvn8),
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
                          (0, i.jsxs)("div", {
                              className: ia.gd,
                              children: [
                                  (0, i.jsx)(g.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ec.intl.string(eo.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(rt.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: ec.intl.string(eo.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, i.jsx)(b.E, {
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
function id(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: o } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(eh.D, {
        className: u()(rJ.uK, { [rJ.ue]: l, [rJ.h4]: !0 === o }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": ec.intl.formatToPlainString(d ? eo.default["2p6UFz"] : eo.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != o ? "checkbox" : void 0,
        "aria-checked": o,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != o
                ? (0, i.jsx)("span", { className: rJ.dy, children: (0, i.jsx)(ry.P, { checked: o, disabled: l }) })
                : (0, i.jsx)("span", { className: rJ.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: rJ.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: rJ.l8,
                        children: (0, i.jsx)(b.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rJ.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, i.jsx)(b.E, {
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
                ? (0, i.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: rJ.rM,
                      children: ec.intl.string(eo.default.zku6r1),
                  })
                : null,
        ],
    });
}
function im(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return rL(n)
        ? (0, i.jsx)(io, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      id,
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
let ih = [],
    ig = [];
function ip(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: a,
            disabled: s,
            ownImage: o,
            ownSelected: c,
        } = e,
        d = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? ec.intl.string(eo.default.tE8qbz) : rO(n);
    return (0, i.jsxs)("div", {
        className: u()(rJ.Ge, rJ.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(b.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rJ.aK,
                      children: f,
                  }),
            (0, i.jsx)(im, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: r$(o, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rL(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: rJ.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rJ.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(rw.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: u()(rJ.Pu, rJ.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: rJ.$0,
                      children: (0, i.jsx)(rt.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: ec.intl.string(eo.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function ix(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: s } = e,
        [o, d] = a.useState({}),
        [f, m] = a.useState({}),
        [h, p] = a.useState({}),
        [x, v] = a.useState(() =>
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
                                let l = rc(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, i] = a.useState({}),
                s = a.useRef(new Set());
            a.useEffect(() => {
                for (let e of Object.values(l))
                    s.current.has(e.key) ||
                        (s.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, ro.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let u = (0, c.cf)(
                [e6.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e6.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: rq,
                linkFor: a.useCallback(
                    (i) => {
                        let a = l[i],
                            s = null == a ? null : r[a.key],
                            o = n[i]?.[0]?.name,
                            c = u[e]?.name;
                        if (null == a || null == s || null == o || null == c) return null;
                        let d = a.caller === e,
                            f = u[a.caller],
                            m = {
                                caller: d ? c : o,
                                target: d ? o : c,
                                targetLive: s.live,
                                targetHasPreview: s.hasPreview,
                                callerHasPreview: null == f || (0, eX._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: u[a.target] ?? null,
                            flow: h?.link_flow ?? s.flow,
                            purpose: (0, rA.xP)(h?.link_purpose ?? s.purpose),
                        };
                    },
                    [t, n, l, e, u, r],
                ),
            };
        })(n, l, x),
        [A, I] = a.useState(!1),
        [S, C] = a.useState(0),
        [N, E] = a.useState(null),
        [_, P] = a.useState(null),
        [M, R] = a.useState(null),
        [T, L] = a.useState(!1),
        D = a.useRef(null),
        [O, q] = a.useState(null),
        F = a.useRef(null),
        $ = a.useRef(0),
        G = null == r,
        U = l.questions.length,
        B = Math.min(S, U - 1),
        z = l.questions[B],
        [K, W] = a.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = a.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = rL(z),
        J = Z ? ec.intl.string(eo.default.tE8qbz) : rO(z),
        ee = Z
            ? (h[z.id] ?? ih)
            : ((t = o[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rD),
        et = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = ec.intl.string(eo.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : rF(t[e.id])),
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
                        if (u) return r$(h, f(a));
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
                                    null != l && (0, nt.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, nt.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rF(e[d])) return e;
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
                                                error: { source: "upload", text: ec.intl.string(eo.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, nt.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : ec.intl.string(eo.default.l79PMc),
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
        })(n, o, d),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ei } = (0, n7.Q)(z.question),
        ea = er === z.question,
        es = ea && V?.id === z.id && V.truncated;
    a.useLayoutEffect(() => {
        if (null == O || H || !ea) return;
        function e() {
            if (null == O) return;
            let e = O.scrollHeight > O.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(O), () => t.disconnect());
    }, [ea, O, z.id, H]);
    let eu = ec.intl.string(H ? ec.t.iTcuma : ec.t.dcl9MQ),
        ed = a.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = rh(t, n);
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
                                              let r = rc(e, t, [n]);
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
                                              return (0, ro.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, w, r);
            },
            [l, w, r, n],
        ),
        ef = a.useCallback(
            (e, t) => {
                $.current += 1;
                let n = $.current;
                (E({ direction: t, moves: n }),
                    P({ question: z, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    C(e));
            },
            [Y, en, el, z, ee],
        ),
        eg = a.useCallback(() => {
            let e = D.current,
                t = F.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    a.useLayoutEffect(() => {
        let e = D.current,
            t = F.current;
        if (null == e || null == t) return;
        eg();
        let n = new ResizeObserver(eg);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [eg]);
    let ep = N?.moves;
    a.useEffect(() => {
        if (null == ep) return;
        let e = setTimeout(() => P(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ep]);
    let ex = a.useCallback(
            (e) => {
                let t = rm(l, e, B);
                null == t ? ed(e) : ef(t, t < B ? "back" : "forward");
            },
            [l, B, ed, ef],
        ),
        ev = a.useCallback(
            (e) => {
                if (G) return;
                let t = { ...o, [z.id]: e };
                (d(t), ex(t));
            },
            [ex, o, G, z.id],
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
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: ec.intl.string(eo.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = a.useMemo(() => (Z ? rg(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eI = x[z.id] ?? ig,
        eS = k(z.id),
        eC = a.useMemo(() => {
            var e, t;
            let n;
            return null != z.input
                ? ((e = z.input),
                  (t = j[z.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: eI,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...eI.map((t) => (t.name.startsWith(rv[e]) ? t.name : `${rv[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eI, z.id, z.input]),
        eN = a.useCallback(
            (e, t) => {
                (v((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = a.useCallback(() => I(!0), []),
        e_ = a.useCallback(() => I(!1), []),
        eP = et.controlsFor(z, G),
        eM = a.useMemo(() => {
            var e;
            let t;
            return (
                (e = o[z.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: ec.intl.string(eo.default.wTsP5l) };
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
                        ? rg(z, [t.optionId], Y)
                        : rg(z, [], Y, t)
            );
        }, [o, Y, z]),
        eR = a.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eC, eA ?? eM, Y),
            [Y, eA, eM, eC],
        ),
        eT = a.useCallback(() => {
            null != eR && ev(eR);
        }, [eR, ev]),
        [eL, eD] = a.useState(!1),
        [eO, eq] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eD(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eF = a.useCallback(() => {
            null != s && (eq(!0), setTimeout(s, 150));
        }, [s]),
        e$ = eR ?? (null == eC && null == eA ? (o[z.id] ?? null) : null),
        eG = a.useMemo(
            () =>
                null == e$
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == rm(e, r, n) && "" === rh(e, r) ? null : r;
                      })(l, o, B)
                    : null,
            [o, l, B, e$],
        ),
        eU = null != eG,
        eB = (null != e$ || eU) && !G,
        ez = B === U - 1,
        eK = a.useCallback(() => {
            G || (null != e$ ? ev(e$) : null != eG && (d(eG), ex(eG)));
        }, [ex, G, e$, ev, eG]),
        eW = a.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t6.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t6.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t6.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && eB && (e.preventDefault(), eK())));
            },
            [ej, eB, eb, eK],
        ),
        eH =
            Q && !0 !== z.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: rJ.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rJ.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(rw.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(nl.y, {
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
                              placeholder: ec.intl.string(rd(z) ? eo.default.yLN1x6 : eo.default["tOC+tn"]),
                              "aria-label": ec.intl.formatToPlainString(eo.default["4JeYPB"], { question: z.question }),
                              disabled: G,
                              rows: 1,
                              className: rJ.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: u()(rJ.$O, { [rJ.fI]: eL && !eO, [rJ.Oh]: eO }),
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
                className: rJ.rf,
                style: null == M ? void 0 : { height: M.heading + M.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: D,
                        className: rJ.wx,
                        children: [
                            (0, i.jsx)(b.E, {
                                ref: q,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: u()(rl.TK, rJ.R_, { [rJ.TB]: "exit" === ei, [rJ.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, i.jsx)("div", {
                                      className: rl.Q7,
                                      children: (0, i.jsx)(em.m, {
                                          text: eu,
                                          children: (0, i.jsx)(tp.K, {
                                              icon: H ? rk.ChevronSmallUpIcon : n5.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => W({ id: z.id, expanded: !H }),
                                              "aria-label": eu,
                                              "aria-controls": `${z.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == s
                                ? null
                                : (0, i.jsx)(eh.D, {
                                      className: u()(rl.gb, rl.Q7),
                                      onClick: eF,
                                      "aria-label": ec.intl.string(eo.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(nX.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: rJ.Cg,
                        style: null == M ? void 0 : { insetBlockStart: M.heading },
                        children: (0, i.jsxs)("div", {
                            className: rJ.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: F,
                                    className: rJ.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, i.jsx)(b.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rJ.aK,
                                                  children: J,
                                              }),
                                        (0, i.jsx)(im, {
                                            projectId: n,
                                            question: z,
                                            selected: ee,
                                            disabled: G,
                                            onPick: (e) =>
                                                Z
                                                    ? p((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [z.id]:
                                                                  ((n = t[z.id] ?? ih),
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
                                            own: eP,
                                        }),
                                        null != z.input
                                            ? (0, i.jsx)(r6, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eI,
                                                  disabled: G,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: rf(z) ? null : eH,
                                              })
                                            : null,
                                        null != eS ? (0, i.jsx)(rR, { link: eS, disabled: G }) : null,
                                        null != z.note
                                            ? (0, i.jsx)(b.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rJ.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        rf(z) ? eH : null,
                                        !0 === z.upload
                                            ? (0, i.jsx)("div", {
                                                  className: rJ.$0,
                                                  children: (0, i.jsx)(rt.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: ec.intl.string(eo.default.zxSq2q),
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
            U > 1 || Z || Q || null != z.input || !0 === z.optional || rd(z)
                ? (0, i.jsxs)("div", {
                      className: rl.qr,
                      children: [
                          (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  U > 1
                                      ? ec.intl.formatToPlainString(eo.default.yzYUjq, { index: B + 1, total: U })
                                      : null,
                          }),
                          (0, i.jsxs)("div", {
                              className: rl.zt,
                              children: [
                                  ej
                                      ? (0, i.jsx)(rt.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: ec.intl.string(eo.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, i.jsx)(g.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? ec.intl.string(ec.t.geKm7t)
                                          : ec.intl.string(eU ? eo.default.ZcrbKz : eo.default.w1nRmT),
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
var iv = n(782068);
function ib(e) {
    return new Date(e).toLocaleString(ec.intl.currentLocale, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
var ij = n(346396);
function iy(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = ec.intl.string(ec.t.WAI6xu),
        a = t.action;
    if ("warning" === t.tone || "critical" === t.tone)
        return (0, i.jsx)("div", {
            "data-conjure-copy-bar": t.tone,
            className: ij.lm,
            children: (0, i.jsx)(nV.w, {
                type: t.tone,
                role: "critical" === t.tone ? "alert" : "status",
                message: t.title,
                action: null != a && n ? { text: a.label, onClick: () => l(a.prompt) } : void 0,
            }),
        });
    let s = null != a || null != t.onDismiss;
    return (0, i.jsxs)("section", {
        "data-conjure-copy-bar": t.tone,
        role: "status",
        "aria-label": t.title,
        className: u()(ij.M0, { [ij.J2]: s }),
        children: [
            (0, i.jsx)("span", {
                className: ij.Kk,
                children: (function (e) {
                    switch (e) {
                        case "positive":
                            return (0, i.jsx)(f.RefreshIcon, {
                                size: "md",
                                color: nx.A.colors.ICON_FEEDBACK_POSITIVE,
                                "aria-hidden": !0,
                            });
                        case "info":
                            return (0, i.jsx)(f.RefreshIcon, {
                                size: "md",
                                color: nx.A.colors.ICON_FEEDBACK_INFO,
                                "aria-hidden": !0,
                            });
                        default:
                            return (0, i.jsx)(f.RefreshIcon, {
                                size: "md",
                                color: nx.A.colors.ICON_SUBTLE,
                                "aria-hidden": !0,
                            });
                    }
                })(t.tone),
            }),
            (0, i.jsxs)("div", {
                className: ij.Pf,
                children: [
                    (0, i.jsx)(b.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "positive" === t.tone ? "text-feedback-positive" : "text-default",
                        children: t.title,
                    }),
                    null == t.subtitle
                        ? null
                        : (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: t.subtitle,
                          }),
                ],
            }),
            s
                ? (0, i.jsxs)("div", {
                      className: ij.o1,
                      children: [
                          null == a
                              ? null
                              : (0, i.jsx)(g.$, {
                                    variant: a.emphasis,
                                    size: "sm",
                                    text: a.label,
                                    disabled: !n,
                                    onClick: () => l(a.prompt),
                                }),
                          null == t.onDismiss
                              ? null
                              : (0, i.jsx)(em.m, {
                                    text: r,
                                    asContainer: !0,
                                    children: (0, i.jsx)(tp.K, {
                                        "aria-label": r,
                                        icon: nX.XSmallIcon,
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
let iw = !1;
var ik = n(557744),
    iA = n(223347),
    iI = n(611599);
n(205816);
var iS = n(155718),
    iC = n(886094);
function iN(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iE = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function i_(e) {
    let t = Object.hasOwn(iE, e) ? iE[e] : e;
    return Object.hasOwn(tt.xBc, t) ? tt.xBc[t] : null;
}
function iP(e) {
    return e.type === iS.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iS.kc.USER || e.type === iS.kc.MESSAGE
          ? ""
          : "/";
}
let iM = new iI.Vy("allowConjurePlanPermissions"),
    iR = new Map();
async function iT(e, t) {
    if (iR.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e6.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, e8.Qq)(e6.Ay.getIntegrationStatus(e)))
            try {
                await (0, tO.U1)(e);
            } catch (e) {
                iM.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e6.Ay.getProject(e),
                r = l?.guild_id == null ? null : e4.A.getGuild(l.guild_id),
                i = e6.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e8.Qq)(i)) return null;
            let a = rW.WQ(rW.iu(i?.approved_bot_permissions ?? "0"), rW.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = i_(t);
                    return null == n || rW.aI(n, tt.xBc.ADMINISTRATOR) || rW.X8(a, n) ? e : rW.WQ(e, n);
                }, rW.BY);
            return rW.aI(s, rW.BY) ? null : (0, tB.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tO.rj)(e, l);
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
            if (!(0, nJ.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var iD = n(890698),
    iO = n(27232),
    iq = n(505930);
let iF = [1, 2, 3, 4, 5];
n(786986);
var i$ = n(693654);
function iG(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        o = a.useId();
    return (0, i.jsxs)("div", {
        className: i$.zm,
        children: [
            (0, i.jsx)(b.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, iD.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: i$.uf,
                children: iF.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? iO.StarIcon : iq.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: i$.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: o,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: i$.hF,
                                    "aria-label": (0, iD.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: u()(i$.d4, { [i$.cO]: a }),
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
function iU(e) {
    let { pending: t } = e,
        n = (0, iD.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: i$.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: i$.X8,
                children: (0, i.jsx)(em.m, {
                    text: ec.intl.string(ec.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(tp.K, {
                        "aria-label": ec.intl.string(ec.t.WAI6xu),
                        icon: nX.XSmallIcon,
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
                        className: i$.wx,
                        children: [
                            (0, i.jsx)(v.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: ec.intl.string(eo.default.GVLtfq),
                            }),
                            (0, i.jsx)(b.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ec.intl.string(eo.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(l9.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    iG,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, i.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ec.intl.string(eo.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(l8.f, {
                        label: ec.intl.string(eo.default.d28g0o),
                        placeholder: ec.intl.string(eo.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, i.jsx)(l9.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(g.$, {
                            variant: "primary",
                            size: "sm",
                            text: ec.intl.string(eo.default.CYQood),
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
    iz = n(525530),
    iK = n(564963),
    iW = n(442331),
    iH = n(513425);
function iV(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ec.intl.string(eo.default.F2yVHg) };
}
var iX = n(512976),
    iY = n(661095);
let iZ = new Set(),
    iQ = new Set();
function iJ(e) {
    return (
        iQ.add(e),
        () => {
            iQ.delete(e);
        }
    );
}
function i0(e) {
    if (!iZ.has(e)) for (let t of ((iZ = new Set([...iZ, e])), iQ)) t();
}
function i1() {
    return a.useSyncExternalStore(iJ, () => iZ);
}
function i2(e) {
    if ("assistant" !== e.role) return null;
    let t = iV(e.projectEvent);
    return null != t ? t : (0, nJ.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function i3(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? i2(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function i5(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ec.intl.string(eo.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != i2(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let i4 = [];
function i7(e, t, n) {
    let l = i1(),
        r = (0, c.bG)([iH.A], () => null != n && i5(n, iH.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([iH.A], () => null != n && i3(iH.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [iW.A, rs.A],
            () => {
                var n;
                let l = iW.A.getSettings(e);
                return null == t || null == l
                    ? i4
                    : ((n = (e) => rs.A.getChannel(e)?.name ?? null),
                      (0, iX.f8)(t, l).flatMap((e) => {
                          let t = (0, iX.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: ec.intl.formatToPlainString(eo.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? ec.intl.string(eo.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return ec.intl.string(
                                                                      !0 === t
                                                                          ? eo.default.nXtpn3
                                                                          : eo.default["0vfaMW"],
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
                                                                              : ec.intl.string(eo.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? ec.intl.string(eo.default.nEv677)
                                                                      : ec.intl.string(eo.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return ec.intl.string(eo.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, iY.MQ)(l, t.def), n),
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
function i6(e, t) {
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
            let l = (0, iX.f8)(e, t);
            return l.length > 0 && 0 === (0, iX.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, iX.xn)(n, t),
        needed: (0, iX.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let i8 = new Set();
function i9(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, t8.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tJ.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => i0(a) : void 0,
    });
}
var ae = n(694264);
function at(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => i9(t, n.form), [n, t]),
        s = ec.intl.string(eo.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: ae.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: ae.P,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: ec.intl.formatToPlainString(eo.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(g.$, { variant: "primary", size: "sm", text: ec.intl.string(eo.default.OCzOAI), onClick: r }),
            (0, i.jsx)(em.m, {
                text: ec.intl.string(eo.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(tp.K, {
                    "aria-label": ec.intl.string(eo.default["920tul"]),
                    icon: nX.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var an = n(975571),
    al = n(427123);
let ar = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var ai = n(874421),
    aa = n(932111),
    as = n(940874);
function au(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, as.tp)(e, t.id, n);
}
var ao = n(404373),
    ac = n(89222);
function ad(e) {
    return "" !== ac.A.getDraft(e).trim();
}
var af = n(29080);
function am(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nQ.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nQ.Lf)(r) }),
    };
}
var ah = n(62617),
    ag = n(182368);
let ap = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    ax = {
        snail: () => eo.default.ABeVsS,
        goat: () => eo.default.dhXay8,
        frog: () => eo.default.SHeweG,
        bunny: () => eo.default.FytFE1,
        cat: () => eo.default["5c+sHs"],
        caterpillar: () => eo.default["/FYcne"],
        butterfly: () => eo.default["Ib/AxK"],
        dog: () => eo.default.zDjBR1,
        spider: () => eo.default["6sxyrN"],
        bee: () => eo.default.cVtefg,
        bot: () => eo.default.MjCw0v,
    },
    av = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, ah.Z)(),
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
                        () => (0, ah.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, ah.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: ag.u, tint: "var(--illo-purple-40)" },
    };
function ab(e) {
    return { ...av[e], name: ec.intl.string(ax[e]()) };
}
function aj(e) {
    return ap.includes(e) ? ab(e) : void 0;
}
function ay(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % ap.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, ap[(t + n) % ap.length]);
            }),
            l
        );
    })(e))
        t.set(n, ab(l));
    return t;
}
function aw(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ec.intl.string(eo.default.KcFvbo);
}
function ak(e) {
    let t = (0, nQ.SY)(e.steps);
    return null != t ? (0, nQ.WQ)(t) : aw(e.task);
}
function aA(e) {
    let t = ay(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? aj(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: aw(e.task),
                      todoId: e.task.todoId,
                      line: ak(e),
                  },
              ];
    });
}
function aI(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nQ.SY)(n.steps),
        d = o
            ? ak(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(aw(e));
                  switch (e.status) {
                      case "failed":
                          return ec.intl.formatToPlainString(eo.default.YrVgOf, { task: t });
                      case "cancelled":
                          return ec.intl.formatToPlainString(eo.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return ec.intl.formatToPlainString(eo.default["++9woZ"], {
                                  task: t,
                                  duration: (0, n3.MB)(e.durationMs),
                              });
                          return ec.intl.formatToPlainString(eo.default.nmI9Uh, { task: t });
                      default:
                          return ec.intl.formatToPlainString(eo.default.nmI9Uh, { task: t });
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
                                    className: n6.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(ly, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, i.jsx)(
                                  "div",
                                  {
                                      className: n6.iq,
                                      children: (0, i.jsx)(lb, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(n8, {
        glyph: (0, i.jsx)(n1.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: aw(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: n6.nC,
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
var aS = n(998445),
    aC = n(643210),
    aN = n(648127),
    aE = n(372795),
    a_ = n(163897);
let aP = "conjure-browser-viewer";
function aM(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [aC.A],
            () =>
                n.flatMap((e) => {
                    let n = aC.A.getTab(t, e);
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
        className: a_.kR,
        "aria-label": ec.intl.string(eo.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(aR, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function aR(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [s, o] = (function () {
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
        c = (0, t8.Ry)(aP),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, aN.i)(l.session);
    return (0, i.jsxs)(eh.D, {
        innerRef: s,
        className: u()(a_.Nr, h && a_.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, t8.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: aP },
                )
            );
        },
        "aria-label": ec.intl.formatToPlainString(eo.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: a_.Gt,
                children: [
                    (0, i.jsx)(aE.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !o || c || h,
                        className: a_.Ji,
                        "aria-label": ec.intl.formatToPlainString(eo.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: a_.qf,
                              children: (0, i.jsx)(aS.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: a_.HS,
                              children: (0, i.jsx)(b.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: ec.intl.string(eo.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: a_.pG,
                children: [
                    (0, i.jsx)("span", { className: u()(a_.W9, h && a_.oM) }),
                    (0, i.jsx)(b.E, {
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
var aT = n(268409);
let aL = new WeakMap(),
    aD = new WeakMap();
function aO(e) {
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
            [iH.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = aL.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = aD.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), aD.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (aL.set(e, n), n);
                })(iH.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: aT.h, children: (0, i.jsx)(aM, { projectId: t, sessionIds: u }) });
}
var aq = n(765178),
    aF = n(413334);
function a$(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: s,
            actions: u,
            ownerOnly: o,
            error: d,
        } = (function (e, t, n, l) {
            let r = (0, c.bG)(
                    [e6.Ay],
                    () => {
                        let t = e6.Ay.getProject(e);
                        return null != t && (0, e6.PV)(t);
                    },
                    [e],
                ),
                i = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(e)?.owner_user_id, [e]),
                s = (0, c.bG)(
                    [iH.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = ec.intl.string(eo.default.Mt9ElY),
                                i = ec.intl.string(eo.default.peWVwI),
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
                        })(iH.A.getMessages(e), t, i),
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
                            await (0, tO.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = ec.intl.string(eo.default["xSbZZ/"]);
                            (p(e), aq.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            aq.O.announce(ec.intl.string(eo.default["3uwqln"]), "polite"),
                            l(ec.intl.string(eo.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = a.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        aq.O.announce(ec.intl.string(eo.default["7xEld5"]), "polite"),
                        l(ec.intl.string(eo.default.peWVwI)));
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
            ? (h = ec.intl.string(eo.default["3uwqln"]))
            : "declined" === s
              ? (h = ec.intl.string(eo.default["7xEld5"]))
              : o && (h = ec.intl.string(eo.default.h9mXYY)),
        (0, i.jsx)(lP, {
            title: ec.intl.string(eo.default["6dsBR+"]),
            children: (0, i.jsx)("div", {
                className: aF.r,
                children: (0, i.jsxs)(l9.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, i.jsx)(b.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, i.jsx)(b.E, { variant: "body-sm/normal", children: ec.intl.string(eo.default.VKVKOD) }),
                        (0, i.jsx)(b.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: ec.intl.string(eo.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, i.jsxs)(l9.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, i.jsx)(g.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: ec.intl.string(eo.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, i.jsx)(g.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: ec.intl.string(eo.default["2z/MBc"]),
                                          disabled: u.pending,
                                          onClick: () => {
                                              ((m.current = !0), u.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != d
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: d,
                              })
                            : null,
                        null != h
                            ? (0, i.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, i.jsx)(b.E, {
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
var aG = n(469393);
function aU(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eG.lG)(t.authored_at);
    return (0, i.jsx)(lP, {
        title: ec.intl.string(eo.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: aG.r,
            children: [
                (0, i.jsxs)("div", {
                    className: aG.z,
                    children: [
                        (0, i.jsx)(b.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, i.jsx)(g.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ec.intl.string(eo.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var aB = n(288610),
    az = n(493490),
    aK = n(17742);
let aW = [];
function aH(e) {
    let t = (0, c.bG)([az.A], () => (null != e ? az.A.getCaptures(e) : aW)),
        n = (0, c.bG)([az.A], () => (null != e ? az.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, aK._F)(e, n);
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
var aV = n(714917),
    aX = n(970211);
function aY(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([aV.A], () => (null != e ? aV.A.getBackground(e) : null)),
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
                                r = await (0, lc.Mg)(e, l);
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
        o = aH(n ? t : null);
    return null != o.selected
        ? null != o.src
            ? (0, i.jsx)("img", { className: aX.F1, src: o.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: u()(aX.LO, { [aX.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function aZ(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let aQ = ["command", "user_command", "message_command", "message"],
    aJ = new Set([iS.kc.CHAT, iS.kc.USER, iS.kc.MESSAGE]);
function a0(e) {
    return e.type ?? iS.kc.CHAT;
}
function a1(e) {
    return aJ.has(a0(e));
}
function a2(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function a3(e, t) {
    let n = aQ.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !a2(e)), ...n.filter(a2)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || a2(r) || l.push(r);
    }
    return aQ.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function a5(e, t, n) {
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
    let s = e.commands.filter(a1).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (a0(e)) {
                    case iS.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iS.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(a2),
        o = i.length > 0 ? a3([...i, ...u], !0) : a3("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var a4 = n(377941),
    a7 = n.n(a4);
let a6 = {
        [eX.q7.APP_CHANNEL]: eo.default["3/aHX6"],
        [eX.q7.VOICE_CHANNEL]: eo.default["3/aHX6"],
        [eX.q7.ACTIVITY]: eo.default["3/aHX6"],
        [eX.q7.OVERLAY]: eo.default["rPpf5/"],
        [eX.q7.PROFILE_WIDGET]: null,
        [eX.q7.AUTOMOD]: null,
        [eX.q7.BOT]: null,
        [eX.q7.APPLICATION_COMMANDS]: null,
    },
    a8 = [eX.q7.ACTIVITY, eX.q7.APP_CHANNEL, eX.q7.VOICE_CHANNEL, eX.q7.OVERLAY];
function a9(e) {
    return a8.find((t) => aZ(e, t)) ?? null;
}
let se = 1920 / 1018;
function st(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let sn = st(24, 1018),
    sl = st(24, 1920);
function sr(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var si = n(90947),
    sa = (((l = {}).IMAGE = "image"), l),
    ss = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    su = n(773669);
let so = [],
    sc = {},
    sd = {};
function sf(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function sm(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: sa.IMAGE,
        visibility: ss.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var sh = n(127258),
    sg = n(803306),
    sp = n(587895),
    sx = n(432005),
    sv = n(963852),
    sb = n(95701),
    sj = n(619019);
let sy = new sb.nA({ id: "1337", guild_id: "1337", type: tt.rbe.GUILD_TEXT, name: "preview" });
function sw(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([eb.default], () => eb.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, sg.nj)(new sj.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let sk = /^@\S+/,
    sA = /\s*\(Preview\)$/i,
    sI = /^[\p{L}\p{N}\p{M}_-]/u;
var sS = n(775602);
let sC = [eo.default["3eTjcV"], eo.default.l3j5nS];
var sN = n(486020),
    sE = n(46054),
    s_ = n(200700);
let sP = {
        alert: { label: () => ec.intl.string(eo.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ec.intl.string(eo.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ec.intl.string(eo.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ec.intl.string(eo.default.RGzFNK), blockedStyle: !1 },
    },
    sM = {
        blocked: { label: () => ec.intl.string(eo.default.YdnZ8q), tone: "red" },
        alert: { label: () => ec.intl.string(eo.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ec.intl.string(eo.default.RGzFNK), tone: "green" },
    },
    sR = ["blocked", "alert", "allowed"],
    sT = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function sL(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ec.intl.formatToPlainString(ec.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, s_.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? ec.intl.formatToPlainString(ec.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? ec.intl.formatToPlainString(ec.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? ec.intl.formatToPlainString(ec.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? ec.intl.formatToPlainString(ec.t.opVZ9q, { mins: n / 60 })
                                      : ec.intl.formatToPlainString(ec.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var sD = n(984097),
    sO = n(13673);
let sq = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sF(e) {
    let { example: t } = e,
        n = sL(t);
    return null == n
        ? null
        : (0, i.jsx)(b.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let s$ = ["glazedgamer", "sprinkles", "donutking"];
function sG(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = sP[n.outcome];
    return (0, i.jsxs)("li", {
        className: u()(sD.nM, { [u()(sD.HV, sO.DX)]: s }),
        children: [
            (0, i.jsx)(lE.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: sD.my,
                children: (0, i.jsx)(eg.eu, {
                    src: (0, sN.AE)(void 0, void 0),
                    size: ef._3.SIZE_24,
                    "aria-label": ec.intl.string(eo.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: sD.fw,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), sE.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(sF, { example: n }) : null,
                ],
            }),
        ],
    });
}
function sU(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = sM[t.section],
        s = new Set(t.examples.map(sL)),
        u = 1 === s.size ? t.examples.map(sL)[0] : null;
    return (0, i.jsxs)("div", {
        className: sD.UO,
        children: [
            (0, i.jsxs)("div", {
                className: sD.RZ,
                children: [
                    (0, i.jsx)(b.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: sq[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(b.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: sD.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, i.jsx)(b.E, {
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
                className: sD.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(sG, { example: e, username: s$[(n + t) % s$.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function sB(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            sR
                .map((e) => ({ section: e, examples: t.filter((t) => sT[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: sD.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: sD.hk,
                      children: (0, i.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, i.jsx)(
                    sU,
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
var sz = n(276293),
    sK = n(460905),
    sW = n(110384),
    sH = n(365199),
    sV = n(633018),
    sX = n(763754),
    sY = n(267508),
    sZ = n(194085),
    sQ = n(20851),
    sJ = n(692508),
    s0 = n(798819);
function s1(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: u()(s0.item, s0.labelContainer, s0.colorDefault, {
            [s0.focused]: !0 === t.highlighted,
            [s0.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: s0.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: s0.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: u()(s0.label, sJ.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: s0.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: s0.icon }),
                  })
                : null,
        ],
    });
}
function s2(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: u()(t, sJ.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ec.intl.string(ec.t["5IEsGx"]), icon: sW.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ec.intl.string(ec.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: u()(s0.menu, sJ.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: s0.scroller,
            children: [
                (0, i.jsx)(s1, { item: s }),
                (0, i.jsx)("div", { className: s0.separator }),
                (0, i.jsx)(s1, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function s3() {}
function s5(e) {
    let t,
        n,
        l,
        r,
        s,
        o,
        d,
        f,
        m,
        h,
        g,
        { projectId: p, exchanges: x } = e,
        {
            items: v,
            botIcon: j,
            appIconSrc: y,
        } = ((t = (0, c.bG)([eb.default], () => eb.default.getCurrentUser())),
        (n = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([sp.A], () => sp.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ec.intl.string(eo.default.JEYq8M)),
        (o = (0, c.bG)([eb.default], () => (null != l ? eb.default.getUser(l) : void 0), [l])),
        (f = sw("31337", s, { bot: !0, enabled: !(d = o?.bot === !0) })),
        (m = d ? o : f),
        (h = sw("31338", ec.intl.string(eo.default["9iAOsw"]), { discriminator: "0003" })),
        (g = sw("31339", (0, ev.mG)(t) ?? "", { enabled: null != t })),
        {
            items: a.useMemo(
                () =>
                    null == t || null == g || null == m || null == h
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
                                      a = (0, sx.rh)({
                                          ...(0, sv.Ay)({
                                              channelId: sy.id,
                                              content: e,
                                              author: t,
                                              type: l ?? tt.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: tt.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: sh.G.APPLICATION_COMMAND,
                                                        user: (0, sv.Vi)(s),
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
                                              messageType: tt.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: tt.lAJ.CONTEXT_MENU_COMMAND,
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
                                                  for (let e of [t.username, t.username.replace(sA, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!i.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!sI.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(sk, `<@${t.id}>`);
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
                              { bot: m, currentUser: t, viewer: g, member: h },
                              {
                                  targetMessage: ec.intl.string(eo.default["y+QYes"]),
                                  memberMessage: ec.intl.string(eo.default.BUTRDc),
                              },
                              s,
                          ),
                [x, m, s, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let w = sy.name;
    return (0, i.jsxs)("div", {
        className: sJ.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: sJ.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(sz.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: w }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: u()(sJ.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? sJ.Rz : void 0,
                            children: [
                                (0, i.jsx)(sQ.A, {
                                    message: n,
                                    channel: sy,
                                    author: (0, sX.FT)(n.author, sy),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(sY.A, { message: n, channel: sy }) : void 0,
                                    usernameClassName: r?.target === "user" ? sJ.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: sJ.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(sZ.Ay, {
                                              children: [
                                                  (0, i.jsx)(sZ.qv, {
                                                      label: ec.intl.string(ec.t.lfIHs4),
                                                      icon: sK.ReactionIcon,
                                                      onClick: s3,
                                                  }),
                                                  (0, i.jsx)(sZ.qv, {
                                                      label: ec.intl.string(ec.t["5IEsGx"]),
                                                      icon: sW.ArrowAngleLeftUpIcon,
                                                      onClick: s3,
                                                  }),
                                                  (0, i.jsx)(sZ.qv, {
                                                      label: ec.intl.string(ec.t["UKOtz+"]),
                                                      icon: sH.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: s3,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? sJ.ET : sJ.je,
                                          inert: !0,
                                          children: (0, i.jsx)(s2, {
                                              target: r.target,
                                              commandName: r.commandName,
                                              appIconSrc: y,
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
                className: sJ.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(sV.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: ec.intl.formatToPlainString(ec.t["8lzR/R"], { channel: `#${w}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var s4 = n(332173);
function s7(e) {
    let { name: t } = e;
    return (0, i.jsxs)(s4.A, { children: ["/", t] });
}
function s6(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(a7());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(s7, { name: e.name }, e.start) : e.text));
}
n(827669);
var s8 = n(757789),
    s9 = n(26137),
    ue = n(231483),
    ut = n(558393);
let un = { frame: eo.default.Z2bt4u, bot: eo.default.EbvC13, commands: eo.default.EbvC13, automod: eo.default.tiMvei },
    ul = {
        user_widget: { server: eo.default.VlI3et, personal: eo.default.njJ4YL },
        overlay_widget: { server: eo.default.nUcjJ1, personal: eo.default.RDpKqP },
    };
function ur(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var ui = n(573634);
let ua = {
    frame: tw.GameControllerIcon,
    overlay_widget: s8.WindowTopIcon,
    user_widget: s9.UserCircleIcon,
    bot: tk.RobotIcon,
    commands: tk.RobotIcon,
    automod: ue.ShieldIcon,
};
function us(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: u()(ui.e7, l),
        children: [(0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function uu(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: ui.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: ui.jw,
                    children: (0, i.jsx)(b.E, {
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
function uo(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: ui.lj,
        children: [
            (0, i.jsx)("span", {
                className: u()(ui.Vo, ui.G),
                children: (0, i.jsx)(tv.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: ui.aV,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function uc(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: ui.wZ,
        children: t.map((e, t) => {
            let n = iP(e),
                l = e.description?.trim() ?? "";
            return (0, i.jsx)(
                "li",
                {
                    children: (0, i.jsxs)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, i.jsx)(s7, { name: e.name })
                                : (0, i.jsx)(s4.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function ud(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: ui.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: ui.Aw,
                    children: (0, i.jsx)(b.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(s6, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function uf(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = ur(t) ? tv.AppsIcon : ua[t.kind],
        o = (function (e, t) {
            if (ur(e)) return ec.intl.string(eo.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = ul[e.kind];
                return ec.intl.string(t ? n.server : n.personal);
            }
            return ec.intl.string(un[e.kind]);
        })(t, n),
        c = n && t.kind in ul ? ec.intl.string(eo.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: ui.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: ui.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: ui.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: ui.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(b.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(s6, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(ud, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: ui.PG, children: a }) : null,
        ],
    });
}
function um(e) {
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
                                let n = t.map(a7()).join("|");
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
        className: ui.aN,
        children: [
            (0, i.jsxs)("div", {
                className: ui.Lv,
                children: [(0, i.jsx)(v.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: ui.yF, role: "separator" }),
                            (0, i.jsx)(uf, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? ut.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eo.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = i_(e)) ? (0, iC.A)(t, r) : iN(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eo.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iN,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: ec.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, i.jsx)(
                                                      us,
                                                      { caption: n, children: (0, i.jsx)(uu, { labels: l }) },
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
                                                        let n = ec.intl.string(eo.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eX.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: e2(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eX.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eX.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                us,
                                                                {
                                                                    className: ui.Iw,
                                                                    caption: ec.intl.formatToPlainString(
                                                                        eo.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: ui.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                uo,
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
                                                            ? [ec.intl.string(eo.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [ec.intl.string(eo.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, i.jsx)(
                                                                    us,
                                                                    {
                                                                        caption: ec.intl.string(eo.default.MY6UGJ),
                                                                        children: (0, i.jsx)(uu, { labels: r }),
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
                                                              us,
                                                              {
                                                                  caption: ec.intl.string(ec.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(uc, { commands: e.commands }),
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
var uh = n(633075),
    ug = n(591410),
    up = n(27399);
function ux(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()),
        r = a.useMemo(() => new uh.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: up.H,
              children: (0, i.jsx)(ug.A, {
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
var uv = n(443863);
function ub(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: st(a.width * t, 1920), height: st(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(aY, { projectId: n }),
            (0, i.jsx)("div", {
                className: uv.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": sn,
                    "--custom-conjure-plan-overlay-widget-end": sl,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: uv.M7, onError: s }),
            }),
        ],
    });
}
function uj(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, nt.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, le.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, ll.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function uy(e) {
    return new Promise((t) => setTimeout(t, e));
}
function uw(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: s } = e,
        o = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = o.current;
            if (null == e) return;
            let t = !1,
                n = [];
            return (
                !(async function (e) {
                    (await (async function (e) {
                        let t = Date.now() + 3e3;
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await uy(50);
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
            ref: o,
            className: u()(uv.nj, uv.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(se) },
            children: (0, i.jsx)(ub, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function uk(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, ii._)(t, r);
    return s
        ? null
        : (0, i.jsx)(eh.D, {
              className: uv.xX,
              onClick: () => uj(t, [{ id: r, alt: l }], 0),
              "aria-label": ec.intl.string(eo.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: uv.sN, onError: u }),
          });
}
function uA(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: o, handleError: d } = (0, ii._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: p,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([sS.Ay], () => sS.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % sC.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: sC.map((e) => ec.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ec.intl.string(eo.default.mjryK4),
        y = ec.intl.string(eo.default["rPpf5/"]),
        { generateImage: w } = (0, aB.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(uw, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return o
        ? null
        : (0, i.jsxs)("div", {
              className: uv.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(eh.D, {
                      className: u()(uv.xX, uv.nj, { [uv.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(se) },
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
                                  t = await (0, nt.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), uy(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, le.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, ll.B)(n, l) },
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
                              captureScene: null == s ? null : w,
                          }),
                      "aria-label": ec.intl.string(eo.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === p
                                ? (0, i.jsx)("img", { src: s, alt: j, className: uv.Ac, onError: d })
                                : (0, i.jsx)(ub, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: uv._4,
                      role: "group",
                      "aria-label": ec.intl.string(eo.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, i.jsx)(
                              eh.D,
                              {
                                  className: u()(uv.c, { [uv.Cw]: p === t }),
                                  "aria-pressed": p === t,
                                  onClick: () => v(t),
                                  children: (0, i.jsx)(b.E, {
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
function uI(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, ii._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(eh.D, {
                  className: uv.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: uv.rA, onError: u }),
              }),
          });
}
function uS(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ec.intl.formatToPlainString(eo.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: uv.Op,
              children: (0, i.jsxs)("div", {
                  className: uv.uW,
                  children: [
                      (0, i.jsx)(b.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ec.intl.string(eo.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: uv.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(uI, { projectId: t, id: r, alt: a, onOpen: () => uj(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function uC(e) {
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
        { projectId: p, proposal: x, version: v, onApprove: j } = e,
        [y, w] = a.useState(!1),
        k = a.useRef(!1),
        A = a.useRef(!1),
        I = a.useRef(!0);
    a.useEffect(
        () => (
            (I.current = !0),
            () => {
                I.current = !1;
            }
        ),
        [],
    );
    let S = null != j;
    (a.useEffect(() => {
        S || ((A.current = !1), (k.current = !1), w(!1));
    }, [S]),
        a.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [p, x]));
    let { botExchanges: C } =
            ((n = aZ(x, eX.q7.APPLICATION_COMMANDS)),
            (l =
                aZ(x, eX.q7.BOT) || n
                    ? null != x.bot
                        ? x.bot.interaction
                        : n && x.commands.some(a1)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : a5(x, l, {
                              message: ec.intl.string(eo.default.J7qggf),
                              reply: ec.intl.string(eo.default.nqYtiy),
                              event: ec.intl.string(eo.default["05lU9W"]),
                          }),
                [x, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sd } = t,
                r = (0, c.bG)([su.default], () => su.default.locale),
                i = (0, c.bG)([e6.Ay], () => {
                    let t = e6.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(sc);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, nt.PK)(e, l.id).then(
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
                                                          ...sf(n),
                                                          ...(null != n.fallback ? { fallback: sf(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = si.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[tn.m.WIDGET_TOP] || null == a[tn.m.WIDGET_BOTTOM]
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
                                                                    type: si.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: si.oG.NUMBER, value: i })
                                                                : (r[e] = { type: si.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(sm),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: so,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return a.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(p, x),
        E = v?.superseded === !0,
        _ = a.useRef({ projectId: p, proposal: x, superseded: E, onApprove: j });
    _.current = { projectId: p, proposal: x, superseded: E, onApprove: j };
    let P = x.what_changed?.trim() ?? "",
        M =
            ((t = x.commands),
            a.useMemo(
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
            ((u =
                null == (s = a9(x))
                    ? null
                    : (x.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = x.design_image) && o.id !== sr(x)?.id ? o : null),
            (f = sr(x)),
            (m =
                x.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? u),
            (h =
                x.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? u),
            {
                ui: null != d && null != m ? { experienceId: m, design: d } : null,
                overlay:
                    null != f && null != h ? { experienceId: h, design: f, size: eZ(x.overlay_widget ?? null) } : null,
            }),
        T = a.useMemo(
            () =>
                x.commands.some(a1)
                    ? a5({ ...x, bot: void 0 }, "commands", {
                          message: ec.intl.string(eo.default.J7qggf),
                          reply: ec.intl.string(eo.default.nqYtiy),
                          event: ec.intl.string(eo.default["05lU9W"]),
                      })
                    : [],
            [x],
        ),
        L = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(p)?.name, [p]),
        D = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(p)?.install_scope === "guild", [p]),
        O = (0, c.bG)(
            [e6.Ay, e4.A],
            () => {
                let e = e6.Ay.getProject(p)?.guild_id;
                return null != e ? (e4.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        q =
            E && null != v
                ? ec.intl.formatToPlainString(eo.default.YZ3qJs, { version: v.version })
                : ec.intl.string(eo.default["3b6e7o"]),
        F = E ? (0, i.jsx)(lR, { children: ec.intl.string(eo.default.hF2c41) }) : null;
    return (0, i.jsxs)(lT, {
        title: q,
        meta: F,
        superseded: E,
        bodyClassName: uv.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: uv.Qs,
                children: (0, i.jsx)(um, {
                    appName: L ?? x.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: O,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(b.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(s6, { text: x.summary, commandNames: M }),
                            }),
                            (0, i.jsx)(uS, { projectId: p, proposal: x }),
                            "" !== P
                                ? (0, i.jsxs)("section", {
                                      className: uv.uW,
                                      children: [
                                          (0, i.jsx)(b.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: ec.intl.string(eo.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(b.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(s6, { text: P, commandNames: M }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    proposal: x,
                    renderPreview: function (e) {
                        switch (e.kind) {
                            case "frame":
                            case "overlay_widget": {
                                let t,
                                    n =
                                        e.id === R.ui?.experienceId
                                            ? (0, i.jsx)(uk, {
                                                  projectId: p,
                                                  design: R.ui.design,
                                                  alt: ec.intl.string(
                                                      null == (t = a9(x)) ? eo.default["3/aHX6"] : a6[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, i.jsx)(uA, {
                                                  projectId: p,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, i.jsx)(ux, { ...N }) : null;
                            case "automod":
                                return null != x.automod && x.automod.examples.length > 0
                                    ? (0, i.jsx)(sB, { automod: x.automod })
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
                                        (r = l.some((e) => "command" === e.kind || a2(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, C, T);
                                return t.length > 0 ? (0, i.jsx)(s5, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: M,
                }),
            }),
            null == j || E
                ? null
                : (0, i.jsxs)("div", {
                      className: uv.qr,
                      children: [
                          (0, i.jsx)(g.$, {
                              variant: "primary",
                              size: "sm",
                              text: ec.intl.string(eo.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await iT(p, x),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !I.current ||
                                              t.projectId !== p ||
                                              t.proposal !== x ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === p &&
                                              e.proposal === x &&
                                              ((k.current = !1), I.current && !A.current && w(!1));
                                      }
                                  }
                              },
                          }),
                          (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: ec.intl.string(eo.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function uN(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function uE(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && uN(t, e.status);
}
let u_ = new WeakMap();
var uP = n(752605);
function uM(e) {
    let { projectId: t, publish: n } = e,
        l = (0, uP.A)(t, n);
    return (0, i.jsx)(g.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function uR(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e9.Ay)(t);
    return null != l && uE(l, n)
        ? (0, i.jsxs)(l9.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, i.jsx)(uM, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, i.jsx)(b.E, {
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
var uT = n(303345),
    uL = n(416473),
    uD = n(289830);
function uO(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [e6.Ay],
                    () => {
                        let t = e6.Ay.getProject(e);
                        return null != t && (0, e6.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, uL.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof uT.A ? e.message : ec.intl.string(eo.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ec.intl.formatToPlainString(eo.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return ec.intl.formatToPlainString(eo.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? ec.intl.formatToPlainString(eo.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? ec.intl.formatToPlainString(eo.default["q4AgE/"], { count: t / 60 })
                          : ec.intl.formatToPlainString(eo.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(lP, {
        title: ec.intl.string(eo.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: uD.r,
            children: [
                (0, i.jsxs)("div", {
                    className: uD.z,
                    children: [
                        (0, i.jsx)(b.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, i.jsx)(b.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: ec.intl.string(eo.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: ec.intl.string(eo.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, i.jsx)(g.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ec.intl.string(eo.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var uq = n(478016),
    uF = n(989271);
function u$(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(eh.D, {
        className: u()(uF.nM, { [uF.f1]: s, [uF.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ec.intl.formatToPlainString(eo.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: uF.jo,
                children: [
                    n
                        ? (0, i.jsx)(uq.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: uF.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(b.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: uF.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, i.jsx)(b.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function uG(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(lP, {
        title: ec.intl.string(eo.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                u$,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var uU = n(313537),
    uB = n(125372);
let uz = {
        add_to_server: eo.default["7SD3ul"],
        remove_from_server: eo.default.ErhKil,
        change_server: eo.default["1E5/ay"],
    },
    uK = {
        add_to_server: eo.default["Wy+mGW"],
        remove_from_server: eo.default.vUWHZe,
        change_server: eo.default.MfnSEe,
    };
var uW = n(404938),
    uH = n(905399),
    uV = n(733791),
    uX = n(680032),
    uY = n(624048),
    uZ = n(947275),
    uQ = n(127062),
    uJ = n(280645),
    u0 = n(177953),
    u1 = n(950305),
    u2 = n(152367),
    u3 = n(664121),
    u5 = n(32924);
let u4 = {
    bots: tk.RobotIcon,
    channels: tv.AppsIcon,
    test_app: uQ.BeakerIcon,
    profile_widget: uJ.IdCardIcon,
    overlay: tw.GameControllerIcon,
    automod: ue.ShieldIcon,
    collaboration: u0.GroupIcon,
    only_you: u1.UserIcon,
    location: u2.MagicWandIcon,
    server: u3.ServerIcon,
    settings: h.SettingsIcon,
};
function u7(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(l9.B, {
        gap: 8,
        children: [
            (0, i.jsx)(b.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ec.intl.string(eo.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: u5.aP,
                children: t.map((e) => {
                    let t = u4[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: u5.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: u5.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(b.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function u6(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tO.GO)(e.id), [e.id]);
            let i = (0, uV.Bs)(e.id),
                s = (0, c.bG)(
                    [e6.Ay, tK.A],
                    () => {
                        let t = tK.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e6.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                g = a.useMemo(() => (0, uX.wJ)(e, d, f), [e, d, f]),
                p = a.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: s }), (0, uY.u6)(e.id));
                    try {
                        await (0, tO.kY)(e.id);
                    } catch {
                        return ((0, uY.MX)(e.id), r(ec.intl.string(eo.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, uZ.Ay)(e, "removed"));
                    let t = e6.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ec.intl.formatToPlainString(t ? eo.default.tOu7uv : eo.default.TWYUzf, { app: h });
                }, [h, s, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == d ? null : (0, uV.Mi)(d),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, i.jsx)(uW.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: ec.intl.formatToPlainString(eo.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: ec.intl.string(ec.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ec.intl.string(eo.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e && ((0, d.P0)({ text: e, variant: "success" }), (0, t8.s7)(), (0, uH.A)(t, null));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(l9.B, {
            gap: 12,
            children: [
                (0, i.jsx)(u7, { rows: u }),
                null != f ? (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var u8 = n(691885);
function u9(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, uB.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        g = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(rG.Ay, { guild: e, size: rG.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(uW.a, {
        transitionState: n,
        onClose: l,
        title: ec.intl.formatToPlainString(u ? eo.default.M4jq44 : eo.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: ec.intl.string(ec.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ec.intl.string(u ? eo.default.MHSKBb : eo.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    if (null == e || null == c) return;
                    let n = e6.Ay.getProject(t);
                    ((0, d.P0)({ text: e, variant: "success" }), (0, t8.s7)(), null != n && (0, uH.A)(n, c.id));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(l9.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(u8.l, {
                          label: ec.intl.string(eo.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, i.jsx)(u7, { rows: f }) : null,
            ],
        }),
    });
}
function oe(e) {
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
        p,
        x,
        { projectId: v, change: j, current: y, onReply: w } = e,
        {
            project: k,
            action: A,
            latest: I,
            done: S,
            note: C,
        } = ((n = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(v), [v])),
        (l = (0, uU.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (a = (0, c.bG)([e4.A], () => e4.A.getGuild(t)?.name, [t]) ?? ec.intl.string(eo.default["6bhivN"])),
        (s = (0, uB.Y3)(v).length > 0),
        (u = (0, c.bG)(
            [iH.A],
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
                })(iH.A.getMessages(v), j),
            [v, j],
        )),
        (o =
            (0, c.bG)(
                [iH.A],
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
                    })(iH.A.getMessages(v), j, l),
                [v, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (d = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && d && !o),
        (m = null != n && (0, e6.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (p = f && m ? { kind: j.action, label: ec.intl.string(uz[j.action]), disabled: h && !s } : null),
        (x = null),
        f && !m
            ? (x = ec.intl.string(eo.default.Kt9exT))
            : p?.disabled === !0 && (x = ec.intl.string(eo.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: u,
            done: o ? ec.intl.formatToPlainString(uK[j.action], { server: a }) : null,
            note: x,
        }),
        N = j.keep_label,
        E = y || I,
        _ = E && null != A,
        P = y && _ && null != N && null != w,
        M = S ?? (E ? C : null);
    return null != M || _
        ? (0, i.jsxs)(l9.B, {
              gap: 8,
              children: [
                  _
                      ? (0, i.jsxs)(l9.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(g.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, t8.qf)((t) => (0, i.jsx)(u6, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, t8.qf)((e) => (0, i.jsx)(u9, { ...e, ...t }))));
                                    },
                                }),
                                P
                                    ? (0, i.jsx)(g.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != M ? (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: M }) : null,
              ],
          })
        : null;
}
var ot = n(431527),
    on = n(530557),
    ol = n(628284),
    or = n(290713),
    oi = n(383668),
    oa = n(782973),
    os = n(971824),
    ou = n(114339);
function oo(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([iW.A], () => iW.A.getSettings(e), [e]),
                i = i7(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: ec.intl.string(eo.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          ec.intl.formatToPlainString(eo.default["Z+FC3j"], {
                                              label: e,
                                              value: ec.intl.string(eo.default["w0Pnu+"]),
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
                                  body: ec.intl.string(eo.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = i6(s.ask, r),
                o = (0, iK.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && i0(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === oa.B;
            return {
                state: u,
                copy: {
                    title: ec.intl.string(eo.default["jZjP+I"]),
                    open: ec.intl.string(eo.default.d49riY),
                    saved: ec.intl.string(eo.default.AxBLLy),
                    superseded: ec.intl.string(eo.default["+uXDk+"]),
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
        { status: r, presentation: s, form: o } = l.state,
        { copy: d } = l,
        f = u()(ou.Nr, lj.XR, { [os.O]: l.awaiting }),
        m = u()(f, { [ou.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, i.jsx)(ot.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: on.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, i.jsx)(
            "article",
            {
                className: m,
                children: (0, i.jsx)(b.E, {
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
                    (0, i.jsx)(b.E, {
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
                        className: ou.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: ou.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(ol.CircleCheckIcon, {
                                    size: "xs",
                                    color: nx.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, i.jsx)(b.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: ou.o1,
                        children: (0, i.jsx)(g.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ec.intl.string(ec.t.bt75uw),
                            onClick: () => i9(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let p = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(b.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, i.jsx)(oi.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === s
        ? (0, i.jsxs)("article", {
              className: f,
              children: [
                  p,
                  (0, i.jsx)("div", {
                      className: ou.o1,
                      children: (0, i.jsx)(g.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => i9(t, o),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(or.A, {
              projectId: t,
              scopeKeys: o.request.keys,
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
                          p,
                          t,
                          null != r
                              ? (0, i.jsx)(b.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, i.jsx)("div", {
                              className: ou.o1,
                              children: (0, i.jsx)(g.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: ec.intl.string(eo.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var oc = n(642789),
    od = n(165648);
function of(e) {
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
        x = a.useMemo(() => (0, nQ.Jf)(n, l), [n, l]),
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
            className: n6.pj,
            "data-live": !1,
            children: (0, i.jsx)(n8, {
                glyph: (0, i.jsx)(af.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ec.intl.string(eo.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nQ.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = ay(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        I = aA(w);
    return (0, i.jsxs)("ol", {
        className: n6.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(lS, {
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
                let l = null != e.task.helperMark ? aj(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          aI,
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
            (0, i.jsx)(aO, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: n6.YO,
                      children: (0, i.jsx)(l$, { todos: j, provisional: d, agents: I, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function om(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: s,
            ideas: o,
            attachments: d,
            secretRequest: f,
            secretRequestId: m,
            secretRequestAwaiting: h,
            secretRequestStatus: g = "open",
            settingsRequest: p,
            settingsAskId: x,
            publishCta: v,
            onPickIdea: j,
            pickedIdeaIds: y,
            onApprovePlan: w,
            sideReply: k = !1,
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
        D = a.useMemo(
            () => am({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: O, lastStreamedMessage: q, showsClosingMessage: F, closingContent: $ } = D,
        G = (0, c.bG)([iW.A], () => null != iW.A.getSettings(t), [t]),
        U = (I ? S : void 0) ?? D.attachmentsHost,
        B = F && !I,
        z = null == d ? null : (0, i.jsx)(li, { projectId: t, attachments: d }),
        K = null == z ? null : (0, i.jsx)("div", { className: n6.MT, children: z }),
        W = k
            ? (0, i.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return ec.intl.string(eo.default.Mv5OmK);
                          case "queued":
                              return ec.intl.string(eo.default["Po/2mi"]);
                          case "restarting":
                              return ec.intl.string(eo.default.Vj0woh);
                          default:
                              return ec.intl.string(eo.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, i.jsxs)("div", {
        className: n6.ue,
        children: [
            O.length > 0 && !I
                ? (0, i.jsx)("ol", {
                      className: n6.dO,
                      children: O.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: n6.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: od.PT,
                                          children: (0, oc.U)(e.content, !0, {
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
                ? (0, i.jsx)(uC, { projectId: t, proposal: r, version: s, onApprove: w })
                : B
                  ? (0, i.jsxs)("div", {
                        className: u()(n6.ky, lj.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: u()(od.PT, n6.cW),
                                children: (0, oc.U)($, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === U ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(oo, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && G ? (0, i.jsx)(oo, { projectId: t, kind: "settings", request: p, askId: x ?? "" }) : null,
            "standalone" !== U && ("closing" !== U || B) ? null : z,
            null != v ? (0, i.jsx)(uR, { projectId: t, cta: v }) : null,
            null != o && o.length > 0 ? (0, i.jsx)(uG, { ideas: o, pickedIdeaIds: y, onPick: j }) : null,
            null != C ? (0, i.jsx)(aU, { proposal: C, onRestore: N }) : null,
            null != P ? (0, i.jsx)(oe, { projectId: t, change: P, current: M, onReply: L }) : null,
            null != R ? (0, i.jsx)(a$, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, i.jsx)(uO, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var oh = n(408634),
    og = n(783977),
    op = n(140177),
    ox = n(339200),
    ov = n(234320),
    ob = n(191023),
    oj = n(285796),
    oy = n(153171);
function ow(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(lt.p, {
        name: ec.intl.string(eo.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nk.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(ob.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nk.OY,
                    children: (0, i.jsx)(rw.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, i.jsx)(b.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: ec.intl.string(eo.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: oy.o1,
            onClick: () => {
                X(t)?.active === !1 ? ee(t) : Y(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ec.intl.string(eo.default.N852dj),
            children: (0, i.jsx)(oj.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function ok(e) {
    let { send: t } = e;
    return (0, i.jsxs)(lt.p, {
        compact: !0,
        name: ec.intl.string(eo.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(b.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: ec.intl.string(eo.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(lN.y, { type: lN.t.SPINNING_CIRCLE_SIMPLE, className: oy.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(rt.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ec.intl.string(eo.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var oA = n(495642);
function oI(e) {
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
        (0, i.jsx)("span", { className: u()(oA.hN, { [oA.Oo]: n }), "aria-hidden": !0 })
    );
}
var oS = n(950189),
    oC = n(347111),
    oN = n(120234),
    oE = n(901173),
    o_ = n(161431),
    oP = n(695184),
    oM = n(661191);
function oR(e, t) {
    let n,
        l,
        r,
        i,
        s,
        u = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        o = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(e), [e]),
        { creator: d, collaborators: f } =
            ((n = o?.id),
            (l = o?.owner_user_id),
            (r = (0, c.yK)(
                [iH.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  iH.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            a.useEffect(() => {
                null != l && ((0, ej.Y_)(l), r.forEach(ej.Y_));
            }, [l, r]),
            (i = (0, c.bG)([eb.default], () => (null == l ? null : eb.default.getUser(l)), [l])),
            (s = (0, c.yK)([eb.default], () => r.map((e) => eb.default.getUser(e)).filter((e) => null != e), [r])),
            a.useMemo(() => ({ creator: i ?? null, collaborators: s }), [i, s])),
        m = (0, c.bG)([ts.default], () => ts.default.getId()),
        h = null != o && (0, eX.pL)(o) ? o.guild_id : void 0,
        g = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            u && null != h && null != g && oP.A.requestMembers(h, g, 100);
        }, [u, h, g]),
        (0, c.yK)(
            [rX.Ay, e4.A, eb.default],
            () => {
                if (null == g) return [];
                let e = null != h ? e4.A.getGuild(h) : null,
                    t = (t) => (0, oE.mO)(t, g, null != e ? rX.Ay.getNick(e.id, t.id) : null),
                    n = new Set(o?.collaborator_role_ids ?? []),
                    l = null != e && n.has(oM.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : rX.Ay.getMemberIds(e.id)
                                  .map((e) => eb.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (rX.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rY.$3({ permission: tt.xBc.MANAGE_GUILD, user: r, context: e })),
                                  ),
                    i = new Set();
                return [...[...(null != d ? [d] : []), ...f].filter(t), ...r].filter(
                    (e) => !(e.id === m || e.bot || i.has(e.id)) && (i.add(e.id), !0),
                );
            },
            [o, h, g, d, f, m],
        )
    );
}
var oT = n(957071),
    oL = n(927659),
    oD = n(351906),
    oO = n(407653),
    oq = n(322915);
function oF(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([oD.A], () => oD.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      oL.Ay.User,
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
                      oL.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(oO.A, { projectId: n, file: e.file, className: oq.Vk }),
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
    return (0, i.jsx)(oL.Ay, {
        id: t,
        className: oq.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ec.intl.string(eo.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(o$, { titleId: o, title: ec.intl.string(eo.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(o$, { titleId: d, title: ec.intl.string(eo.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function o$(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(b.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: oq.Gf, children: n }),
            l,
        ],
    });
}
var oG = n(50583),
    oU = n(719442),
    oB = n(355622),
    oz = n(408018),
    oK = n(186306),
    oW = n(323350),
    oH = n(35277),
    oV = n(306749),
    oX = n(267102),
    oY = n(259691);
let oZ = (0, sb.createChannelRecord)({ id: "1", type: tt.rbe.DM });
function oQ(e) {
    let t = ox.VW.end(e, []);
    return { anchor: t, focus: t };
}
function oJ(e) {
    return (0, oW.WO)(ox.VW.richValue(e), { mode: "raw" });
}
function o0(e, t) {
    ((e.children = (0, oz.x7)(t)), (e.selection = oQ(e)), e.onChange());
}
function o1(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(aa.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(oY.A, { attachmentId: r }), n] });
}
var o2 = n(366811);
function o3(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function o5(e) {
    let t = o2.A.getState().path;
    return o3(window.location.pathname, e) && (null == t || o3(t, e));
}
function o4(e, t) {
    return null != t && (0, t6.vq)(e) && t.contains(e);
}
var o7 = n(497437),
    o6 = n(465410);
let o8 = null;
function o9(e) {
    let { text: t, typed: n } = e;
    return (0, i.jsx)(oh.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: u()(o7.xM, { [o7.s2]: n }),
    });
}
let ce = a.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                aiPaused: l = !1,
                running: r,
                restoring: s = !1,
                onSend: o,
                confirmBeforeSend: d,
                onInterrupt: f,
                escapeScopeRef: m,
                onUploadFile: h,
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
            S = (function (e) {
                let t = a.useContext(oX.Ay),
                    [n] = a.useState(() => {
                        let n = (0, oU.ie)();
                        return (
                            (n.children = (0, oz.x7)(e)),
                            (n.selection = oQ(n)),
                            (0, oV.a)({
                                editor: n,
                                chatInputType: oB.oU.GENERIC_RICH_TEXTAREA,
                                channel: oZ,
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
                                    for (let [t, l] of ox.VW.nodes(e, { at: [], match: ox.l5.isText }))
                                        for (let e of t.text.matchAll(aa.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        oK.o.withMergedEntry(e, () =>
                                            ox.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    oH.b.textToVoid(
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
            })(ac.A.getDraft(t)),
            [N, E] = a.useState(() => oJ(S));
        (0, oN.N$)(N);
        let _ = a.useRef(N),
            [P, M] = a.useState(null),
            R = a.useCallback(() => {
                let e = oJ(S);
                (e !== _.current && ((_.current = e), (0, oC.I)(t, e), E(e)),
                    M(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !ox.ZF.isCollapsed(t)) return null;
                            let [n] = ox.VW.node(e, t.anchor.path);
                            return ox.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(S),
                    ));
            }, [S, t]),
            L = a.useCallback((e) => o0(S, e), [S]),
            D = "" !== N.trim();
        a.useEffect(() => j?.(D), [D, j]);
        let O = a.useRef(t);
        a.useLayoutEffect(() => {
            O.current !== t && ((O.current = t), o0(S, ac.A.getDraft(t)));
        }, [S, t]);
        let q = (0, c.bG)([sS.Ay], () => sS.Ay.isSubmitButtonEnabled),
            [F, $] = a.useState(!1),
            [G, U] = a.useState(!1);
        (a.useEffect(() => {
            r ? U(!1) : (F && U(!0), $(!1));
        }, [r, F]),
            a.useEffect(() => {
                if (!G) return;
                let e = setTimeout(() => U(!1), cn);
                return () => clearTimeout(e);
            }, [G]));
        let {
                drafts: z,
                addFiles: K,
                pasteFiles: W,
                removeDraft: V,
                settled: Z,
                takeRefs: et,
            } = (0, nr.FM)({ projectId: t, surface: "chat", onUploadFile: h }),
            en = H.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && B(n);
            }),
            el = H.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            er = a.useRef(el);
        a.useEffect(() => {
            let e = er.current;
            ((er.current = el), A && null != e && null != el && el !== e && ox.VW.focus(S));
        }, [el, A, S]);
        let ei = a.useRef(0),
            [ea, es] = a.useState(0),
            eu = a.useRef(0),
            ef = a.useCallback(() => {
                ((eu.current += 1), es(eu.current));
            }, []),
            eh = a.useCallback(() => es(0), []),
            eg = (0, t8.Rv)();
        ((0, ed.mL)(t, k && !eg, (e) => {
            (L((0, ed.hC)(_.current, e)), A)
                ? (cancelAnimationFrame(ei.current),
                  (ei.current = requestAnimationFrame(() => {
                      (ox.VW.focus(S), (S.selection = oQ(S)), S.onChange(), ef());
                  })))
                : ef();
        }),
            a.useEffect(() => () => cancelAnimationFrame(ei.current), []));
        let ep = "" !== N.trim() || z.length > 0 || en,
            ex = A && ep && Z,
            [ev, eb] = a.useState(null);
        a.useEffect(() => {
            if (null == ev) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eb(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ev]);
        let ej = (0, o_.rU)(t),
            [ey, ew] = a.useState(null),
            [ek, eA] = a.useState(0),
            eI = a.useMemo(() => (null != P && A ? (0, oE.OG)(P, P.length) : null), [P, A]),
            eS = eI?.start ?? null;
        a.useEffect(() => {
            null == eS ? ew(null) : (0, o_.IP)(t);
        }, [eS, t]);
        let eC = eS === ey ? null : eI,
            eE = oR(t, eC?.text ?? null),
            e_ = oR(t, N.includes("@") ? "" : null, !1),
            eP = a.useMemo(() => (null == eC ? [] : (0, oE.l$)(eE, ej, eC.text)), [eC, eE, ej]),
            eM = eC?.text;
        a.useEffect(() => eA(0), [eM]);
        let eR = eP.length > 0,
            eT = Math.min(ek, Math.max(0, eP.length - 1)),
            eL = a.useId(),
            eD = a.useCallback(
                (e) => {
                    let t = eP[e];
                    null != eC &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (oH.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                oH.b.insertText(e, `${n} `));
                        })(S, eC.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eP, eC, S],
            ),
            eO = a.useCallback(() => {
                if (ex) {
                    if (null != d) return void d(e);
                    e();
                }
                function e() {
                    let e = et(),
                        n = en
                            ? (function (e) {
                                  let t = X(e);
                                  if (null == t || !B(t)) return null;
                                  let n = t.history.present,
                                      l = t.keptStill ?? Q(e);
                                  return (
                                      X(e)?.active === !1
                                          ? ee(e)
                                          : Y(e, (e) => ({ ...e, history: T, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              { nonce: i, messageKey: a } = (0, eN.Wx)(e, t, r),
                                              s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                          (lB.set(a, s),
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
                                                  capture: (t) => (0 === t ? l : Q(e)),
                                                  composite: (e) =>
                                                      (async function (e, t) {
                                                          let n = await createImageBitmap(e);
                                                          try {
                                                              let e = { width: n.width, height: n.height },
                                                                  l = n$(e),
                                                                  r = n$(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  nF(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, nt.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, nt.n6)(e, t.id),
                                                  send: (n) => (0, eN.dv)(e, t, [...r, n], { nonce: i }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == s.thumbUrl &&
                                                          (s.thumbUrl = URL.createObjectURL(t)),
                                                          lK(a, {
                                                              status: e,
                                                              thumbUrl: s.thumbUrl,
                                                              retry: () => s.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (lB.delete(a),
                                                              window.setTimeout(() => {
                                                                  (lK(a, null),
                                                                      null != s.thumbUrl &&
                                                                          URL.revokeObjectURL(s.thumbUrl));
                                                              }, 6e4)));
                                                  },
                                              })));
                                      }
                                  );
                              })(t)
                            : null;
                    o((0, oE.wl)(N, e_), e.length > 0 ? e : void 0, n ?? void 0);
                    let l = (function (e, t, n) {
                        let l,
                            r,
                            i = n.split("\n", 1)[0] ?? "";
                        if (null == e || "" === i) return i;
                        null == o8 && (o8 = document.createElement("canvas").getContext("2d"));
                        let a = o8;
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
                    })(cr(eB.current), eQ.current, (0, oE.Lj)(N));
                    ("" !== l && eb(l), L(""), ew(null));
                }
            }, [ex, en, t, N, e_, o, d, et, L]),
            eq = a.useCallback(
                (e) => {
                    (e.preventDefault(), eO());
                },
                [eO],
            ),
            eF = a.useCallback(() => {
                null != f && !F && ($(!0), f(), A && ox.VW.focus(S));
            }, [f, F, A, S]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = o4(document.activeElement, l?.current);
                    function r(t) {
                        e = o4(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !o5(n) ||
                            X(n)?.active === !0 ||
                            (C.get(n) ?? I).active ||
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, t6.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!o4(r, a) &&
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
        })({ active: r && null != f && k, projectId: t, scopeRef: m, onEscape: eF });
        let e$ = (r && null != f) || G,
            eG = a.useCallback(
                (e) => {
                    if (eR && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eP.length;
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
                    if ("Escape" === e.key && X(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), J(t));
                        return;
                    }
                    if ("Escape" === e.key && r && null != f && o5(t)) {
                        (e.preventDefault(), e.stopPropagation(), eF());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != g && (e.preventDefault(), g());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eO());
                },
                [eO, g, r, f, eF, eR, eP.length, eT, eD, eC, t],
            ),
            eU = a.useCallback(
                (e) => {
                    A && W(e);
                },
                [A, W],
            );
        (0, ov.Vo)({
            event: tt.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eU(t);
            },
        });
        let eB = a.useRef(null),
            ez = a.useCallback(() => {
                let e = _.current;
                x?.((0, oE.Lj)(e), () => {
                    _.current === e && L("");
                });
            }, [x, L]),
            [eK, eW] = a.useState(0),
            [eH, eV] = a.useState(!1);
        a.useEffect(() => {
            if (0 === N.length) return void eV(!1);
            let e = cr(eB.current);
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
            let t = setTimeout(() => eV(!1), ct);
            return () => clearTimeout(t);
        }, [N]);
        let eX = a.useMemo(() => ({ "--custom-glow-x": `${eK}px` }), [eK]),
            eY = eH ? ` ${o7.EB}` : "",
            eZ = s
                ? ec.intl.string(eo.default.qqlUiW)
                : l
                  ? ec.intl.string(eo.default.Z0hyNL)
                  : A
                    ? en
                        ? ec.intl.string(eo.default["6rXxwa"])
                        : b
                          ? ec.intl.string(eo.default.VxH5vv)
                          : v
                            ? ec.intl.string(eo.default.IevBEw)
                            : ec.intl.string(r ? eo.default["0BJa/0"] : eo.default.TEeU7z)
                    : ec.intl.string(eo.default.zZ9NgM),
            eQ = a.useRef(0),
            eJ = a.useRef(null),
            e0 = a.useCallback((e) => {
                if ((eJ.current?.disconnect(), null == e)) return;
                eQ.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    eQ.current = e.clientWidth;
                });
                (t.observe(e), (eJ.current = t));
            }, []),
            e1 = a.useId(),
            e2 = a.useId(),
            e3 = ev ?? eZ,
            e5 = "" === N && "" !== e3;
        return (0, i.jsxs)("form", {
            onSubmit: eq,
            className: o7.DA,
            children: [
                eR
                    ? (0, i.jsx)(oF, {
                          id: eL,
                          projectId: t,
                          suggestions: eP,
                          selectedIndex: eT,
                          onHover: eA,
                          onSelect: eD,
                      })
                    : null,
                z.length > 0 || en
                    ? (0, i.jsxs)("div", {
                          className: o7.lN,
                          children: [
                              z.map((e) => (0, i.jsx)(nr.Nl, { draft: e, onRemove: V }, e.localId)),
                              en ? (0, i.jsx)(ow, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ea > 0
                    ? (0, i.jsx)("span", {
                          className: o7.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(oI, { onDone: eh }, ea),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${o7.wg} ${o7.LP}${eY}`, style: eX, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${o7.wg} ${o7.L3}${eY}`, style: eX, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: o7.VA,
                    ref: eB,
                    children: [
                        (0, i.jsx)(oT.A, {
                            navId: "conjure-composer-attach",
                            disabled: !A,
                            buttonClassName: `${o7.Y0} ${o7.nu}`,
                            iconClassName: o7.Qu,
                            onAddFiles: K,
                            onImport: p,
                            onSendToOtherProjects: null != x ? ez : void 0,
                        }),
                        e5
                            ? (0, i.jsx)("div", {
                                  ref: e0,
                                  className: o7.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(o9, { text: e3, typed: null != ev }, k ? "visible" : "hidden"),
                              })
                            : null,
                        (0, i.jsx)(lE.A, { id: e2, children: ec.intl.string(eo.default.ldNl9x) }),
                        (0, i.jsx)(aa.Fu.Provider, {
                            value: t,
                            children: (0, i.jsx)(op.A, {
                                editor: S,
                                containerClassName: u()(o7.sq, o6.dv),
                                className: o7.jp,
                                readOnly: !A,
                                canFocus: A,
                                onChange: R,
                                onBlur: () => M(null),
                                onKeyDown: eG,
                                onPaste: eU,
                                renderExtraElement: o1,
                                "aria-labelledby": e2,
                                "aria-describedby": e5 ? e1 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eR,
                                "aria-controls": eR ? eL : void 0,
                                "aria-activedescendant": eR ? ((0, oL.aI)(eT) ?? void 0) : void 0,
                            }),
                        }),
                        e5 ? (0, i.jsx)(lE.A, { id: e1, children: eZ }) : null,
                        (0, i.jsx)("div", {
                            className: o7.Sz,
                            onMouseDown: e$ ? cl : void 0,
                            children: e$
                                ? (0, i.jsx)(em.m, {
                                      text: ec.intl.string(eo.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${o7.Y0} ${o7.$E} ${o7.PG}`,
                                          disabled: F || !r,
                                          onClick: eF,
                                          "aria-label": ec.intl.string(eo.default.wiguT0),
                                          children: (0, i.jsx)(af.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != y && null != w
                                  ? (0, i.jsx)(oS.A, {
                                        settings: y.tierSettings,
                                        tiers: y.tiers,
                                        choices: y.choices,
                                        disabled: !A,
                                        onChange: w,
                                        className: `${o7.Y0} ${o7.$E}`,
                                        icon: (0, i.jsx)(og.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        q
                            ? (0, i.jsx)("div", {
                                  className: o7.fF,
                                  children: (0, i.jsx)(oG.A, { type: "submit", disabled: !ex }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    ct = 1500,
    cn = 1e3;
function cl(e) {
    e.preventDefault();
}
function cr(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var ci = n(772461),
    ca = n(825484);
function cs(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(l9.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": ec.intl.string(eo.default.W4DsVo),
        children: [
            (0, i.jsx)(b.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: ec.intl.string(eo.default.W4DsVo),
            }),
            (0, i.jsx)(b.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: ec.intl.format(eo.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(b.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: ec.intl.format(eo.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(ca.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(g.$, {
                        variant: "primary",
                        onClick: () => (0, ci.kA)(t, l, "once"),
                        text: ec.intl.string(eo.default.B05C3K),
                    }),
                    (0, i.jsx)(g.$, {
                        variant: "secondary",
                        onClick: () => (0, ci.kA)(t, l, "always"),
                        text: ec.intl.string(eo.default["rGv+om"]),
                    }),
                    (0, i.jsx)(g.$, {
                        variant: "secondary",
                        onClick: () => (0, ci.kA)(t, l, "deny"),
                        text: ec.intl.string(eo.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let cu = a.createContext(null);
function co(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: o = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(cu),
        [f, m] = a.useState(() => sS.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: u()(lr.xk, { [lr.g5]: f, [lr.Qo]: s, [lr.q3]: o }),
        children: n,
    });
}
function cc(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function cd(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != cc(e) || r);
}
var cf = n(506774);
let cm = "conjureTipDismissals",
    ch = new Set(),
    cg = new Set(),
    cp = 0;
function cx() {
    let e = cf.w.get(cm);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function cv(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return ch.has(((n = e.id), `${t}:${n}`));
        case "app":
            return cx().app[t]?.includes(e.id) === !0;
        case "forever":
            return cx().forever.includes(e.id);
    }
}
function cb(e, t) {
    if (null == e.dismissal || cv(e, t)) return;
    let n = cx();
    switch (e.dismissal) {
        case "session":
            var l;
            ch.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            cf.w.set(cm, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            cf.w.set(cm, { ...n, forever: [...n.forever, e.id] });
    }
    (cp++, cg.forEach((e) => e()));
}
function cj(e) {
    return (cg.add(e), () => cg.delete(e));
}
let cy = {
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
            if (!t || n || r || i || a || cd(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    cw = new Map(),
    ck = "live_behind";
var cA = n(880084),
    cI = n(722268);
function cS(e, t, n) {
    let l = a.useMemo(() => iV(t), [t]),
        { saved: r, superseded: i } = i7(e, l, n),
        s = (0, c.bG)(
            [iW.A],
            () => {
                let t = iW.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : i6({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var cC = n(985751);
function cN(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function cE(e) {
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
function c_(e) {
    return cE(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let cP = [6e4, 9e4, 12e4];
var cM = n(292771);
function cR(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([sS.Ay], () => sS.Ay.useReducedMotion),
        [r, s] = a.useState([{ presentation: t, leaving: !1 }]),
        o = r.find((e) => !e.leaving)?.presentation;
    o !== t &&
        s([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let d = a.useRef(null),
        f = a.useRef(null),
        m = a.useRef(null),
        h = a.useRef(o);
    a.useLayoutEffect(() => {
        let e,
            t,
            n = d.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            i = r?.querySelector("[data-conjure-tip-icon]"),
            a = f.current,
            s = m.current,
            u = r?.offsetHeight ?? 0,
            c =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = c), (m.current = u));
        let g = h.current !== o;
        if (((h.current = o), !g || l || null == s || null == a || null == i || null == c)) return;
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
            n.animate([{ height: `${s}px` }, { height: `${u}px` }], {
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
            className: cM.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: u()(cM.qd, e.leaving ? cM.dv : cM.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var cT = n(247171);
function cL(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: u()(cT.row, r),
        children: [
            (0, i.jsx)(b.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: u()(cT.gutter, cT[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: cT.content, children: a }),
        ],
    });
}
var cD = n(830205);
function cO(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(cL, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: cD.aK,
        children: (0, i.jsxs)("div", {
            className: cD.n8,
            children: [
                (0, i.jsx)(b.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: cD.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: cD.X8,
                          children: (0, i.jsx)(em.m, {
                              text: ec.intl.string(ec.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tp.K, {
                                  "aria-label": ec.intl.string(ec.t.WAI6xu),
                                  icon: nX.XSmallIcon,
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
function cq(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = a.useRef(!1),
        u = a.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e8.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e8.Zu)(await (0, tO.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e8.PR)(n)),
                            r = (0, e8.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eN.dv)(
                                e,
                                ec.intl.formatToPlainString(eo.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, d.P0)({ text: ec.intl.string(eo.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eN.dv)(
                    t,
                    ec.intl.formatToPlainString(eo.default.tPn7DK, { permissions: (0, e8.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, i.jsx)(cO, {
        icon: ue.ShieldIcon,
        children:
            "turned_off" === r
                ? ec.intl.format(eo.default["R/h9HT"], { permissions: f, count: m, onRemove: g })
                : "remove" === r
                  ? ec.intl.format(eo.default.SKdPYf, { permissions: f, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? ec.intl.format(eo.default.cfst54, { permissions: f, onAllow: h, onRemove: g })
                    : ec.intl.format(eo.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var cF = n(443865),
    c$ = n(716502);
function cG(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(cL, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: c$.Nr,
        children: (0, i.jsxs)("section", {
            className: c$.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: c$.X8,
                          children: (0, i.jsx)(em.m, {
                              text: ec.intl.string(ec.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tp.K, {
                                  "aria-label": ec.intl.string(ec.t.WAI6xu),
                                  icon: nX.XSmallIcon,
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
function cU(e) {
    let { children: t } = e;
    return (0, i.jsx)(b.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: c$.DD,
        children: t,
    });
}
function cB(e) {
    let { children: t } = e;
    return (0, i.jsx)(b.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: c$.rf,
        children: t,
    });
}
function cz(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: c$.o1, children: t });
}
let cK = {
    ...cy,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(cG, {
            icon: cF.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(cU, { children: ec.intl.string(eo.default.OJlbhX) }),
                (0, i.jsx)(cB, { children: ec.intl.string(eo.default["3vJBni"]) }),
                (0, i.jsx)(cz, {
                    children: (0, i.jsx)(g.$, {
                        variant: "primary",
                        size: "sm",
                        text: ec.intl.string(eo.default["U/bLzU"]),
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
var cW = n(95635);
function cH(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, uP.A)(t, n);
    return (0, i.jsx)(cO, {
        icon: cW.UploadIcon,
        onDismiss: l,
        children: ec.intl.format(eo.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let cV = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && cd(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(cq, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: cc(n),
                copy: (function (e) {
                    if (!cd(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = cc(e);
                    return null != t && null != n && rW.aI(rW.iu(t), rW.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rW.aI(rW.iu(l), rW.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: ck,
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
                (null != n.publishCta && uE(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(ck)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(cH, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    cK,
];
var cX = n(817921);
function cY(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s = (function (e, t, n, l, r) {
                    let i,
                        s = (0, e9.Ay)(e),
                        u = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, cI.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, cC.r)(d, r), (0, cC.r)(m, r)),
                        g = null != (0, iD.pL)(e),
                        p = (0, cI.$p)(e),
                        x = (0, c.bG)(
                            [tK.A],
                            () => tK.A.isProjectPublishing(e) || tK.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tK.A],
                            () => {
                                let t = tK.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tW.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, c.yK)(
                            [e6.Ay, cA.Ay],
                            () => {
                                if (e6.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e8.Zu)(e6.Ay.getIntegrationStatus(e)),
                                    n = cA.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e8.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = a.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || cN(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nJ.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!cN(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nJ.BL)(n)) return n;
                                    if (!(0, nJ.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        k = null != iL(t),
                        A = null == w || c_(w) ? null : w,
                        I = null == w || cE(w) || k ? null : w,
                        S = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        C = cS(e, S, o?.id),
                        N = S?.settings_keys?.length ?? 0,
                        E = (0, c.bG)([iW.A], () => N > 0 && null == iW.A.getSettings(e), [N, e]),
                        _ = (0, ci.WT)(e);
                    return {
                        projectId: e,
                        turn: A,
                        settledTurn: I,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nJ.Ji)(t)) || !!(0, nJ.B0)(t, t.lastIndexOf(i))) &&
                            (null == w || !c_(w)) &&
                            !k &&
                            C?.open !== !0 &&
                            !E &&
                            0 === _.length,
                        idleMs: null != d ? Math.max(0, h - d) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != S,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = cw.get(`${e}:${n}`);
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
                        isDismissed: (t) => cv(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, cP);
            (a.useSyncExternalStore(cj, () => cp),
                (i = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    i && cb(cy, t);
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
                                cw.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => cb(e.tip, t) : void 0 },
                }))
            );
        })(cV, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(co, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: cX.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(cR, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var cZ = n(52133);
function cQ(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            ec.intl.format(n ? eo.default.esEGL5 : eo.default["XrN+Bg"], {
                onOpen: () => (0, eD.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var cJ = n(521277);
function c0(e) {
    return (0, c.bG)([e6.Ay, sp.A], () => {
        let t = e6.Ay.getProject(e);
        return null == t ? "" : (sp.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var c1 = n(951465),
    c2 = n(591836);
function c3(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = c0(s),
        d =
            null ==
            (a = (0, c.bG)([e6.Ay, e4.A], () => {
                let e = e6.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (e4.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([e6.Ay, tK.A, e4.A, e7.A], () => {
            let e = e6.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eX.q7.AUTOMOD) === !0 ||
                    tK.A.getPublishStatus(s)?.surface === "automod",
                n = e4.A.getGuild(e.guild_id),
                l = null != n && e7.A.can(tt.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(b.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            ec.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? eo.default.ESu5eZ
                        : eo.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? eo.default.ZnQW4S
                          : eo.default.ev23Cw
                      : t.update
                        ? r
                            ? eo.default["LuS8a/"]
                            : eo.default.gQzuLC
                        : l
                          ? eo.default.KORRGl
                          : r
                            ? eo.default["/npn7F"]
                            : eo.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, eD.D5)({ type: "server", guildId: d.guildId });
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(cQ, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(c5, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function c5(e) {
    let { projectId: t, notice: n } = e,
        l = (0, cJ.Ay)(t, n);
    return null == l
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? ec.intl.format(eo.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    eh.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: c2.Z,
                                        onClick: () => (0, cJ.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : ec.intl.format(eo.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, cJ.tA)(t, l);
                                null != e && (0, c1.A)(e);
                            },
                        }),
              ],
          });
}
var c4 = n(505527),
    c7 = n(367790),
    c6 = n(354777),
    c8 = n(491182),
    c9 = n(74096),
    de = n(549587),
    dt = n(448368),
    dn = n(21299),
    dl = n(538355),
    dr = n(715628),
    di = n(752636),
    da = n(9842),
    ds = n(589022),
    du = n(967198),
    dc = n(531685);
let dd = Object.freeze({ x: 0.5, y: 0.5 });
function df(e) {
    return "" !== e.trim();
}
function dm(e) {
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
let dh = "[conjure:selected] ",
    dg = " \u2014 ";
function dp(e) {
    if (!e.startsWith(dh)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(dh.length),
        i = r.indexOf(dg),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var dx = n(863071);
let dv = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function db(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function dj(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function dy(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = dj(e, t),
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
    if (db(r) && db(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && db(dj(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function dw(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([sS.Ay], () => sS.Ay.useReducedMotion),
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
                      for (; i > 0 && dy(t, i);) i--;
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
                                    for (; l > t + 1 && n - l < 12 && dv.has(e.charAt(l - 1));) l--;
                                    return dv.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && dy(t, u);) u++;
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
var dk = n(624479),
    dA = n(890377),
    dI = n(92446),
    dS = n(957565),
    dC = n(180227);
function dN(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: u()(dC.QE, { [dC.Rn]: t }),
              children: (0, i.jsx)(sZ.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          sZ.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function dE(e) {
    return dS.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ec.intl.string(ec.t.JrGD7E), icon: dk.CopyIcon, onClick: () => (0, dS.C)(e) }]
        : [];
}
function d_(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ec.intl.string(eo.default.CXtLD2),
                          tooltip: ec.intl.string(eo.default.DOb1HM),
                          icon: dA.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ec.intl.string(eo.default.urZwpN),
                          icon: nX.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(dN, { groupStart: n, actions: [...r, ...dE(t)] });
}
function dP(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: ec.intl.string(eo.default.H8Jfhu), icon: nm.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: dI.BugIcon, onClick: r }];
    return (0, i.jsx)(dN, { groupStart: n, actions: [...a, ...dE(t), ...s] });
}
var dM = n(767059);
let dR = (0, sb.createChannelRecord)({ id: "conjure-builder", type: tt.rbe.DM }),
    dT = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function dL(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: u()(dC.Yq, { [dC.x1]: t }), children: e });
}
function dD(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let dO = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function dq(e, t, n) {
    let { content: l } = (0, dl.A)(e, dO),
        r =
            a.useMemo(
                () => ((0, aa.aW)(e.content) || (0, dx.m)(e.content) ? (0, c6.z2)(oc.U, e, dO).content : null),
                [e],
            ) ?? l,
        s = a.useMemo(() => ({ message: e, channel: dR, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(c9.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, dr.A)(s, r);
}
function dF(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, dn.m)(e, dR, t.usernameProfile, l),
        u = (0, dn.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([du.A], () => du.A.getGuildId()),
        d = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = eb.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(ds.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let d$ = { formatInline: !0, allowGameMentions: !0 };
function dG(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, dl.A)(n, d$),
        u = a.useMemo(() => {
            let e =
                "" === n.content
                    ? null
                    : (0, aa.aW)(n.content) || (0, dx.m)(n.content)
                      ? (0, c6.z2)(oc.U, n, d$).content
                      : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: dC.GV,
                              children: [
                                  (0, i.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: dC.Rj,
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
            [ru.A],
            () => ({
                isReplyAuthorBlocked: ru.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: ru.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, sX.X4)(n),
        m = (0, sX.X4)(t),
        h = dF(n);
    return (0, i.jsx)(dt.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: dR,
        referencedMessage: { state: da.a.LOADED, message: n },
        content: u,
        compact: !1,
        isReplyAuthorBlocked: o,
        isReplyAuthorIgnored: d,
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
function dU(e) {
    let { message: t, author: n } = e,
        l = dF(t);
    return (0, i.jsx)(de.Ay, {
        message: t,
        channel: dR,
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
function dB(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, ej.vm)(l),
        c = a.useMemo(() => (0, sX.FT)(o, null), [o]),
        d = a.useMemo(() => dp(t), [t]),
        f = d?.body ?? t,
        m = (0, oE.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, sv.Ay)({ channelId: dR.id, content: f, author: o });
            return (0, sx.rh)({ ...e, timestamp: dD(n, e.timestamp), state: tt.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              dz,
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
function dz(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = dq(t, l);
    return (0, i.jsx)(c8.A, {
        className: dC.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(dU, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: dC.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: dC.GV,
                              children: [
                                  (0, i.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: dC.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: dC.WO, children: o }),
                      ],
                  }),
        childrenAccessories: dL(a, "" !== l),
        childrenButtons: (0, i.jsx)(d_, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function dK(e) {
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
        { text: f, revealing: m } = dw(t, { streaming: (0, c.bG)([dc.A], () => o && dc.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, sX.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, ej.vm)(p),
        v = a.useMemo(() => (null == r ? null : dp(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, sv.Ay)({ channelId: dR.id, content: v?.body ?? r.content, author: x });
            return (0, sx.rh)({ ...e, id: r.id, timestamp: dD(r.createdAt, e.timestamp), state: tt.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: dR.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, sv.Ay)({ channelId: dR.id, content: "", author: dT })),
        w = a.useMemo(
            () =>
                (0, sx.rh)({
                    ...y,
                    timestamp: dD(n, y.timestamp),
                    state: tt.cmJ.SENT,
                    ...(null != j ? { type: tt.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, di.A)({ message: w, channel: dR, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        I = dq(k, f, dC.OS);
    return (0, i.jsxs)("div", {
        className: dC.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(c8.A, {
                className: dC.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(dG, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: I,
                childrenAccessories: dL(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: dC.st, src: dM, alt: "" }) : null,
        ],
    });
}
var dW = n(981879);
function dH(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, sx.rh)(
                    { ...(0, sv.Ay)({ channelId: dR.id, content: "" }), id: `conjure:${t}`, state: tt.cmJ.SENT },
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
                (lZ.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: dR.id,
                    messageId: l.id,
                    users: [dT],
                    emoji: e,
                    reactionType: c4.v6.NORMAL,
                }),
                    lZ.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: dR.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: c4.v6.NORMAL,
                    }));
            }
            return (
                t(),
                lZ.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    lZ.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: dW.H,
            children: (0, i.jsx)(c7.A, {
                message: l,
                channel: dR,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var dV = n(442433);
n(775443);
var dX = n(990779),
    dY = n(155899);
function dZ(e) {
    let { onSelect: t, onClose: n = dV.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tm.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ec.intl.string(ec.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(th.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(th.Dr, {
                          id: "restore-version",
                          label: ec.intl.string(eo.default.H8Jfhu),
                          icon: nm.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(th.Dr, { id: "view-trace", label: "View Trace", icon: dI.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function dQ(e) {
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
        b = null != v && null != g ? () => dJ(v, g) : void 0,
        j =
            ((t =
                eT() && "assistant" === x.role && (0, nJ.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [dX.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : dX.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eP = { projectId: e, traceId: t }), [...e_])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(co, {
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
                          void (0, dV.jA)(t, (e) => (0, i.jsx)(dZ, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(dK, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(dP, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(om, {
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
                              dJ(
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
function dJ(e, t) {
    (0, dY.F)({ onConfirm: () => t(e) });
}
var d0 = n(288539),
    d1 = n(677683),
    d2 = n(677690),
    d3 = n(159711);
function d5(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([d1.A], () => d1.A.getOutcome(l))),
            (n = (0, c.bG)(
                [rs.A, eb.default, ru.A],
                () => {
                    let e = t?.status === "pinned" ? rs.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, ra.m1)(e, eb.default, ru.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ec.intl.string(eo.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(lP, {
              title: s,
              children: (0, i.jsx)(b.E, {
                  className: d3.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ec.intl.formatToPlainString(eo.default.gKe6Lw, { channelName: a ?? "" })
                          : ec.intl.string(eo.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(lP, { title: s, children: (0, i.jsx)(d4, { projectId: l }) });
}
function d4(e) {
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
            let n = (0, c.bG)([e6.Ay], () => e6.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [rV.A, e7.A],
                        () =>
                            null == t
                                ? []
                                : rV.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === tt.rbe.GUILD_VOICE && e7.A.can(tt.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, d2.pk)(f.id, m);
                    (u(!1), t ? (0, d2.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, d2.tg)(e, { status: "skipped" }), [e]);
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
        m = (0, rU.A)(n, "voice"),
        h = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, i.jsx)("div", {
        className: d3.r,
        children: (0, i.jsxs)(l9.B, {
            gap: 12,
            children: [
                (0, i.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ec.intl.string(eo.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, i.jsx)(l6.Z, {
                          selectionMode: "single",
                          label: ec.intl.string(eo.default.peOi1H),
                          placeholder: ec.intl.string(eo.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? ec.intl.string(eo.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ec.intl.string(eo.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: d3.o,
                    children: [
                        (0, i.jsx)(g.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ec.intl.string(eo.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, i.jsx)(g.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: ec.intl.string(eo.default.FYI3qr),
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
var d7 = n(504972);
function d6(e, t, n) {
    return (0, i.jsx)(d0.A, { userId: e, content: `@${t}` }, n);
}
function d8(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, ej.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([eb.default], () => (null == l ? null : eb.default.getUser(l)), [l]),
                i = (0, ev.tx)(r),
                s = c0(e),
                u =
                    (0, c.bG)([e4.A], () => (null == t.guild_id ? null : e4.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ec.intl.string(eo.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([e4.A], () => (null == o ? null : e4.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? ec.intl.string(eo.default.R1tPlP);
                        return null == f
                            ? ec.intl.format(eo.default.NVM0sD, { app: s, server: u, newServer: e })
                            : ec.intl.format(eo.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? ec.intl.format(eo.default.Lwsrhg, { app: s, server: u })
                        : ec.intl.format(eo.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? ec.intl.format(eo.default.mT7EQG, { app: s, server: u })
                        : ec.intl.format(eo.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? ec.intl.format(eo.default["4LVIeo"], { app: s, server: u })
                        : ec.intl.format(eo.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? ec.intl.format(eo.default["4VQfid"], { channel: e, server: u })
                        : ec.intl.format(eo.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return ec.intl.format(eo.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return ec.intl.string(eo.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, d6),
        s = cS(t, l, n),
        u = (0, c.bG)([iv.A], () => null != iv.A.getCopy(t), [t]);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(d5, { projectId: t });
    let o =
        "remixed" === l.type
            ? (0, i.jsxs)(l9.B, {
                  gap: 8,
                  children: [
                      (0, i.jsx)(b.E, { variant: "body-md/normal", color: "text-default", children: r }),
                      (0, i.jsx)("ul", {
                          className: d7.e,
                          children: (!0 === l.copy || u
                              ? [
                                    ec.intl.format(eo.default.YNr0YO, {}),
                                    ec.intl.format(eo.default["9BOi1s"], {}),
                                    ec.intl.format(eo.default.BjYCsY, {}),
                                ]
                              : [ec.intl.format(eo.default.s8PIYh, {}), ec.intl.format(eo.default.TQN0MY, {})]
                          ).map((e, t) =>
                              (0, i.jsx)(
                                  "li",
                                  {
                                      className: d7.y,
                                      children: (0, i.jsx)(b.E, {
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
            : (0, i.jsx)(b.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? o
        : (0, i.jsxs)(l9.B, {
              gap: 8,
              children: [o, (0, i.jsx)(oo, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let d9 = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    lz.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, aa.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dB, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(li, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(ok, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(dH, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: au(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dK, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(li, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(of, {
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
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dK, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(c3, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(dK, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(d8, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(of, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(co, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(of, {
                            projectId: l,
                            steps: fe,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(dQ, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, cZ.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, cZ.A)(e.row, t.row, ["message"]) &&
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
                (0, cZ.A)(e.replyTo, t.replyTo) &&
                (0, cZ.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    fe = [],
    ft = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    fn = new WeakMap();
function fl(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function fr(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let fi = ["wheel", "touchstart", "pointerdown", "keydown"];
function fa(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, t6.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let fs = a.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: s,
            draftHasText: o,
            onApprovePlan: d,
            liveClarificationId: f,
            onRestoreVersion: m,
            onCardReply: h,
            scrollerRef: g,
            stickToBottomRef: p,
            pinned: x,
            onUnpin: v,
            onPinToBottom: j,
            onScrollToBottom: y,
            handleRef: w,
            onShowsLatestChange: k,
        } = e,
        A = a.useRef(null),
        [I, S] = a.useState(null),
        C = a.useCallback((e) => {
            ((A.current = e), S(e));
        }, []),
        [N, E] = a.useState(null),
        _ = a.useRef(0);
    a.useEffect(() => () => window.clearTimeout(_.current), []);
    let P = a.useCallback((e) => {
            (E(e), window.clearTimeout(_.current), (_.current = window.setTimeout(() => E(null), 1600)));
        }, []),
        M = (0, c.bG)([tK.A], () => tK.A.getPublishStatus(t)),
        R = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()?.id),
        T = a.useMemo(() => {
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
                                        let t = (0, nQ.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = fn.get(r);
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
                                (0, nJ.ST)(e) ||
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
                        let i = !(0, nJ.BL)(e),
                            a = am({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nQ.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nQ.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && ft.test(n.prose.content)) f = !0;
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
                                        turnActive: n0(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = ft.test(e.content ?? "");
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
                    (fn.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return uN(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, M)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = u_.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), u_.set(t, n)), n);
                      })),
                f,
            );
        }, [n, M, f]),
        L = a.useMemo(() => T.map((e) => e.key), [T]),
        [D, O] = a.useState(null),
        q = (function (e, t, n) {
            if (null == t) return fl(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : fr(e, t.endKey, t.end - 1) + 1,
                i = fr(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), fl(e, i, r));
        })(L, D, x),
        F = a.useRef(q),
        $ = a.useRef(L),
        G = a.useRef(T),
        U = a.useRef(null),
        B = a.useRef(null),
        z = a.useRef(new Set()),
        K = a.useRef(null),
        W = a.useRef(!1),
        H = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = W.current ? fa(A.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    a.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == I) return;
        let t = () => {
            W.current = !1;
        };
        for (let n of fi) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of fi) e.removeEventListener(n, t);
        };
    }, [g, I]);
    let V = a.useCallback(() => {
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
        X = a.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), fl(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), fl(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? fl(e, a, t.end) : null;
            })($.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, eN.P6)(t) : null != n && O(n);
        }, [g, p, t]);
    a.useImperativeHandle(
        w,
        () => ({
            handleScroll() {
                (V(),
                    O((e) => {
                        let t = F.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    X());
            },
            recordAnchor: V,
            showLatest(e) {
                if (((W.current = !1), null == F.current.endKey)) {
                    ((B.current = null), O(null), e?.());
                    return;
                }
                ((B.current = e ?? null), O(null));
            },
            snapshot() {
                let e = U.current;
                return null == e ? null : { window: F.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!$.current.includes(n.key)) return !1;
                (v(), (U.current = n));
                let l = F.current;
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
    let Y = a.useRef(null),
        Z = a.useCallback(
            (e) => {
                var n;
                let l;
                ((Y.current = null), (W.current = !1));
                let r = A.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (v(), O(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let i = G.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eN.P6)(t) && (Y.current = e);
                    return;
                }
                (v(),
                    (B.current = () => {
                        (A.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = $.current), fl(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [P, v, t],
        );
    a.useEffect(() => {
        let e = Y.current;
        null != e && Z(e);
    }, [T, Z]);
    let Q = a.useCallback(() => {
        null != y ? y() : g.current?.scrollToBottom();
    }, [y, g]);
    a.useLayoutEffect(() => {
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
    let J = null == q.endKey;
    (a.useLayoutEffect(() => k?.(J), [J, k]),
        a.useLayoutEffect(() => {
            ((F.current = q), ($.current = L), (G.current = T));
        }),
        a.useLayoutEffect(() => {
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
                    if (z.current.has(T[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? T.slice(n + 1) : [],
                    a = null != R && i.some((e) => "user" === e.kind && e.message.user_id === R),
                    s = W.current && i.some((e) => "user" === e.kind);
                if (r && p.current && null != fa(l)) (v(), O(F.current), (W.current = !0), H());
                else if (a || s) ((W.current = !1), j?.(), O(null), Q());
                else if (p.current) Q();
                else if (W.current) H();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = B.current;
                ((B.current = null), u?.(), V(), X());
            }
            z.current = new Set(L);
        }, [t, n, T, L, q.start, q.end, R, g, Q, p, v, j, H, V, X]));
    let ee = a.useMemo(() => iL(n), [n]),
        et = a.useMemo(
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
        en = (0, c.bG)([iH.A], () => iH.A.getQueuedMessages(t), [t]),
        el = a.useMemo(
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
                : (0, nJ.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        es = (0, c.bG)([iW.A], () => iW.A.getSettings(t)?.secrets, [t]),
        eu = (0, ci.WT)(t),
        ed = a.useMemo(() => (0, iK.Mv)(n, es), [n, es]);
    if (!(0, nJ.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: u()(lr.x7, lr.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: lr.Ub, children: (0, i.jsx)(lN.y, {}) }),
            });
        let e = "unavailable" === l ? eo.default.Td4Sf4 : eo.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: lr.x7,
            children: (0, i.jsx)(co, { role: "assistant", children: (0, i.jsx)(dK, { content: ec.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(cu.Provider, {
        value: z,
        children: (0, i.jsxs)("ol", {
            ref: C,
            className: lr.x7,
            children: [
                T.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            d9,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && N === n.id,
                                currentUserId: "user" === e.kind ? R : void 0,
                            },
                            e.key,
                        );
                    let l = n === ei;
                    return (0, i.jsx)(
                        d9,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Z,
                            planVersion: et.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ea : void 0,
                            secretRequestStatus: ed.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === ee ? d : void 0,
                            onRestoreVersion: m,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                J
                    ? eu.map((e) =>
                          (0, i.jsx)(
                              co,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(dK, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(cs, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && J
                    ? (0, i.jsx)(co, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(dK, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(b.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ec.intl.string(eo.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                J ? (0, i.jsx)(cY, { projectId: t, messages: n, draftHasText: !0 === o, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var fu = n(731084),
    fo = n(336288),
    fc = n(966507),
    fd = n(187447);
function ff(e) {
    let { activity: t, id: n } = e,
        l = (0, nZ.j)(),
        { text: r, revealing: s } = dw(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        o = a.useRef(null),
        c = a.useRef(!0),
        d = a.useRef(0),
        f = a.useCallback(() => {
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
        a.useLayoutEffect(() => {
            if (!c.current) return;
            let e = o.current;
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
            className: fd.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nH.Ch, {
                ref: o,
                onScroll: f,
                className: fd.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: u()(od.PT, fd.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: sE.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var fm = n(53659);
function fh(e) {
    let {
            activity: t,
            compacting: n = !1,
            retry: l = null,
            saving: r = !1,
            restoring: s = !1,
            remixing: o = !1,
            recalling: c = !1,
            controlling: d = !1,
            publishPending: f = !1,
            publishing: m = !1,
            publishAdds: h = !1,
            spoken: g,
            onSpokenChange: p,
        } = e,
        x = a.useRef(null),
        v = a.useId(),
        [j, y] = a.useState(null),
        w = (0, fu.xu)({
            activity: t,
            compacting: n,
            retry: l,
            saving: r,
            restoring: s,
            remixing: o,
            recalling: c,
            controlling: d,
            publishPending: f,
            publishing: m,
            publishAdds: h,
        }),
        k = (0, fc.A)(l),
        A = (0, fu.e5)(w, l, k),
        I = w === fu.kx["0"],
        S = w === eo.default.rOmyii,
        [C, N] = a.useState(g ?? A),
        [E, _] = a.useState(S);
    E !== S && _(S);
    let P = (0, nZ.j)();
    (r || S || E || (0, fu.E4)(A, C) || (!P && !I)) && C !== A && N(A);
    let M = a.useRef(A);
    (a.useEffect(() => {
        M.current = A;
    }, [A]),
        a.useEffect(() => {
            E || p?.(C);
        }, [C, E, p]));
    let R = a.useRef(null),
        T = a.useRef(C);
    a.useEffect(() => {
        T.current = C;
    }, [C]);
    let L = a.useRef(I),
        D = a.useRef(0);
    (a.useEffect(() => {
        ((L.current = I), !I && (0, fu.E8)(T.current) && N(M.current));
    }, [I]),
        a.useEffect(() => {
            if (!P) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, fu.E8)(T.current) ? D.current + 1 : 0), N((0, fu.Ov)(D.current)))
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
        F = O && null != q && j === q,
        $ = a.useCallback(() => {
            O && null != q && y((e) => (e === q ? null : q));
        }, [O, q]),
        G = a.useCallback(() => y(null), []);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: F,
        onRequestClose: G,
        renderPopout: () => (0, i.jsx)(ff, { id: v, activity: t }),
        children: () =>
            (0, i.jsxs)(eh.D, {
                innerRef: x,
                className: u()(fm.hF, O && fm.Xd),
                "aria-label": ec.intl.string(
                    s
                        ? eo.default.qqlUiW
                        : w === eo.default.j8tmjK
                          ? eo.default.j8tmjK
                          : I
                            ? fu.kx["0"]
                            : eo.default["Uuj/gh"],
                ),
                "aria-expanded": F,
                "aria-describedby": F ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: $,
                children: [
                    (0, i.jsx)("span", {
                        className: fm.bl,
                        children: (0, i.jsx)(fo.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: fm.xu,
                        "aria-hidden": !!d || !!I || !!S || void 0,
                        children:
                            P && !S
                                ? (0, i.jsx)(oh.o, {
                                      ref: R,
                                      text: C,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: fm.yE,
                                  })
                                : (0, i.jsx)(b.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: fm.yE,
                                      children: C,
                                  }),
                    }),
                    S && null != l ? (0, i.jsx)(lE.A, { children: (0, fu.FC)(l) }) : null,
                ],
            }),
    });
}
let fg = { second: 1e3, minute: 6e4 };
function fp(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = fg[t];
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
var fx = n(719374);
function fv(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = fp(t);
    return (0, i.jsx)(b.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: fx.$,
        "data-conjure-turn-timer": !0,
        children: (0, n3.C7)(l),
    });
}
function fb(e) {
    let { startedAt: t } = e,
        n = fp(t, "minute");
    return (0, i.jsx)(lE.A, { role: "timer", children: (0, n3.Us)(n) });
}
var fj = n(885574),
    fy = n(242779),
    fw = n(436804);
function fk(e) {
    return e.toLocaleString();
}
function fA(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: fw.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: fw.mf,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [fk((0, fy.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(b.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    fk(n.input_tokens),
                    " in \xb7 ",
                    fk(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${fk(n.cache_creation_input_tokens)} cache write \xb7 ${fk(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function fI(e) {
    let { project: t } = e,
        n = (0, fy.wU)(t.compaction),
        l = (0, fy.wU)(t.classifier),
        r = (0, fy.wU)(t.image),
        a = (0, fy.wV)(t.orchestrator, t.codegen),
        s = (0, fy.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: fw.si,
        role: "dialog",
        "aria-label": ec.intl.string(eo.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: fw.Q$,
                children: (0, i.jsxs)("div", {
                    className: fw.mf,
                    children: [
                        (0, i.jsx)(b.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: ec.intl.formatToPlainString(eo.default.gMuw5d, {
                                mp: fk((0, fy.a7)(t.cost_usd)),
                            }),
                        }),
                        (0, i.jsxs)(b.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(fA, { label: ec.intl.string(eo.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(fA, { label: ec.intl.string(eo.default.ANCEo3), usage: n }),
            (0, i.jsx)(fA, { label: ec.intl.string(eo.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(fA, { label: ec.intl.string(eo.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: fw.mf,
                children: [
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ec.intl.string(eo.default["8OUg09"]),
                    }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, fy.sj)(s) ? "\u2014" : `${Math.round(100 * (0, fy.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function fS(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(fI, { project: t }),
        children: (e) =>
            (0, i.jsx)(eh.D, {
                innerRef: n,
                className: fw.Y$,
                "aria-label": ec.intl.string(eo.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(fj.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var fC = n(990250);
function fN(e) {
    let { projectId: t, queued: n } = e,
        l = (0, c.bG)([eb.default], () => eb.default.getCurrentUser()?.id),
        r = (0, c.bG)([iH.A], () => !iH.A.isSaving(t), [t]),
        a = ec.intl.string(eo.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: fC.nd,
        role: "dialog",
        "aria-label": a,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: fC.wx,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-md/semibold", color: "text-default", children: a }),
                    (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, i.jsx)(nH.Ch, {
                className: fC.XG,
                children: (0, i.jsx)("ul", {
                    className: fC.p_,
                    children: n.map((e) =>
                        (0, i.jsx)(fE, { content: e.content, steerable: r, onAction: au(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function fE(e) {
    let { content: t, steerable: n, onAction: l } = e,
        r = a.useId(),
        s = a.useRef(null),
        [u, o] = a.useState(!1),
        [c, d] = a.useState(!1);
    a.useLayoutEffect(() => {
        let e = s.current;
        null == e || u || d(e.scrollHeight > e.clientHeight);
    }, [t, u]);
    let f =
        null == l
            ? null
            : (0, i.jsxs)("div", {
                  className: fC.o1,
                  children: [
                      n
                          ? (0, i.jsx)(rt.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: ec.intl.string(eo.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, i.jsx)(rt.Q, {
                          variant: "secondary",
                          textVariant: "body-xs/medium",
                          text: ec.intl.string(eo.default.urZwpN),
                          "aria-describedby": r,
                          onClick: () => l("cancel"),
                      }),
                  ],
              });
    return "" === t
        ? (0, i.jsxs)("li", {
              className: fC.AS,
              children: [
                  (0, i.jsx)(b.E, {
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ec.intl.string(eo.default["07XimM"]),
                  }),
                  f,
              ],
          })
        : (0, i.jsxs)("li", {
              className: fC.AS,
              children: [
                  (0, i.jsx)(b.E, {
                      id: r,
                      ref: s,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: u ? void 0 : 3,
                      className: fC.Qs,
                      children: t,
                  }),
                  c
                      ? (0, i.jsx)(rt.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: ec.intl.string(u ? eo.default.nEMoeN : eo.default["W+la29"]),
                            "aria-expanded": u,
                            onClick: () => o((e) => !e),
                        })
                      : null,
                  f,
              ],
          });
}
var f_ = n(181585);
function fP(e) {
    let { projectId: t, queued: n, className: l } = e,
        r = a.useRef(null),
        s = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : ec.intl.string(eo.default["07XimM"]);
        })(n);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(fN, { projectId: t, queued: n }),
        children: (e) =>
            (0, i.jsxs)(eh.D, {
                innerRef: r,
                className: l,
                "aria-haspopup": "dialog",
                "data-testid": "conjure-queued-pill",
                ...e,
                children: [
                    (0, i.jsx)(b.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: ec.intl.formatToPlainString(eo.default.REnNUn, { count: n.length }),
                    }),
                    null == s || "" === s
                        ? null
                        : (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-default",
                              lineClamp: 1,
                              className: f_.V,
                              children: s,
                          }),
                ],
            }),
    });
}
var fM = n(997421);
function fR(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: s,
            recalling: o = !1,
            thinkingActivity: d,
            compacting: f,
            retry: m,
            saving: h,
            projectUsage: g,
            connState: p,
            queued: x,
        } = e,
        v = (0, eL.Zv)(t),
        j = (0, c.bG)([tK.A], () => tK.A.getPublishStatus(t)?.publishing === !0, [t]),
        y = (0, c.bG)([tK.A], () => (0, tW.fc)(tK.A.getPublishStatus(t), tK.A.getPublishAdds(t)), [t]),
        [w, k] = a.useState(null),
        A = a.useCallback(
            (e) =>
                k(
                    (0, fu.E8)(e) || e === ec.intl.string(eo.default.mKK6wB) || e === ec.intl.string(eo.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        I = null == g ? null : (0, fu.uc)(g),
        S = null != s,
        C = s ?? (n ? l : void 0),
        N = n || r || S || !0 === h;
    return (0, i.jsxs)("div", {
        className: fM.jf,
        children: [
            (0, i.jsxs)("div", {
                className: fM.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    N || o || v || j
                        ? (0, i.jsx)(fh, {
                              activity: d,
                              compacting: f,
                              retry: m,
                              saving: h,
                              restoring: r,
                              remixing: S,
                              recalling: o,
                              controlling: v,
                              publishPending: j && N,
                              publishing: j,
                              publishAdds: y,
                              spoken: w,
                              onSpokenChange: A,
                          })
                        : null,
                    null != C ? (0, i.jsx)(fv, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(fb, { startedAt: C }) : null,
            0 === x.length ? null : (0, i.jsx)(fP, { projectId: t, queued: x, className: u()(fM.BP, fM.A1) }),
            null == g || null == I
                ? null
                : (0, i.jsxs)("span", {
                      className: fM.BP,
                      children: [
                          (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": I.aria,
                              children: I.text,
                          }),
                          (0, i.jsx)(fS, { project: g }),
                      ],
                  }),
            "open" === p
                ? null
                : (0, i.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ec.intl.formatToPlainString(eo.default["tCo+ZM"], { status: (0, fu.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: fM.XF,
                      children: (0, fu.Db)(p),
                  }),
        ],
    });
}
var fT = n(698638),
    fL = n(608711);
function fD(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        o,
        f,
        {
            projectId: m,
            restoreState: h,
            onRestoreVersion: g,
            onImportProject: p,
            escapeScopeRef: x,
            visible: v = !0,
        } = e,
        b = (0, c.bG)([iH.A], () => iH.A.getMessages(m), [m]),
        j = (0, c.bG)([eN.Ay], () => eN.Ay.getConnState(m), [m]),
        y = (0, c.bG)([iH.A], () => iH.A.getProjectUsage(m), [m]),
        w = (0, c.bG)([iH.A], () => iH.A.getThinkingActivity(m), [m]),
        k = (0, c.bG)([iH.A], () => iH.A.isCompacting(m), [m]),
        A = (0, c.bG)([iH.A], () => iH.A.getModelRetry(m), [m]),
        I = (0, c.bG)([iH.A], () => iH.A.isSaving(m), [m]),
        S = (0, c.bG)([ik.A], () => ik.A.getModelSettings(m), [m]),
        C = a.useRef(null),
        N = a.useRef(null),
        E = a.useRef(null),
        _ = a.useRef(null),
        {
            stickToBottomRef: P,
            pinned: M,
            atBottom: R,
            unpin: T,
            pinToBottom: L,
            scrollToBottom: D,
            releasePinHold: O,
            showsLatest: q,
            showsLatestRef: F,
            handleShowsLatestChange: $,
            updatePin: G,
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
                    for (let e of fi) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of fi) t.removeEventListener(e, f);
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
        })(N),
        U = a.useCallback(() => {
            (L(), E.current?.showLatest(D));
        }, [L, D]),
        B = a.useCallback(() => {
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
            (O(), F.current ? e() : E.current?.showLatest(e));
        }, [O, F]),
        z = a.useCallback(() => {
            (G(), E.current?.handleScroll());
            let e = _.current;
            null != e && (e.position = P.current ? null : (E.current?.snapshot() ?? null));
        }, [G, P]),
        K = a.useContext(ez.A) === m;
    a.useLayoutEffect(() => {
        if (!K) return;
        let e = { position: eW.A.getProjectView(m).chatScroll };
        return ((_.current = e), () => (0, eK.g7)(m, { chatScroll: e.position }));
    }, [K, m]);
    let W = a.useRef(!K);
    (a.useLayoutEffect(() => {
        if (W.current || !(0, nJ.i_)(b)) return;
        W.current = !0;
        let e = eW.A.getProjectView(m).chatScroll;
        null != e && E.current?.restore(e) !== !0 && null != _.current && (_.current.position = null);
    }, [b, m]),
        a.useLayoutEffect(() => {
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
        a.useEffect(() => {
            (0, eN.ensureConnection)(m);
        }, [m]),
        (0, ao.E1)(m, (0, nZ.j)()));
    let H = (function (e) {
            let t = (0, e9.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([e4.A], () => (null == n ? null : (e4.A.getGuild(n)?.name ?? null))),
                [r, i] = a.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: ec.intl.format("channel" === s ? eo.default["1cm4fj"] : eo.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(m),
        V = (function (e) {
            let t = (0, c.bG)([al.A], () => al.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : ar.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = an.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? ec.intl.format(eo.default["bw/n4C"], { helpdeskURL: e })
                            : ec.intl.format(eo.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: ec.intl.formatToPlainString(eo.default.GHgG2B, { percent: l, limit: n }) };
        })(m),
        X =
            ((t = (0, c.bG)([iB.A], () => iB.A.getFailure(m))),
            (n = a.useCallback(() => (0, iz.CM)(m), [m])),
            null == t
                ? null
                : {
                      message: ec.intl.format(eo.default.Up6Ssw, { reason: t }),
                      retry: { text: ec.intl.string(eo.default["ywA+ET"]), onClick: n },
                  }),
        Y = (0, c.bG)([iB.A], () => iB.A.getSetupStartedAt(m), [m]),
        Z = a.useCallback(
            (e, t) => {
                (U(), (0, eN.dv)(m, e, t));
            },
            [U, m],
        ),
        Q = a.useCallback(
            (e, t, n) => {
                (null != n && U(), (n ?? Z)(e, t));
            },
            [U, Z],
        ),
        J = a.useCallback(
            (e) => {
                let t = iv.A.getCopy(m);
                if (null != t && !t.updatesPaused)
                    return void (
                        !iw &&
                        ((iw = !0),
                        (0, ei.A)({
                            title: ec.intl.string(eo.default["5+rrdk"]),
                            subtitle: ec.intl.string(eo.default.vroUpo),
                            confirmText: ec.intl.string(eo.default.m6iDSK),
                            cancelText: ec.intl.string(ec.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                iw = !1;
                            },
                        }))
                    );
                e();
            },
            [m],
        ),
        ee = a.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lB)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eN.re)(e, l.nonce),
                        (function (e) {
                            let t = lB.get(e);
                            (lB.delete(e), lK(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(m) ||
                iH.A.isThinking(m)) &&
                (0, eN.fu)(m);
        }, [m]),
        et = a.useCallback(
            (e) => {
                (U(), (0, lH.RQ)(m, e.implementation_prompt));
            },
            [U, m],
        ),
        en = a.useCallback(
            (e) => {
                (U(), (0, lH.RQ)(m, e));
            },
            [U, m],
        ),
        [el, er] = (function (e) {
            let [t, n] = a.useState(() => ad(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? ad(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(m),
        ea =
            ((l = (0, c.bG)([iv.A], () => iv.A.getCopy(m), [m])),
            (r = (0, c.bG)([iv.A], () => iv.A.getLastSync(m), [m])),
            (s = (0, c.bG)([iv.A], () => iv.A.getUpstreamUpdate(m), [m])),
            (u = a.useCallback(() => {
                (0, iv.N)(m);
            }, [m])),
            a.useMemo(() => {
                if (null != l) {
                    let e = l.sourceName;
                    if (l.updatesPaused)
                        return {
                            tone: "neutral",
                            title: ec.intl.string(eo.default.afXzZ1),
                            subtitle:
                                null != e
                                    ? ec.intl.formatToPlainString(eo.default["+lAaTT"], { name: e })
                                    : ec.intl.string(eo.default["O/blcf"]),
                            action: null,
                            onDismiss: null,
                        };
                    if (r?.status === "held")
                        return {
                            tone: "warning",
                            title: ec.intl.string(eo.default["VzGvA/"]),
                            subtitle: null,
                            action: {
                                label: ec.intl.string(eo.default.tIYcrF),
                                prompt: ec.intl.string(eo.default.setC1f),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    if (r?.status === "failed")
                        return {
                            tone: "critical",
                            title: ec.intl.string(eo.default.H6hbWW),
                            subtitle: null,
                            action: {
                                label: ec.intl.string(eo.default.sQQL6V),
                                prompt: ec.intl.string(eo.default.WpSU8x),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    let t = r?.lastUpdatedAtMs ?? (r?.status === "updated" ? r.atMs : null);
                    if (null != t) {
                        let e = ib(t);
                        return {
                            tone: r?.status === "updated" ? "positive" : "neutral",
                            title: ec.intl.string(eo.default["5/M5Gm"]),
                            subtitle: ec.intl.formatToPlainString(eo.default.c2b5Fe, { time: e }),
                            action: {
                                label: ec.intl.string(eo.default.j3UtB9),
                                prompt: ec.intl.string(eo.default.gXV1cv),
                                emphasis: "secondary",
                            },
                            onDismiss: null,
                        };
                    }
                    return {
                        tone: "neutral",
                        title: ec.intl.string(eo.default["5/M5Gm"]),
                        subtitle:
                            null != e
                                ? ec.intl.formatToPlainString(eo.default["F/Sm+O"], { name: e })
                                : ec.intl.string(eo.default.uXeVun),
                        action: null,
                        onDismiss: null,
                    };
                }
                return null != s
                    ? {
                          tone: "info",
                          title: ec.intl.string(eo.default.UEv41P),
                          subtitle: null != s.updatedAtMs ? ib(s.updatedAtMs) : null,
                          action: {
                              label: ec.intl.string(eo.default.aE9VFn),
                              prompt: ec.intl.string(eo.default.D1ITKf),
                              emphasis: "primary",
                          },
                          onDismiss: u,
                      }
                    : null;
            }, [l, u, r, s])),
        es = a.useCallback(() => Z(ec.intl.string(eo.default["t5CN3+"])), [Z]),
        eu = a.useCallback(
            (e, t, n) => {
                (U(), (0, lH.RQ)(m, e, { clarificationAnswers: t, attachments: n }));
            },
            [U, m],
        ),
        ed = a.useCallback((e) => (0, iA.X)(m, e), [m]),
        ef = a.useCallback((e) => (0, nt.vX)(m, e), [m]),
        eh = a.useCallback((e) => (0, nr.gn)(m, "chat", Array.from(e), ef), [m, ef]),
        eg = h?.status === "restoring",
        ep = "open" === j && !eg,
        ex = b[b.length - 1],
        ev = ex?.render_id ?? null,
        eb = null != ex && "assistant" === ex.role && null != ex.proposal,
        ej = ex?.role === "assistant" ? (ex.proposal ?? null) : null,
        ey = null != ej ? ex.id : null,
        ew = a.useMemo(() => iL(b), [b]),
        ek = a.useRef(!1),
        eA = a.useRef(null),
        eI = a.useRef(!0);
    (a.useEffect(
        () => (
            (eI.current = !0),
            () => {
                eI.current = !1;
            }
        ),
        [],
    ),
        a.useEffect(() => {
            eA.current = null;
        }, [m]),
        a.useEffect(() => {
            (ep && null != ew) || (eA.current = null);
        }, [ep, ew]));
    let eS = a.useRef({
        canSend: ep,
        pendingProposalMessageId: ey,
        pendingPlanId: ew,
        lastMessageKey: ev,
        projectId: m,
    });
    a.useLayoutEffect(() => {
        eS.current = { canSend: ep, pendingProposalMessageId: ey, pendingPlanId: ew, lastMessageKey: ev, projectId: m };
    }, [ep, ey, ew, ev, m]);
    let eC = a.useCallback(async () => {
            let e = ew ?? ey,
                t = null != e && eA.current?.key === e && eA.current.lastMessageKey === ev;
            if (!ek.current && ep && !t) {
                ek.current = !0;
                try {
                    if ((U(), null != ej && !(await iT(m, ej)))) return;
                    let e = eS.current;
                    if (!eI.current || !e.canSend || e.projectId !== m || e.pendingProposalMessageId !== ey) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eA.current?.key === t && eA.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eA.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lH.RQ)(m, ec.intl.string(eo.default.Zc7gML)));
                } finally {
                    ek.current = !1;
                }
            }
        }, [ep, U, m, ej, ey, ew, ev]),
        [eE, e_] = a.useState(null),
        eP = a.useMemo(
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
                                    !(0, nJ.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nJ.BL)(t) ||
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
        eM = null != eP && eP.id !== eE ? eP : null,
        eR = a.useCallback(() => {
            null != eM && e_(eM.id);
        }, [eM]),
        [eT, eL] = a.useState(null),
        eD = (function (e) {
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
                                summary: ec.intl.string(eo.default["o2++BO"]),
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
        })(m),
        eO = ex?.appBuildRequest != null && (0, nJ.BL)(ex) && ex.appBuildRequest.id !== eT ? ex.appBuildRequest : null,
        eq = eD.request ?? (null == eM ? eO : null),
        eF = null == eD.request ? eM : null,
        e$ = null != eq && eq === eD.request,
        { close: eG, sent: eU } = eD,
        eB = eD.request?.id,
        eH = a.useCallback(() => {
            e$ ? eG() : null != eq && eL(eq.id);
        }, [eq, e$, eG]),
        eV = a.useCallback(
            (e) => {
                (null != eB && eU(eB),
                    (0, d.P0)({
                        text: ec.intl.formatToPlainString(eo.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eB, eU],
        ),
        eX = (function (e, t) {
            let n = (0, c.bG)([iW.A], () => iW.A.getSettings(e), [e]),
                l = i1(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i8;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nJ.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, iK.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = i2(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: i5(e.id, t, l),
                                              superseded: i3(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = i6(i, t);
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
        })(m, b),
        [eY, eZ] = a.useState(null),
        eQ = eF?.id ?? eq?.id,
        eJ = null != eM || null != eq;
    a.useLayoutEffect(() => {
        let e = N.current?.getScrollerNode(),
            t = eY?.firstElementChild;
        if (null == eY || null == e || !(0, t6.vq)(t, HTMLElement) || null == eQ) return;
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
    let e0 = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([iH.A], () => iH.A.hasLoadedHistory(m), [m]),
            historyUnavailable: (0, c.bG)([iH.A], () => iH.A.isHistoryUnavailable(m), [m]),
            connState: j,
        }),
        e1 = !(0, nJ.i_)(b),
        e2 = "loading" === e0 && e1,
        e3 = a.useMemo(() => {
            for (let e = b.length - 1; e >= 0; e--) {
                let t = b[e];
                if ("assistant" === t.role && !(0, nJ.BL)(t)) return t;
            }
        }, [b]),
        e5 = null != e3,
        e7 = (0, iD.XY)(m, v, e5, el),
        e6 =
            ((o = (0, c.bG)([iH.A], () => iH.A.getMessages(m), [m])),
            (f = (0, c.bG)([iH.A], () => iH.A.getQueuedMessages(m), [m])),
            a.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(o, f),
                [o, f],
            )),
        e8 = null != e3 ? (0, ai.S)(e3) : void 0,
        te = eb && ep ? eC : void 0,
        tt = a.useCallback(() => {
            let e = eS.current;
            eI.current &&
                e.canSend &&
                e.projectId === m &&
                null != e.pendingPlanId &&
                (eA.current?.key !== e.pendingPlanId || eA.current.lastMessageKey !== e.lastMessageKey) &&
                ((eA.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                U(),
                (0, lH.RQ)(m, ec.intl.string(eo.default.EMgIuY)));
        }, [U, m]),
        [tn, tl] = a.useState(null),
        [tr, ti] = a.useState(e5);
    (tr !== e5 && (ti(e5), e5 || tl(null)),
        a.useEffect(() => {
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
        }, [e5, e3?.steps, q]));
    let ta = q ? tn : "bottom",
        ts = a.useMemo(() => {
            var e;
            return null != e3 ? ((e = e3.steps), (0, nQ.w)(e) ?? ec.intl.string(eo.default.t8skVB)) : "";
        }, [e3]),
        tu = a.useMemo(() => (null != e3 ? ((0, nQ.lt)(e3.steps) ?? e3.todos) : void 0), [e3]),
        to = e3?.provisionalTodo,
        tc = null != e3 && n0(e3),
        td = a.useMemo(() => {
            var e;
            return null != e3 ? ((e = e3.steps), aA((0, nQ.Jf)(e, !0).tasks)) : void 0;
        }, [e3]);
    return (0, i.jsxs)("section", {
        ref: C,
        "data-conjure-chat": !0,
        className: fL.TE,
        children: [
            ep
                ? (0, i.jsx)(nY.A, {
                      title: ec.intl.string(eo.default.gy7byi),
                      description: ec.intl.string(eo.default["dkv/WO"]),
                      icons: fT.ir,
                      onDrop: eh,
                  })
                : null,
            (0, i.jsx)(lU, {
                onJumpToActivity: B,
                line: ts,
                placement: e5 && "top" === ta ? "top" : null,
                todos: tu,
                todosLive: tc,
                provisionalTodo: to,
                agents: td,
            }),
            (0, i.jsxs)("div", {
                className: fL.JX,
                children: [
                    (0, i.jsx)(nH.Ch, {
                        ref: N,
                        onScroll: z,
                        scrollbarGutter: e2 ? "both-edges" : "stable",
                        className: R ? fL.N$ : `${fL.N$} ${fL.hB}`,
                        children: (0, i.jsx)(aa.Fu.Provider, {
                            value: m,
                            children: (0, i.jsx)(fs, {
                                projectId: m,
                                messages: b,
                                emptyState: e0,
                                liveClarificationId: eF?.id,
                                onPickIdea: ep ? et : void 0,
                                onAskForIdeas: ep ? es : void 0,
                                draftHasText: el,
                                onApprovePlan: ep ? tt : void 0,
                                onRestoreVersion: eg || e5 ? void 0 : g,
                                onCardReply: ep ? en : void 0,
                                scrollerRef: N,
                                stickToBottomRef: P,
                                pinned: M,
                                onUnpin: T,
                                onPinToBottom: L,
                                onScrollToBottom: D,
                                handleRef: E,
                                onShowsLatestChange: $,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: fL.NJ,
                        children: (0, i.jsx)(fR, {
                            projectId: m,
                            thinking: e5,
                            turnStartedAt: e8,
                            restoring: eg,
                            remixStartedAt: Y,
                            recalling: e2,
                            thinkingActivity: w,
                            compacting: k,
                            retry: A,
                            saving: I,
                            projectUsage: y,
                            connState: j,
                            queued: e6,
                        }),
                    }),
                    null == eF
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eZ,
                              className: fL.B5,
                              children: (0, i.jsx)(
                                  ix,
                                  { projectId: m, clarification: eF, onSubmit: ep ? eu : void 0, onDismiss: eR },
                                  eF.id,
                              ),
                          }),
                    null == eq
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eZ,
                              className: fL.B5,
                              children: (0, i.jsx)(
                                  ri,
                                  { projectId: m, request: eq, canSend: ep, onDismiss: eH, onSent: e$ ? eV : void 0 },
                                  eq.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: fL.Jx,
                children: [
                    (0, i.jsx)(lU, {
                        onJumpToActivity: B,
                        line: ts,
                        placement: e5 && "bottom" === ta ? "bottom" : null,
                        todos: tu,
                        todosLive: tc,
                        provisionalTodo: to,
                        agents: td,
                    }),
                    (0, i.jsx)(l7, { projectId: m }),
                    null == e7 ? null : (0, i.jsx)(iU, { pending: e7 }, e7.publishTurnId),
                    null == X
                        ? null
                        : (0, i.jsx)("div", {
                              className: fL.qB,
                              children: (0, i.jsx)(nV.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: X.message,
                                  action: X.retry,
                              }),
                          }),
                    null == H
                        ? null
                        : (0, i.jsxs)("div", {
                              className: fL.Db,
                              children: [
                                  (0, i.jsx)(nV.w, { type: "warning", role: "status", message: H.message }),
                                  (0, i.jsx)("div", {
                                      className: fL.jU,
                                      children: (0, i.jsx)(em.m, {
                                          text: ec.intl.string(ec.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(tp.K, {
                                              "aria-label": ec.intl.string(ec.t.WAI6xu),
                                              icon: nX.XSmallIcon,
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
                        : (0, i.jsx)("div", {
                              className: fL.qB,
                              children: (0, i.jsx)(nV.w, {
                                  type: V.blocked ? "critical" : "warning",
                                  role: V.blocked ? "alert" : "status",
                                  message: V.message,
                              }),
                          }),
                    null == eX.ask ? null : (0, i.jsx)(at, { projectId: m, ask: eX.ask, onDismiss: eX.dismiss }),
                    null == ea || eJ ? null : (0, i.jsx)(iy, { bar: ea, canSend: ep && !e5, onSendPrompt: Z }),
                    (0, i.jsx)(ce, {
                        projectId: m,
                        escapeScopeRef: x,
                        canSend: ep,
                        running: e5,
                        restoring: eg,
                        onSend: Q,
                        confirmBeforeSend: J,
                        onInterrupt: ep ? ee : void 0,
                        onUploadFile: ef,
                        onImport: p,
                        onSendToOtherProjects: eJ ? void 0 : eD.open,
                        onApprove: te,
                        questionOpen: eJ,
                        secretPending: eX.ask?.form.kind === "keys",
                        modelSettings: S,
                        onModelSettingsChange: ed,
                        onDraftHasTextChange: er,
                        aiPaused: V?.blocked === !0,
                        visible: v,
                    }),
                ],
            }),
        ],
    });
}
var fO = n(283973);
function fq(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [e6.Ay],
            () => {
                let e = e6.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e6.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = a.useRef(null);
    if (null == l) return null;
    let s = ec.intl.string(eo.default["08CnFY"]);
    return (0, i.jsx)(tg.Q, {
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
            return () => (0, i.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, i.jsx)(t5.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: fO.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var fF = n(761508),
    f$ = n(209695);
function fG(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fU(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fB(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fz(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fK(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fW(e) {
    return ec.intl.string("preview" === e ? eo.default["2yLYlG"] : eo.default.eiAi57);
}
let fH = ["all", "preview", "stable", "web"];
function fV(e) {
    switch (e.reason) {
        case "local":
            return ec.intl.string(eo.default.mUeKML);
        case "unconfigured":
            return ec.intl.string(eo.default.bGefb5);
        case "unauthorized":
            return ec.intl.string(eo.default.KLx6Bb);
        default:
            return null != e.detail
                ? ec.intl.formatToPlainString(eo.default.t09Q6q, { detail: e.detail })
                : ec.intl.string(eo.default["t+tG59"]);
    }
}
function fX(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ec.intl.formatToPlainString(eo.default["XO/bN4"], {
              p50: fG(e.memory_p50_bytes ?? 0),
              p999: fG(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fY = {
    logs: () => eo.default.KtPwZU,
    db: () => eo.default["7l+DFG"],
    db_preview: () => eo.default.FAuffi,
    runtime: () => eo.default["Gkl+ab"],
    runtime_preview: () => eo.default.ynpJzv,
    bot: () => eo.default["5/i0cj"],
    bot_preview: () => eo.default.m2jsnw,
};
var fZ = n(911608),
    fQ = n(177427),
    fJ = n(400154);
function f0(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: fJ.Mf, children: t });
}
function f1(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fQ.KE,
        children: [
            (0, i.jsx)("div", {
                className: fQ.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(lN.y, { type: lN.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: ec.intl.string(eo.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(b.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ec.intl.formatToPlainString(eo.default.INVO50, { time: fz(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(g.$, { variant: "secondary", size: "sm", text: ec.intl.string(eo.default.oKEgiu), onClick: l }),
        ],
    });
}
function f2(e) {
    let { children: t } = e;
    return (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function f3(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: fQ.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(b.E, { variant: "body-xs/semibold", color: "text-muted", className: fQ.Gf, children: t }),
            n,
        ],
    });
}
function f5(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: fQ.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fQ.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: fQ.kS,
                        children: [a, (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: fQ.kS,
                        children: [
                            s,
                            (0, i.jsx)(b.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function f4(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: fQ.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fQ.x7,
                children: [
                    (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fZ.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fQ.dh : void 0,
            }),
        ],
    });
}
function f7(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(f5, {
            label: ec.intl.string(eo.default.SXP7pD),
            value: ec.intl.string(eo.default.E5hKVi),
            hint: fV(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(f5, {
            label: ec.intl.string(eo.default.SXP7pD),
            value: "\u2014",
            hint: ec.intl.string(eo.default.AGvoMJ),
        });
    let l = fX(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(f5, { label: ec.intl.string(eo.default["H/X+FI"]), value: fU(n.cpu_ms) }),
            null != l ? (0, i.jsx)(f5, { label: ec.intl.string(eo.default.lmFmMO), value: l }) : null,
        ],
    });
}
function f6(e) {
    let { analytics: t } = e,
        n = ec.intl.string(eo.default.LoZwWn);
    if ("ok" !== t.status) return (0, i.jsx)(f3, { title: n, children: (0, i.jsx)(f2, { children: fV(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fY[t] : null) ? ec.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(f3, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(f2, { children: ec.intl.string(eo.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          f5,
                          {
                              label: n,
                              value: ec.intl.formatToPlainString(eo.default["w/2voO"], { cpu: fU(t.cpu_ms) }),
                              hint: fX(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function f8(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(f3, {
            title: t,
            children: s.length > 0 ? s : (0, i.jsx)(f2, { children: ec.intl.string(eo.default.umcjif) }),
        })
    );
}
function f9(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(f5, {
                      label: ec.intl.formatToPlainString(eo.default["01ZMS4"], { env: fW(n) }),
                      value: ((t = l.connected), ec.intl.string(t ? eo.default.Wv025I : eo.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(f5, {
                      label: ec.intl.string(eo.default["z1dh+F"]),
                      value: fB(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fz(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(f5, { label: ec.intl.string(eo.default.Iz5GnJ), value: fB(l.guild_count) }),
                  (0, i.jsx)(f5, {
                      label: ec.intl.string(eo.default["7UqtNv"]),
                      value: fB(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ec.intl.formatToPlainString(eo.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fz(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default["x3+JXJ"]),
                            value: fB(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, i.jsx)(f5, { label: fW(n), value: ec.intl.string(eo.default.lTHQss) });
}
function me(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(f5, {
        label: fW(t),
        value: ec.intl.formatToPlainString(eo.default["Xq+wHT"], {
            requests: fB(n.requests),
            failures: fB(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ec.intl.formatToPlainString(eo.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fz(n.last_failure.at),
                  })
                : ec.intl.formatToPlainString(eo.default["7KlGT6"], { time: fz(n.since) }),
    });
}
function mt(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(f5, {
                label: ec.intl.formatToPlainString(eo.default["92gVTm"], { env: fW(t) }),
                value: fB(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    f5,
                    {
                        label: ec.intl.formatToPlainString(eo.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? ec.intl.formatToPlainString(eo.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? ec.intl.formatToPlainString(eo.default.wxAWNv, { time: fz(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function mn(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(f5, {
        label: fW(t),
        value: ec.intl.formatToPlainString(eo.default.suAOj9, { calls: fB(n.calls), errors: fB(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function ml(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(f3, {
            title: t,
            children: (0, i.jsx)(f2, { children: ec.intl.string(eo.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, i.jsxs)(f3, {
        title: t,
        children: [
            (0, i.jsx)(f5, {
                label: ec.intl.string(eo.default.xtD4Zp),
                value: fB(n.requests),
                hint: ec.intl.formatToPlainString(eo.default["7KlGT6"], { time: fz(n.since) }),
            }),
            (0, i.jsx)(f5, { label: ec.intl.string(eo.default.gfRhR3), value: fB(n.errors), critical: n.errors > 0 }),
            r
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(f4, {
                              label: ec.intl.string(eo.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fU,
                          }),
                          (0, i.jsx)(f5, {
                              label: ec.intl.string(eo.default.mSKImM),
                              value: fU(n.cpu_ms_total / n.requests),
                              hint: ec.intl.formatToPlainString(eo.default.JqMU05, {
                                  total: fU(n.cpu_ms_total),
                                  wall: fU(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(f5, {
                      label: ec.intl.string(eo.default.LEJ5r3),
                      value: ec.intl.string(eo.default["2Ekb2b"]),
                      hint: ec.intl.string(eo.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, i.jsx)(f5, { label: ec.intl.string(eo.default.xvmL1D), value: fU(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, i.jsx)(f5, {
                      label: ec.intl.string(eo.default["4sQYwH"]),
                      value: fB(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, i.jsx)(f5, {
                label: ec.intl.string(eo.default.bQenOy),
                value: fB(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ec.intl.formatToPlainString(eo.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, i.jsx)(f5, { label: ec.intl.string(eo.default.xgpn4Y), value: fK(n.build) }) : null,
        ],
    });
}
function mr(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ec.intl.string(eo.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fW("preview"), metrics: l },
                  { key: "stable", label: fW("stable"), metrics: n },
              ];
    return (0, i.jsx)(f3, {
        title: ec.intl.string(eo.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(f5, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(f5, {
                                  label: ec.intl.formatToPlainString(eo.default.u7kJJ4, { env: n }),
                                  value: fG(l.r2_bytes),
                                  hint: ec.intl.formatToPlainString(
                                      l.r2_truncated ? eo.default.lH0oQw : eo.default.m9h02S,
                                      { count: fB(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, i.jsx)(f4, {
                                        label: ec.intl.formatToPlainString(eo.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: s.db_bytes,
                                        formatValue: fG,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mi(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)(f0, {
        children: [
            (0, i.jsx)(f1, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(ml, {
                              title: ec.intl.string(eo.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(ml, {
                              title: ec.intl.string(eo.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, i.jsx)(mr, { status: t }),
                          null != t.bot
                              ? (0, i.jsx)(f8, {
                                    title: ec.intl.string(eo.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(f9, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, i.jsx)(f8, {
                                    title: ec.intl.string(eo.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(me, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, i.jsx)(f8, {
                                    title: ec.intl.string(eo.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(mt, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, i.jsx)(f8, {
                                    title: ec.intl.string(eo.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, i.jsx)(mn, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, i.jsx)(f6, { analytics: t.analytics }) : null,
                          (0, i.jsxs)(f3, {
                              title: ec.intl.string(eo.default.fQMpFp),
                              children: [
                                  (0, i.jsx)(f5, {
                                      label: fW("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fK(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, i.jsx)(f5, {
                                      label: fW("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? fK(t.deployments.stable_build)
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
var ma = n(207438),
    ms = n(683438),
    mu = n(564218),
    mo = n(488412),
    mc = n(667931);
function md(e, t) {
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
var mf = n(36986),
    mm = n(311540),
    mh = n(747653),
    mg = n(279293);
function mp(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var mx = n(296032),
    mv = n(872892);
let mb = { running: mv.Vf, ok: mv.mo, error: mv.Sr };
function mj(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${mv.Om} ${mb[t]}`, role: "img", "aria-label": mo.Pv[t] });
}
function my(e, t) {
    (0, t8.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function mw(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(eh.D, {
        className: mv.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: mv.sU,
                children: [
                    (0, i.jsx)(mj, { status: (0, mc.lQ)(t) }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: mv._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(b.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, mo.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(b.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, mo.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function mk(e) {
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
            (0, mu.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tg.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tm.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": ec.intl.string(eo.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(th.rX, {
                    children: (0, i.jsx)(th.Dr, {
                        id: "export",
                        label: ec.intl.string(eo.default.Vfxk7i),
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, i.jsx)(tp.K, {
                ...e,
                buttonRef: l,
                icon: sH.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function mA(e) {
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
        p =
            ((t = (0, c.yK)([dX.A], () => dX.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [e6.Ay],
                () => {
                    let e = e6.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([mh.A], () => mh.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, mg.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => md(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        md(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(mp(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(mp(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, mm.J)(mf.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return p.isEmpty
        ? (0, i.jsxs)("div", {
              className: mv.Ie,
              children: [
                  (0, i.jsx)(b.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ec.intl.string(eo.default["25ufLG"]),
                  }),
                  (0, i.jsx)(b.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ec.intl.string(eo.default.HEpbKX),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: mv.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: mv.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: mv.fH,
                              children: (0, i.jsx)(ms.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: ec.intl.string(eo.default.zNEBix),
                                  "aria-label": ec.intl.string(eo.default.zNEBix),
                              }),
                          }),
                          (0, i.jsx)(mk, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nH.Ch, {
                      className: mv.XG,
                      children: [
                          (0, i.jsx)(mx.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, i.jsx)(b.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: ec.intl.string(eo.default.qr85rh),
                                })
                              : (0, i.jsx)("ul", {
                                    className: mv.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(mw, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, t8.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            my(e, t.trace.id);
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
var mI = n(678708),
    mS = n(414499),
    mC = n(714800),
    mN = n(81466),
    mE = n(424383),
    m_ = n(816943),
    mP = n(268791),
    mM = n(514042),
    mR = n(872351),
    mT = n(708988),
    mL = n(417270);
let mD = "Restart Agent",
    mO = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function mq(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function mF(e, t) {
    return { label: e, value: null != t && "" !== t ? fz(t) : "Unknown", icon: "calendar" };
}
function m$(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function mG(e, t, n, l) {
    let [r, i] = mO[n.status];
    return { label: e, value: `${m$(n.bytes)} of ${m$(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function mU(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fz(e.at);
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
let mB = { main: "Main vs Remote", wip: "WIP vs Remote" };
function mz(e) {
    let t = `container ${mq(e.local)} \xb7 remote ${mq(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: mB[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fB(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fB(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fB(n)} Ahead, ${fB(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let mK = ["main", "wip"],
    mW = {
        checkout: mI.FolderIcon,
        edit: rw.PencilIcon,
        remote: mS.CloudIcon,
        commits: mC.ListNumberedIcon,
        calendar: mN.CalendarIcon,
        save: mE.SaveIcon,
        objects: u3.ServerIcon,
        download: m_.CloudDownloadIcon,
        size: mP.SpeedometerIcon,
        file: mM.FileIcon,
    },
    mH = {
        ok: [ol.CircleCheckIcon, nx.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n9.WarningIcon, nx.A.colors.ICON_FEEDBACK_WARNING],
        error: [oj.CircleXIcon, nx.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [mR.ArrowSmallUpIcon, nx.A.colors.ICON_MUTED],
        behind: [mT.ArrowSmallDownIcon, nx.A.colors.ICON_MUTED],
    };
function mV(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([dX.A], () => dX.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, ma.DK)(t), [t]),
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
                    `Updated ${fz(r)}`,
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
    return (0, i.jsxs)(f3, {
        title: ec.intl.string(eo.default.yMn68a),
        children: [
            (0, i.jsx)("div", {
                className: fJ.Lj,
                children:
                    "" !== l.line &&
                    (0, i.jsx)(b.E, {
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
                    if (!e.running || null != e.localError) return [mU(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            mU(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fB(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = mK.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(mz))
                        : l.push(
                              { label: "Main", value: mq(e.heads.main), icon: "remote" },
                              { label: "WIP", value: mq(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fB(e.commits) : "Unknown", icon: "commits" },
                            mF("Oldest Commit", e.oldest),
                            mF("Newest Commit", e.newest),
                            mU(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fB(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fB(t.loose)} loose (${fG(t.looseBytes)}) \xb7 ${fB(t.packed)} packed in ${n} (${fG(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fB(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fB(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                mG(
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
                                  mG("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = mW[r],
                        [u, o] = null != a ? mH[a] : [null, void 0];
                    return (0, i.jsx)(
                        f5,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nx.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function mX(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([dX.A], () => dX.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, ma.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = dX.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, ma.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                lZ.h.dispatch({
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
            let u = a.useCallback(() => (0, ma.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: mD,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, ei.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fJ.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fJ.nM,
                children: [
                    (0, i.jsx)(re.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(g.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: mL.RetryIcon,
                        text: mD,
                        loading: l,
                        disabled: l,
                        onClick: d,
                    }),
                ],
            }),
            (0, i.jsx)(b.E, {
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
                            return `Restarted \xb7 new instance since ${fz(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fz(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function mY(e, t) {
    return (0, i.jsx)(f5, {
        label: e,
        value: ec.intl.formatToPlainString(eo.default.yHJxuP, { count: fB((0, fy.aM)(t)) }),
        hint: ec.intl.formatToPlainString(eo.default.yxj1Va, {
            input: fB(t.input_tokens),
            output: fB(t.output_tokens),
            cacheRead: fB(t.cache_read_input_tokens),
        }),
    });
}
function mZ(e) {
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
        { projectId: h, status: p, fetchState: x, onRefresh: v } = e,
        {
            lastTurn: j,
            lastCompaction: y,
            lastDecline: w,
            forceState: k,
            restartState: A,
            turnRunning: I,
            handleForceCompaction: S,
            handleForceCompactionOverride: C,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: P,
            contextCeiling: M,
        } = ((t = (0, c.bG)([dX.A], () => dX.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([dX.A], () => dX.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([dX.A], () => dX.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([dX.A], () => dX.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([dX.A], () => dX.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([iH.A], () => iH.A.isThinking(h), [h])),
        (o = a.useCallback(() => (0, ma.Lj)(h), [h])),
        (d = a.useCallback(() => (0, ma.Lj)(h, !0), [h])),
        (f = a.useCallback(() => (0, ma.bq)(h), [h])),
        (m = p?.agent?.limits ?? null),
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
            lifetime: p?.agent?.lifetime ?? null,
            limits: m,
            session: p?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? m?.context_window_tokens ?? null,
        });
    return (0, i.jsxs)("div", {
        className: fJ.Mf,
        children: [
            (0, i.jsx)(f1, { generatedAt: p?.generated_at ?? null, fetchState: x, onRefresh: v }),
            (0, i.jsx)(f3, {
                title: ec.intl.string(eo.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ec.intl.string(eo.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(f5, {
                                      label: ec.intl.string(eo.default["9nqym2"]),
                                      value: fB((0, fy.a7)(E.cost_usd)),
                                      hint: ec.intl.formatToPlainString(eo.default.NCdUIh, { count: fB(E.turns) }),
                                  }),
                                  mY(ec.intl.string(eo.default.xtxP0e), E.orchestrator),
                                  mY(ec.intl.string(eo.default["9Sj3SX"]), E.codegen),
                                  mY(ec.intl.string(eo.default.ANCEo3), (0, fy.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(f5, {
                                          label: ec.intl.string(eo.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fB(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(f3, {
                title: ec.intl.string(eo.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ec.intl.string(eo.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  mY(ec.intl.string(eo.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(f5, {
                                      label: ec.intl.string(eo.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, fy.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(f3, {
                title: ec.intl.string(eo.default.NbRk9a),
                children: [
                    null != y && null != M
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(f4, {
                                      label: ec.intl.string(eo.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: M,
                                      formatValue: fB,
                                  }),
                                  (0, i.jsx)(f5, {
                                      label: ec.intl.string(eo.default.mRbSns),
                                      value: `${fB(y.tokensBefore)} \u{2192} ${fB(y.tokensAfter)}`,
                                      hint: ec.intl.formatToPlainString(eo.default.Vq3skS, {
                                          count: fB(y.retainedMessages),
                                          time: fz(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != M
                                      ? ec.intl.formatToPlainString(eo.default.GMLCNv, { ceiling: fB(M) })
                                      : ec.intl.string(eo.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default["4BX5KK"]),
                            value: `${fB(w.projected)} / ${fB(w.threshold)}`,
                            critical: !0,
                            hint: ec.intl.formatToPlainString(eo.default["6ngCax"], { time: fz(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fJ.Lj,
                        children: [
                            (0, i.jsx)(g.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ec.intl.string(eo.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: S,
                            }),
                            (0, i.jsx)(b.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ec.intl.string(eo.default.wox6Ev);
                                    if ("pending" === e) return ec.intl.string(eo.default.OcPHQ1);
                                    let t = fz(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return ec.intl.formatToPlainString(eo.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? eo.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? eo.default.YZb4hK
                                              : eo.default.ZoUSVK;
                                    return ec.intl.formatToPlainString(n, {
                                        reason: e.reason ?? ec.intl.string(eo.default["8bqZ/R"]),
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(g.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: ec.intl.string(eo.default.ZxG2AI),
                                            onClick: C,
                                        }),
                                        (0, i.jsx)(b.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ec.intl.string(eo.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fJ.Lj,
                        children: [
                            (0, i.jsx)(g.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ec.intl.string(eo.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || I,
                                onClick: N,
                            }),
                            (0, i.jsx)(b.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ec.intl.string(eo.default.mlok8D);
                                    if ("pending" === e) return ec.intl.string(eo.default["1ugSyK"]);
                                    let t = fz(e.observedAt);
                                    return ec.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eo.default["76mfqO"] : eo.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(mX, { projectId: h }),
                ],
            }),
            (0, i.jsx)(mV, { projectId: h }),
            (null != P || p?.analytics != null) &&
                (0, i.jsxs)(f3, {
                    title: ec.intl.string(eo.default.EsSzCS),
                    children: [
                        null != P &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(f5, {
                                        label: ec.intl.string(eo.default.CLXHAs),
                                        value: fz(P.instance_since),
                                        hint: ec.intl.string(eo.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(f5, {
                                        label: ec.intl.string(eo.default["8V8e1Z"]),
                                        value: fB(P.sockets),
                                    }),
                                    (0, i.jsx)(f5, {
                                        label: ec.intl.string(eo.default["4pBzYW"]),
                                        value: P.turn_inflight
                                            ? ec.intl.string(eo.default.Wv025I)
                                            : ec.intl.string(eo.default["7/lsFY"]),
                                    }),
                                    P.queued_messages > 0 &&
                                        (0, i.jsx)(f5, {
                                            label: ec.intl.string(eo.default["3oUYnv"]),
                                            value: fB(P.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, i.jsx)(f7, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(f3, {
                    title: ec.intl.string(eo.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default.IlDBN3),
                            value: fB(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default["ZdzKR+"]),
                            value: ec.intl.formatToPlainString(eo.default.yHJxuP, {
                                count: fB(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default.cIhN2W),
                            value: ec.intl.formatToPlainString(eo.default.yHJxuP, {
                                count: fB(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(f5, {
                            label: ec.intl.string(eo.default["+fOn/q"]),
                            value: fB(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(f5, { label: ec.intl.string(eo.default.kIHga0), value: fB(_.max_build_attempts) }),
                        (0, i.jsx)(f5, { label: ec.intl.string(eo.default.Iw03yW), value: fB(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var mQ = n(237528),
    mJ = n(629584),
    m0 = n(697361),
    m1 = n(531893);
function m2(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: m1.ut,
              children: (0, i.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ec.intl.string(eo.default.h1SE6R),
              }),
          });
}
function m3(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: m1.qf,
              children: [
                  (0, i.jsx)(b.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ec.intl.string(eo.default.h1SE6R),
                  }),
                  (0, i.jsx)(b.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ec.intl.string(eo.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: m1.qf,
              children: [
                  (0, i.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function m5(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: m1.ps,
              children: (0, i.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ec.intl.string(eo.default.V7Ri8H),
              }),
          })
        : null;
}
var m4 = n(109079);
let m7 = a.memo(function (e) {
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
        className: m4.vK,
        children: [
            (0, i.jsx)(b.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: m4.Mt,
                selectable: !0,
                children: (0, m0.R)(n.ts) ?? n.ts,
            }),
            (0, i.jsx)(b.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: m4.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: m4.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: m4.Cq, children: (0, i.jsx)(mQ.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: m4.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(mQ.v, {
                                text: ec.intl.string(eo.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, i.jsxs)(b.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, i.jsxs)(eh.D, {
                                      className: m4.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ec.intl.string(eo.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(n5.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(n4.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, i.jsxs)(b.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  ec.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? eo.default.kUhyUv
                                                          : eo.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, i.jsx)(b.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: m4.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, i.jsx)(b.E, {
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
function m6(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([f$.A], () => f$.A.getLogs(t), [t]),
        l = (0, c.bG)([f$.A], () => f$.A.getHistoryState(t, "logs")),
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
                fH.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fW(e);
                            case "web":
                                return ec.intl.string(eo.default.IVzfVV);
                            default:
                                return ec.intl.string(eo.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: m4.$F,
        children: [
            (0, i.jsxs)("div", {
                className: m4.y4,
                children: [
                    (0, i.jsx)(mJ.I, {
                        look: "pill",
                        "aria-label": ec.intl.string(eo.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: m4.KT,
                        children: (0, i.jsx)(ms.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: ec.intl.string(eo.default["m2+37Y"]),
                            "aria-label": ec.intl.string(eo.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, i.jsx)(m2, { state: l }),
            (0, i.jsxs)(nH.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: m4.sx,
                children: [
                    (0, i.jsx)(m5, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(m3, {
                              state: l,
                              emptyTitle: ec.intl.string(eo.default.S7qlPG),
                              emptyBody: ec.intl.string(eo.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ec.intl.string(eo.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(m7, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var m8 = n(592465);
function m9(e) {
    let { projectId: t, onClose: n } = e,
        l = eT(),
        [r, s] = a.useState(() => (l && eP?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([dX.A], () => dX.A.getStatus(t), [t]),
        o = (0, c.bG)([dX.A], () => dX.A.getFetchState(t), [t]),
        f = a.useCallback(() => {
            ((0, ma.R7)(t), (0, ma.DK)(t));
        }, [t]);
    (a.useEffect(() => f(), [f]), a.useEffect(() => (0, eN.Rw)(t), [t]));
    let m = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eP || eP.projectId !== e) return null;
            let { traceId: t } = eP;
            return ((eP = null), t);
        })(t);
        return null != e && (my(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        m();
    }, [m]),
        eM(t, () => {
            m() && s("trace");
        }));
    let h = a.useCallback(() => {
            (0, dS.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: dX.A.getStatus(t),
                        last_turn_usage: dX.A.getLastTurnUsage(t),
                        last_compaction: dX.A.getLastCompaction(t),
                        last_compaction_decline: dX.A.getLastCompactionDecline(t),
                        timing_traces: dX.A.getTimingTraces(t),
                        logs: f$.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: ec.intl.string(eo.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = ec.intl.string(eo.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: m8.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(t5.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t5.Ay.Icon, {
                            icon: dk.CopyIcon,
                            tooltip: ec.intl.string(eo.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(t5.Ay.Icon, {
                            icon: nX.XSmallIcon,
                            tooltip: ec.intl.string(ec.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(t5.Ay.ChannelIcon, { icon: dI.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(t5.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: m8.rf,
                children: [
                    (0, i.jsxs)(fF.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ec.intl.string(eo.default.RvvWIh),
                        className: m8.vR,
                        children: [
                            (0, i.jsx)(fF.V.Item, { id: "logs", children: ec.intl.string(eo.default["+VRYCm"]) }),
                            (0, i.jsx)(fF.V.Item, { id: "worker", children: ec.intl.string(eo.default["50D0FZ"]) }),
                            (0, i.jsx)(fF.V.Item, { id: "agent", children: ec.intl.string(eo.default.UkbTK1) }),
                            l
                                ? (0, i.jsx)(fF.V.Item, { id: "trace", children: ec.intl.string(eo.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(m6, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(mi, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, i.jsx)(mA, { projectId: t })
                            : (0, i.jsx)(mZ, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var he = n(365912),
    ht = n(873715);
n(884868);
let hn = Object.freeze({ x: -1, y: -1 });
function hl(e) {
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
var hr = n(192888);
function hi(e, t) {
    return (0, hr.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(hl, () => ({ status: "failed" }));
}
var ha = n(108308);
function hs(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function hu(e) {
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
function ho(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o } = R(u),
        d = (0, eL.Zv)(u),
        f = (0, t8.Rv)(),
        [m, h] = a.useState(null),
        [g, p] = a.useState(!1),
        [x, v] = a.useState(!1),
        [j, y] = a.useState(null),
        [w, k] = a.useState(!1),
        A = a.useRef(null),
        I = a.useRef(null),
        S = a.useRef(null),
        [C, N] = a.useState(null),
        [E, _] = a.useState(!1),
        [M, T] = a.useState(null),
        [L, D] = a.useState(null),
        O = a.useRef(!1),
        [q, F] = a.useState(!1),
        $ = (0, c.bG)([ne.A], () => ne.A.hasLayers()),
        G = o && !d && !f && !$;
    null == M || (G && M.projectId === u) || T(null);
    let U = M?.projectId ?? null;
    a.useEffect(() => {
        if (null != U) return () => (0, lH.xJ)(U, "design");
    }, [U]);
    let B = no(r, G);
    a.useEffect(() => {
        if (!G || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (p(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, ht.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    p(!1);
                    let n = "completed" === t.status ? hu(t.response) : null;
                    null == n ? v(!0) : h(n);
                },
                () => {
                    e && (p(!1), v(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [G, r, u]);
    let z = a.useRef(null);
    (a.useEffect(() => {
        if (!G || null == B || null == u) return;
        if (null == m) {
            z.current = B;
            return;
        }
        if (nu(z.current, B)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((z.current = B),
                (0, ht.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !V.current) return;
                    let t = hu(e.response);
                    null != t && h(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [G, B, m, u, r]),
        a.useEffect(() => {
            if (!G)
                return () => {
                    (y(null), T(null), h(null));
                };
        }, [G]));
    let K = a.useRef(null),
        W = a.useRef(null),
        H = a.useRef(!1),
        V = a.useRef(!1);
    a.useEffect(() => {
        ((V.current = G), G || ((K.current = null), (W.current = null), (S.current = null), k(!1)));
    }, [G]);
    let Y = a.useCallback(
            function e() {
                if (H.current) return;
                let t = K.current;
                if (null == t) return;
                K.current = null;
                let n = r();
                null != n &&
                    ((H.current = !0),
                    hi(n, t).then((t) => {
                        if (((H.current = !1), V.current)) {
                            if ("picked" !== t.status || hm(t.target, en.current.rect, en.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = dm(t.target);
                                (N((t) => (hf(t, e) ? t : e)),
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
        Z = a.useCallback(() => {
            if (null == M) return;
            let e = !O.current;
            (D({ at: M.at, label: M.label, draft: M.draft, instant: e }), F(e), T(null));
        }, [M]);
    (a.useEffect(() => {
        if (!q) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => F(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [q]),
        a.useEffect(() => {
            if (null == L) return;
            let e = setTimeout(() => D(null), hc);
            return () => clearTimeout(e);
        }, [L]));
    let Q = null == m || null == B || m.viewport.width < 1 ? 1 : B.width / m.viewport.width,
        ee = null != m || x,
        et = a.useMemo(() => m?.elements ?? [], [m]),
        en = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        en.current = { rect: B, scale: Q };
    }, [B, Q]);
    let el = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lH.xJ)(u, "design"),
                    (O.current = !1),
                    T({ projectId: u, target: e, anchor: t, draft: "", at: n, label: dm(e) }));
            },
            [u],
        ),
        er = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / Q, y: (e.clientY - t.top) / Q }), [Q]),
        ei = a.useCallback(() => {
            let e = S.current;
            if (null == e) return;
            let t = A.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = I.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(ei);
    let ea = a.useCallback(
            (e) => {
                if (null == B) return;
                if (((S.current = { x: e.clientX, y: e.clientY }), ei(), k(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > hd || Math.abs(e.clientY - M.at.y) > hd) && (O.current = !0);
                    return;
                }
                if (!ee) return void y(null);
                let t = er(e, B);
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
                        })(et, t.x, t.y),
                        n = null != e && hm(e, B, Q) ? null : e;
                    if (null != n) {
                        let e = dm(n);
                        N((t) => (hf(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = W.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((W.current = n), (K.current = n), Y());
            },
            [B, Q, ee, er, E, et, M, ei, Y],
        ),
        es = G && (w || M?.target.marker != null);
    a.useEffect(() => {
        if (es)
            return () => {
                let e = r();
                null != e && hi(e, hn);
            };
    }, [es, r]);
    let eu = a.useCallback(() => {
        (k(!1), y(null), (W.current = null), (K.current = null));
    }, []);
    a.useEffect(() => {
        if (!G || !w || !ee || E || null != M) return;
        let e = S.current,
            { rect: t, scale: n } = en.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((W.current = l), (K.current = l), Y());
    }, [G, w, ee, E, M, Y]);
    let ed = a.useCallback(
            (e) => {
                if (null != M) return void Z();
                if (null == j || null == B) return;
                let t = er(e, B);
                el(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? dd
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, B, er, M, el, Z],
        ),
        ef = a.useCallback(() => {
            null != u && (y(null), X(u)?.active === !0 ? J(u) : P(u));
        }, [u]),
        em = a.useCallback(() => {
            null != u && (null != M ? Z() : ef());
        }, [u, M, Z, ef]),
        eh = a.useRef(em),
        eg = a.useRef(u),
        ep = a.useRef(ef);
    a.useLayoutEffect(() => {
        ((eh.current = em), (eg.current = u), (ep.current = ef));
    });
    let ex = a.useRef(null);
    a.useEffect(() => {
        if (G)
            return (
                t9.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t9.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eh.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t6.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, he.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == eg.current || X(eg.current)?.active !== !0) && ep.current());
        }
    }, [G, s]);
    let ev = a.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), em());
                    return;
                }
                if (null != M || 0 === et.length) return;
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
                    el(j, dd, { x: (B?.left ?? 0) + j.rect.x * Q, y: (B?.top ?? 0) + j.rect.y * Q }));
            },
            [u, M, et, j, el, em, B, Q],
        ),
        eb = a.useCallback(
            (e) => {
                null == u ||
                    null == M ||
                    ((df(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eN.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: i } = dm(e),
                                    a = [r, i].filter((e) => "" !== e).join(": ");
                                return `${dh}${a}${dg}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        Z(),
                        y(null)));
            },
            [u, M, Z],
        ),
        ej = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, nt.vX)(u, e)), [u]),
        ey = o
            ? g
                ? ec.intl.string(eo.default["Eb/YV9"])
                : x
                  ? ec.intl.string(eo.default.FD30bh)
                  : ec.intl.string(eo.default.dTSqLF)
            : "",
        ew = G && null != B,
        ek = M?.target ?? null,
        eA = M ?? L,
        eI = M ?? (L?.instant === !0 ? null : L);
    return (0, t7.createPortal)(
        (0, i.jsxs)("div", {
            ref: ex,
            className: ha.Li,
            children: [
                (0, i.jsx)(lE.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: ey,
                }),
                ew
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: ha.MT,
                                  style: { left: B.left, top: B.top, width: B.width, height: B.height },
                                  "data-plain-cursor": w ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": ec.intl.string(eo.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: ea,
                                  onMouseLeave: eu,
                                  onClick: ed,
                                  onKeyDown: ev,
                              }),
                              null != j && null == j.marker && null == M ? (0, i.jsx)(hh, { box: hs(j, B, Q) }) : null,
                              (0, i.jsx)("div", {
                                  ref: A,
                                  className: ha.aZ,
                                  children: (0, i.jsx)("div", {
                                      className: ha.xz,
                                      "data-shown": null != j && null == M ? "" : void 0,
                                      "data-instant": q ? "" : void 0,
                                      children: (0, i.jsxs)(b.E, {
                                          variant: "body-xs/medium",
                                          className: ha.Ux,
                                          children: [
                                              null == C
                                                  ? null
                                                  : (0, i.jsx)("span", { className: ha.Tl, children: C.kind }),
                                              null == C || "" === C.name
                                                  ? null
                                                  : (0, i.jsxs)("span", { className: ha.kh, children: [" ", C.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, i.jsx)("div", {
                                  ref: I,
                                  className: ha.Y,
                                  children: w ? (0, i.jsx)("div", { className: ha.u }) : null,
                              }),
                              null == eI
                                  ? null
                                  : (0, i.jsx)("div", {
                                        className: ha.aZ,
                                        style: { transform: `translate3d(${eI.at.x + 20}px, ${eI.at.y + 20}px, 0)` },
                                        children: (0, i.jsx)("div", {
                                            className: ha.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, i.jsxs)(b.E, {
                                                variant: "body-xs/medium",
                                                className: ha.Ux,
                                                children: [
                                                    (0, i.jsx)("span", { className: ha.Tl, children: eI.label.kind }),
                                                    "" === eI.label.name
                                                        ? null
                                                        : (0, i.jsxs)("span", {
                                                              className: ha.kh,
                                                              children: [" ", eI.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, i.jsx)("div", { className: ha.D0, style: hs(ek, B, Q), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == u
                                  ? null
                                  : (0, i.jsx)(na, {
                                        projectId: u,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: B,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != M && df(eA.draft),
                                        onChange: (e) => {
                                            null != M && T({ ...M, draft: e });
                                        },
                                        onSubmit: eb,
                                        onDismiss: Z,
                                        onUploadFile: ej,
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
let hc = 300,
    hd = 2;
function hf(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function hm(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function hh(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: ha.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var hg = n(318774),
    hp = n(91242),
    hx = n(251363),
    hv = n(697744),
    hb = n(944142),
    hj = n(532247),
    hy = n(501628);
function hw(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, hv.c)(),
                { events: t, getDuration: n } = e;
            a.useEffect(() => {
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
            let l = (0, nZ.j)();
            return (
                a.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = eR.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(b.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: hy.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: hy.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, i.jsx)(b.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function hk(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([hb.A], () => (s ? hb.A.getLiveReload(t) : null), [s, t]),
        o = (0, t$.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, hj.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, hj.QP)(e, s)));
            let f = (0, c.bG)(
                    [hp.A],
                    () => {
                        let e = hp.A.getFrame(n);
                        return (0, tU.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, hx.ow)(null, n) && e();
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
        h = f ? null : (0, hj.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(lE.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: hy.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(hw, { progress: h }),
                  })
                : null,
        ],
    });
}
let hA = 0;
var hI = n(782134),
    hS = n(878014),
    hC = n(357858),
    hN = n(343030),
    hE = n(759829),
    h_ = n(11411),
    hP = n(206600),
    hM = n(240666),
    hR = n(306788);
function hT() {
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
var hL = n(462887),
    hD = n(38021),
    hO = n(927066);
let hq = [hU(1579035), hU(1776415), hU(1973795), hU(2236968)],
    hF = [hU(0xf7f7f9), hU(0xf3f4f6), hU(0xefeff2), hU(0xeaecef)],
    h$ = 1e3 / 30,
    hG = hT();
function hU(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
let hB = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    hz = `#version 300 es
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
  p += 0.06 * vec2(sin(p.y * 3.1 + t * 0.7), cos(p.x * 2.7 - t * 0.6));
  p += 0.025 * vec2(sin(p.y * 6.3 - t * 0.5), cos(p.x * 5.9 + t * 0.4));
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

  float grain = (hash(gl_FragCoord.xy) - 0.5) * u_grain;
  fragColor = vec4(color + grain, 1.0);
}`;
function hK(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function hW(e) {
    let { className: t } = e,
        { theme: n } = (0, hD.wR)(),
        l = (0, hL.M)(n),
        r = (0, c.bG)([sS.Ay], () => sS.Ay.useReducedMotion),
        s = (0, nZ.j)() && !r,
        o = a.useRef(null),
        [d] = a.useState(() => hG.take() ?? 7),
        f = a.useRef(d),
        [m, h] = a.useState(!1);
    return (a.useLayoutEffect(() => hG.hold(), []),
    a.useLayoutEffect(() => {
        let e = o.current;
        if (null == e || m) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = hK(t, t.VERTEX_SHADER, hB),
                l = null != n ? hK(t, t.FRAGMENT_SHADER, hz) : null,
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
                c = t.getUniformLocation(r, "u_colors"),
                d = t.getUniformLocation(r, "u_grain");
            return {
                draw(n, l, i) {
                    let s = Math.min(window.devicePixelRatio > 0 ? window.devicePixelRatio : 1, 1.5),
                        f = Math.max(1, Math.round(e.clientWidth * s)),
                        m = Math.max(1, Math.round(e.clientHeight * s));
                    ((e.width !== f || e.height !== m) && ((e.width = f), (e.height = m)),
                        t.viewport(0, 0, f, m),
                        t.useProgram(r),
                        t.uniform2f(u, f, m),
                        t.uniform1f(o, n),
                        t.uniform3fv(c, l.flat()),
                        t.uniform1f(d, i),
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
        if (null == t) return void h(!0);
        let n = l ? hq : hF,
            r = l ? 0.012 : 0.01,
            i = () => t.draw(f.current, n, r),
            a = null,
            u = null;
        (i(),
            hG.save(f.current),
            s &&
                (a = requestAnimationFrame(function e(t) {
                    ((a = requestAnimationFrame(e)),
                        (null != u && t - u < h$) ||
                            (null != u && ((f.current += ((t - u) / 1e3) * 0.045), hG.save(f.current)), (u = t), i()));
                })));
        let c = new ResizeObserver(() => {
            s || i();
        });
        c.observe(e);
        let d = (e) => {
            (e.preventDefault(), h(!0));
        };
        return (
            e.addEventListener("webglcontextlost", d),
            () => {
                (null != a && cancelAnimationFrame(a),
                    c.disconnect(),
                    e.removeEventListener("webglcontextlost", d),
                    t.dispose());
            }
        );
    }, [s, l, m]),
    m)
        ? (0, i.jsx)("div", { className: u()(t, hO.N), "aria-hidden": !0 })
        : (0, i.jsx)("canvas", { ref: o, className: u()(t, hO.J), "aria-hidden": !0 });
}
var hH = n(178630),
    hV = n(798556);
let hX = [
        [eo.default["3eDPxr"], eo.default["9roTln"]],
        [eo.default.swzUJ3, eo.default.h9rT1n],
        [eo.default["UNrBO+"], eo.default["S/2dV7"]],
        [eo.default["5BJABd"], eo.default.jJEtPS],
        [eo.default.UIr83d, eo.default["3MFXfs"]],
    ],
    hY = hT();
function hZ(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        s = (0, nZ.j)(),
        o = (0, c.bG)([iH.A], () => null != r && null != iL(iH.A.getMessages(r)), [r]) && !l,
        [d, f] = a.useState(!1),
        [m, h] = a.useState(!1),
        g = d || m || !s || o,
        { rotation: p, continued: x } = (function (e) {
            let [t] = a.useState(hY.take),
                [n, l] = a.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * hX.length),
                    previous: null,
                })),
                r = a.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                a.useLayoutEffect(() => hY.hold(), []),
                a.useEffect(() => {
                    if (e) {
                        ((r.current = null), hY.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), hY.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % hX.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, i]),
                { rotation: n, continued: null != t }
            );
        })(g),
        [v, j] = a.useState(x);
    o && (v || d || m) && (j(!1), f(!1), h(!1));
    let y = a.useCallback((e) => {
        e.target.matches(":focus-visible") && h(!0);
    }, []);
    return (0, i.jsxs)("div", {
        className: u()(t, hV.zr, { [hH.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, i.jsx)(hW, { className: hV.Tp }),
            o
                ? (0, i.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: u()(hV.Qs, hV.Hu),
                      children: [
                          (0, i.jsx)("div", {
                              className: hV.L0,
                              children: (0, i.jsx)(hR.TopicsIcon, {
                                  size: "md",
                                  color: nx.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, i.jsx)(b.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: ec.intl.string(eo.default.YkMlvW),
                          }),
                          (0, i.jsx)(b.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: ec.intl.string(eo.default["6JvkWE"]),
                          }),
                      ],
                  })
                : (0, i.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: u()(hV.Qs, hV.Xq, { [hV.Hu]: !v }),
                      "aria-label": ec.intl.string(eo.default.apJvcn),
                      "aria-live": g ? "polite" : "off",
                      tabIndex: 0,
                      onMouseOver: () => f(!0),
                      onMouseLeave: () => f(!1),
                      onFocus: y,
                      onBlur: () => h(!1),
                      children: [
                          (0, i.jsx)(b.E, {
                              className: hV.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: ec.intl.string(eo.default["J/dKqN"]),
                          }),
                          (0, i.jsx)("div", {
                              className: hV.t$,
                              children: hX.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, p);
                                  return (0, i.jsxs)(
                                      "div",
                                      {
                                          className: hV.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, i.jsx)(b.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: ec.intl.string(n),
                                              }),
                                              (0, i.jsx)(b.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: ec.intl.string(l),
                                              }),
                                          ],
                                      },
                                      t,
                                  );
                              }),
                          }),
                      ],
                  }),
            l ? (0, i.jsx)(lE.A, { tag: "div", role: "status", children: ec.intl.string(ec.t.ZTNur7) }) : null,
        ],
    });
}
let hQ = { width: 1 / 0, height: 1 / 0 };
function hJ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hQ;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var h0 = n(685364),
    h1 = n(944100);
function h2(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let h3 = { opacity: "", visibility: "", clipPath: "" };
var h5 = n(924464);
function h4(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: o, landscape: d } = (0, c.cf)([tG.A], () => ({
            mobile: tG.A.isBuilderPreviewMobile(),
            landscape: tG.A.isBuilderPreviewLandscape(),
        })),
        f = a.useRef(null),
        m = a.useRef(null),
        h = a.useRef(null),
        g = a.useRef(null),
        p = a.useRef(null),
        [x, v] = a.useState(null),
        [b, j] = a.useState({ mobile: o, landscape: d });
    a.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = h3;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, h3), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = h1.A.getFrameEntry(n)?.container ?? null,
                        u = h1.A.getWinningTarget(n),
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
                                        null != l && ((n *= h2(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, h2(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = h1.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, m]);
    let y = b.mobile !== o || b.landscape !== d,
        w = y && !s && !r;
    y && !w && j({ mobile: o, landscape: d });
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
                    s || (p.current = (0, h0.Tr)(e)),
                    () => {
                        e.classList.contains(hH.I0) || (0, h0.jp)(e);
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
                ((p.current = e), j({ mobile: o, landscape: d }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, h0.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function i(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", i);
            let a = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", i), window.clearTimeout(a));
            };
        }, [w, o, d]),
        a.useLayoutEffect(() => {
            let e = m.current,
                t = p.current;
            null != e && null != t && null != x && ((p.current = null), (0, h0.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        I = b.mobile
            ? hJ(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        S = null == I ? void 0 : { width: I.width + (A?.borderWidth ?? 0), height: I.height + (A?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: h5.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: u()(h5.hq, { [hH.Gt]: l, [hH.kH]: !s, [hH.I0]: r, [hH.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: S,
            children: (0, i.jsx)("div", { ref: g, className: u()(h5.R9, hH.hv), children: t }),
        }),
    });
}
var h7 = n(347927);
function h6(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: u()(h7.Bf, l && h7.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: h7.Ux,
                children: [
                    (0, i.jsx)(v.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, i.jsx)(b.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var h8 = n(332383),
    h9 = n(957272);
let ge = u()(h9.qs, hH.Gt);
function gt(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        s = `${t}:${r}`;
    return !0 === e.moved ? (0, i.jsx)(gn, { ...e, onRetry: l }, s) : (0, i.jsx)(gl, { ...e, onRetry: l }, s);
}
function gn(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: s = !1, onRetry: u } = e,
        o = (0, tU.VA)(t, n),
        c = null != (0, hE.A)(o),
        { data: d, isLoading: f } = (0, tr.YY)(t),
        m = null != d && !(0, hS.D)(d),
        h = m || (null == d && f),
        [g, p] = a.useState(!1),
        [x, v] = a.useState(!1),
        b = a.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tO.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && u());
        }, [t, u]),
        j = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (h || null != hp.A.getFrame(o)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tF.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
                } catch {
                    e || p(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, o, h]),
    c)
        ? (0, i.jsx)(gl, { ...e })
        : m
          ? (0, i.jsx)(gi, { state: hP.n.Error, framed: r, plainLoading: s, onRetry: b, retrying: x })
          : (0, i.jsx)(gi, { state: g ? hP.n.Error : hP.n.Loading, framed: r, plainLoading: s, onRetry: u });
}
function gl(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: s = !0,
            screenExpected: u = !1,
            isAutomod: o = !1,
            projectId: c,
            plainLoading: d = !1,
            onRetry: f,
        } = e,
        { frame: m, state: h } = (0, hP.A)({ applicationId: t, surface: n, launch: l }),
        [g, p] = a.useState(!1),
        x = a.useCallback(async () => {
            p(!0);
            let e = !1;
            try {
                (await (0, tO.$N)(t), (e = !0));
            } catch {}
            (p(!1), e && f());
        }, [t, f]);
    if (((0, hM.A)(t, n), h === hP.n.Launched)) {
        let e = (0, i.jsx)(h_.A, { frameId: m.id, level: hN.A.WithinAppContent, className: h9.Z7, overlay: r });
        return (0, to.Q5)(n) || (0, to.UT)(m)
            ? (0, i.jsx)(gr, { frame: m, framed: s, plainLoading: d, children: e })
            : e;
    }
    return u && h === hP.n.DoesNotSupportSurface
        ? (0, i.jsx)(gi, { state: hP.n.Error, framed: s, plainLoading: d, onRetry: x, retrying: g })
        : (0, i.jsx)(gi, { state: h, framed: s, plainLoading: d, isAutomod: o, projectId: c, onRetry: f });
}
function gr(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: a, waitingOnUser: s, nativeView: u } = (0, h8.X7)(t),
        o = a || s,
        c = (0, i.jsxs)(i.Fragment, { children: [a && !s ? (0, i.jsx)(tD.Sl, {}) : null, r] });
    return (0, to.UT)(t)
        ? c
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  o
                      ? null
                      : (0, i.jsx)("div", {
                            className: h9.bX,
                            "data-conjure-preview-loading": "",
                            role: "status",
                            children: (0, i.jsx)("div", {
                                className: n && !l ? ge : h9.qs,
                                "data-conjure-preview-full-bleed": n && !l ? "" : void 0,
                                children: (0, i.jsx)(lN.y, {}),
                            }),
                        }),
                  (0, i.jsx)(h4, { frameId: t.id, framed: n, hidden: !o, instant: u, children: c }),
              ],
          });
}
function gi(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: a,
            onRetry: s,
            retrying: u = !1,
        } = e,
        o = n ? ge : h9.qs;
    switch (t) {
        case hP.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: o,
                children: (0, i.jsx)(h6, {
                    title: ec.intl.string(eo.default["9kpdo7"]),
                    body: ec.intl.string(eo.default.iIA8Nj),
                }),
            });
        case hP.n.NoApplication:
            return (0, i.jsx)(hZ, { className: h9.qs, framed: n, projectId: a });
        case hP.n.DoesNotSupportSurface:
            return (0, i.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, i.jsx)(tD.Sl, {}) : null,
                    (0, i.jsx)(h6, {
                        wide: r,
                        title: ec.intl.string(r ? eo.default.JZvIcM : eo.default["7k4GyN"]),
                        body: ec.intl.string(r ? eo.default.VXcQmF : eo.default.zdIy3R),
                    }),
                ],
            });
        case hP.n.Error:
            return (0, i.jsxs)("div", {
                className: o,
                children: [
                    (0, i.jsx)(v.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: ec.intl.string(eo.default.lTPbnG),
                    }),
                    (0, i.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: h9.tj,
                        children: ec.intl.string(eo.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: h9.pb,
                        children: (0, i.jsx)(g.$, {
                            size: "sm",
                            variant: "secondary",
                            text: ec.intl.string(eo.default["WFJ/vb"]),
                            onClick: s,
                            loading: u,
                        }),
                    }),
                ],
            });
        case hP.n.AwaitingLaunch:
        case hP.n.Loading:
            return (0, i.jsx)("div", {
                className: l ? h9.qs : o,
                "data-conjure-preview-full-bleed": n && !l ? "" : void 0,
                "data-conjure-preview-loading": "",
                role: "status",
                children: (0, i.jsx)(lN.y, {}),
            });
    }
}
var ga = n(308528),
    gs = n(334738),
    gu = n(5206),
    go = n(365971);
let gc = null,
    gd = new Map();
var gf = n(703462);
function gm(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: u()(gf.fB, hH.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, i.jsx)(tv.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function gh(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, h0.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: u()(gf.gK, hH.Gt, hH.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, i.jsxs)("div", {
                className: u()(gf.$w, hH.hv),
                children: [
                    (0, i.jsx)(tD.Sl, {}),
                    (0, i.jsx)(gu.A, { channel: t, guild: null, chatInputType: oB.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function gg(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eO.f)("ConjureDmPreview"),
        [o, d] = a.useState(null),
        f = o?.previewApplicationId === r ? o.channelId : null,
        m = (0, c.bG)(
            [rs.A, ts.default],
            () =>
                null != f
                    ? rs.A.getChannel(f)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== gc) return null;
                            let l = gd.get(`${t}:${n}`),
                                r = null != l ? rs.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(ts.default.getId(), l, r)
                      : null,
            [f, s, l, r],
        );
    ((t = m?.id ?? null),
        a.useEffect(() => {
            null != t && ga.A.preload(tt.ME, t);
        }, [t]),
        (n = (0, c.bG)([dc.A], () => dc.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, go.Xg)();
            return (
                (0, gs.yl)(t, e),
                () => {
                    (0, gs.dm)(t, e);
                }
            );
        }, [t, n]));
    let [h, g] = a.useState(null),
        p = h === r;
    return (a.useEffect(() => {
        if (null != m || p) return;
        let e = !1;
        return (
            (s
                ? (async function (e, t) {
                      let n = ts.default.getId(),
                          l = await (0, eH.CN)(e);
                      if (null == n || ts.default.getId() !== n) return l;
                      gc !== n && (gd.clear(), (gc = n));
                      let r = `${e}:${t}`;
                      (gd.delete(r), gd.set(r, l));
                      let i = gd.keys().next();
                      return (gd.size > 8 && !0 !== i.done && gd.delete(i.value), l);
                  })(l, r)
                : (0, eH.CN)(l)
            ).then(
                (t) => {
                    e || d({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || g(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, m, p, s]),
    p)
        ? (0, i.jsx)(gm, { message: ec.intl.string(eo.default["VP/O8s"]) })
        : null == m
          ? (0, i.jsx)("div", {
                className: u()(gf.fB, hH.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, i.jsx)(lN.y, {}),
            })
          : (0, i.jsx)(gh, { channel: m });
}
var gp = n(765671),
    gx = n(596977),
    gv = n(582063);
function gb(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, eH.vX)(t, n?.id ?? null);
    }
    let u = ec.intl.string(eo.default.Gl3XtE),
        o = ec.intl.string(eo.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: gv.aF,
        children: [
            (0, i.jsx)(em.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(tp.K, {
                    icon: rI.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: gv.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: ec.intl.formatToPlainString(eo.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: ec.intl.string(eo.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(em.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(tp.K, {
                    icon: n4.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
let gj = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function gy() {
    (0, d.P0)({ text: ec.intl.string(eo.default.jj3abP), variant: "critical" });
}
function gw(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = ec.intl.string(eo.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tg.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(gk, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: gv.m2,
                        children: (0, i.jsx)(em.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(tp.K, {
                                "aria-label": r,
                                icon: h.SettingsIcon,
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
                accept: gj.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (gj.includes(n.type)
                                ? n.size > ln.aI
                                    ? (0, d.P0)({ text: ec.intl.string(eo.default.T8Spiu), variant: "critical" })
                                    : (0, lc.M$)(t, n).catch(gy)
                                : (0, d.P0)({ text: ec.intl.string(eo.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function gk(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([aV.A], () => aV.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tm.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ec.intl.string(eo.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(th.rX, {
                children: [
                    (0, i.jsx)(th.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ec.intl.string(eo.default.uQpDky),
                        icon: it.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(th.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ec.intl.string(eo.default.AiAz8J),
                        icon: mL.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, lc.Og)(t).catch(gy));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(th.rX, {
                children: (0, i.jsx)(th.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ec.intl.string(eo.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, lc.Y1)(t, !a) || gy();
                    },
                }),
            }),
        ],
    });
}
function gA(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: o, height: c } = (0, gp.Ay)(),
        { captures: d, selected: f } = aH(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eQ({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eQ({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: o, height: c }, f, l),
        h = a.useRef(null);
    return (
        (0, h0.Tf)(h),
        a.useEffect(() => (0, gx.L0)(), []),
        (0, i.jsxs)("div", {
            ref: h,
            className: u()(gv.JH, hH.Gt),
            children: [
                (0, i.jsx)(aY, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: gv.dw,
                    children: (0, i.jsx)("div", {
                        className: gv.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(gt, {
                            applicationId: t,
                            surface: to.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, i.jsx)(gw, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(gb, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var gI = n(869146),
    gS = n(187645);
let gC = [],
    gN = u()(gS.t, gS.L);
function gE(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = gC } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([hp.A], () => (0, to.Mm)(e, hp.A.getAllFrames()), [e]),
            r = (0, h8.Fh)(l, t),
            i = (0, c.bG)([gI.A], () => gI.A.getWindowOpen(tt.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tU.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tU.VA)(e, u),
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
                        await tF.A.launchFrame({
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
        [hp.A],
        () =>
            (0, to.Mm)(t, hp.A.getAllFrames())
                .filter((e) => (0, tU.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t7.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(h_.A, { frameId: e, level: hN.A.Backstage, className: gN }, e)),
        }),
        document.body,
    );
}
function g_(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(h6, {
        title: ec.intl.string(eo.default.xlEjZ8),
        body: ec.intl.string(eo.default["4ByPbd"]),
        children: (0, i.jsx)(g.$, {
            size: "sm",
            variant: "primary",
            text: ec.intl.string(eo.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var gP = n(187097),
    gM = n(388664),
    gR = n(384739);
function gT(e) {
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
                        await (0, tO.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, gM.A)(await (0, gR.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(h6, {
        wide: !0,
        title: ec.intl.string(eo.default.HSmn1d),
        body: ec.intl.string(eo.default["5ptUPz"]),
        children: [
            (0, i.jsx)(g.$, {
                size: "sm",
                variant: "primary",
                text: ec.intl.string(eo.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: ec.intl.string(eo.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var gL = n(652227);
let gD = u()(gL.qs, hH.Gt);
function gO(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: s,
            previewReady: o,
            previewGate: d,
            availability: f,
            activeMode: m,
            widgetApplicationId: h,
            overlayWidgetSize: p = eY,
            projectId: x,
            renderFrameOverlay: v,
            paused: j = !1,
            onResume: y,
            plainLoading: w = !1,
        } = e,
        k = (0, c.bG)([iB.A], () => null != x && null != iB.A.getSetupStartedAt(x), [x]),
        A = (0, c.bG)([iB.A], () => null != x && iB.A.isStarting(x), [x]),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, tr.YY)(n ? t : null),
                i = null != l && (0, hS.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && lZ.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            lZ.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => lZ.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tO.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (k || A) && "frame" === m && f.modes.includes("frame")),
        S = (0, c.bG)(
            [e6.Ay, tK.A],
            () => {
                if (null == x) return !1;
                let e = tK.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : e6.Ay.getProject(x)?.preview_supported_surfaces?.includes(eX.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        C = (0, uY.ss)(x),
        N = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(gq, { plainLoading: w });
    if (d?.type === "bot_install" && !N)
        return (0, i.jsx)("div", {
            className: gD,
            children: (0, i.jsx)(g_, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (d?.type === "bot_live" && !N)
        return (0, i.jsx)("div", {
            className: gD,
            children: (0, i.jsx)(h6, {
                title: ec.intl.string(eo.default.d2sT9m),
                body: ec.intl.string(eo.default.w80StK),
                children: (0, i.jsx)(g.$, {
                    size: "sm",
                    variant: "primary",
                    text: ec.intl.string(eo.default.EhlAIs),
                    onClick: d.onOpenBotDm,
                }),
            }),
        });
    if (!o)
        return w
            ? (0, i.jsx)("div", { className: gL.qs, children: (0, i.jsx)(lN.y, {}) })
            : (0, i.jsx)(hZ, { className: gL.qs, framed: !0, loading: k, projectId: x });
    if (null == t) return null;
    if (N)
        return (0, i.jsxs)("div", {
            className: u()(gD, gL.Lk),
            role: "status",
            children: [
                (0, i.jsx)(lN.y, {}),
                (0, i.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ec.intl.string(eo.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !j) return (0, i.jsx)(gq, { plainLoading: w });
    let E = (0, e1.yf)(f, m);
    return (0, i.jsxs)(gF, {
        children: [
            (0, to.Q5)(l) && !j
                ? (0, i.jsx)(gE, {
                      applicationId: t,
                      shownFrameId: E ? (0, tU.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            E
                ? j
                    ? (0, i.jsx)(g$, { projectId: x, onResume: y })
                    : (0, i.jsx)(gt, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: v?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === C && f.modes.includes("frame"),
                          isAutomod: S,
                          projectId: x,
                          plainLoading: w,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, i.jsx)("div", {
                          className: gD,
                          children: (0, i.jsx)(h6, {
                              wide: !0,
                              title: ec.intl.string(eo.default["08U+YO"]),
                              body: ec.intl.string(eo.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, i.jsx)("div", {
                            className: gL.qs,
                            children: (0, i.jsx)(gT, { projectId: x, applicationId: h }),
                        })
                      : (0, i.jsx)(gP.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(gA, { applicationId: t, projectId: x, size: p, frameOverlay: v?.(tU.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, i.jsx)(gg, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function gq(e) {
    let { plainLoading: t } = e;
    return (0, i.jsx)("div", {
        className: t ? gL.qs : gD,
        "data-conjure-preview-full-bleed": t ? void 0 : "",
        role: "status",
        children: (0, i.jsx)(lN.y, {}),
    });
}
function gF(e) {
    let { children: t } = e,
        [n] = a.useState(() => null == hY.take());
    return (0, i.jsx)("div", { "data-conjure-entrance": !0, className: u()(gL.RG, { [gL.Lj]: n }), children: t });
}
function g$(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, hC.Pu)(t),
        (0, i.jsx)("div", {
            className: gD,
            children: (0, i.jsx)(h6, {
                wide: !0,
                title: ec.intl.string(eo.default.MMWEH2),
                body: ec.intl.string(eo.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(g.$, {
                              size: "sm",
                              variant: "primary",
                              icon: hI.PlayIcon,
                              text: ec.intl.string(eo.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var gG = n(175841),
    gU = n(156548),
    gB = n(750506),
    gz = n(867193),
    gK = n(539197),
    gW = n(977020);
function gH(e) {
    let { projectId: t } = e,
        n = (0, gK.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gK.Ie)(e);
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
    return (0, i.jsxs)("div", {
        className: gW.$Q,
        style: { left: r, top: s, width: o, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [gK.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: u()(gW.hN, gW.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: u()(gW.hN, gW.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: u()(gW.UE, { [gW.SP]: n.shown, [gW.Vq]: n.pressed, [gW.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gV = n(417760);
function gX(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([iH.A], () => null != e && iH.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, eN.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        o = (0, eL.CU)(n),
        d = "controlling" === t,
        f = ec.intl.string(d ? (o ? eo.default["VJW/5P"] : eo.default["+hD2Iz"]) : eo.default["h+i1r9"]),
        m =
            null != r
                ? (0, i.jsx)(g.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: ec.intl.string(eo.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: u()(gV.M0, gV.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(fo.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(gG.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(b.E, { variant: "body-sm/semibold", color: "none", className: gV.ID, children: f }),
                  d ? (0, i.jsx)(lE.A, { children: ec.intl.string(eo.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: gV.lC, children: m }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: gV.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: gV.sp,
                      children: [
                          (0, i.jsx)(gG.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(fo.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: gV.f4,
                              children: [
                                  (0, i.jsx)(b.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gV.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, i.jsx)(b.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gV.Rb,
                                            children: ec.intl.string(eo.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: gV.lC, children: m }) : null,
              ],
          });
}
function gY(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eL.Zv)(null != n && n === l ? t : null),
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
        c = (0, t8.Rv)(),
        d = (0, gU.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, gU.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = ns(r());
            m((t) => (nu(t, e) ? t : e));
            let t = null == h ? null : ns(h);
            (x((e) => (nu(e, t) ? e : t)), null != h && (0, gz.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, gz.C)(0));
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
            let [e] = a.useContext(gB.uY),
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
                      className: gV.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: gV.QF,
                          children: (0, i.jsx)(gX, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t7.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(lE.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? ec.intl.string(eo.default.oWcemF)
                                : "handoff" === o
                                  ? ec.intl.string(eo.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t7.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: gV.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(oI, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: gV.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(gH, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gZ = n(621884),
    gQ = n(853555),
    gJ = n(327152);
let g0 = { width: 1280, height: 720 },
    g1 = new Map(),
    g2 = !1;
function g3() {
    let e = new Map();
    for (let t of new Set([...iH.A.getActivityOrderedProjectIds(), ...(0, eL.T7)()])) {
        if (!(iH.A.isThinking(t) || (0, eL.wK)(t)) || eV.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e6.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, to.Rc)(t), (0, to.Th)(t)].find(tU.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...g1]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            g1.delete(t),
            n.unregisterLookup(),
            h1.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, gJ.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        g1.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = gS.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    g5(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (g1.set(e, l),
                    (l.unregisterLookup = (0, gQ.Ng)(e, () => (0, hx.n5)(n, t))),
                    h1.A.registerFrameTarget(t, n, hN.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of g1) g5(t.element, e, t.frameId);
}
function g5(e, t, n) {
    if (hp.A.getFrame(n)?.surface.type === o.U.OVERLAY) {
        let l = eJ(e6.Ay.getProject(t));
        (e.classList.remove(gS.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, gJ.Pn)(n, l));
        return;
    }
    let l = tG.A.isBuilderPreviewMobile();
    e.classList.toggle(gS.L, !l);
    let r = l ? hJ(tG.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, gJ.Pn)(n, r ?? g0));
}
var g4 = n(873727),
    g7 = n(47671),
    g6 = n(418842),
    g8 = n(413599);
let g9 = 0;
var pe = n(487887);
let pt = null;
var pn = n(780338),
    pl = n(782603),
    pr = n(189714);
function pi(e) {
    let { projectId: t } = e,
        n = (0, pr.iI)(t),
        l = a.useRef(null),
        r = ec.intl.string(ec.t.h850Ss);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: l,
        animation: tg.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tm.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(th.rX, {
                    children: (0, i.jsx)(th.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ec.intl.string(n ? eo.default.s9rCuH : eo.default["a+i/As"]),
                        action: () => (0, pr.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(t5.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? pn.BellSlashIcon : pl.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var pa = n(541940);
function ps(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: s,
            mainClassName: o,
            header: d,
            controlBar: f,
            solidToolbar: m,
            fullBleedApp: h,
            connectBuilder: g,
            previewPanelId: p,
            previewPanelLabelledBy: x,
            content: v,
            sidebar: b,
            showsFrame: j,
            paused: y,
        } = e,
        [w, k] = a.useState(null),
        A = (0, t$.A)(l, s),
        I = A?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([g8.A], () => (0, g4.x4)(g8.A.theme)),
            l = (0, c.bG)([g7.A], () => g7.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([sS.Ay], () => ({
                reducedMotion: sS.Ay.useReducedMotion,
                fontScale: (0, g4.U0)(),
                highContrast: sS.Ay.isHighContrastModeEnabled,
                forcedColors: sS.Ay.useForcedColors,
                underlineLinks: sS.Ay.alwaysShowLinkDecorations,
            })),
            d = eR.hH.useSetting(),
            f = (0, c.bG)([oD.A], () => oD.A.hidePersonalInformation),
            m = (0, g6.C)(),
            h = (0, c.bG)(
                [hp.A, tG.A],
                () =>
                    tG.A.isBuilderPreviewMobile() &&
                    hp.A.getFrame(t)?.applicationId === tG.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, hx.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++g9,
                    baseTheme: n,
                    customTheme: (0, g4.Lq)(),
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
                (0, hr.W)(l, "set-env", a, {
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
                let n = (0, hx.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, hx.n5)(e, t) && ((x.current = null), j());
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
    })(w, I),
        a.useEffect(() => {
            if (null != t && g) return (0, gQ.Ng)(t, () => (0, hx.n5)(w, I));
        }, [t, g, w, I]));
    let S = a.useCallback(() => (0, hx.ow)(w, I), [w, I]),
        C = a.useCallback(() => (j ? (0, hx.ow)(w, I) : w), [j, w, I]),
        N = m || h,
        E = null == f ? null : (0, i.jsx)("div", { className: pa.Fr, children: f });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: u()(pa.Mh, o),
                children: [
                    d,
                    (0, i.jsxs)("div", {
                        className: pa.dw,
                        children: [
                            m ? E : null,
                            (0, i.jsxs)("div", {
                                className: u()(pa.Ji, { [pa.g3]: N }),
                                "data-conjure-full-bleed-canvas": N ? "" : void 0,
                                children: [
                                    (0, i.jsx)("div", { className: pa.qj }),
                                    h ? null : (0, i.jsx)("div", { className: pa.p0 }),
                                    m ? null : E,
                                    (0, i.jsxs)("div", {
                                        className: pa.jN,
                                        children: [
                                            y || !g
                                                ? null
                                                : (0, i.jsx)(gY, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: C,
                                                      frameId: I,
                                                  }),
                                            (0, i.jsx)("div", {
                                                ref: k,
                                                id: p,
                                                role: null == p ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                className: pa.fm,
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
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(ho, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: S,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nz, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: S }),
                      ],
                  }),
        ],
    });
}
function pu(e) {
    var t, n, l;
    let r,
        s,
        {
            projectId: d,
            designFeedbackToggleRef: f,
            applicationId: m,
            previewApplicationId: h,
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
            previewPaused: q = !1,
            onResumePreview: F,
        } = e;
    (0, gZ.k)(w ? d : null, w ? D : null);
    let $ = g.type === o.U.MAIN || (0, to.Q5)(g);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tG.A], () => ({
            mobile: tG.A.isBuilderPreviewMobile(),
            landscape: tG.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? pe.aX.LANDSCAPE : pe.aX.PORTRAIT), (pt = e));
                else {
                    if (pt !== e) return;
                    ((l = pe.aX.UNHANDLED), (pt = null));
                }
                lZ.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? m : null);
    let G = a.useRef(null),
        [U, B] = a.useState(0);
    ((t = w ? d : null),
        a.useEffect(() => {
            if (null == t) return;
            (0, nW.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nW.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let z = (0, e1.yf)(T, L),
        K = null != m && (0, to.Q5)(g);
    ((n = K ? m : null),
        (l = K && z ? (0, tU.VA)(m, g) : null),
        (r = a.useRef(l)),
        a.useEffect(() => {
            r.current = l;
        }),
        a.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, to.Mm)(n)) e.id !== r.current && (0, ti.r)(e.id);
                };
        }, [n]),
        (s = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((s.current = ++hA), (0, eH.HV)(m));
        }, [m, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = s.current;
            return () => {
                e === hA && (0, eH.HV)(null);
            };
        }, [m, $]),
        a.useEffect(() => {
            if (null != d && w)
                return (
                    g2 ||
                        ((g2 = !0),
                        iH.A.addChangeListener(g3),
                        e6.Ay.addChangeListener(g3),
                        hp.A.addChangeListener(g3),
                        tG.A.addChangeListener(g3),
                        eV.A.addChangeListener(g3),
                        (0, eL.W3)(g3),
                        g3()),
                    (0, eN.y5)(d)
                );
        }, [d, w]),
        a.useLayoutEffect(() => {
            let e = G.current;
            if (null == e) return;
            function t() {
                null != e && B(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let W = Math.max(450, U - 320),
        H = (0, t4.P)({ maxWidth: W, minWidth: 450 }),
        V = w && (I || $);
    return (0, i.jsx)("div", {
        className: pa.cL,
        children: (0, i.jsx)("div", {
            ref: G,
            className: pa.LB,
            children: (0, i.jsx)(ps, {
                projectId: d,
                designFeedbackToggleRef: f,
                applicationId: m,
                previewApplicationId: h,
                surface: g,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: k,
                previewPanelLabelledBy: A,
                showsFrame: z,
                paused: q,
                mainClassName: null == v ? void 0 : u()(pa.ez, { [pa.zt]: I }),
                content: (0, i.jsx)(gO, {
                    applicationId: m,
                    previewApplicationId: h,
                    surface: g,
                    frameLaunchParams: p,
                    backgroundPreviewSurfaces: x,
                    previewReady: M,
                    previewGate: R,
                    availability: T,
                    activeMode: L,
                    widgetApplicationId: D,
                    overlayWidgetSize: O,
                    projectId: d,
                    paused: q,
                    onResume: F,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, i.jsx)(hk, { projectId: d, applicationId: m, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != d && V
                        ? (0, i.jsx)("div", {
                              className: I ? u()(pa.v7, { [pa.z4]: H, [pa.iu]: H && null != b }) : pa.LL,
                              children: (0, i.jsx)(t3.A, {
                                  sidebarType: t3.X.CallChatSidebar,
                                  maxWidth: W,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: pa.cO,
                                      children: E
                                          ? (0, i.jsx)(m9, { projectId: d, onClose: _ ?? (() => {}) }, d)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(hg.Ay, { projectId: d }),
                                                    (0, i.jsx)(po, { projectId: d, onClose: S }),
                                                    (0, i.jsx)("div", {
                                                        className: pa.cb,
                                                        children: (0, i.jsx)(
                                                            fD,
                                                            {
                                                                projectId: d,
                                                                restoreState: P,
                                                                onRestoreVersion: C,
                                                                onImportProject: N,
                                                                escapeScopeRef: G,
                                                                visible: I,
                                                            },
                                                            d,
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
function po(e) {
    let { projectId: t, onClose: n } = e,
        l = ec.intl.string(eo.default.vLoFRs),
        r = ec.intl.string(eo.default.JD6Oit);
    return (0, i.jsx)(t5.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(fq, { projectId: t }),
                (0, i.jsx)(pi, { projectId: t }),
                (0, i.jsx)(t5.Ay.Icon, { icon: t2.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(t5.Ay.Title, { children: l }),
    });
}
var pc = n(609731),
    pd = n(788120),
    pf = n(473935),
    pm = n(785389),
    ph = n(421682),
    pg = n(860402);
let pp = new Set();
var px = n(530165),
    pv = n(127139),
    pb = n(167483),
    pj = n(256616),
    py = n(719588),
    pw = n(273569);
function pk(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function pA(e) {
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
            canPinToRail: h = !1,
            pinnedToRail: g = !1,
            onPinToRail: p,
            onUnpinFromRail: x,
            onCloseMenu: v,
        } = e,
        b = (0, py.A)(t, n),
        j = (0, uV.CU)(t),
        y = (0, uV.nO)(t),
        w = (0, px.UC)(t),
        { pending: k, connect: A } = (function (e, t) {
            let [n, l] = a.useState(pp),
                r = a.useRef(pp),
                i = a.useCallback((e) => {
                    ((r.current = (0, pm.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, pm.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, pg.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, ph.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, pm.rq)(l.error)
                                              ? ec.intl.string(eo.default["jCQ/1B"])
                                              : ec.intl.string(eo.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, pk),
        I = (0, c.bG)([iW.A], () => iW.A.getDeclaredConnections(t), [t]),
        S = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: ec.intl.string(eo.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: ec.intl.formatToPlainString(eo.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: ec.intl.formatToPlainString(eo.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, pm.Xl)(I), [I]), connectPending: k }),
        C = a.useMemo(() => new Map(I.map((e) => [e.type, e])), [I]);
    return (0, i.jsxs)(tm.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ec.intl.string(ec.t.ogxXGq),
        onClose: v,
        onSelect: v,
        children: [
            h && (null != p || null != x)
                ? (0, i.jsx)(th.rX, {
                      children:
                          g && null != x
                              ? (0, i.jsx)(th.Dr, {
                                    id: "unpin-from-rail",
                                    label: ec.intl.string(eo.default.fQk4Zq),
                                    icon: pc.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: pc.PinUprightSlashIcon },
                                    action: x,
                                })
                              : g || null == p
                                ? null
                                : (0, i.jsx)(th.Dr, {
                                      id: "pin-to-rail",
                                      label: ec.intl.string(eo.default.ACVCM1),
                                      icon: pd.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: pd.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != m
                ? (0, i.jsx)(th.rX, {
                      children: (0, i.jsx)(th.Dr, { id: "remix", label: ec.intl.string(eo.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(th.rX, {
                children: [
                    r
                        ? (0, i.jsx)(th.Dr, {
                              id: "move",
                              label: ec.intl.string(eo.default.J9OF2X),
                              action: () => (0, pw.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(th.Dr, { id: "export", label: ec.intl.string(eo.default.WsEEP7), action: s }),
                    (0, i.jsx)(th.Dr, { id: "history", label: ec.intl.string(eo.default["3hIVou"]), action: u }),
                ],
            }),
            dS.p5 || null != d
                ? (0, i.jsxs)(th.rX, {
                      children: [
                          dS.p5
                              ? (0, i.jsx)(th.Dr, {
                                    id: "copy-project-id",
                                    label: ec.intl.string(eo.default["nm/zuU"]),
                                    icon: pf.IdIcon,
                                    leadingAccessory: { type: "icon", icon: pf.IdIcon },
                                    action: () => (0, pv.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(th.sL, {
                                    id: "debug",
                                    label: ec.intl.string(eo.default.Mt5k9d),
                                    leftIcon: dI.BugIcon,
                                    leadingAccessory: { type: "icon", icon: dI.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || S.length > 0
                ? (0, i.jsxs)(th.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(th.Dr, {
                                    id: "connect-tool",
                                    label: ec.intl.string(eo.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          S.map((e) =>
                              (0, i.jsx)(
                                  th.Dr,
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
                ? (0, i.jsxs)(th.rX, {
                      children: [
                          j
                              ? (0, i.jsx)(th.Dr, {
                                    id: "unpublish",
                                    label: ec.intl.string(eo.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e6.Ay.getProject(t);
                                        null != e && (0, pj.A)({ project: e });
                                    },
                                })
                              : null,
                          y
                              ? (0, i.jsx)(th.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: ec.intl.string(eo.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e6.Ay.getProject(t);
                                        null != e && (0, pj.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(th.Dr, {
                              id: "delete",
                              label: ec.intl.string(ec.t.oyYWHE),
                              color: "danger",
                              action: b,
                          }),
                      ],
                  })
                : null,
            null != w
                ? (0, i.jsx)(th.rX, {
                      children: (0, i.jsx)(th.Dr, {
                          id: "unpublish-from-server",
                          label: ec.intl.string(eo.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e6.Ay.getProject(t);
                              null != e && (0, pb.A)({ project: e, target: w, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function pI(e) {
    let t = a.useRef(null),
        n = ec.intl.string(ec.t["UKOtz+"]);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tg.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(pA, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(w.A.Icon, {
                ref: t,
                icon: sH.MoreHorizontalIcon,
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
var pS = n(31300),
    pC = n(646270),
    pN = n(831453),
    pE = n(358618),
    p_ = n(80291),
    pP = n(152916),
    pM = n(533835),
    pR = n(65051),
    pT = n(51906),
    pL = n(851767),
    pD = n(555755),
    pO = n(150981),
    pq = n(113494),
    pF = n(86147),
    p$ = n(729475),
    pG = n(12470),
    pU = n(811893),
    pB = n(387758),
    pz = n(715482),
    pK = n(429582),
    pW = n(475815);
function pH(e) {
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
            let n = (0, gU.cR)(e?.id ?? null),
                l = (0, eL.Zv)(t),
                r = (0, c.bG)(
                    [gI.A, hp.A],
                    () => null != e && gI.A.getWindowOpen(tt.MLl.ACTIVITY_POPOUT) && hp.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tU.x1)(e) || r || l) return null;
            let i = (0, gU.fl)(e.id);
            return null != i && (0, pW.Ub)(i) ? { active: n, toggle: () => (0, gU.U8)(e.id) } : null;
        })(s, t),
        m = n ? hI.PlayIcon : pq.PauseIcon,
        h = f?.active === !0 ? pF.FullscreenExitIcon : p$.FullscreenEnterIcon,
        g = o ? pG.WindowReturnIcon : pU.WindowLaunchIcon,
        p = ec.intl.string(eo.default.WjdaFw),
        x = (0, gQ.UJ)(t),
        v = null != x ? (0, pK.FO)(x) : null;
    return (0, i.jsx)(tm.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ec.intl.string(ec.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(th.rX, {
            children: [
                (0, i.jsx)(th.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ec.intl.string(n ? eo.default.ZKd2Cw : eo.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(th.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ec.intl.string(f.active ? ec.t.Z7MyNB : ec.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(th.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: ec.intl.string(o ? ec.t["NKV/MO"] : ec.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(th.Dr, {
                          id: "open-devtools",
                          icon: pB.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: pB.AngleBracketsIcon },
                          label: ec.intl.string(eo.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function pV(e) {
    let t = a.useRef(null),
        n = ec.intl.string(ec.t["UKOtz+"]);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tg.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(pH, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: a } = l,
                { isShown: s } = r;
            return (0, i.jsx)(t5.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? n5.ChevronSmallDownIcon : pz.ChevronLargeDownIcon,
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
var pX = n(705609);
function pY(e) {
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
function pZ(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(t5.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function pQ(e) {
    var t;
    let n,
        l,
        r,
        s,
        h,
        p,
        x,
        v,
        b,
        y,
        w,
        k,
        A,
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
            onTogglePopout: q,
            poppedOut: F,
            agentDrivingPreview: $,
            previewControlsBlocked: G,
            blockedPreviewControlLabel: U,
            previewPanelId: B,
            editToggle: z,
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
            rotatePreviewLabel: ei,
            handleRotatePreview: ea,
        } = _,
        es = "frame" === P,
        eu = (0, j.A)(Y?.id),
        { pending: ed, refresh: ef } = (0, p_.A)(L),
        eh = er(E.id) && !D,
        eg =
            ((n = (0, pM.A)(E)),
            (l = (0, uU.fL)(E)),
            (r = E?.application_id ?? null),
            (s = E?.id ?? null),
            (p = null != (h = M?.mode === "frame" && M.surface === o.U.APP_CHANNEL ? M : null)),
            (x = h?.view?.id ?? null),
            (v = h?.appChannel ?? null),
            (b = (0, c.bG)(
                [rs.A, e7.A, eb.default, ru.A, tK.A],
                () => {
                    if (!n || !p || null == l || null == r || null == s) return null;
                    let e = tK.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(rs.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === tt.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    e7.A.can(tt.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != x) {
                        let n = e.filter((e) => e.view === x),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, ra.m1)(e, eb.default, ru.A) === (0, pR.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != v) {
                        let e = (0, pR.A)(v);
                        return t.find((t) => (0, ra.m1)(t, eb.default, ru.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, p, l, r, s, x, v],
            )),
            (y = M?.mode === "widget"),
            a.useMemo(
                () =>
                    n
                        ? y
                            ? { type: "profile" }
                            : null != l && null != b
                              ? { type: "app_channel", guildId: l, channelId: b }
                              : null
                        : null,
                [n, y, l, b],
            )),
        ep =
            ((t = M?.mode === "widget"),
            (w = (0, pM.A)(E)),
            (k = (0, c.bG)([ts.default], () => ts.default.getId())),
            (A = t && ("guild" === E.install_scope || E.owner_user_id === k)),
            (I = w && E.supported_surfaces?.includes(eX.q7.PROFILE_WIDGET) === !0),
            (S = (0, c.bG)(
                [e6.Ay, tq.A],
                () =>
                    "user" === E.install_scope &&
                    (e6.Ay.getIntegrationStatus(E.id) ?? tq.A.getIntegrationStatus(E.id))
                        ?.owner_authorization_revoked === !0,
                [E.id, E.install_scope],
            )),
            (C = A && I && !S),
            a.useEffect(() => {
                C && (0, pT.yO)((0, sg.eO)(k));
            }, [C, k]),
            (N = (0, c.bG)(
                [pL.A],
                () => {
                    if (!C) return !1;
                    let e = pL.A.getUserProfile(k);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, uh.E)(e, E.application_id));
                },
                [C, k, E.application_id],
            )),
            t ? (A && !C ? "publish_first" : w && null != N ? (N ? "add" : "open") : null) : null),
        ex = a.useCallback(
            () =>
                (0, eD.D5)({
                    type: "profile_widget",
                    guildId: "guild" === E.install_scope ? (E.guild_id ?? void 0) : void 0,
                    applicationId: E.application_id,
                }),
            [E.application_id, E.guild_id, E.install_scope],
        ),
        ev = (0, pD.A)(E, ex, { showToast: d.P0, turnOnServerWidget: pO.A }),
        ej = es ? (0, pP.A)(Y) : null,
        ey = (0, c.bG)([tV.A], () => tV.A.isPinned(E.id), [E.id]),
        ew = es && (0, tY._)(E, !0),
        ek = ec.intl.string(eo.default.B6hJQC),
        eA = null;
    if ("publish_first" === ep) {
        let e = ec.intl.string(eo.default.kDnsfQ);
        eA = (0, i.jsx)(em.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, i.jsx)(g.$, {
                variant: "primary",
                size: "sm",
                text: ek,
                "aria-label": `${ek}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ep
            ? (eA = (0, i.jsx)(g.$, {
                  variant: "primary",
                  size: "sm",
                  text: ek,
                  loading: ev.adding,
                  disabled: ev.disabled,
                  onClick: ev.add,
              }))
            : "open" === ep
              ? (eA = (0, i.jsx)(g.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ec.intl.string(eo.default["+W6q0F"]),
                    onClick: ex,
                }))
              : eg?.type === "app_channel"
                ? (eA = (0, i.jsx)(g.$, {
                      variant: "secondary",
                      size: "sm",
                      text: ec.intl.string(eo.default.BNaTA3),
                      onClick: () => (0, eD.D5)(eg),
                  }))
                : ew &&
                  (ey
                      ? W ||
                        (eA = (0, i.jsx)(g.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ec.intl.string(eo.default.g9lhyb),
                            onClick: () => (0, tZ.gD)(E.id),
                        }))
                      : (eA = (0, i.jsx)(g.$, {
                            variant: "primary",
                            size: "sm",
                            icon: pd.PinUprightIcon,
                            text: ec.intl.string(eo.default.srLfk0),
                            onClick: () => (0, tZ.x9)(E.id, E.name),
                        })));
    let eI = null;
    "widget" === P
        ? null != L &&
          (eI = (0, i.jsx)(pZ, {
              icon: f.RefreshIcon,
              label: ec.intl.string(eo.default["/nOi5n"]),
              disabled: ed,
              onClick: ef,
          }))
        : (0, tU.x1)(Z) &&
          (eI = (0, i.jsx)(pZ, {
              icon: f.RefreshIcon,
              label: ec.intl.string(eo.default.FZIHQN),
              disabled: Q,
              onClick: J,
          }));
    let eS = U(et),
        eC = U(ei),
        eN =
            null != z || null != eI || es || eu
                ? (0, i.jsxs)("div", {
                      className: K ? pX.RL : pX.Io,
                      children: [
                          z,
                          es
                              ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(pZ, {
                                            icon: ee ? pS.ScreenIcon : pC.MobilePhoneIcon,
                                            label: eS,
                                            disabled: G,
                                            onClick: en,
                                        }),
                                        ee
                                            ? (0, i.jsx)(t5.Ay.Icon, {
                                                  icon: pN.RotateIcon,
                                                  tooltip: eC,
                                                  "aria-label": eC,
                                                  role: "switch",
                                                  "aria-checked": el,
                                                  selected: el,
                                                  disabled: G,
                                                  onClick: ea,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eI,
                          null != ej
                              ? (0, i.jsx)(pZ, {
                                    icon: ej.muted ? pE.VoiceXIcon : tb.VoiceNormalIcon,
                                    label: ej.label,
                                    onClick: ej.toggle,
                                })
                              : null,
                          eu
                              ? (0, i.jsx)(pZ, {
                                    icon: m.DoorExitIcon,
                                    label: ec.intl.string(eo.default["/TlGcK"]),
                                    onClick: R,
                                })
                              : null,
                          es
                              ? (0, i.jsx)(pV, {
                                    projectId: E.id,
                                    previewPaused: D,
                                    pauseDisabled: !D && $,
                                    onTogglePreviewPaused: O,
                                    drawing: eh,
                                    fullscreenFrame: D ? null : Y,
                                    onTogglePopout: q,
                                    poppedOut: F,
                                    smallChevron: K,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": H ? "" : void 0,
        className: u()(pX.M0, { [pX.fR]: K, [t0.CI]: H }),
        onFocus: K ? pY : void 0,
        children: [
            (0, i.jsx)(tT, {
                targets: V,
                activeTarget: M,
                projectName: E.name,
                onSelect: X,
                onAdd: T,
                panelId: B,
                solid: K,
            }),
            (0, i.jsxs)("div", { className: pX.o1, children: [K ? null : eA, eN, K ? eA : null] }),
        ],
    });
}
function pJ(e) {
    let {
            projectId: t,
            pinned: n,
            onPin: l,
            onUnpin: r,
            onEdit: s,
            onOpenSettings: u,
            onTogglePopout: o,
            poppedOut: c,
            onCloseApp: d,
        } = e,
        f = a.useRef(null),
        g = ec.intl.string(ec.t["UKOtz+"]),
        p = c ? pG.WindowReturnIcon : pU.WindowLaunchIcon;
    return (0, i.jsx)(tg.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: tg.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: a } = e;
            return (0, i.jsxs)(tm.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": ec.intl.string(ec.t.ogxXGq),
                onClose: a,
                onSelect: a,
                children: [
                    null != o || null != d
                        ? (0, i.jsxs)(th.rX, {
                              children: [
                                  null != o
                                      ? (0, i.jsx)(th.Dr, {
                                            id: "toggle-popout",
                                            label: ec.intl.string(c ? ec.t["NKV/MO"] : ec.t["3Zypbv"]),
                                            icon: p,
                                            leadingAccessory: { type: "icon", icon: p },
                                            action: o,
                                        })
                                      : null,
                                  null != d
                                      ? (0, i.jsx)(th.Dr, {
                                            id: "close-app",
                                            label: ec.intl.string(eo.default["/TlGcK"]),
                                            icon: m.DoorExitIcon,
                                            leadingAccessory: { type: "icon", icon: m.DoorExitIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != s || null != u
                        ? (0, i.jsxs)(th.rX, {
                              children: [
                                  null != s
                                      ? (0, i.jsx)(th.Dr, {
                                            id: "edit-app",
                                            label: ec.intl.string(eo.default.jMMrDM),
                                            icon: u2.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: u2.MagicWandIcon },
                                            action: s,
                                        })
                                      : null,
                                  null != u
                                      ? (0, i.jsx)(th.Dr, {
                                            id: "settings",
                                            label: ec.intl.string(eo.default.FzfmQ8),
                                            icon: h.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: h.SettingsIcon },
                                            action: u,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, i.jsx)(th.rX, {
                        children: n
                            ? (0, i.jsx)(th.Dr, {
                                  id: "unpin",
                                  label: ec.intl.string(eo.default.fQk4Zq),
                                  icon: pc.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: pc.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, i.jsx)(th.Dr, {
                                  id: "pin",
                                  label: ec.intl.string(eo.default.ACVCM1),
                                  icon: pd.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: pd.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, i.jsx)(w.A.Icon, {
                ref: f,
                icon: sH.MoreHorizontalIcon,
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
var p0 = n(962998),
    p1 = n(278416),
    p2 = n(456106),
    p3 = n(995273),
    p5 = n(580342),
    p4 = n(134431),
    p7 = n(435558),
    p6 = n(29790),
    p8 = n(782909),
    p9 = n(47031),
    xe = n(118512),
    xt = n(78921),
    xn = n(98329);
let xl = {
        ...xt.P,
        name: p1.TagIcon,
        description: fj.CircleInformationIcon,
        icon: ob.ImageIcon,
        cover: p2.ImageTextIcon,
        permission: ue.ShieldIcon,
    },
    xr = [
        { group: "added", label: () => ec.intl.string(eo.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => ec.intl.string(eo.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => ec.intl.string(eo.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => ec.intl.string(eo.default.TK2mQq), color: "text-feedback-warning" },
    ];
function xi(e) {
    let { change: t } = e,
        n = xl[t.icon];
    if ("cant_add" === t.group)
        return (0, i.jsxs)("li", {
            className: xn.ml,
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xn.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: xn.xZ,
                    children: (0, i.jsx)(b.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, i.jsx)("div", {
                          className: xn.qn,
                          children: (0, i.jsx)(b.E, {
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
        className: xn.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xn.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: l ? xn.Ep : xn.xZ,
                children: (0, i.jsx)(b.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, i.jsx)("div", {
                      className: xn.qn,
                      children: (0, i.jsx)(b.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function xa(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, e9.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: f,
            pendingBotPermissions: m,
            viewPlacement: h,
            appChannelsLimitCaption: p,
            removedAppChannelIds: x,
        } = (0, p4._k)(l),
        j = (function (e, t, n, l) {
            let r = (0, c.bG)(
                    [e6.Ay, e4.A, rV.A, e7.A, eb.default, ru.A],
                    () =>
                        (function (e) {
                            let t = e6.Ay.getProject(e);
                            if (t?.install_scope !== "guild" || null == t.guild_id) return null;
                            let n = e4.A.getGuild(t.guild_id);
                            return null != n && (0, e6.PV)(t) && e7.A.can(tt.xBc.MANAGE_CHANNELS, n)
                                ? (0, tB.xI)(n.id, t.application_id)
                                      .filter(
                                          (e) =>
                                              !e.isObfuscated() &&
                                              e7.A.can(tt.xBc.VIEW_CHANNEL, e) &&
                                              e7.A.can(tt.xBc.MANAGE_CHANNELS, e),
                                      )
                                      .map((e) => ({ id: e.id, name: (0, ra.m1)(e, eb.default, ru.A) }))
                                : null;
                        })(e),
                    [e],
                    p7.isEqual,
                ),
                [i, s] = a.useState({}),
                u = t?.views,
                o =
                    null == n
                        ? null
                        : new Set(
                              n.app_channels.map((e) => {
                                  let { name: t } = e;
                                  return (0, pR.A)(t);
                              }),
                          ),
                d =
                    u?.mounts.appChannels.filter((e) => {
                        let { id: t, name: n } = e;
                        return (
                            !l.includes(t) &&
                            (null != o ? o.has((0, pR.A)(n)) : u.placed || u.renamableAppChannelIds?.includes(t))
                        );
                    }) ?? [],
                f =
                    r?.filter((e) => {
                        let { id: t } = e;
                        return u?.renamableAppChannelIds?.includes(t) && d.some((e) => e.id === t);
                    }) ?? [],
                m =
                    null == r || null == u || 0 === u.views.length
                        ? []
                        : (t?.newAppChannels ?? []).filter((e) => null == o || o.has(e));
            function h(e, t) {
                let n = i[e] ?? t,
                    l = (0, pR.A)(n.trim());
                return { key: e, value: n, slug: l, changed: n !== t && l !== t };
            }
            let g = f.map((e) => {
                    let { id: t, name: n } = e;
                    return { id: t, ...h(t, n) };
                }),
                p = m.map((e) => ({ proposedName: e, ...h(`added:${e}`, e) })),
                x = [...g, ...p],
                v = d
                    .filter((e) => {
                        let { id: t } = e;
                        return !g.some((e) => e.id === t);
                    })
                    .map((e) => {
                        let { name: t } = e;
                        return (0, pR.A)(t);
                    }),
                b = new Map();
            for (let e of x) {
                if (!e.changed) continue;
                let t = new Set(v);
                for (let n of x) n.key !== e.key && t.add(n.slug);
                let n = (0, p8.xj)((0, p6.sr)(e.value.trim(), t));
                null != n && b.set(e.key, n);
            }
            function j(e) {
                let { key: t, value: n } = e;
                return { value: n, error: b.get(t) ?? null, onChange: (e) => s((n) => ({ ...n, [t]: e })) };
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
        })(l, s?.status ?? null, h, x),
        y = o.length > 0 || f,
        w = j.changed || o.length > 0 || u.some((e) => "cant_add" !== e.group),
        k = w || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        A = a.useId(),
        I = `${A}-summary`,
        S = a.useRef(null);
    ((0, p5.A)(l),
        a.useEffect(() => {
            S.current?.focus({ preventScroll: !0 });
        }, []));
    let C = s?.status?.publishedAt,
        N = null == C ? 0 / 0 : Date.parse(C);
    return (0, i.jsxs)("div", {
        ref: S,
        className: xn.SW,
        role: "dialog",
        "aria-labelledby": A,
        tabIndex: -1,
        children: [
            (0, i.jsxs)("div", {
                className: xn.Qs,
                children: [
                    (0, i.jsxs)("div", {
                        className: xn.wx,
                        children: [
                            (0, i.jsx)(v.D, {
                                id: A,
                                variant: "heading-md/semibold",
                                children: ec.intl.string(eo.default.XhR1Pu),
                            }),
                            (0, i.jsx)(b.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: ec.intl.string(w ? eo.default.VkrhaO : eo.default.zujdWF),
                            }),
                        ],
                    }),
                    y || u.length > 0
                        ? (0, i.jsxs)("div", {
                              className: xn.TN,
                              children: [
                                  y
                                      ? (0, i.jsxs)("section", {
                                            className: xn.Os,
                                            "aria-labelledby": I,
                                            children: [
                                                (0, i.jsx)(b.E, {
                                                    id: I,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: ec.intl.string(eo.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, i.jsx)("ul", {
                                                          className: xn.QW,
                                                          children: o.map((e, t) =>
                                                              (0, i.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: xn.lW,
                                                                      children: [
                                                                          (0, i.jsx)("span", {
                                                                              className: xn.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, i.jsx)("div", {
                                                                              className: xn.g5,
                                                                              children: (0, i.jsx)(b.E, {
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
                                                          className: xn.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, i.jsx)(b.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: ec.intl.string(eo.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  xr.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let a = `${A}-${t}`;
                                      return (0, i.jsxs)(
                                          "section",
                                          {
                                              className: xn.Os,
                                              "aria-labelledby": a,
                                              children: [
                                                  (0, i.jsx)(b.E, {
                                                      id: a,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, i.jsx)("ul", {
                                                      className: xn.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? j.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, i.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: xn.nM,
                                                                        children: (0, i.jsx)(p9.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, i.jsx)(xi, { change: e }, e.key);
                                                      }),
                                                  }),
                                                  "cant_add" === t && null != p
                                                      ? (0, i.jsx)(b.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-feedback-warning",
                                                            children: p,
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
                    j.existing.length > 0
                        ? (0, i.jsxs)("section", {
                              className: xn.Os,
                              "aria-labelledby": `${A}-channels`,
                              children: [
                                  (0, i.jsx)(b.E, {
                                      id: `${A}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: ec.intl.string(eo.default.PG89Fd),
                                  }),
                                  (0, i.jsx)("ul", {
                                      className: xn.Ge,
                                      children: j.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, i.jsxs)(
                                              "li",
                                              {
                                                  className: xn.nM,
                                                  children: [
                                                      (0, i.jsx)(p9.A, { ...n }),
                                                      j.renames?.some((e) => e.id === t)
                                                          ? (0, i.jsx)(b.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-subtle",
                                                                children: ec.intl.string(eo.default.A7KWfD),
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
            (0, i.jsxs)("div", {
                className: xn.qr,
                children: [
                    (0, i.jsx)("div", {
                        className: xn.Ub,
                        children: Number.isNaN(N)
                            ? null
                            : (0, i.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: ec.intl.formatToPlainString(eo.default.NuKw7I, { time: (0, p3.jb)(N) }),
                              }),
                    }),
                    (0, i.jsx)(g.$, {
                        variant: k ? "primary" : "secondary",
                        text: ec.intl.string(eo.default["120EFN"]),
                        disabled: null == s || s.disabled || j.blocked,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: i, entryPoint: a } = e,
                                        { viewPlacement: s, renames: u } = n;
                                    (0, xe.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tO.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, d.P0)({
                                                    text: ec.intl.string(eo.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, e9.FZ)(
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
                                        (0, xe.zv)(r, !1);
                                    }
                                })(t, m, j, x));
                        },
                    }),
                ],
            }),
        ],
    });
}
function xs(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, xe.d8)(t),
        s = a.useCallback(() => {
            ((0, xe.GC)(), n.current?.focus());
        }, [n]);
    return (0, i.jsx)(tg.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, t6.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, xe.GC)();
        },
        renderPopout: () => (null == r ? null : (0, i.jsx)(xa, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var xu = n(323140);
function xo() {
    return (0, i.jsx)(lN.y, { type: lN.t.SPINNING_CIRCLE_SIMPLE, className: xu.Hv, itemClassName: xu.C5 });
}
function xc(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: o, text: c, hint: d } = n,
        f = (0, uP.A)(t.id, r, l),
        m = (function (e, t) {
            let { changes: n, listed: l } = (0, p4._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, o),
        h = (0, xe.sB)(t.id),
        p = (0, xe.ZJ)(t.id),
        x = (0, px.UC)(t.id),
        v = a.useRef(null),
        b = h || "publishing" === s,
        j = d ?? ("up_to_date" === s ? ec.intl.string(eo.default.fkonYz) : null),
        y = null != r && !("guild" !== t.install_scope && "secondary" === m && !b && !p),
        [w] = a.useState(y);
    return y
        ? (0, i.jsx)("div", {
              "data-conjure-entrance": !0,
              className: u()(xu.As, { [t0.CI]: !w }),
              onMouseDown:
                  r.disabled || b
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, p0.dx)(t.id);
                        },
              onContextMenu:
                  null == x
                      ? void 0
                      : (e) => {
                            (0, dV.jA)(e, () =>
                                (0, i.jsx)(tm.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": ec.intl.string(ec.t.ogxXGq),
                                    onClose: dV.Z_,
                                    onSelect: dV.Z_,
                                    children: (0, i.jsx)(th.Dr, {
                                        id: "unpublish-from-server",
                                        label: ec.intl.string(eo.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, pb.A)({ project: t, target: x, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, i.jsx)(xs, {
                  projectId: t.id,
                  buttonRef: v,
                  children: (e) =>
                      (0, i.jsx)(em.m, {
                          text: e ? null : j,
                          targetElementRef: v,
                          children: (0, i.jsx)(g.$, {
                              buttonRef: v,
                              size: "sm",
                              variant: b ? "primary" : m,
                              icon: b ? xo : void 0,
                              text:
                                  h && "publishing" !== s
                                      ? ec.intl.string(eo.default.Rhx0rn)
                                      : "secondary" === o
                                        ? ec.intl.string(eo.default["120EFN"])
                                        : c,
                              "aria-expanded": !!e || void 0,
                              "aria-busy": !!b || void 0,
                              "aria-disabled": !!b || void 0,
                              onClick: b ? void 0 : () => f("header"),
                          }),
                      }),
              }),
          })
        : null;
}
var xd = n(631417);
function xf(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = ec.intl.string(eo.default.FzfmQ8);
    return (0, i.jsx)(w.A, {
        hideSearch: !0,
        toolbar: n,
        className: xd.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: xd.QF,
            children: [
                null == r
                    ? (0, i.jsx)(u2.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nx.A.colors.ICON_STRONG,
                          className: xd.Kk,
                      })
                    : null,
                null != l
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(w.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, i.jsx)(w.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r
                    ? null != a
                        ? (0, i.jsx)(em.m, {
                              asContainer: !0,
                              text: u,
                              position: "bottom",
                              children: (0, i.jsx)(eh.D, {
                                  className: xd.FF,
                                  onClick: a,
                                  "aria-label": u,
                                  children: (0, i.jsx)(rn.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, i.jsx)(rn.A, { project: r, size: "title", className: xd.VJ })
                    : null,
                (0, i.jsx)(w.A.Title, { className: xd.Qw, wrapperClassName: xd.DD, children: t }),
                s
                    ? (0, i.jsxs)(b.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: xd.qY,
                          children: [
                              (0, i.jsx)(rw.PencilIcon, {
                                  size: "xxs",
                                  color: nx.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              ec.intl.string(eo.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
function xm(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: s, onBack: A, guildId: I, mode: S = "editor" } = e,
        C = "pinned" === S,
        [N, E] = a.useState(!1),
        M = C && !N,
        T = a.useContext(ez.A),
        [L] = a.useState(() => (null != T ? eW.A.getProjectView(T) : null)),
        [D, O] = a.useState(!C && (L?.chatOpen ?? !0)),
        [q, F] = a.useState(!C && (L?.debugOpen ?? !1));
    a.useEffect(() => {
        null != T && (0, eK.g7)(T, { chatOpen: D, debugOpen: q });
    }, [T, D, q]);
    let $ = a.useCallback(
            (e) => {
                null != T && (0, eK.g7)(T, { previewSelection: e });
            },
            [T],
        ),
        G = eT(),
        U = (0, eO.f)("ConjureSelectedProjectScreen"),
        B = a.useCallback(() => O(!0), []),
        z = a.useCallback(() => {
            (F(!1), O(!0));
        }, []),
        { restoreState: K, handleRestoreVersion: W } = (function (e, t) {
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
                                (0, eU.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: ec.intl.formatToPlainString(eo.default.Z4n6LX, {
                                                            title: (0, eG.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eB.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: ec.intl.string(eo.default["PSdo+w"]),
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
        })(r, z),
        Z = r?.id ?? null,
        {
            integrationStatus: Q,
            isPreviewApplicationLoading: en,
            checkingIntegration: el,
            previewReady: ef,
            hasFrame: em,
        } = (function (e) {
            let [t, n] = a.useState(null),
                l = e?.id ?? null,
                r = a.useRef(l),
                i = a.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [e6.Ay, tq.A],
                    () => (null == l ? null : (e6.Ay.getIntegrationStatus(l) ?? tq.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, tr.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, e1.Qg)({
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
                            await (0, tr.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tO.CG)(l)?.catch(() => (0, tO.U1)(l, e.signal)) ?? (0, tO.U1)(l, e.signal));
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
        })(r),
        eh = (0, c.bG)([tK.A], () => (null == Z ? null : tK.A.getPublishStatus(Z)), [Z]),
        eg = (0, c.bG)([tz.A], () => (null == Z ? null : tz.A.getPublishStatus(Z)), [Z]),
        ep = (0, tW.YF)(eh, eg, r, Q),
        { showControls: ex, onPreviewShown: ev } = (0, tD.Sr)(r, Q, ep),
        eb = eh?.previewAppChannels ?? Q?.preview_app_channels ?? eg?.previewAppChannels,
        ej = ep?.views?.views,
        ey = ep?.publishState ?? null,
        ew = eh?.publishState ?? eg?.publishState ?? null,
        ek = (0, c.bG)(
            [eN.Ay],
            () => {
                if (null == Z) return !1;
                let e = eN.Ay.getConnState(Z);
                return "failed" === e || "closed" === e;
            },
            [Z],
        ),
        eA = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, c.cf)(
                [tK.A],
                () => {
                    let t = null == e ? null : tK.A.getPublishStatus(e);
                    return {
                        externalApp: t?.externalApp ?? null,
                        externalAppDisabled: t?.externalAppDisabled === !0,
                        externalAppTitle: t?.externalAppTitle ?? null,
                        externalAppBody: t?.externalAppBody ?? null,
                    };
                },
                [e],
            );
            return a.useMemo(
                () =>
                    null == t
                        ? null
                        : {
                              title: l ?? ec.intl.string(eo.default.sU2td9),
                              body: r ?? ec.intl.format(eo.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(Z),
        eS = (0, eE.A)(Z),
        {
            availability: eC,
            activeMode: e_,
            setMode: eP,
            frameSurface: eR,
            frameSurfaceOptions: eY,
            setFrameSurface: eZ,
            appChannel: eQ,
            setAppChannel: e2,
            view: e3,
            setView: e5,
            frameLaunchParams: tf,
            widgetApplicationId: tm,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: i,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: d = !1,
                    supportsOverlay: f = !1,
                    previewAppChannels: m = tc,
                    previewViews: h = td,
                    initialSelection: g,
                    onSelectionChange: p,
                } = e,
                [x, v] = a.useState(g?.mode ?? null),
                [b, j] = a.useState(g?.frameSurface ?? null),
                [y, w] = a.useState(g?.appChannel ?? null),
                [k, A] = a.useState(g?.view ?? null),
                [I, S] = a.useState(t);
            I !== t && (S(t), null != I && (v(null), j(null), w(null), A(null)));
            let C = a.useRef(p);
            (a.useLayoutEffect(() => {
                C.current = p;
            }),
                a.useEffect(() => {
                    C.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, c.bG)([ts.default], () => ts.default.getId()),
                { applicationWidgetConfig: _ } = (0, tl.A)(E, N ?? void 0),
                P = _?.surfaces,
                M = (0, e1.yZ)({
                    widgetTop: P?.[tn.m.WIDGET_TOP] != null,
                    widgetBottom: P?.[tn.m.WIDGET_BOTTOM] != null,
                    miniProfile: P?.[tn.m.MINI_PROFILE] != null,
                }),
                R = null != N && (d ? M.hasMainCard : M.hasAny),
                { data: T } = (0, tr.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: O } = (0, tr.YY)(t ?? void 0),
                q = l || (0, ta.X)(D),
                F = null != t && O && null == D,
                $ = (0, e1.P5)(r, {
                    legacy: { hasFrame: q, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                G = h.length > 0,
                U = (0, e1.Xm)({
                    installScope: i,
                    ...$,
                    hasFrame: $.hasFrame || G,
                    hasOverlay: f,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                B = a.useMemo(() => (0, tu.ku)(r, h), [r, h]),
                {
                    frameSurface: z,
                    view: K,
                    appChannel: W,
                } = (0, tu.hv)({ frameSurface: b, appChannel: y, view: k }, B, m, h),
                H = K?.id ?? W,
                V = a.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                a.useEffect(() => {
                    null != t && (0, to.sY)(t, z, H);
                }, [t, z, H]),
                a.useEffect(() => {
                    if (null == t) return;
                    let e = G
                            ? h.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : m.length > 1
                              ? m
                              : [],
                        n = B.map(tu.BR),
                        l = !G && (0 === e.length || B.includes(o.U.MAIN));
                    for (let r of (0, to.Mm)(t)) {
                        let t = (0, to._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === o.U.APP_CHANNEL ? l : !G) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, ti.r)(r.id);
                    }
                }, [t, G, h, m, B]),
                {
                    availability: U,
                    isResolving: F,
                    activeMode: F ? null : (0, e1.Qs)(x, U),
                    setMode: v,
                    frameSurface: z,
                    frameSurfaceOptions: B,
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
            declaredActivity: em,
            previewSupportedSurfaces: r?.preview_supported_surfaces,
            installScope: r?.install_scope ?? null,
            ownerAuthorizationRevoked: Q?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: Q?.test_app_authorization_missing === !0,
            supportsOverlay: r?.preview_supported_surfaces?.includes(eX.q7.OVERLAY) === !0,
            previewAppChannels: eb,
            previewViews: ej,
            initialSelection: L?.previewSelection,
            onSelectionChange: $,
        }),
        th = eJ(r);
    ((0, e0.x)(Z, (e) => {
        eC.modes.includes(e) && eP(e);
    }),
        eM(Z, () => {
            (O(!0), F(!0));
        }));
    let tg = eC.modes.includes("frame"),
        tp = (0, c.bG)([eV.A], () => eV.A.isPaused(Z), [Z]),
        tx = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: s,
                    previewViews: u,
                    frameLaunchParams: d,
                    setMode: f,
                    setFrameSurface: m,
                    setAppChannel: h,
                    setView: g,
                } = e,
                p = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return e.flatMap((e) =>
                                "frame" === e && l.length > 0
                                    ? l.map((t) => ({
                                          mode: e,
                                          surface: o.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === o.U.APP_CHANNEL && n.length > 1
                                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                                : [{ mode: e, surface: t }],
                                        )
                                      : [{ mode: e }],
                            );
                        })(n, i, s, u),
                    [n, i, s, u],
                ),
                x = a.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (m(e.surface), null != e.appChannel && h?.(e.appChannel), null != e.view && g?.(e.view.id)),
                            f(e.mode));
                    },
                    [h, m, f, g],
                ),
                v = (0, c.bG)([tG.A], () => tG.A.isBuilderPreviewMobile()),
                b = ec.intl.string(v ? eo.default.tKGF0Q : eo.default.peqEOY),
                j = a.useCallback(() => (0, eH.GG)(!v), [v]),
                y = (0, c.bG)([tG.A], () => tG.A.isBuilderPreviewLandscape()),
                w = ec.intl.string(y ? eo.default.tunI2l : eo.default.DoNdjA),
                k = a.useCallback(() => (0, eH.Lw)(!y), [y]),
                A = (0, to.jS)(t),
                I = d?.customId,
                S = a.useMemo(() => (0, to.Op)(A, r, I), [A, r, I]),
                C = a.useMemo(
                    () =>
                        p.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === I ? [] : [(0, to.Op)(A, e.surface, t)];
                        }),
                    [p, A, I],
                ),
                N = (0, t$.A)(t?.preview_application_id ?? null, S),
                E = (0, t$.A)(t?.preview_application_id ?? null, tU.ZN),
                _ = "overlay" === l ? E : N,
                P = (0, tU.x1)(_) && _.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != _ && !P)
                        for (let e of "overlay" === l ? [_] : (0, to.Mm)(_.applicationId))
                            (0, tU.x1)(e) && !e.data.proxyTicketRefreshing && tF.A.refreshProxyTicket(e.id);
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
            activeMode: e_,
            frameSurface: eR,
            frameSurfaceOptions: eY,
            previewAppChannels: eb,
            previewViews: ej,
            frameLaunchParams: tf,
            setMode: eP,
            setFrameSurface: eZ,
            setAppChannel: e2,
            setView: e5,
        }),
        { previewSurface: tv, backgroundPreviewSurfaces: tb, previewFrame: tj } = tx,
        ty = (0, j.A)(tj?.id),
        tw = (0, y.A)(tj),
        tk = tg && !tp,
        tA = er(Z),
        tI = tw.isPoppedOut ? eo.default.pmkK8i : tp ? eo.default.Yet11p : null,
        tS = null != tI;
    function tC(e) {
        return null == tI ? e : ec.intl.formatToPlainString(tI, { label: e });
    }
    let tN = a.useCallback(() => O(!1), []),
        tE = a.useCallback(() => {
            (E(!0), O(!0));
        }, []);
    a.useEffect(() => {
        if (C) return (0, tX._9)(Z, tE);
    }, [C, Z, tE]);
    let t_ = a.useCallback(() => {
            (null != Z && ee(Z),
                tx.mobilePreview && tx.handleToggleMobilePreview(),
                eC.modes.includes("frame") &&
                    (eP("frame"), eR !== o.U.APP_CHANNEL && eY.includes(o.U.APP_CHANNEL) && eZ(o.U.APP_CHANNEL)),
                E(!1),
                O(!1),
                F(!1));
        }, [Z, tx, eC.modes, eP, eR, eY, eZ]),
        tP = (0, c.bG)([tV.A], () => tV.A.isPinned(Z), [Z]),
        tR = (0, tY._)(r, tg),
        tT = a.useCallback(() => {
            null != r && (0, tZ.x9)(r.id, r.name);
        }, [r]),
        t2 = a.useCallback(() => {
            null != r && (0, tZ.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t3,
            designFeedbackToggleRef: t5,
            agentDrivingPreview: t4,
            designFeedbackLabel: t7,
            handleToggleDesignFeedback: t6,
        } = (function (e, t, n) {
            let { active: l } = R(e);
            a.useEffect(() => {
                null != e && l && !t && P(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eL.Zv)(e),
                s = ec.intl.string(i ? eo.default.Sme0T0 : l ? eo.default.vn5Rzu : eo.default["cl/Jyl"]),
                u = a.useCallback(() => {
                    if (null != e) {
                        if (l) return void P(e);
                        (n(), _(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(Z, tk && (!tw.isPoppedOut || tA), z),
        [t8] = a.useState(() => k.isPlatformEmbedded && (0, tL.qM)());
    a.useEffect(() => {
        null != Z && tA && !tk && ee(Z);
    }, [Z, tA, tk]);
    let t9 = a.useCallback(() => {
            null != Z &&
                (z(),
                (function (e) {
                    let t = X(e);
                    if (null != t) {
                        t.active || Y(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = H.getState();
                    H.setState({ byProject: { ...n, [e]: V } });
                })(Z),
                et(Z, "marker"));
        }, [Z, z]),
        ne = a.useCallback(
            (e) => {
                null != Z && (z(), (0, ed.MP)(Z, e));
            },
            [Z, z],
        ),
        nt = a.useCallback(() => {
            null != Z && J(Z);
        }, [Z]),
        nn =
            tS && !tA
                ? tC(ec.intl.string(eo.default["XWU+XF"]))
                : ec.intl.string(tA ? eo.default.tuQ5f3 : t4 ? eo.default.agwlrD : eo.default["XWU+XF"]),
        nl = tS ? tC(ec.intl.string(eo.default["cl/Jyl"])) : t7,
        nr = a.useCallback(() => {
            F((e) => !e && (O(!0), !0));
        }, []),
        ni = a.useCallback(() => F(!1), []),
        na = a.useCallback(() => {
            null != Z && (0, eH._j)(Z);
        }, [Z]),
        ns = a.useCallback(() => {
            null != Z && (tp ? (0, eH._j)(Z) : (0, eH.di)(Z, tj?.id));
        }, [Z, tp, tj?.id]),
        nu = a.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tj?.id), (0, eN.Bn)(e), (0, ti.r)(t), (0, eH.rO)(e)), A());
        }, [r, tj?.id, A]),
        no =
            ((t = (0, eu.z)(r)),
            (n = a.useCallback(
                (e) => {
                    if (null == r) return;
                    let t = r.id,
                        n = (0, es.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, ei.A)({
                              title: ec.intl.formatToPlainString(eo.default["Gm+u1+"], { name: r.name }),
                              subtitle: ec.intl.string(eo.default.M7H3sJ),
                              confirmText: ec.intl.string(eo.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  B();
                                  try {
                                      await (0, ea.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, d.P0)({ text: (0, ea.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, B],
            )),
            { onExport: t, onImport: (l = (0, es.yN)(n)).open, importInput: l.input }),
        nc = a.useCallback(async () => {
            if (
                !(
                    null == Z ||
                    (await (async function (e, t) {
                        return (0, e8.Qq)(e6.Ay.getIntegrationStatus(e))
                            ? (await (0, te.b)(e), e6.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, e9.vL)(e, t)) !== "failed";
                    })(Z, I))
                )
            ) {
                let e, t;
                (0, d.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != Z ? e6.Ay.getProject(Z)?.guild_id : null) ?? I)
                                    ? e4.A.getGuild(e)
                                    : null) && e7.A.can(tt.xBc.MANAGE_GUILD, t)
                            ? ec.intl.string(eo.default.omAJZf)
                            : ec.intl.string(eo.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [Z, I]),
        nd = a.useCallback(() => {
            null != r && (0, eD.D5)({ type: "bot_dm", botUserId: (0, tB.Du)(r) });
        }, [r]),
        nf = (function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eX._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && i && t?.preview_ready === !0 && (0, e8.Qq)(t),
                u = (0, c.bG)([eN.Ay], () => null != l && eN.Ay.isPreviewBotReady(l), [l]),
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
        })(r, Q, e_),
        nm = eC.modes.includes("frame") || r?.preview_supported_surfaces?.includes(eX.q7.OVERLAY) === !0,
        nh = (0, e1.aN)(e_, {
            installScope: r?.install_scope ?? null,
            previewReady: ef,
            integrationInstalled: Q?.integration_installed ?? null,
        }),
        ng =
            null != r &&
            (0, e1.rO)(e_, {
                installScope: r.install_scope,
                previewReady: ef,
                publishState: ew,
                hasFrame: nm,
                usesPreviewApp: (0, eX._7)(r),
            }),
        np =
            nh &&
            !ng &&
            !nm &&
            null != r &&
            (0, eX._7)(r) &&
            (r.supported_surfaces?.length ?? 0) > 0 &&
            null == ew &&
            !ek,
        nx =
            nf || np
                ? { type: "checking" }
                : ng
                  ? { type: "bot_live", onOpenBotDm: nd }
                  : nh
                    ? { type: "bot_install", onAddBot: nc, loading: en }
                    : el && null == Q
                      ? { type: "checking" }
                      : void 0,
        nv = (0, c.bG)([e6.Ay], () => null != Z && e6.Ay.isProjectDeleting(Z), [Z]);
    a.useEffect(() => {
        ((null == r && s) || nv) && A();
    }, [r, s, nv, A]);
    let nb = (0, tH.A)(Z, I, el || en),
        { publishOptions: nj, pendingChanges: ny } = nb,
        nw = a.useCallback(() => {
            null != r && (0, tQ.A)(r, I);
        }, [r, I]),
        nk = "frame" === e_ && !tp && (0, tU.x1)(tj) && (tw.isPoppedOut || tw.canPopout),
        nA = a.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, e$.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: K?.status === "restoring",
                        onRestoreVersion: (e, t) => W(e, t, !0),
                    });
            },
            [r, K?.status, W],
        );
    (0, eF.z)(Z, nA);
    let nI =
            null == r || eS
                ? void 0
                : () =>
                      (0, tJ.A)(r.id, {
                          guildId: I,
                          isPreview: !0,
                          onOpenChat: B,
                          onOpenDatabaseHistory: () => nA("database"),
                      }),
        nS = eC.modes.includes("widget") && "available" === eC.profileState ? tm : null,
        nC = null != eA,
        nN = ec.intl.string(eo.default.FzfmQ8),
        nE = ec.intl.string(eo.default.xjJAQm),
        n_ = ec.intl.string(eo.default.FZIHQN),
        nP = ec.intl.string(eo.default["/TlGcK"]),
        nM = (0, i.jsx)(xf, {
            title: r?.name ?? ec.intl.string(eo.default.G1WwgK),
            project: r,
            onOpenProjectSettings: M ? void 0 : nI,
            draft: !M && ny && !nC,
            actions:
                null == r
                    ? null
                    : M
                      ? (0, i.jsxs)("div", {
                            className: xu.FO,
                            children: [
                                (0, tU.x1)(tx.refreshFrame)
                                    ? (0, i.jsx)(w.A.Icon, {
                                          icon: f.RefreshIcon,
                                          tooltip: n_,
                                          "aria-label": n_,
                                          disabled: tx.isRefreshing,
                                          onClick: tx.handleRefresh,
                                      })
                                    : null,
                                ty
                                    ? (0, i.jsx)(w.A.Icon, {
                                          icon: m.DoorExitIcon,
                                          tooltip: nP,
                                          "aria-label": nP,
                                          onClick: nu,
                                      })
                                    : null,
                                (0, i.jsx)(pJ, {
                                    projectId: r.id,
                                    pinned: tP,
                                    onPin: tT,
                                    onUnpin: t2,
                                    onEdit: eS ? void 0 : tE,
                                    onOpenSettings: nI,
                                    onTogglePopout: nk ? (tw.isPoppedOut ? tw.popIn : tw.popOut) : void 0,
                                    poppedOut: tw.isPoppedOut,
                                    onCloseApp: (0, tU.x1)(tj) ? nu : void 0,
                                }),
                            ],
                        })
                      : (0, i.jsxs)("div", {
                            className: xu.FO,
                            children: [
                                (0, i.jsx)(eI, { projectId: r.id, guildId: I }),
                                null != nI
                                    ? (0, i.jsx)(w.A.Icon, {
                                          icon: h.SettingsIcon,
                                          tooltip: nN,
                                          "aria-label": nN,
                                          onClick: nI,
                                      })
                                    : null,
                                (0, i.jsx)(pI, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: I,
                                    isOwner: (0, e6.PV)(r),
                                    onExport: no.onExport,
                                    onHistory: () => nA(),
                                    onConnectTool: U ? () => (0, eq.A)(r.id) : void 0,
                                    onToggleDebug: G ? nr : void 0,
                                    debugOpen: q,
                                    onRemix: (0, e6.H_)(r) ? nw : void 0,
                                    canPinToRail: tR,
                                    pinnedToRail: tP,
                                    onPinToRail: tT,
                                    onUnpinFromRail: t2,
                                }),
                                (0, i.jsxs)("div", {
                                    className: xu.Cl,
                                    children: [
                                        ex
                                            ? (0, i.jsxs)(
                                                  a.Fragment,
                                                  {
                                                      children: [
                                                          (0, i.jsx)(t1, { projectId: r.id }),
                                                          nC ? null : (0, i.jsx)(xc, { project: r, button: nb }),
                                                      ],
                                                  },
                                                  r.id,
                                              )
                                            : null,
                                        C
                                            ? (0, i.jsx)(g.$, {
                                                  variant: "primary",
                                                  size: "sm",
                                                  text: ec.intl.string(eo.default["OqbD+H"]),
                                                  onClick: t_,
                                              })
                                            : null,
                                    ],
                                }),
                                D || eS
                                    ? null
                                    : (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              (0, i.jsx)("div", { className: xu.YJ, "aria-hidden": !0 }),
                                              (0, i.jsx)(w.A.Icon, {
                                                  icon: p.PanelOpenIcon,
                                                  tooltip: nE,
                                                  "aria-label": nE,
                                                  onClick: B,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nR = a.useId(),
        nT = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: o.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(e_, eR, eQ, e3),
        nL = tg
            ? t8
                ? (0, i.jsx)(w.A.Icon, {
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: nn,
                      "aria-label": nn,
                      role: "switch",
                      "aria-checked": tA,
                      selected: tA,
                      disabled: (tS || t4) && !tA,
                      onClick: tA ? nt : t9,
                  })
                : (0, i.jsx)(w.A.Icon, {
                      ref: t5,
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: nl,
                      "aria-label": nl,
                      role: "switch",
                      "aria-checked": t3,
                      selected: t3,
                      disabled: tS || t4,
                      onClick: t6,
                  })
            : null,
        nD = ex && !M && null != r && ((null == eh && !!ek) || (null != ey && "nothing_built" !== ey)),
        [nO, nq] = a.useState(() => ({ projectId: Z, shown: nD }));
    nO.projectId !== Z && nq({ projectId: Z, shown: nD });
    let nF = nO.projectId === Z ? nO.shown : nD,
        n$ = nD
            ? (0, i.jsx)(pQ, {
                  solid: U,
                  editToggle: nL,
                  project: r,
                  toolbar: tx,
                  activeMode: e_,
                  activeTarget: nT,
                  onCloseApp: nu,
                  onAdd: ne,
                  widgetRefreshApplicationId: nS,
                  previewPaused: tp,
                  onTogglePreviewPaused: ns,
                  onTogglePopout: nk ? (tw.isPoppedOut ? tw.popIn : tw.popOut) : void 0,
                  poppedOut: tw.isPoppedOut,
                  agentDrivingPreview: t4,
                  previewControlsBlocked: tS,
                  blockedPreviewControlLabel: tC,
                  previewPanelId: nR,
                  hidePinnedAppOpen: C,
                  animateEntrance: !nF,
              })
            : null,
        nG = (0, i.jsxs)("div", {
            className: u()(xu.nj, t0.TU),
            children: [
                no.importInput,
                (0, i.jsx)("main", {
                    className: xu.JX,
                    children:
                        null == r
                            ? (0, i.jsxs)("div", {
                                  className: xu.j5,
                                  children: [
                                      nM,
                                      (0, i.jsxs)("div", {
                                          className: xu.sD,
                                          children: [
                                              (0, i.jsx)(v.D, {
                                                  variant: "heading-lg/semibold",
                                                  children: ec.intl.string(eo.default.G1WwgK),
                                              }),
                                              (0, i.jsx)(b.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-muted",
                                                  children: ec.intl.string(eo.default.fINulo),
                                              }),
                                              (0, i.jsx)(g.$, {
                                                  variant: "secondary",
                                                  size: "sm",
                                                  text: ec.intl.string(eo.default["WFJ/vb"]),
                                                  onClick: () => (0, tO.EY)(I),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : eS
                              ? (0, i.jsxs)("div", {
                                    className: xu.j5,
                                    children: [
                                        nM,
                                        (0, i.jsx)("div", {
                                            className: xu.sD,
                                            children: (0, i.jsx)(v.D, {
                                                variant: "heading-lg/semibold",
                                                children: ec.intl.string(eo.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != eA
                                ? (0, i.jsx)(e9.bI.Provider, {
                                      value: nj,
                                      children: (0, i.jsxs)("div", {
                                          className: xu.j5,
                                          children: [
                                              nM,
                                              (0, i.jsxs)("div", {
                                                  className: xu.$b,
                                                  children: [
                                                      (0, i.jsx)(v.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: eA.title,
                                                      }),
                                                      (0, i.jsx)(b.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: eA.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, i.jsx)(e9.bI.Provider, {
                                      value: nj,
                                      children: (0, i.jsx)(
                                          pu,
                                          {
                                              projectId: r.id,
                                              designFeedbackToggleRef: t5,
                                              applicationId: r.preview_application_id,
                                              previewApplicationId: r.preview_application_id,
                                              surface: tv,
                                              frameLaunchParams: tf,
                                              backgroundPreviewSurfaces: tb,
                                              header: nM,
                                              controlBar: n$,
                                              solidToolbar: U,
                                              fullBleedApp: M,
                                              connectBuilder: !M,
                                              previewPanelId: null == n$ ? void 0 : nR,
                                              previewPanelLabelledBy: null == n$ || null == nT ? void 0 : tM(nR, nT),
                                              chatOpen: !M && D,
                                              onCloseChat: tN,
                                              debugOpen: G && q,
                                              onCloseDebug: ni,
                                              onRestoreVersion: W,
                                              onImportProject: (0, e6.PV)(r) ? no.onImport : void 0,
                                              restoreState: K,
                                              previewReady: ef,
                                              previewGate: nx,
                                              availability: eC,
                                              activeMode: e_,
                                              widgetApplicationId: tm,
                                              overlayWidgetSize: th,
                                              previewPaused: tp,
                                              onResumePreview: na,
                                          },
                                          r.id,
                                      ),
                                  }),
                }),
            ],
        });
    return (0, i.jsx)(tD.gH.Provider, { value: ev, children: nG });
}
