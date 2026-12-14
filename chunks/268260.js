n.d(t, { A: () => xn });
var l,
    r,
    a = n(477900),
    i = n(582128),
    s = n(503698),
    u = n.n(s),
    o = n(991690),
    c = n(855986),
    d = n(858899),
    f = n(663417),
    m = n(70688),
    h = n(625903),
    p = n(43990),
    g = n(259730),
    x = n(604525),
    v = n(534514),
    b = n(834730),
    j = n(64656),
    y = n(646973),
    w = n(742589),
    k = n(287809),
    A = n(723702),
    I = n(839214);
let C = Object.freeze({ active: !1 }),
    S = Object.freeze({ active: !0 }),
    N = new Map(),
    E = new Set();
function _() {
    for (let e of [...E])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function M(e) {
    N.has(e) || (N.set(e, S), _());
}
function P(e) {
    N.delete(e) && _();
}
function R(e) {
    return (
        E.add(e),
        () => {
            E.delete(e);
        }
    );
}
function T(e) {
    let t = i.useCallback(() => (null == e ? C : (N.get(e) ?? C)), [e]);
    return i.useSyncExternalStore(R, t, t);
}
(n(134528), n(947204));
let L = { past: [], present: [], future: [] };
function $(e, t) {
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
function U(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        a = l * l + r * r,
        i = 0 === a ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / a));
    return Math.hypot(e.x - (t.x + i * l), e.y - (t.y + i * r));
}
function G(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function B(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => G(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                a = n.map((e) => e.y),
                i = Math.min(...r) - l,
                s = Math.min(...a) - l;
            return { x: i, y: s, width: Math.max(...r) + l - i, height: Math.max(...a) + l - s };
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
function z(e) {
    return q(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let K = [3, 6, 12],
    W = [10, 20, 40],
    H = new Map(),
    V = (0, I.D)(() => ({ byProject: {} })),
    X = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: L,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function Y(e) {
    return V.getState().byProject[e] ?? null;
}
function Z(e, t) {
    let n = Y(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = V.getState();
    V.setState({ byProject: { ...r, [e]: l } });
}
function Q(e, t) {
    null == t ? H.delete(e) : H.set(e, t);
}
function J(e) {
    return H.get(e)?.() ?? Promise.resolve(null);
}
function ee(e) {
    let t = Y(e);
    if (null != t) {
        if (!z(t)) return void et(e);
        (t.active && Z(e, (t) => ({ ...t, active: !1, keptStill: J(e) })), P(e));
    }
}
function et(e) {
    if (null == Y(e)) return;
    let { [e]: t, ...n } = V.getState().byProject;
    (V.setState({ byProject: n }), P(e));
}
function en(e, t) {
    null != Y(e) &&
        (Z(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? M(e) : P(e));
}
function el(e, t) {
    Z(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return $(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return $(
                        e,
                        e.present.map((e) => (e.id === t.id ? O(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : $(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : $(e, []);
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
function er(e) {
    Z(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function ea(e) {
    return V.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var ei = n(314116),
    es = n(716594),
    eu = n(949757),
    eo = n(800202),
    ec = n(258576),
    ed = n(146587),
    ef = n(536608),
    em = n(778712),
    eh = n(866665),
    ep = n(939249),
    eg = n(97808),
    ex = n(573435),
    ev = n(342296),
    eb = n(427262),
    ej = n(503275),
    ey = n(315780),
    ew = n(497147);
let ek = em._3.SIZE_24,
    eA = (0, em.FT)(ek);
function eI(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, c.bG)([ey.A], () => ey.A.getActiveUserIds(t), [t]),
        r = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id);
    i.useEffect(() => {
        for (let e of l) e !== r && (0, ej.Y_)(e);
    }, [l, r]);
    let s = (0, c.yK)(
        [k.default],
        () =>
            l
                .filter((e) => e !== r)
                .map((e) => k.default.getUser(e))
                .filter((e) => null != e),
        [l, r],
    );
    if (0 === s.length) return null;
    let u = s.length > 4 ? s.slice(0, 3) : s,
        o = s.length - u.length;
    return (0, a.jsxs)("div", {
        className: ew.WM,
        role: "group",
        "aria-label": ed.intl.string(ec.default.pQZqMA),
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
                ? (0, a.jsxs)(b.E, {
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
        l = i.useRef(null);
    return (0, a.jsx)(ev.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: i } = r;
            return (0, a.jsx)(eS, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: i });
        },
    });
}
function eS(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i } = e,
        s = (0, eb.mG)(t);
    return (0, a.jsx)(eh.m, {
        text: i ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, a.jsx)(ep.D, {
            ...r,
            innerRef: l,
            className: ew.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, a.jsx)(eg.eu, { src: t.getAvatarURL(n, (0, em.FT)(ek)), size: ek, "aria-hidden": !0 }),
        }),
    });
}
var eN = n(596556);
let eE = new Set(),
    e_ = null;
function eM(e, t) {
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
                eE.add(t),
                () => {
                    eE.delete(t);
                }
            );
        }, [e]));
}
var eP = n(400421),
    eR = n(573083),
    eT = n(899434),
    eL = n(971079),
    e$ = n(61577),
    eD = n(686507),
    eO = n(380682),
    eq = n(128761),
    eF = n(517222),
    eU = n(967008),
    eG = n(227007),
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
    eJ = n(238490);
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
var e3 = n(71393),
    e4 = n(576705),
    e5 = n(260498),
    e7 = n(814662),
    e6 = n(738604),
    e8 = n(378749),
    e9 = n(652215),
    te = n(598748),
    tt = n(294323),
    tn = n(627363),
    tl = n(457827),
    tr = n(25451),
    ta = n(46653),
    ti = n(373677),
    ts = n(754027);
let tu = [],
    to = [];
var tc = n(52724),
    td = n(165862),
    tf = n(477782),
    tm = n(265872),
    th = n(408278),
    tp = n(499373),
    tg = n(323384),
    tx = n(983851),
    tv = n(794083),
    tb = n(861004),
    tj = n(687966),
    ty = n(430392);
let tw = { [o.U.APP_CHANNEL]: tg.AppsIcon, [o.U.VOICE_CHANNEL]: tx.VoiceNormalIcon, [o.U.MAIN]: tv.ActivitiesIcon };
function tk(e) {
    switch (e.mode) {
        case "frame":
            return tw[e.surface];
        case "widget":
            return tb.UserSquareIcon;
        case "overlay":
            return tj.GameControllerIcon;
        case "bot":
            return ty.RobotIcon;
    }
}
var tA = n(989171);
let tI = [
    {
        id: "app-channel",
        icon: tk({ mode: "frame", surface: o.U.APP_CHANNEL }),
        label: ec.default.giV2I7,
        prompt: ec.default.cmSEup,
    },
    { id: "bot", icon: tk({ mode: "bot" }), label: ec.default.hPEQqZ, prompt: ec.default.we48he },
    { id: "profile-widget", icon: tk({ mode: "widget" }), label: ec.default.UZRBAV, prompt: ec.default.fQjSfg },
    { id: "overlay-widget", icon: tk({ mode: "overlay" }), label: ec.default.SvQFfA, prompt: ec.default["2mTz98"] },
];
function tC(e) {
    return ed.intl.string(!0 === e ? ec.default.SWSZlt : ec.default.h2z6Lc);
}
function tS(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, a.jsx)(td.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tC(l),
        onClose: r,
        onSelect: r,
        children: (0, a.jsx)(tf.rX, {
            children: tI.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, a.jsx)(
                    tf.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: ed.intl.string(r),
                        action: () => t(`${ed.intl.string(i)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tN(e) {
    let t = i.useRef(null),
        n = tC(e.solid);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tm.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(tS, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)("div", {
                ref: t,
                className: tA.W,
                children: (0, a.jsx)(eh.m, {
                    text: i ? null : n,
                    children: (0, a.jsx)(th.K, {
                        icon: tp.PlusMediumIcon,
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
var tE = n(388155);
function t_(e, t) {
    return `${e}-tab-${e2(t).replace(/\s+/g, "-")}`;
}
function tM(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tP(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: c, solid: d = !1 } = e,
        f = null == n ? null : e2(n),
        m = t.some((e) => e2(e) === f) ? f : t.length > 0 ? e2(t[0]) : null,
        h = i.useRef(null),
        p = i.useRef(null),
        g = i.useRef(null);
    i.useEffect(() => {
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
                for (let e of (i.observe(t), t.querySelectorAll(`.${tE.Mf}`))) i.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (i.disconnect(), t.removeEventListener("scroll", r));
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
        let l = (0, tc.C)({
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
            n = e.currentTarget.closest(`.${tE.Mf}`);
        null != t && null != n && tM(t, n);
    }
    return (
        i.useLayoutEffect(() => {
            let e = h.current,
                t = g.current;
            null != e && null != t && tM(e, t);
        }, [f]),
        (0, a.jsxs)("div", {
            className: u()(tE.Os, { [tE.F$]: d }),
            children: [
                (0, a.jsx)("div", {
                    ref: h,
                    className: u()(tE.vR, { [tE.e$]: x.left, [tE.Rh]: x.right }),
                    children: (0, a.jsx)("div", {
                        ref: p,
                        className: tE.gj,
                        role: "tablist",
                        "aria-label": ed.intl.string(ec.default.I2ucou),
                        children: t.map((e) => {
                            let t = e2(e),
                                n = t === f,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return ed.intl.string(ec.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === o.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? e0(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, e1.X)(e.surface)
                                                : ed.intl.formatToPlainString(ec.default["6xVl+N"], {
                                                      surface: (0, e1.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return ed.intl.string(ec.default.y5GiL1);
                                        case "overlay":
                                            return ed.intl.string(ec.default["2940LX"]);
                                        case "bot":
                                            return ed.intl.string(ec.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tk(e);
                            return (0, a.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: u()(tE.Mf, { [tE.yR]: n, [tE.Vh]: d }),
                                    children: (0, a.jsxs)(ep.D, {
                                        id: t_(c, e),
                                        className: tE.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? c : void 0,
                                        tabIndex: t === m ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: j,
                                        children: [
                                            (0, a.jsx)(s, { size: "xs", color: "currentColor", className: tE.Ll }),
                                            (0, a.jsx)(b.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tE.Gn,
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
                (0, a.jsx)(tN, { onAdd: s, panelId: c, solid: d }),
            ],
        })
    );
}
var tR = n(27184),
    tT = n(233470),
    tL = n(153207),
    t$ = n(625180),
    tD = n(672929),
    tO = n(111534),
    tq = n(165610),
    tF = n(426035),
    tU = n(401549),
    tG = n(722701),
    tB = n(811587),
    tz = n(533835),
    tK = n(557175),
    tW = n(827813),
    tH = n(331779),
    tV = n(697712),
    tX = n(137801),
    tY = n(95264),
    tZ = n(616334),
    tQ = n(606128);
function tJ(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [e5.Ay, tL.A, tG.A, tU.A],
            () => {
                let e = e5.Ay.getProject(t),
                    n = e5.Ay.getIntegrationStatus(t) ?? tL.A.getIntegrationStatus(t),
                    l = (0, tB.YF)(tG.A.getPublishStatus(t), tU.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, e5.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, tB.lE)(l)) };
            },
            [t],
        ),
        [r] = i.useState(l),
        s = i.useRef(null),
        u = i.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(906430),
                n.e(441532),
                n.e(422716),
                n.e(843328),
                n.e(909915),
                n.e(751977),
            ]).then(n.bind(n, 159312));
            return () => (0, a.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, a.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : tQ.CI,
              children: (0, a.jsx)(tm.Q, {
                  targetElementRef: s,
                  position: "bottom",
                  animationPosition: "top",
                  align: "right",
                  ignoreModalClicks: !0,
                  renderPopout: u,
                  children: (e) =>
                      (0, a.jsx)(p.$, {
                          ...e,
                          buttonRef: s,
                          variant: "secondary",
                          size: "sm",
                          text: ed.intl.string(ed.t.RDE0Sc),
                      }),
              }),
          })
        : null;
}
var t0 = n(450030),
    t1 = n(812771),
    t2 = n(58736),
    t3 = n(743898),
    t4 = n(333007),
    t5 = n(621466),
    t7 = n(192308),
    t6 = n(775121),
    t8 = n(186111),
    t9 = n(989145),
    ne = n(81369),
    nt = n(826745),
    nn = n(34595),
    nl = n(470779);
function nr(e) {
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
        } = (0, nn.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        I = i.useRef(null),
        C = (f || b.length > 0) && k && !m,
        S = i.useCallback(() => {
            if (!C) return;
            let e = A();
            c(e.length > 0 ? e : void 0);
        }, [C, A, c]),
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
        [M, P] = i.useState(null);
    i.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        $ = Math.max(n.x, T),
        D = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, a.jsxs)("div", {
        ref: _,
        className: u()(nl.M0, { [nl.ho]: N && !m, [nl.ET]: m }),
        style: { left: $, top: D },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: nl.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, a.jsx)(eh.m, {
                              position: "bottom",
                              text: ed.intl.string(ec.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, a.jsx)("button", {
                                  type: "button",
                                  className: nl.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": ed.intl.string(ec.default.lgvqSB),
                                  children: (0, a.jsx)(ne.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: nl.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, a.jsx)(nt.y, {
                autoFocus: !0,
                rows: 1,
                className: nl.hF,
                value: s,
                placeholder: x ?? ("" === r ? ed.intl.string(ec.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? ed.intl.string(ec.default.KCYqWL),
                onChange: (e) => o(e.target.value),
                onPaste: m || !g ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), d());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), S());
                },
            }),
            b.length > 0
                ? (0, a.jsx)("div", {
                      className: nl.ZO,
                      children: b.map((e) => (0, a.jsx)(nn.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function na(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function ni(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function ns(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = i.useState(() => (t ? na(e()) : null));
    return (
        i.useEffect(() => {
            if (!t) return;
            function n() {
                let t = na(e());
                l((e) => (ni(e, t) ? e : t));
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
var nu = n(876798),
    no = n(48507),
    nc = n(193885),
    nd = n(744898),
    nf = n(803656),
    nm = n(241326),
    nh = n(972213),
    np = n(646514);
function ng(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nx(e, t, n) {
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
let nv = nx("red", ng(np.A.unsafe_rawColors.RED_400), () => ed.intl.string(ec.default.tvXfjt)),
    nb = [
        nv,
        nx("yellow", ng(np.A.unsafe_rawColors.YELLOW_300), () => ed.intl.string(ec.default.FYuaJ1)),
        nx("green", ng(np.A.unsafe_rawColors.GREEN_360), () => ed.intl.string(ec.default["Vv+paS"])),
        nx("blue", ng(np.A.unsafe_rawColors.BLUE_345), () => ed.intl.string(ec.default.k9b1QJ)),
        nx("white", ng(np.A.unsafe_rawColors.WHITE), () => ed.intl.string(ec.default["1sOXwH"])),
    ];
function nj(e) {
    return nb.find((t) => t.id === e) ?? nv;
}
var ny = n(39416);
function nw(e) {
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
function nk(e) {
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
function nA(e) {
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
function nI(e) {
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
let nC = K.map((e) => nI(Math.min(16, e + 3))),
    nS = W.map((e) => nI(Math.min(16, e / 2.5))),
    nN = [ec.default.jZtZUr, ec.default.cTQdD0, ec.default.J3ucEg],
    nE = {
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
            label: () => ed.intl.string(ec.default.oIZQbm),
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
            label: () => ed.intl.string(ec.default.ARNVr7),
        },
    };
function n_(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, a.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)("span", {
            className: ny.z6,
            "data-active": l ? "" : void 0,
            children: (0, a.jsx)(nu.k, {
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
function nM(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(eh.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)(th.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nP(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = i.useState(!1),
        o = i.useCallback(() => u(!1), []),
        c = i.useCallback(() => u((e) => !e), []);
    return (0, a.jsxs)("div", {
        className: ny.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, a.jsx)("div", {
                      className: ny.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nR(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nj(n.colorId),
        h = nE[o],
        p = ed.intl.string(ec.default.hUm825),
        g = ed.intl.string(ec.default.n5IA3a),
        x = ed.intl.string(ec.default.r5dX6t),
        v = ed.intl.string(ec.default.VfYqDq);
    return (0, a.jsxs)("div", {
        className: ny.t$,
        children: [
            (0, a.jsx)("div", {
                className: ny.NT,
                children: (0, a.jsx)(n_, {
                    icon: nk,
                    label: ed.intl.string(ec.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => en(t, "pick"),
                }),
            }),
            (0, a.jsxs)("div", {
                className: ny.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ed.intl.string(ec.default["0IAEFf"]),
                children: [
                    (0, a.jsx)(n_, {
                        icon: nw,
                        label: ed.intl.string(ec.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => en(t, "move"),
                    }),
                    (0, a.jsx)(n_, {
                        icon: no.LettersIcon,
                        label: ed.intl.string(ec.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => en(t, "text"),
                    }),
                    (0, a.jsx)(nP, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(n_, {
                                icon: nc.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (en(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nC.map((n, l) =>
                                (0, a.jsx)(
                                    n_,
                                    {
                                        icon: n,
                                        label: ed.intl.string(nN[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (Z(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nP, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, a.jsx)(n_, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (en(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nE).map((n) =>
                                (0, a.jsx)(
                                    n_,
                                    {
                                        icon: nE[n].icon,
                                        label: nE[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (en(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nP, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(n_, {
                                icon: nA,
                                label: g,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (en(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nS.map((n, l) =>
                                (0, a.jsx)(
                                    n_,
                                    {
                                        icon: n,
                                        label: ed.intl.string(nN[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (Z(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nP, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, a.jsx)(nM, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nb.map((n) =>
                                (0, a.jsx)(
                                    n_,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                Z(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, a.jsx)("div", { className: ny.Gz, role: "separator" }),
                    (0, a.jsx)(nM, {
                        icon: nd.UndoIcon,
                        label: ed.intl.string((0, A.cX)() ? ec.default["j/XmBQ"] : ec.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, a.jsx)(nM, {
                        icon: nf.RedoIcon,
                        label: ed.intl.string((0, A.cX)() ? ec.default.C7jhpn : ec.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, a.jsx)(nM, {
                        icon: nm.TrashIcon,
                        label: ed.intl.string(ec.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, a.jsx)("div", { className: ny.Gz, role: "separator" }),
                    (0, a.jsx)(nM, { icon: nh.XLargeIcon, label: ed.intl.string(ec.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nT = np.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nL = np.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    n$ = np.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nD(e, t, n) {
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
                    (e.strokeStyle = n$),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nO(e) {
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
let nq = { dx: 0, dy: 0 },
    nF = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nU = 1;
function nG(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = V.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = T(s),
        d = (0, t7.Rv)(),
        f = (0, c.bG)([t8.A], () => t8.A.hasLayers()),
        [m, h] = i.useState(!1);
    i.useEffect(() => {
        if (null != s)
            return () => {
                Y(s)?.active === !0 && et(s);
            };
    }, [s]);
    let p = u?.active === !0 && "pick" === u.tool;
    i.useEffect(() => {
        null == s || !p || o || d || f || M(s);
    }, [s, p, o, d, f]);
    let g = i.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tR.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, t4.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tR.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (i.useEffect(() => {
        if (null != s) return (Q(s, g), () => Q(s, null));
    }, [s, g]),
    null == s || null == u || !u.active || d || f)
        ? null
        : (0, a.jsx)(nB, { projectId: s, state: u, capturing: m, resolveIframe: r });
}
function nB(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = ns(r),
        [u, o] = i.useState(null),
        [c, d] = i.useState(0),
        [f, m] = i.useState(null),
        [h, p] = i.useState(nq),
        g = i.useRef(null),
        x = i.useRef(null),
        v = i.useRef(null),
        b = i.useRef(null),
        j = i.useRef(null),
        { tool: y, history: w } = n,
        k = nj(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? K[n.markerSize] : "eraser" === n.tool ? W[n.eraserSize] : null,
        C = "eraser" === y ? null : k.value,
        S = i.useMemo(
            () =>
                null == I
                    ? void 0
                    : (function (e, t) {
                          let n = Math.ceil(Math.max(e, 24) / 2),
                              l = 2 * n + 4;
                          if (l > 128) return "crosshair";
                          let r = l / 2,
                              a = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              i = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  a(n, `fill="none" stroke="${nL}" stroke-width="4"`),
                                  a(n, `fill="none" stroke="${nT}" stroke-width="2"`),
                                  a(3, `fill="${t ?? nT}" stroke="${nL}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(i)}") ${r} ${r}, crosshair`;
                      })(I, C),
            [I, C],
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
            i = null == a ? w.present : w.present.map((e) => (e.id === a.id ? O(e, h.dx, h.dy) : e)),
            u = v.current;
        nD(r, null == u ? i : [...i, u], { width: s.width, height: s.height });
    }, [s, w.present, h]);
    i.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let M = i.useCallback(
            (e) =>
                null == s ? { x: 0, y: 0 } : { x: (e.clientX - s.left) / s.width, y: (e.clientY - s.top) / s.height },
            [s],
        ),
        P = i.useCallback(() => {
            let e = j.current;
            if (null == e || null == s) return;
            j.current = null;
            let n = {
                id: `mark-${nU++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (F(n, s) && el(t, { type: "commit", shape: n }), o(null), er(t));
        }, [t, k, s]),
        R = i.useCallback(() => {
            ((j.current = null), o(null), er(t));
        }, [t]),
        T = i.useCallback(
            (e) => {
                if (0 !== e.button || null == s) return;
                if (null != j.current) return void P();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * s.width, y: t.y * s.height },
                            l = null == N ? null : B(N, s),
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
                                                                  if (U(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = G(e.from, n),
                                                                  r = G(e.to, n),
                                                                  a = 6 + (e.width * n.width) / 2,
                                                                  i = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return i.some((e, t) => U(l, e, i[(t + 1) % 4]) <= a);
                                                          }
                                                          case "circle": {
                                                              let t = G(e.from, n),
                                                                  r = G(e.to, n),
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
                                                              let t = B(e, n);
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
                                id: `mark-${nU++}`,
                                kind: "erase",
                                width: W[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nU++}`,
                                kind: "marker",
                                color: k.value,
                                width: K[n.markerSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nU++}`,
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
        L = i.useCallback(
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
        $ = i.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(nq), el(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && F(n, s) ? (el(t, { type: "commit", shape: n }), er(t)) : _());
        }, [t, s, h, _]),
        D = i.useCallback(() => ee(t), [t]),
        z = i.useCallback(() => el(t, { type: "undo" }), [t]),
        H = i.useCallback(() => el(t, { type: "redo" }), [t]),
        V = i.useCallback(() => el(t, { type: "clear" }), [t]),
        X = i.useRef({ tool: y, selected: N, exit: D, undo: z, redo: H });
    if (
        (i.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: D, undo: z, redo: H };
        }),
        i.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t5.Cw)((0, t5.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), el(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nF[s];
                null != u && (e.preventDefault(), en(t, u));
            }
        }, [t, E]),
        i.useEffect(() => {
            if (A && E) return (t6.A.disable(), () => t6.A.enable());
        }, [A, E]),
        !E || null == s)
    )
        return null;
    let Y = Math.max(8, s.left - c - 8),
        Z = null == N ? null : B(null == b.current ? N : O(N, h.dx, h.dy), s);
    return (0, t4.createPortal)(
        (0, a.jsxs)("div", {
            children: [
                (0, a.jsx)("div", {
                    className: ny.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, a.jsxs)("div", {
                    className: ny.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, a.jsx)("canvas", {
                            ref: g,
                            className: ny.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": ed.intl.string(ec.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : S },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: $,
                            onPointerCancel: $,
                        }),
                        null == Z
                            ? null
                            : (0, a.jsxs)("div", {
                                  className: ny.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, a.jsx)("span", { className: ny.p$, "data-corner": "nw" }),
                                      (0, a.jsx)("span", { className: ny.p$, "data-corner": "ne" }),
                                      (0, a.jsx)("span", { className: ny.p$, "data-corner": "sw" }),
                                      (0, a.jsx)("span", { className: ny.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, a.jsx)(nr, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: ed.intl.string(ec.default["8gX1lw"]),
                          label: ed.intl.string(ec.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, t9.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, a.jsx)("div", {
                    ref: x,
                    className: ny.ej,
                    style: { left: Y, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, a.jsx)(nR, { projectId: t, state: n, onExit: D, onUndo: z, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nz = n(308081),
    nK = n(516521),
    nW = n(683071),
    nH = n(789645),
    nV = n(65593),
    nX = n(218394),
    nY = n(115982),
    nZ = n(886540);
function nQ(e) {
    return !(0, nZ.BL)(e) && !0 !== e.stopRequested;
}
var nJ = n(683063),
    n0 = n(56681),
    n1 = n(615839),
    n2 = n(847374),
    n3 = n(320448),
    n4 = n(344587),
    n5 = n(59678);
function n7(e) {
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
        p = i.useRef(null);
    i.useLayoutEffect(() => {
        l && p.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let g = i.useId(),
        x = i.useCallback(() => h((e) => !e), []),
        { text: v, phase: j } = (0, n4.Q)(n),
        y = m ? n2.ChevronSmallDownIcon : n3.ChevronSmallRightIcon,
        w = null != o,
        k = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: n5.hd, children: t }),
                (0, a.jsx)(b.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: u()(n5.qo, { [n5._q]: "exit" === j, [n5.GD]: "enter" === j }),
                    children: v,
                }),
                w ? (0, a.jsx)(y, { size: "xs", color: "currentColor", className: n5.nD }) : null,
            ],
        }),
        A = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: n5.$m, children: k }),
                l
                    ? (0, a.jsx)("span", {
                          className: n5.pw,
                          "aria-hidden": !0,
                          children: (0, a.jsx)("span", { className: u()(n5.$m, n5.Yj), children: k }),
                      })
                    : null,
            ],
        });
    return (0, a.jsxs)("li", {
        ref: p,
        className: n5.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": c,
        "data-connects-down": d,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != s ? { "--custom-conjure-shimmer-tint": s } : void 0,
        children: [
            w
                ? (0, a.jsx)(ep.D, {
                      tag: "div",
                      className: u()(n5.ep, n5.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": ed.intl.formatToPlainString(ec.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, a.jsx)("div", { className: n5.ep, children: A }),
            (0, a.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: n5.BA, children: o }),
        ],
    });
}
var n6 = n(738188),
    n8 = n(256905),
    n9 = n(922329),
    le = n(666476),
    lt = n(800284),
    ln = n(986109);
function ll(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(lr),
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback((e) => {
            s((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, a.jsx)("div", {
        className: ln.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, a.jsx)(la, { name: e.name }, n)
                : lr(e)
                  ? (0, a.jsx)(
                        ls,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: u,
                        },
                        n,
                    )
                  : (0, a.jsx)(li, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function lr(e) {
    return null != e.id && le.XB.has(e.content_type);
}
function la(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? ed.intl.formatToPlainString(ec.default.nd81jR, { name: t }) : t;
    return (0, a.jsx)(n9.p, { name: l, compact: !0 });
}
function li(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, s] = i.useState(!1),
        u = i.useCallback(() => {
            (0, lt.c)(t, n).then(
                (e) => {
                    e || s(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, a.jsx)(la, { name: l, unavailable: !0 })
        : (0, a.jsx)(n9.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: ed.intl.formatToPlainString(ec.default["g5+7Vs"], { name: l }),
              onClick: u,
          });
}
function ls(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: s } = e,
        { id: u, name: o } = n[l],
        [c, d] = i.useState(null),
        f = r.has(u),
        [m, h] = i.useState(0);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, t9.PK)(t, u).then(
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
                    : { type: "IMAGE", url: await (0, t9.PK)(t, e.id), alt: e.name, onDownload: (0, lt.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, n8.R)({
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
        ? (0, a.jsx)(la, { name: o, unavailable: !0 })
        : (0, a.jsx)(n9.n, {
              name: o,
              thumbSrc: c,
              ariaLabel: ed.intl.formatToPlainString(ec.default.GtNukg, { name: o }),
              onClick: p,
              onThumbError: () => {
                  (d(null),
                      (0, t9.n6)(t, u).then(
                          (e) => {
                              e ? 0 === m && h(1) : s(u);
                          },
                          () => {},
                      ));
              },
          });
}
var lu = n(463660),
    lo = n(730134);
function lc(e) {
    let { userId: t } = e,
        n = (0, c.bG)([k.default], () => k.default.getUser(t), [t]),
        l = (0, eb.tx)(n);
    if (null == n || null == l) return null;
    let r = ed.intl.formatToPlainString(ec.default["664n2O"], { name: l });
    return (0, a.jsx)(eh.m, {
        text: r,
        ariaHidden: !0,
        children: (0, a.jsx)("span", {
            className: n5.jz,
            role: "img",
            "aria-label": r,
            children: (0, a.jsx)(lo.A, { user: n, size: em._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let ld = /^(.*?)\s*\(([^()]+)\)$/,
    lf = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lm = /[[\]{}<>`\xab\xbb;$\\=]/,
    lh = /'[^']*'|"[^"]*"/,
    lp = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function lg(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, a.jsxs)("span", { className: n5.SS, children: [(0, a.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(b.E, { tag: "span", variant: lp[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lx(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? lf : ld).exec(t);
    return null == r || lm.test(r[2]) || lh.test(r[2])
        ? lg(t, n)
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  lg(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? n5.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? n5.eh
                                  : n5.zH),
                            (0, a.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lv = n(162052);
function lb(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, s] = i.useState(!1),
        o = i.useId(),
        c = i.useCallback(() => s((e) => !e), []),
        d = (0, nY.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = u()(n5.iq, { [lv.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        j = null != t ? n.screenshots : [],
        y = null != t ? n.attachments : [];
    if (0 === f.length && 0 === j.length && 0 === y.length)
        return (0, a.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: n5.Dx,
            children: (0, a.jsx)(b.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, a.jsx)(lx, { text: d, variant: x, prose: !0 }),
            }),
        });
    let w = r ? n2.ChevronSmallDownIcon : n3.ChevronSmallRightIcon;
    return (0, a.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: n5.Dx,
        children: [
            (0, a.jsxs)(ep.D, {
                tag: "div",
                className: n5.kG,
                "aria-expanded": r,
                "aria-controls": o,
                "aria-label": ed.intl.formatToPlainString(ec.default["KE1KI+"], { step: d }),
                onClick: c,
                children: [
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        variant: x,
                        color: p,
                        className: g,
                        children: (0, a.jsx)(lx, { text: d, variant: x, prose: !0 }),
                    }),
                    (0, a.jsx)(w, { size: "xs", color: "currentColor", className: n5.Ue }),
                ],
            }),
            (0, a.jsxs)("div", {
                id: o,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: n5.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, a.jsxs)(
                            "div",
                            {
                                className: n5.l6,
                                children: [
                                    (0, a.jsx)(b.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: u()({ [lv.Hz]: l && h }),
                                        children: (0, a.jsx)(lx, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, a.jsx)(lc, { userId: r }) : null,
                                    null != i
                                        ? (0, a.jsx)(eh.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, a.jsx)("span", {
                                                  className: n5.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, a.jsx)(n6.WarningIcon, {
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
                              className: n5.y8,
                              children: j.map((e) => (0, a.jsx)(ly, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && y.length > 0 ? (0, a.jsx)(ll, { projectId: t, attachments: y }) : null,
                ],
            }),
        ],
    });
}
function lj() {}
function ly(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = i.useState(null),
        [s, u] = i.useState(!1);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, lu.aF)(t, n).then(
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
    let o = ed.intl.string(ec.default["5kjnI/"]),
        c = i.useCallback(() => {
            (0, lu.aF)(t, n).then((e) => {
                (0, n8.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lj);
        }, [t, n, o]);
    return s ? null : (0, a.jsx)(n9.n, { name: o, thumbSrc: l, ariaLabel: o, onClick: c, onThumbError: () => u(!0) });
}
var lw = n(895253);
function lk(e) {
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
            (0, a.jsx)("path", { fill: "currentColor", d: lw.fy }),
            (0, a.jsx)("path", { fill: "currentColor", d: lw.tE, className: u()(n5.Z$, n5.KH) }),
            (0, a.jsx)("path", { fill: "currentColor", d: lw.tW, className: u()(n5.Z$, n5.Q_) }),
        ],
    });
}
function lA(e) {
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
        c = (0, nY.SY)(n),
        d = (0, n0.Q7)(ed.intl.string(ec.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, n1.nY)(f) : null != c ? (0, nY.WQ)(c) : (l ?? ed.intl.string(ec.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, a.jsx)(n7, {
        glyph: (0, a.jsx)(nJ.u, {
            asset: (0, a.jsx)(lk, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, a.jsx)("span", { className: n5.nC, children: (0, a.jsx)(lk, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && u),
        connectsDown: s,
        detail: h
            ? (0, a.jsx)("ol", {
                  className: n5.dO,
                  children: n.map((e) => (0, a.jsx)(lb, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lI = n(643278),
    lC = n(289873),
    lS = n(140735),
    lN = n(138212);
function lE(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: s, ...o } = e,
        c = u()(lN.wx, null != n && lN.o5, i),
        d = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(b.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, a.jsxs)("section", {
        className: u()(lN.Nr, r),
        ...o,
        children: [
            null != s
                ? (0, a.jsx)(ep.D, { className: c, ...s, children: d })
                : (0, a.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var l_ = n(148590);
function lM(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lP(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: o, ...c } = e,
        d = i.useId(),
        [f, m] = i.useState(!l),
        [h, p] = i.useState(l);
    h !== l && (p(l), m(!l));
    let g = i.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, a.jsxs)(lE, {
        ...c,
        title: t,
        trailing: x
            ? (0, a.jsxs)("span", {
                  className: l_.ZY,
                  children: [
                      n,
                      l
                          ? (0, a.jsx)(n3.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: u()(l_.vg, f && l_.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: u()(l && l_.y6, !f && l_.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, a.jsx)("div", {
                id: d,
                className: u()(l && l_.PH, !f && l_.yB),
                inert: !f,
                children: (0, a.jsx)("div", {
                    className: l_.p7,
                    children: (0, a.jsx)("div", { className: r, children: o }),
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
    return (0, a.jsxs)("span", {
        className: u()(lR.xL, {
            [lR.Vb]: "in_progress" === t,
            [lR.cT]: "completed" === t,
            [lR.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return ed.intl.string(ec.default.KvBdun);
                case "in_progress":
                    return ed.intl.string(ec.default["m5G9+S"]);
                case "unfinished":
                    return ed.intl.string(ec.default.lRpwhD);
                default:
                    return ed.intl.string(ec.default.sPGeWi);
            }
        })(t),
        children: [
            (0, a.jsx)(lC.y, {
                type: lC.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lR.Qd,
                itemClassName: lR.xB,
                "aria-hidden": !0,
            }),
            (0, a.jsx)("svg", {
                className: lR.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, a.jsx)("path", { className: lR.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function l$(e) {
    let { agents: t, active: n } = e,
        l = i.useMemo(() => (n ? t : lT), [n, t]),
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
    let p = u.slice(0, 3),
        g = u.length - p.length;
    return (0, a.jsxs)("span", {
        className: lR.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: s } = n;
                return (0, a.jsx)(
                    nJ.u,
                    {
                        asset: (0, a.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, a.jsx)("span", {
                            className: lR.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, a.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            g > 0
                ? (0, a.jsx)(b.E, {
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
function lD(e) {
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
            ((t = (r ?? lT).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lT),
                [t],
            ));
    return (0, a.jsxs)("ul", {
        className: lR.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, a.jsxs)(
                    "li",
                    {
                        className: u()(lR.AS, { [lR.J1]: "completed" === n }),
                        "data-arriving": o.has(e.id) ? "true" : void 0,
                        children: [
                            (0, a.jsx)(lL, { status: n }),
                            (0, a.jsx)(b.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lR.iV,
                                selectable: !0,
                                children: (0, a.jsx)("span", {
                                    className: lR.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, a.jsx)(l$, { agents: c.get(e.id) ?? lT, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, a.jsxs)("li", {
                      className: lR.AS,
                      "data-provisional": !0,
                      children: [
                          (0, a.jsx)(lL, { status: "pending" }),
                          (0, a.jsx)(b.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lR.iV,
                              selectable: !0,
                              children: (0, a.jsx)("span", { className: lR.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lO(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ed.intl.formatToPlainString(ec.default["P/I+JW"], { completed: u, total: o }),
        d = ed.intl.formatToPlainString(ec.default["7tzwKB"], { completed: u, total: o });
    return (0, a.jsx)(lP, {
        title: ed.intl.string(ec.default.RtzECX),
        meta: (0, a.jsx)(lM, { children: c }),
        superseded: s,
        className: lR.Nr,
        bodyClassName: lR.rf,
        beforeBody: r && !s ? (0, a.jsx)(lS.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, a.jsx)(lD, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lq = n(903847);
function lF(e) {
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
        [A, I] = i.useState(!1),
        [C, S] = i.useState(v);
    (C !== v && (S(v), v ? k(!0) : I(!1)),
        i.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        i.useEffect(() => {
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
        E = i.useCallback(() => b((e) => !e), []);
    return h
        ? (0, a.jsxs)("div", {
              className: lq.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, a.jsxs)("div", {
                      className: u()(lq.vK, { [lq.ho]: g && d, [lq.ET]: !d }),
                      children: [
                          null == c
                              ? (0, a.jsx)("ol", {
                                    className: u()(lq.Rk, n5.pj),
                                    "data-live": "true",
                                    children: (0, a.jsx)(n7, {
                                        glyph: (0, a.jsx)(lk, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, a.jsx)(ep.D, {
                                    className: lq.pZ,
                                    onClick: c,
                                    "aria-label": ed.intl.string(ec.default.hEK6qu),
                                    children: (0, a.jsx)("ol", {
                                        className: u()(lq.Rk, n5.pj),
                                        "data-live": "true",
                                        children: (0, a.jsx)(n7, {
                                            glyph: (0, a.jsx)(lk, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, a.jsx)(eh.m, {
                                    text: ed.intl.string(ec.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, a.jsx)(ep.D, {
                                        className: lq.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": ed.intl.string(ec.default.RtzECX),
                                        children: (0, a.jsx)(lI.ClipboardListIcon, {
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
                            className: u()(lq.vB, { [lq.pg]: v && A, [lq.ui]: !v }),
                            children: (0, a.jsx)(lO, {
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
let lU = new Map(),
    lG = (0, I.D)(() => ({ byMessageKey: {} }));
function lB(e, t) {
    let { [e]: n, ...l } = lG.getState().byMessageKey;
    lG.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lz = n(195880),
    lK = n(287111),
    lW = n(16619);
function lH(e) {
    let t = (0, lW.qh)("ConjureClarificationProjectPicker");
    return i.useMemo(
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
    lQ = !1;
function lJ() {
    for (let e of lZ) e();
}
function l0(e) {
    let t = lY.get(e);
    null != t && (clearTimeout(t.timer), lY.delete(e), lJ());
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
                                              : ((t.phase = "connecting"), lJ()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => l0(t.callerProjectId), 36e4)),
                                          lJ());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, lV.p)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (lY.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), lJ());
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void lJ());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), lJ());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? l0(t.callerProjectId)
                                          : ((t.phase = "connecting"), lJ());
                                  })(e)
                                : ((e.phase = "connecting"), lJ())));
                })(e, t));
    }
}
function l2(e) {
    let t = lY.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var l3 = n(515883);
function l4(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = i.useState(() => l2(e));
            return (
                i.useEffect(() => {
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
                return ed.intl.formatToPlainString(ec.default.OMUkXO, { names: t });
            case "publishing":
                return ed.intl.formatToPlainString(ec.default.sKTdqC, { names: t });
            case "connecting":
                return ed.intl.string(ec.default.DP2PAp);
            case "publish_failed":
                return ed.intl.formatToPlainString(ec.default.lIpyky, { names: t });
        }
    })(n);
    return "publish_failed" === n.phase
        ? (0, a.jsx)("div", {
              className: l3.lm,
              children: (0, a.jsx)(nW.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, a.jsxs)("div", {
              className: l3.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, a.jsx)(lC.y, { type: lC.t.SPINNING_CIRCLE_SIMPLE, className: l3.u1 }),
                  (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: l3.Pf,
                      children: l,
                  }),
                  (0, a.jsx)(th.K, {
                      icon: nH.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": ed.intl.string(ec.default.KQUuAZ),
                      onClick: () => {
                          l0(t);
                      },
                  }),
              ],
          });
}
var l5 = n(890497),
    l7 = n(103557),
    l6 = n(331322),
    l8 = n(150934),
    l9 = n(123292),
    re = n(845079),
    rt = n(29073),
    rn = n(590077);
function rl(e) {
    var t, n, l, r, s, o;
    let { projectId: d, request: f, canSend: m, onDismiss: h, onSent: g } = e,
        x = (function (e, t, n, l, r) {
            let a = lH(e),
                [s, u] = i.useState(null),
                [o, d] = i.useState([]),
                [f, m] = i.useState(t.prompt),
                [h, p] = i.useState(!0),
                [g, x] = i.useState(!1),
                [v, b] = i.useState(!1),
                j = i.useRef(new Map()),
                y = i.useRef(!1),
                w = i.useRef(!1),
                k = i.useMemo(() => a.filter((e) => !o.some((t) => t.target.projectId === e.projectId)), [a, o]),
                A = i.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                I = i.useMemo(() => {
                    let e = s ?? A;
                    return k.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [s, A, k]),
                C = i.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                S = (0, c.cf)(
                    [e5.Ay],
                    () => Object.fromEntries(C.map((e) => [e.projectId, e5.Ay.getProject(e.projectId) ?? null])),
                    [C],
                ),
                N = (0, c.cf)(
                    [tG.A],
                    () => Object.fromEntries(C.map((e) => [e.projectId, tG.A.getPublishStatus(e.projectId)])),
                    [C],
                ),
                E = i.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = i.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                M = i.useMemo(
                    () =>
                        null != r
                            ? []
                            : C.filter((e) => {
                                  let t = S[e.projectId];
                                  if (null == t || !(0, e5.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, S, N, C],
                ),
                P = i.useMemo(
                    () => M.filter((e) => _.has(e.projectId) || N[e.projectId]?.publishState === "live_outdated"),
                    [_, M, N],
                ),
                R = M.length > 0,
                T = i.useCallback((e) => {
                    u(e.slice(0, 10));
                }, []),
                L = f.trim(),
                $ = n && !g && (C.length > 0 ? "" !== L : o.length > 0),
                D = i.useCallback(
                    (t) => {
                        if (!w.current)
                            if (((w.current = !0), x(!0), null != r)) r(t.map((e) => e.target));
                            else {
                                let n = new Set(P.map((e) => e.projectId)),
                                    l = new Set(M.filter((e) => h || !n.has(e.projectId)).map((e) => e.projectId)),
                                    r = l.size > 0;
                                (!(function (e, t, n) {
                                    let { publishAfterUpdate: l, publishProjectIds: r } = n;
                                    if (0 === t.length) return;
                                    (lQ ||
                                        ((lQ = !0),
                                        lX.h.subscribe("CONJURE_TURN_SETTLED", l1),
                                        lX.h.subscribe("CONJURE_TURN_NOTIFICATION", l1),
                                        lX.h.subscribe("CONJURE_CHAT_TURN_FINISHED", l1)),
                                        l0(e));
                                    let a = {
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
                                    (lY.set(e, a), lJ());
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
                                                            ed.intl.formatToPlainString(ec.default.tcDZw9, {
                                                                name: e.name,
                                                                projectId: e.projectId,
                                                            }),
                                                        )
                                                        .join(", "),
                                                    r = ed.intl.formatToPlainString(ec.default.jZlNst, { targets: l });
                                                return `${r}

${t}`;
                                            }).join("\n\n");
                                        })(t),
                                    ));
                            }
                    },
                    [P, r, e, h, M],
                ),
                O = i.useCallback(() => {
                    let t, n;
                    if (!$) return;
                    if (0 === C.length) return void D(o);
                    (x(!0), b(!1));
                    let l =
                        ((t = e5.Ay.getProject(e)?.name ?? e),
                        (n = ed.intl.formatToPlainString(ec.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        C.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lz.m)() }), j.current.set(e.projectId, t)),
                                (0, lV.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = C.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === C.length || y.current) {
                            n.length > 0 && D(n);
                            return;
                        }
                        (d(n), u(C.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [$, D, o, e, C, L]),
                q = i.useCallback(() => {
                    ((y.current = !0), o.length > 0 && !g && D(o), l());
                }, [D, o, l, g]);
            return {
                projects: k,
                targets: C,
                targetProjects: S,
                targetIds: I,
                setTargetIds: T,
                prompt: f,
                setPrompt: m,
                canPublishTargets: R,
                driftTargets: P,
                publishAfterUpdate: h,
                setPublishAfterUpdate: p,
                sending: g,
                failed: v,
                canSubmit: $,
                submit: O,
                dismiss: q,
            };
        })(d, f, m, h, g),
        v = x.targets.length > 0 && "" !== x.prompt.trim() && null == g,
        [j, y] = i.useState(!v),
        w = j || !v || x.failed,
        k = x.driftTargets.length > 0,
        A = x.canPublishTargets && x.publishAfterUpdate,
        I = i.useMemo(
            () =>
                x.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [x.projects],
        ),
        C = `${f.id}-heading`,
        S =
            w && 0 === x.targets.length
                ? f.summary
                : ((t = x.targets),
                  (n = f.summary),
                  1 === t.length
                      ? ed.intl.formatToPlainString(ec.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? ed.intl.formatToPlainString(ec.default["xFr/Q+"], { count: t.length })
                        : n),
        N =
            null == g
                ? 1 === (l = x.targets).length
                    ? ed.intl.formatToPlainString(ec.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? ed.intl.string(ec.default["8uZLia"])
                      : null
                : null;
    return (0, a.jsxs)("section", {
        className: u()(rt.nd, rt.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": f.id,
        children: [
            (0, a.jsxs)("div", {
                className: rt.wx,
                children: [
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: rt.TK,
                        children: S,
                    }),
                    (0, a.jsx)(th.K, {
                        icon: nH.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: x.dismiss,
                        "aria-label": ed.intl.string(ec.default.KQUuAZ),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: rn.rf,
                children: [
                    w
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  0 === I.length
                                      ? (0, a.jsx)(b.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: ed.intl.string(ec.default.TbbzW5),
                                        })
                                      : (0, a.jsx)(l5.Z, {
                                            label: ed.intl.string(ec.default["29gr8j"]),
                                            placeholder: ed.intl.string(ec.default.twlOb6),
                                            options: I,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...x.targetIds],
                                            onSelectionChange: x.setTargetIds,
                                            disabled: x.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, a.jsx)(l7.f, {
                                      label: ed.intl.string(ec.default.XZNsDA),
                                      value: x.prompt,
                                      onChange: x.setPrompt,
                                      maxLength: 4e3,
                                      disabled: x.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: x.failed ? ed.intl.string(ec.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, a.jsxs)(l6.B, {
                              gap: 10,
                              children: [
                                  (0, a.jsx)("div", {
                                      className: rn.zV,
                                      children: x.targets.map((e) => {
                                          let t = x.targetProjects[e.projectId];
                                          return (0, a.jsxs)(
                                              "div",
                                              {
                                                  className: rn.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, a.jsx)(re.A, { project: t, size: "header" })
                                                          : (0, a.jsx)("span", {
                                                                className: rn.Pz,
                                                                children: (0, a.jsx)(tg.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: np.A.colors.INTERACTIVE_ICON_DEFAULT,
                                                                }),
                                                            }),
                                                      (0, a.jsx)(b.E, {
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
                                  (0, a.jsx)(b.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: f.summary,
                                  }),
                              ],
                          }),
                    k
                        ? (0, a.jsxs)(l6.B, {
                              gap: 4,
                              children: [
                                  (0, a.jsx)(l8.S, {
                                      label:
                                          1 === (r = x.driftTargets).length
                                              ? ed.intl.formatToPlainString(ec.default.lOHlck, { name: r[0].name })
                                              : ed.intl.string(ec.default["6rbn4J"]),
                                      checked: x.publishAfterUpdate,
                                      disabled: x.sending,
                                      onChange: x.setPublishAfterUpdate,
                                  }),
                                  A
                                      ? (0, a.jsx)(b.E, {
                                            variant: "body-xs/normal",
                                            color: "text-feedback-warning",
                                            children:
                                                1 === (s = x.driftTargets).length
                                                    ? ed.intl.formatToPlainString(ec.default.am3RPD, {
                                                          name: s[0].name,
                                                      })
                                                    : ed.intl.string(ec.default.PpgWc1),
                                        })
                                      : null != N
                                        ? (0, a.jsx)(b.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: N,
                                          })
                                        : null,
                              ],
                          })
                        : x.canPublishTargets || w || null == N
                          ? null
                          : (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: N }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: rt.qr,
                children: [
                    v
                        ? (0, a.jsx)(l9.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: w
                                  ? ed.intl.string(ec.default["h/6q4B"])
                                  : ((o = x.targets),
                                    ed.intl.string(1 === o.length ? ec.default.Yj0oT9 : ec.default.hGUZMk)),
                              disabled: x.sending,
                              onClick: () => y((e) => !e),
                          })
                        : null,
                    (0, a.jsx)("div", {
                        className: rt.zt,
                        children: (0, a.jsx)(p.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                x.targets.length > 0
                                    ? ed.intl.string(ec.default.huArw2)
                                    : ed.intl.string(ec.default.gG4j6o),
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
var rr = n(47167),
    ra = n(734057),
    ri = n(994500),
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
                  var r, a;
                  let i = (n + e) % l.length;
                  if (((r = l[i]), (a = t[l[i].id]), !0 !== r.optional && (null == a || "" === a.text.trim())))
                      return i;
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
        a = e.options.filter((e) => t.includes(e.id)).map((e) => e.label);
    return {
        kind: "multi",
        optionIds: t,
        ...("" === r ? {} : { custom: r }),
        ...(null == l ? {} : { attachment: l.attachment }),
        text: [...a, ...(null == l ? [] : [l.text]), ...("" === r ? [] : [r])].join(", "),
    };
}
let rh = {
    [e9.rbe.GUILD_TEXT]: "text",
    [e9.rbe.GUILD_VOICE]: "voice",
    [e9.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [e9.rbe.GUILD_STAGE_VOICE]: "stage",
    [e9.rbe.GUILD_FORUM]: "forum",
    [e9.rbe.GUILD_MEDIA]: "media",
};
function rp(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = ra.A.getChannel(t)?.type) ? void 0 : rh[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = k.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let rg = { channel: "#", role: "@", user: "@", project: "", server: "" },
    rx = {
        channel: [ec.default["9+dfPT"], ec.default.pGSJqE],
        role: [ec.default["2VkCoD"], ec.default.c8YlX8],
        user: [ec.default.GZIAxl, ec.default["4bptbQ"]],
        project: [ec.default.twlOb6, ec.default.twlOb6],
        server: [ec.default.ZWXDeI, ec.default.ZWXDeI],
    };
function rv(e, t) {
    return ed.intl.string(rx[e][+!!t]);
}
var rb = n(658675),
    rj = n(22231),
    ry = n(900797),
    rw = n(762026),
    rk = n(921853),
    rA = n(377626);
function rI(e) {
    let { flow: t, play: n } = e;
    return (0, a.jsxs)("span", {
        className: rA.M3,
        "aria-hidden": !0,
        children: [
            (0, a.jsx)("span", { className: rA.n8 }),
            "gets" === t || "both" === t
                ? (0, a.jsx)("span", {
                      className: rA.xk,
                      children: (0, a.jsx)(rk.ChevronSmallLeftIcon, { size: "xxs", color: np.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, a.jsx)("span", {
                      className: rA.WO,
                      children: (0, a.jsx)(n3.ChevronSmallRightIcon, { size: "xxs", color: np.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, a.jsx)("span", { className: rA.xA, "data-flow": t }, n) : null,
        ],
    });
}
var rC = n(900276);
function rS(e) {
    let { name: t, project: n } = e;
    return (0, a.jsxs)("div", {
        className: rC.yA,
        children: [
            null != n
                ? (0, a.jsx)(re.A, { project: n, size: "header" })
                : (0, a.jsx)("div", {
                      className: rC.Pz,
                      children: (0, a.jsx)(tg.AppsIcon, { size: "xxs", color: np.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, a.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function rN(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: s } = e,
        [u, o] = i.useState(0);
    return (0, a.jsxs)("div", {
        className: rC.wx,
        role: "img",
        "aria-label": (0, rw.XK)({ caller: t, target: n }, s),
        onMouseEnter: () => o((e) => e + 1),
        children: [
            (0, a.jsx)(rS, { name: t, project: l }),
            (0, a.jsx)(rI, { flow: s, play: u }),
            (0, a.jsx)(rS, { name: n, project: r }),
        ],
    });
}
var rE = n(985965),
    r_ = n(831819);
function rM(e) {
    let { link: t } = e;
    return (0, a.jsx)("div", {
        className: r_.N,
        children: (0, a.jsxs)(l6.B, {
            gap: 4,
            children: [
                (0, a.jsx)(rN, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, a.jsx)(rE.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var rP = n(155078);
function rR(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rT = [];
function rL(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ed.intl.string(ec.default.ZZ641e)
          : ed.intl.string(1 === e.options.length ? ec.default["2g3gk9"] : ec.default.dkzChE);
}
let r$ = {};
function rD(e) {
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
var rq = n(682163),
    rF = n(300344),
    rU = n(614733),
    rG = n(904363),
    rB = n(950902),
    rz = n(136722),
    rK = n(778858),
    rW = n(808728),
    rH = n(696451),
    rV = n(488926),
    rX = n(246338);
let rY = rz.kg(e9.xBc.VIEW_CHANNEL, e9.xBc.SEND_MESSAGES);
var rZ = n(384017);
function rQ(e) {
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
        return rp(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rZ.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, a.jsx)(l5.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, a.jsx)(l5.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function rJ(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, rF.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: a, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === a.input && "safety_alerts_channel" === a.default),
                (n = (0, c.bG)(
                    [e5.Ay],
                    () => {
                        let e = t ? e5.Ay.getProject(l) : null;
                        return null == e ? null : (0, tF.ug)(e);
                    },
                    [l, t],
                )),
                i.useEffect(() => {
                    null == r || null == n || rH.Ay.isMember(r, n) || rK.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [rW.A, rH.Ay, e3.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = e3.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rW.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let i = (0, rX.Lp)(l, a.channel_filter).find((t) => t.id === e);
                        if (null == i) return null;
                        if (null != n && rH.Ay.isMember(r, n))
                            return rV.$3({ permission: rY, user: n, context: i }) ? i : null;
                        let s = i.permissionOverwrites[r]?.deny ?? rz.BY;
                        return rz.X8(s, rY) ? null : i;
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
                            o(((e = []), rp("channel", [d.id], () => (0, rr.m1)(d, k.default, ri.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, a.jsx)(rQ, { ...r, guildId: n, options: s, placeholder: rv("channel", !0 === r.question.multi_select) });
}
function r0(e) {
    let { guildId: t, ...n } = e,
        l = (0, rG.A)(t);
    return (0, a.jsx)(rQ, { ...n, guildId: t, options: l, placeholder: rv("role", !0 === n.question.multi_select) });
}
function r1(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rU.A)(t);
    return (0, a.jsx)(rQ, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: rv("user", !0 === n.question.multi_select),
    });
}
function r2(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lH(t),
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
    return 0 === s.length ? n : (0, a.jsx)(rQ, { ...l, options: s, placeholder: rv("project", !1) });
}
function r3(e) {
    let t = e.target;
    (0, t5.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function r4(e) {
    let { fallback: t, ...n } = e,
        l = (0, lW.z9)("ConjureClarificationEntityPicker"),
        r = i.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rq.Ay, { guild: e, size: rq.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, a.jsx)("div", {
              onFocus: r3,
              onMouseUp: r3,
              children: (0, a.jsx)(rQ, { ...n, options: r, placeholder: rv("server", !1) }),
          });
}
function r5(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rB.Tj)(t, !0);
    if ("project" === l.question.input) return (0, a.jsx)(r2, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, a.jsx)(r4, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, a.jsx)(rJ, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, a.jsx)(r0, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, a.jsx)(r1, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var r7 = n(87221),
    r6 = n(771871),
    r8 = n(26430),
    r9 = n(750943),
    ae = n(173936),
    at = n(95477),
    an = n(490707),
    al = n(907702);
function ar(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: o, handleError: c } = (0, an._)(t, n),
        [d, f] = i.useState(null),
        m = null != s && d === s;
    return o
        ? (0, a.jsxs)("span", {
              className: u()(al.Gt, al.b6),
              children: [
                  (0, a.jsx)(r7.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ed.intl.string(ec.default.lhgD88),
                  }),
              ],
          })
        : (0, a.jsx)("span", {
              className: u()(al.Gt, { [al.iP]: !m }),
              children:
                  null != s
                      ? (0, a.jsx)("img", {
                            src: s,
                            alt: l,
                            className: al.Sl,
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
function aa(e) {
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
            onMeasured: p,
            onRemove: g,
        } = e,
        x = ed.intl.formatToPlainString(ec.default.JGjZMs, { answer: r.label });
    return (0, a.jsxs)("div", {
        className: u()(al.Vs, { [al.Q9]: s, [al.RX]: o }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, a.jsxs)(ep.D, {
                className: u()(al.Up, { [al.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: o ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": ed.intl.formatToPlainString(ec.default.AQbxhf, { answer: r.label }),
                "aria-disabled": o,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, a.jsxs)("span", {
                        className: al.$_,
                        children: [
                            null != r.image
                                ? (0, a.jsx)(ar, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, a.jsx)("span", { className: al.Gt }),
                            (0, a.jsx)("span", {
                                className: al.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, a.jsx)(rb.P, { checked: s, disabled: o })
                                    : (0, a.jsx)(r6.T, { checked: s, disabled: o }),
                            }),
                        ],
                    }),
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: al.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rP.E)(t) : "")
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
                ? (0, a.jsx)("span", {
                      className: al.B4,
                      children: (0, a.jsx)(eh.m, {
                          text: ed.intl.string(ec.default.HQEXJM),
                          children: (0, a.jsx)(th.K, {
                              icon: nm.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: g,
                              disabled: o,
                              "aria-label": ed.intl.string(ec.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, a.jsx)("span", {
                        className: al.B4,
                        children: (0, a.jsx)(eh.m, {
                            text: ed.intl.string(ec.default["4/eeDD"]),
                            children: (0, a.jsx)(th.K, {
                                icon: r8.MaximizeIcon,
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
function ai(e) {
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
                      label: ed.intl.string(ec.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = i.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t9.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, n8.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        a = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, lt.B)(t, n[l].image.attachment_id),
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
        className: al.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, a.jsxs)("div", {
                      ref: h,
                      className: u()(al.fF, "gallery" === m ? al.nV : al.nM, { [al.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, a.jsx)(
                                  aa,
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
                                    aa,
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
            (0, a.jsx)(as, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ed.intl.string(/\bicons?\b/i.test(n.question) ? ec.default.qU4WN6 : ec.default.cbMDDB),
            }),
        ],
    });
}
function as(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = i.useRef(null),
        [o, c] = i.useState(!1),
        [d, f] = i.useState(""),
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
        className: al.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, a.jsxs)("div", {
                className: al.QJ,
                children: [
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: r9.ImagePlusIcon,
                        text: s,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => u.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, a.jsx)(p.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: ae.LinkIcon,
                              text: ed.intl.string(ec.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, a.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: al.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lK.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, a.jsxs)("div", {
                      className: al.vG,
                      children: [
                          (0, a.jsx)("div", {
                              className: al.Hs,
                              children: (0, a.jsx)(at.k, {
                                  label: ed.intl.string(ec.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: ed.intl.string(ec.default.AVhvn8),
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
                              className: al.gd,
                              children: [
                                  (0, a.jsx)(p.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ed.intl.string(ec.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, a.jsx)(l9.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: ed.intl.string(ec.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, a.jsx)(b.E, {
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
function au(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: o } = e,
        c = i.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, a.jsxs)(ep.D, {
        className: u()(rZ.uK, { [rZ.ue]: l, [rZ.h4]: !0 === o }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": ed.intl.formatToPlainString(d ? ec.default["2p6UFz"] : ec.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != o ? "checkbox" : void 0,
        "aria-checked": o,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != o
                ? (0, a.jsx)("span", { className: rZ.dy, children: (0, a.jsx)(rb.P, { checked: o, disabled: l }) })
                : (0, a.jsx)("span", { className: rZ.Gy, "aria-hidden": !0, children: n }),
            (0, a.jsxs)("span", {
                className: rZ.qO,
                children: [
                    (0, a.jsx)("span", {
                        className: rZ.l8,
                        children: (0, a.jsx)(b.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rZ.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, a.jsx)(b.E, {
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
                ? (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: rZ.rM,
                      children: ed.intl.string(ec.default.zku6r1),
                  })
                : null,
        ],
    });
}
function ao(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return rR(n)
        ? (0, a.jsx)(ai, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: s, own: u })
        : (0, a.jsx)(a.Fragment, {
              children: n.options.map((e, t) =>
                  (0, a.jsx)(
                      au,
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
let ac = [],
    ad = [];
function af(e) {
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
        f = !0 === n.multi_select ? ed.intl.string(ec.default.tE8qbz) : rL(n);
    return (0, a.jsxs)("div", {
        className: u()(rZ.Ge, rZ.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, a.jsx)(b.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rZ.aK,
                      children: f,
                  }),
            (0, a.jsx)(ao, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: rO(o, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rR(n))
                ? null
                : (0, a.jsxs)("div", {
                      className: rZ.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rZ.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(rj.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, a.jsx)("span", { className: u()(rZ.Pu, rZ.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, a.jsx)("div", {
                      className: rZ.$0,
                      children: (0, a.jsx)(l9.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: ed.intl.string(ec.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function am(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: s } = e,
        [o, d] = i.useState({}),
        [f, m] = i.useState({}),
        [h, g] = i.useState({}),
        [x, v] = i.useState(() =>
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
                                let l = ru(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, a] = i.useState({}),
                s = i.useRef(new Set());
            i.useEffect(() => {
                for (let e of Object.values(l))
                    s.current.has(e.key) ||
                        (s.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, rs.LW)(e, t);
                                a((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let u = (0, c.cf)(
                [e5.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e5.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: r$,
                linkFor: i.useCallback(
                    (a) => {
                        let i = l[a],
                            s = null == i ? null : r[i.key],
                            o = n[a]?.[0]?.name,
                            c = u[e]?.name;
                        if (null == i || null == s || null == o || null == c) return null;
                        let d = i.caller === e,
                            f = u[i.caller],
                            m = {
                                caller: d ? c : o,
                                target: d ? o : c,
                                targetLive: s.live,
                                targetHasPreview: s.hasPreview,
                                callerHasPreview: null == f || (0, eH._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === a);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: u[i.target] ?? null,
                            flow: h?.link_flow ?? s.flow,
                            purpose: (0, rw.xP)(h?.link_purpose ?? s.purpose),
                        };
                    },
                    [t, n, l, e, u, r],
                ),
            };
        })(n, l, x),
        [A, I] = i.useState(!1),
        [C, S] = i.useState(0),
        [N, E] = i.useState(null),
        [_, M] = i.useState(null),
        [P, R] = i.useState(null),
        [T, L] = i.useState(!1),
        $ = i.useRef(null),
        [D, O] = i.useState(null),
        q = i.useRef(null),
        F = i.useRef(0),
        U = null == r,
        G = l.questions.length,
        B = Math.min(C, G - 1),
        z = l.questions[B],
        [K, W] = i.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = i.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = rR(z),
        J = Z ? ed.intl.string(ec.default.tE8qbz) : rL(z),
        ee = Z
            ? (h[z.id] ?? ac)
            : ((t = o[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rT),
        et = (function (e, t, n) {
            let [l, r] = i.useState({}),
                [a, s] = i.useState({}),
                [u, o] = i.useState({}),
                c = ed.intl.string(ec.default.wTsP5l),
                d = i.useCallback((e) => l[e] ?? null, [l]),
                f = i.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : rD(t[e.id])),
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
                        if (u) return rO(h, f(i));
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
                                    null != l && (0, t9.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t9.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rD(e[d])) return e;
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
                                                error: { source: "upload", text: ed.intl.string(ec.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                p({ busy: "link", error: null }),
                                (0, t9.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        p({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : ed.intl.string(ec.default.l79PMc),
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
        })(n, o, d),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ea } = (0, n4.Q)(z.question),
        ei = er === z.question,
        es = ei && V?.id === z.id && V.truncated;
    i.useLayoutEffect(() => {
        if (null == D || H || !ei) return;
        function e() {
            if (null == D) return;
            let e = D.scrollHeight > D.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(D), () => t.disconnect());
    }, [ei, D, z.id, H]);
    let eu = ed.intl.string(H ? ed.t.iTcuma : ed.t.dcl9MQ),
        eo = i.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let a = rf(t, n);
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
                                    ? i()
                                    : Promise.allSettled(
                                          s.map((e) => {
                                              let { target: t, caller: n, ...l } = e;
                                              return (0, rs.Ol)(t, n, l);
                                          }),
                                      ).then(i));
                        }
                    })(n, l, e, w, r);
            },
            [l, w, r, n],
        ),
        ef = i.useCallback(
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
        em = i.useCallback(() => {
            let e = $.current,
                t = q.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    i.useLayoutEffect(() => {
        let e = $.current,
            t = q.current;
        if (null == e || null == t) return;
        em();
        let n = new ResizeObserver(em);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [em]);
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
                let t = rd(l, e, B);
                null == t ? eo(e) : ef(t, t < B ? "back" : "forward");
            },
            [l, B, eo, ef],
        ),
        ev = i.useCallback(
            (e) => {
                if (U) return;
                let t = { ...o, [z.id]: e };
                (d(t), ex(t));
            },
            [ex, o, U, z.id],
        ),
        eb = i.useCallback(() => {
            U || 0 === B || ef(B - 1, "back");
        }, [U, B, ef]),
        ej = B > 0 && !U,
        ey = i.useCallback(
            (e) => {
                m((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? U || d((e) => ({ ...e, [z.id]: t })) : ev(t);
            },
            [U, Q, z.id, ev],
        ),
        ew = i.useCallback(() => {
            (m((e) => ({ ...e, [z.id]: "" })), ev({ kind: "custom", text: ed.intl.string(ec.default.zxSq2q) }));
        }, [z.id, ev]),
        { multiPartFor: ek } = et,
        eA = i.useMemo(() => (Z ? rm(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eI = x[z.id] ?? ad,
        eC = k(z.id),
        eS = i.useMemo(() => {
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
                          ...eI.map((t) => (t.name.startsWith(rg[e]) ? t.name : `${rg[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eI, z.id, z.input]),
        eN = i.useCallback(
            (e, t) => {
                (v((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = i.useCallback(() => I(!0), []),
        e_ = i.useCallback(() => I(!1), []),
        eM = et.controlsFor(z, U),
        eP = i.useMemo(() => {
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
                        return { kind: "image", attachment: t.attachment, text: ed.intl.string(ec.default.wTsP5l) };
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
                        ? rm(z, [t.optionId], Y)
                        : rm(z, [], Y, t)
            );
        }, [o, Y, z]),
        eR = i.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eS, eA ?? eP, Y),
            [Y, eA, eP, eS],
        ),
        eT = i.useCallback(() => {
            null != eR && ev(eR);
        }, [eR, ev]),
        [eL, e$] = i.useState(!1),
        [eD, eO] = i.useState(!1);
    i.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => e$(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eq = i.useCallback(() => {
            null != s && (eO(!0), setTimeout(s, 150));
        }, [s]),
        eF = eR ?? (null == eS && null == eA ? (o[z.id] ?? null) : null),
        eU = i.useMemo(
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
                      })(l, o, B)
                    : null,
            [o, l, B, eF],
        ),
        eG = null != eU,
        eB = (null != eF || eG) && !U,
        ez = B === G - 1,
        eK = i.useCallback(() => {
            U || (null != eF ? ev(eF) : null != eU && (d(eU), ex(eU)));
        }, [ex, U, eF, ev, eU]),
        eW = i.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t5.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t5.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t5.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && eB && (e.preventDefault(), eK())));
            },
            [ej, eB, eb, eK],
        ),
        eV =
            Q && !0 !== z.upload
                ? null
                : (0, a.jsxs)("div", {
                      className: rZ.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rZ.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(rj.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, a.jsx)(nt.y, {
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
                              placeholder: ed.intl.string(ro(z) ? ec.default.yLN1x6 : ec.default["tOC+tn"]),
                              "aria-label": ed.intl.formatToPlainString(ec.default["4JeYPB"], { question: z.question }),
                              disabled: U,
                              rows: 1,
                              className: rZ.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, a.jsxs)("section", {
        className: u()(rZ.$O, { [rZ.fI]: eL && !eD, [rZ.Oh]: eD }),
        role: "dialog",
        "aria-label": z.question,
        "data-conjure-clarification": l.id,
        "data-state": U ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": A && !T ? "true" : void 0,
        "data-step": B,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, a.jsxs)("div", {
                className: rZ.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, a.jsxs)("div", {
                        ref: $,
                        className: rZ.wx,
                        children: [
                            (0, a.jsx)(b.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: u()(rt.TK, rZ.R_, { [rZ.TB]: "exit" === ea, [rZ.JU]: "enter" === ea }),
                                children: er,
                            }),
                            es || H
                                ? (0, a.jsx)("div", {
                                      className: rt.Q7,
                                      children: (0, a.jsx)(eh.m, {
                                          text: eu,
                                          children: (0, a.jsx)(th.K, {
                                              icon: H ? ry.ChevronSmallUpIcon : n2.ChevronSmallDownIcon,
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
                                : (0, a.jsx)(ep.D, {
                                      className: u()(rt.gb, rt.Q7),
                                      onClick: eq,
                                      "aria-label": ed.intl.string(ec.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, a.jsx)(nH.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: rZ.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, a.jsxs)("div", {
                            className: rZ.I,
                            children: [
                                (0, a.jsxs)("div", {
                                    ref: q,
                                    className: rZ.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, a.jsx)(b.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rZ.aK,
                                                  children: J,
                                              }),
                                        (0, a.jsx)(ao, {
                                            projectId: n,
                                            question: z,
                                            selected: ee,
                                            disabled: U,
                                            onPick: (e) =>
                                                Z
                                                    ? g((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [z.id]:
                                                                  ((n = t[z.id] ?? ac),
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
                                            ? (0, a.jsx)(r5, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eI,
                                                  disabled: U,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: rc(z) ? null : eV,
                                              })
                                            : null,
                                        null != eC ? (0, a.jsx)(rM, { link: eC, disabled: U }) : null,
                                        null != z.note
                                            ? (0, a.jsx)(b.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rZ.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        rc(z) ? eV : null,
                                        !0 === z.upload
                                            ? (0, a.jsx)("div", {
                                                  className: rZ.$0,
                                                  children: (0, a.jsx)(l9.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: ed.intl.string(ec.default.zxSq2q),
                                                      disabled: U,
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
                                          af,
                                          {
                                              projectId: n,
                                              question: _.question,
                                              draft: _.draft,
                                              selected: _.selected,
                                              ownImage: _.ownImage,
                                              ownSelected: _.ownSelected,
                                              direction: _.direction,
                                              disabled: U,
                                          },
                                          _.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            G > 1 || Z || Q || null != z.input || !0 === z.optional || ro(z)
                ? (0, a.jsxs)("div", {
                      className: rt.qr,
                      children: [
                          (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  G > 1
                                      ? ed.intl.formatToPlainString(ec.default.yzYUjq, { index: B + 1, total: G })
                                      : null,
                          }),
                          (0, a.jsxs)("div", {
                              className: rt.zt,
                              children: [
                                  ej
                                      ? (0, a.jsx)(l9.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: ed.intl.string(ec.default.Pk5lfA),
                                            onClick: eb,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, a.jsx)(p.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ez
                                          ? ed.intl.string(ed.t.geKm7t)
                                          : ed.intl.string(eG ? ec.default.ZcrbKz : ec.default.w1nRmT),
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
var ah = n(557744),
    ap = n(223347),
    ag = n(611599);
n(205816);
var ax = n(155718),
    av = n(886094);
function ab(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let aj = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function ay(e) {
    let t = Object.hasOwn(aj, e) ? aj[e] : e;
    return Object.hasOwn(e9.xBc, t) ? e9.xBc[t] : null;
}
function aw(e) {
    return e.type === ax.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === ax.kc.USER || e.type === ax.kc.MESSAGE
          ? ""
          : "/";
}
let ak = new ag.Vy("allowConjurePlanPermissions"),
    aA = new Map();
async function aI(e, t) {
    if (aA.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e5.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, e7.Qq)(e5.Ay.getIntegrationStatus(e)))
            try {
                await (0, tT.U1)(e);
            } catch (e) {
                ak.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e5.Ay.getProject(e),
                r = l?.guild_id == null ? null : e3.A.getGuild(l.guild_id),
                a = e5.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e7.Qq)(a)) return null;
            let i = rz.WQ(rz.iu(a?.approved_bot_permissions ?? "0"), rz.iu(a?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = ay(t);
                    return null == n || rz.aI(n, e9.xBc.ADMINISTRATOR) || rz.X8(i, n) ? e : rz.WQ(e, n);
                }, rz.BY);
            return rz.aI(s, rz.BY) ? null : (0, tF.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tT.rj)(e, l);
            } catch (e) {
                ak.warn("Could not allow the plan permissions", e);
            }
    })();
    aA.set(e, n);
    try {
        return (await n, !0);
    } finally {
        aA.get(e) === n && aA.delete(e);
    }
}
function aC(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nZ.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var aS = n(890698),
    aN = n(27232),
    aE = n(505930);
let a_ = [1, 2, 3, 4, 5];
n(786986);
var aM = n(693654);
function aP(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = i.useId(),
        o = i.useId();
    return (0, a.jsxs)("div", {
        className: aM.zm,
        children: [
            (0, a.jsx)(b.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, aS.wy)(t) }),
            (0, a.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: aM.uf,
                children: a_.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? aN.StarIcon : aE.StarOutlineIcon;
                    return (0, a.jsxs)(
                        "label",
                        {
                            className: aM.uK,
                            children: [
                                (0, a.jsx)("input", {
                                    type: "radio",
                                    name: o,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: aM.hF,
                                    "aria-label": (0, aS.MF)(t, e),
                                }),
                                (0, a.jsx)("span", {
                                    className: u()(aM.d4, { [aM.cO]: i }),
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
function aR(e) {
    let { pending: t } = e,
        n = (0, aS.PM)(t),
        l = i.useId();
    return (0, a.jsxs)("section", {
        className: aM.Nr,
        "aria-labelledby": l,
        children: [
            (0, a.jsx)("div", {
                className: aM.X8,
                children: (0, a.jsx)(eh.m, {
                    text: ed.intl.string(ed.t.WAI6xu),
                    asContainer: !0,
                    children: (0, a.jsx)(th.K, {
                        "aria-label": ed.intl.string(ed.t.WAI6xu),
                        icon: nH.XSmallIcon,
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
                        className: aM.wx,
                        children: [
                            (0, a.jsx)(v.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: ed.intl.string(ec.default.GVLtfq),
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ed.intl.string(ec.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, a.jsxs)(l6.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, a.jsx)(
                                    aP,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, a.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ed.intl.string(ec.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, a.jsx)(l7.f, {
                        label: ed.intl.string(ec.default.d28g0o),
                        placeholder: ed.intl.string(ec.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, a.jsx)(l6.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, a.jsx)(p.$, {
                            variant: "primary",
                            size: "sm",
                            text: ed.intl.string(ec.default.CYQood),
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
var aT = n(894443),
    aL = n(525530),
    a$ = n(564963),
    aD = n(442331),
    aO = n(513425);
function aq(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ed.intl.string(ec.default.F2yVHg) };
}
var aF = n(512976),
    aU = n(661095);
let aG = new Set(),
    aB = new Set();
function az(e) {
    return (
        aB.add(e),
        () => {
            aB.delete(e);
        }
    );
}
function aK(e) {
    if (!aG.has(e)) for (let t of ((aG = new Set([...aG, e])), aB)) t();
}
function aW() {
    return i.useSyncExternalStore(az, () => aG);
}
function aH(e) {
    if ("assistant" !== e.role) return null;
    let t = aq(e.projectEvent);
    return null != t ? t : (0, nZ.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function aV(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let a = e.length - 1; a >= 0; a--) {
        let i = e[a],
            s = null != i ? aH(i) : null;
        if (null == i || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(i.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function aX(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ed.intl.string(ec.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let a = e[r];
                null != a &&
                    ("user" === a.role ? (l = l || a.content.trim() === n) : l && null != aH(a) && t.add(a.id));
            }
            return t;
        })(t).has(e)
    );
}
let aY = [];
function aZ(e, t, n) {
    let l = aW(),
        r = (0, c.bG)([aO.A], () => null != n && aX(n, aO.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([aO.A], () => null != n && aV(aO.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [aD.A, ra.A],
            () => {
                var n;
                let l = aD.A.getSettings(e);
                return null == t || null == l
                    ? aY
                    : ((n = (e) => ra.A.getChannel(e)?.name ?? null),
                      (0, aF.f8)(t, l).flatMap((e) => {
                          let t = (0, aF.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: ed.intl.formatToPlainString(ec.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? ed.intl.string(ec.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return ed.intl.string(
                                                                      !0 === t
                                                                          ? ec.default.nXtpn3
                                                                          : ec.default["0vfaMW"],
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
                                                                              : ed.intl.string(ec.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? ed.intl.string(ec.default.nEv677)
                                                                      : ed.intl.string(ec.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return ed.intl.string(ec.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, aU.MQ)(l, t.def), n),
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
function aQ(e, t) {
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
            let l = (0, aF.f8)(e, t);
            return l.length > 0 && 0 === (0, aF.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? a
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, aF.xn)(n, t),
        needed: (0, aF.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let aJ = new Set();
function a0(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, t7.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, a.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tZ.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => aK(i) : void 0,
    });
}
var a1 = n(694264);
function a2(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = i.useCallback(() => a0(t, n.form), [n, t]),
        s = ed.intl.string(ec.default.DLw3tf);
    return (0, a.jsxs)("section", {
        className: a1.M,
        "aria-label": s,
        children: [
            (0, a.jsxs)("div", {
                className: a1.P,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: ed.intl.formatToPlainString(ec.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, a.jsx)(p.$, { variant: "primary", size: "sm", text: ed.intl.string(ec.default.OCzOAI), onClick: r }),
            (0, a.jsx)(eh.m, {
                text: ed.intl.string(ec.default["920tul"]),
                asContainer: !0,
                children: (0, a.jsx)(th.K, {
                    "aria-label": ed.intl.string(ec.default["920tul"]),
                    icon: nH.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var a3 = n(975571),
    a4 = n(427123);
let a5 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var a7 = n(874421),
    a6 = n(932111),
    a8 = n(940874);
function a9(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, a8.tp)(e, t.id, n);
}
var ie = n(404373),
    it = n(89222);
function il(e) {
    return "" !== it.A.getDraft(e).trim();
}
var ir = n(29080);
function ia(e) {
    var t;
    let n,
        l,
        { steps: r, content: a, hasProposal: i, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nY.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nY.Lf)(r) }),
    };
}
var ii = n(62617),
    is = n(182368);
let iu = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    io = {
        snail: () => ec.default.ABeVsS,
        goat: () => ec.default.dhXay8,
        frog: () => ec.default.SHeweG,
        bunny: () => ec.default.FytFE1,
        cat: () => ec.default["5c+sHs"],
        caterpillar: () => ec.default["/FYcne"],
        butterfly: () => ec.default["Ib/AxK"],
        dog: () => ec.default.zDjBR1,
        spider: () => ec.default["6sxyrN"],
        bee: () => ec.default.cVtefg,
        bot: () => ec.default.MjCw0v,
    },
    ic = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = i.useMemo(
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, ii.Z)(),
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
                        () => (0, ii.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, ii.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: is.u, tint: "var(--illo-purple-40)" },
    };
function id(e) {
    return { ...ic[e], name: ed.intl.string(io[e]()) };
}
function im(e) {
    return iu.includes(e) ? id(e) : void 0;
}
function ih(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % iu.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, iu[(t + n) % iu.length]);
            }),
            l
        );
    })(e))
        t.set(n, id(l));
    return t;
}
function ip(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ed.intl.string(ec.default.KcFvbo);
}
function ig(e) {
    let t = (0, nY.SY)(e.steps);
    return null != t ? (0, nY.WQ)(t) : ip(e.task);
}
function ix(e) {
    let t = ih(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? im(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: ip(e.task),
                      todoId: e.task.todoId,
                      line: ig(e),
                  },
              ];
    });
}
function iv(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nY.SY)(n.steps),
        d = o
            ? ig(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(ip(e));
                  switch (e.status) {
                      case "failed":
                          return ed.intl.formatToPlainString(ec.default.YrVgOf, { task: t });
                      case "cancelled":
                          return ed.intl.formatToPlainString(ec.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return ed.intl.formatToPlainString(ec.default["++9woZ"], {
                                  task: t,
                                  duration: (0, n1.MB)(e.durationMs),
                              });
                          return ed.intl.formatToPlainString(ec.default.nmI9Uh, { task: t });
                      default:
                          return ed.intl.formatToPlainString(ec.default.nmI9Uh, { task: t });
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
                                    className: n5.dO,
                                    children: n.steps.map((e) =>
                                        (0, a.jsx)(lb, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, a.jsx)(
                                  "div",
                                  {
                                      className: n5.iq,
                                      children: (0, a.jsx)(lx, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, a.jsx)(n7, {
        glyph: (0, a.jsx)(nJ.u, {
            asset: (0, a.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: ip(u),
            position: "left",
            children: (0, a.jsx)("span", {
                className: n5.nC,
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
var ib = n(998445),
    ij = n(643210),
    iy = n(648127),
    iw = n(372795),
    ik = n(163897);
let iA = "conjure-browser-viewer";
function iI(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [ij.A],
            () =>
                n.flatMap((e) => {
                    let n = ij.A.getTab(t, e);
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
        className: ik.kR,
        "aria-label": ed.intl.string(ec.default.Uvkr1G),
        children: l.map((e) =>
            (0, a.jsx)("li", { children: (0, a.jsx)(iC, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iC(e) {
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
        c = (0, t7.Ry)(iA),
        [d, f] = i.useState(!1),
        m = i.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, iy.i)(l.session);
    return (0, a.jsxs)(ep.D, {
        innerRef: s,
        className: u()(ik.Nr, h && ik.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, t7.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, a.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iA },
                )
            );
        },
        "aria-label": ed.intl.formatToPlainString(ec.default.G3a822, { title: p }),
        children: [
            (0, a.jsxs)("div", {
                className: ik.Gt,
                children: [
                    (0, a.jsx)(iw.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !o || c || h,
                        className: ik.Ji,
                        "aria-label": ed.intl.formatToPlainString(ec.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, a.jsx)("div", {
                              className: ik.qf,
                              children: (0, a.jsx)(ib.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, a.jsx)("div", {
                              className: ik.HS,
                              children: (0, a.jsx)(b.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: ed.intl.string(ec.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, a.jsxs)("span", {
                className: ik.pG,
                children: [
                    (0, a.jsx)("span", { className: u()(ik.W9, h && ik.oM) }),
                    (0, a.jsx)(b.E, {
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
var iS = n(268409);
let iN = new WeakMap(),
    iE = new WeakMap();
function i_(e) {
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
        u = (0, c.yK)(
            [aO.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iN.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iE.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iE.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iN.set(e, n), n);
                })(aO.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, a.jsx)("li", { className: iS.h, children: (0, a.jsx)(iI, { projectId: t, sessionIds: u }) });
}
var iM = n(765178),
    iP = n(413334);
function iR(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: s,
            actions: u,
            ownerOnly: o,
            error: d,
        } = (function (e, t, n, l) {
            let r = (0, c.bG)(
                    [e5.Ay],
                    () => {
                        let t = e5.Ay.getProject(e);
                        return null != t && (0, e5.PV)(t);
                    },
                    [e],
                ),
                a = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(e)?.owner_user_id, [e]),
                s = (0, c.bG)(
                    [aO.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = ed.intl.string(ec.default.Mt9ElY),
                                a = ed.intl.string(ec.default.peWVwI),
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
                        })(aO.A.getMessages(e), t, a),
                    [e, t, a],
                ),
                [u, o] = i.useState(null),
                d = s ?? u,
                f = i.useRef(!1),
                [m, h] = i.useState(!1),
                [p, g] = i.useState(null),
                x = n && null == d,
                v = i.useCallback(async () => {
                    if (null != l && !f.current) {
                        ((f.current = !0), h(!0), g(null));
                        try {
                            await (0, tT.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = ed.intl.string(ec.default["xSbZZ/"]);
                            (g(e), iM.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            iM.O.announce(ed.intl.string(ec.default["3uwqln"]), "polite"),
                            l(ed.intl.string(ec.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = i.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        iM.O.announce(ed.intl.string(ec.default["7xEld5"]), "polite"),
                        l(ed.intl.string(ec.default.peWVwI)));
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
            ? (h = ed.intl.string(ec.default["3uwqln"]))
            : "declined" === s
              ? (h = ed.intl.string(ec.default["7xEld5"]))
              : o && (h = ed.intl.string(ec.default.h9mXYY)),
        (0, a.jsx)(lE, {
            title: ed.intl.string(ec.default["6dsBR+"]),
            children: (0, a.jsx)("div", {
                className: iP.r,
                children: (0, a.jsxs)(l6.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, a.jsx)(b.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, a.jsx)(b.E, { variant: "body-sm/normal", children: ed.intl.string(ec.default.VKVKOD) }),
                        (0, a.jsx)(b.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: ed.intl.string(ec.default["/dd3Tc"]),
                        }),
                        null != u
                            ? (0, a.jsxs)(l6.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, a.jsx)(p.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: ed.intl.string(ec.default.O3neW5),
                                          loading: u.pending,
                                          disabled: u.pending,
                                          onClick: async () => {
                                              ((m.current = !0), await u.allow());
                                          },
                                      }),
                                      (0, a.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: ed.intl.string(ec.default["2z/MBc"]),
                                          disabled: u.pending,
                                          onClick: () => {
                                              ((m.current = !0), u.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != d
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: d,
                              })
                            : null,
                        null != h
                            ? (0, a.jsx)("div", {
                                  ref: f,
                                  tabIndex: -1,
                                  children: (0, a.jsx)(b.E, {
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
var iT = n(469393);
function iL(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eq.lG)(t.authored_at);
    return (0, a.jsx)(lE, {
        title: ed.intl.string(ec.default["t+b0rz"]),
        children: (0, a.jsxs)("div", {
            className: iT.r,
            children: [
                (0, a.jsxs)("div", {
                    className: iT.z,
                    children: [
                        (0, a.jsx)(b.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, a.jsx)(p.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ed.intl.string(ec.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var i$ = n(288610),
    iD = n(493490),
    iO = n(17742);
let iq = [];
function iF(e) {
    let t = (0, c.bG)([iD.A], () => (null != e ? iD.A.getCaptures(e) : iq)),
        n = (0, c.bG)([iD.A], () => (null != e ? iD.A.getSelectedCapture(e) : null)),
        [l, r] = i.useState(null),
        a = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        i.useEffect(() => {
            if (null == e || null == n || null == a) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iO._F)(e, n);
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
var iU = n(714917),
    iG = n(970211);
function iB(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([iU.A], () => (null != e ? iU.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, a] = i.useState(null),
                [s, u] = i.useState(null),
                [o, d] = i.useState(!1);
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
                                r = await (0, lu.Mg)(e, l);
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
            return { src: null == e || null != n || o ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        o = iF(n ? t : null);
    return null != o.selected
        ? null != o.src
            ? (0, a.jsx)("img", { className: iG.F1, src: o.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, a.jsx)("img", {
                className: u()(iG.LO, { [iG.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function iz(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let iK = ["command", "user_command", "message_command", "message"],
    iW = new Set([ax.kc.CHAT, ax.kc.USER, ax.kc.MESSAGE]);
function iH(e) {
    return e.type ?? ax.kc.CHAT;
}
function iV(e) {
    return iW.has(iH(e));
}
function iX(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function iY(e, t) {
    let n = iK.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !iX(e)), ...n.filter(iX)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || iX(r) || l.push(r);
    }
    return iK.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function iZ(e, t, n) {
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
    let s = e.commands.filter(iV).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (iH(e)) {
                    case ax.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case ax.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(iX),
        o = a.length > 0 ? iY([...a, ...u], !0) : iY("both" === t ? [...s, i] : s, !1);
    return o.length > 0 ? o : [r];
}
var iQ = n(377941),
    iJ = n.n(iQ);
let i0 = {
        [eH.q7.APP_CHANNEL]: ec.default["3/aHX6"],
        [eH.q7.VOICE_CHANNEL]: ec.default["3/aHX6"],
        [eH.q7.ACTIVITY]: ec.default["3/aHX6"],
        [eH.q7.OVERLAY]: ec.default["rPpf5/"],
        [eH.q7.PROFILE_WIDGET]: null,
        [eH.q7.AUTOMOD]: null,
        [eH.q7.BOT]: null,
        [eH.q7.APPLICATION_COMMANDS]: null,
    },
    i1 = [eH.q7.ACTIVITY, eH.q7.APP_CHANNEL, eH.q7.VOICE_CHANNEL, eH.q7.OVERLAY];
function i2(e) {
    return i1.find((t) => iz(e, t)) ?? null;
}
let i3 = 1920 / 1018;
function i4(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let i5 = i4(24, 1018),
    i7 = i4(24, 1920);
function i6(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var i8 = n(90947),
    i9 = (((l = {}).IMAGE = "image"), l),
    se = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    st = n(773669);
let sn = [],
    sl = {},
    sr = {};
function sa(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function si(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: i9.IMAGE,
        visibility: se.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var ss = n(127258),
    su = n(803306),
    so = n(587895),
    sc = n(432005),
    sd = n(963852),
    sf = n(95701),
    sm = n(619019);
let sh = new sf.nA({ id: "1337", guild_id: "1337", type: e9.rbe.GUILD_TEXT, name: "preview" });
function sp(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        a = (0, c.bG)([k.default], () => k.default.getUser(e), [e]);
    return (
        i.useEffect(() => {
            r && a?.username !== t && (0, su.nj)(new sm.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, a, e, t, l, n]),
        a
    );
}
let sg = /^@\S+/,
    sx = /\s*\(Preview\)$/i,
    sv = /^[\p{L}\p{N}\p{M}_-]/u;
var sb = n(775602);
let sj = [ec.default["3eTjcV"], ec.default.l3j5nS];
var sy = n(486020),
    sw = n(46054),
    sk = n(200700);
let sA = {
        alert: { label: () => ed.intl.string(ec.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ed.intl.string(ec.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ed.intl.string(ec.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ed.intl.string(ec.default.RGzFNK), blockedStyle: !1 },
    },
    sI = {
        blocked: { label: () => ed.intl.string(ec.default.YdnZ8q), tone: "red" },
        alert: { label: () => ed.intl.string(ec.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ed.intl.string(ec.default.RGzFNK), tone: "green" },
    },
    sC = ["blocked", "alert", "allowed"],
    sS = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function sN(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ed.intl.formatToPlainString(ed.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, sk.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? ed.intl.formatToPlainString(ed.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? ed.intl.formatToPlainString(ed.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? ed.intl.formatToPlainString(ed.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? ed.intl.formatToPlainString(ed.t.opVZ9q, { mins: n / 60 })
                                      : ed.intl.formatToPlainString(ed.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var sE = n(984097),
    s_ = n(13673);
let sM = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sP(e) {
    let { example: t } = e,
        n = sN(t);
    return null == n
        ? null
        : (0, a.jsx)(b.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let sR = ["glazedgamer", "sprinkles", "donutking"];
function sT(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: s } = sA[n.outcome];
    return (0, a.jsxs)("li", {
        className: u()(sE.nM, { [u()(sE.HV, s_.DX)]: s }),
        children: [
            (0, a.jsx)(lS.A, { children: `${i()}: ` }),
            (0, a.jsx)("span", {
                className: sE.my,
                children: (0, a.jsx)(eg.eu, {
                    src: (0, sy.AE)(void 0, void 0),
                    size: em._3.SIZE_24,
                    "aria-label": ed.intl.string(ec.default["1yI0xV"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: sE.fw,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), sw.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, a.jsx)(sP, { example: n }) : null,
                ],
            }),
        ],
    });
}
function sL(e) {
    let { group: t, firstIndex: n } = e,
        l = i.useId(),
        r = sI[t.section],
        s = new Set(t.examples.map(sN)),
        u = 1 === s.size ? t.examples.map(sN)[0] : null;
    return (0, a.jsxs)("div", {
        className: sE.UO,
        children: [
            (0, a.jsxs)("div", {
                className: sE.RZ,
                children: [
                    (0, a.jsx)(b.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: sM[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(b.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: sE.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, a.jsx)(b.E, {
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
                className: sE.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, a.jsx)(sT, { example: e, username: sR[(n + t) % sR.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function s$(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            sC
                .map((e) => ({ section: e, examples: t.filter((t) => sS[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, a.jsxs)("div", {
        className: sE.Nr,
        children: [
            "" !== r
                ? (0, a.jsx)("div", {
                      className: sE.hk,
                      children: (0, a.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, a.jsx)(
                    sL,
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
var sD = n(276293),
    sO = n(460905),
    sq = n(110384),
    sF = n(365199),
    sU = n(633018),
    sG = n(763754),
    sB = n(267508),
    sz = n(194085),
    sK = n(20851),
    sW = n(692508),
    sH = n(798819);
function sV(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, a.jsxs)("div", {
        className: u()(sH.item, sH.labelContainer, sH.colorDefault, {
            [sH.focused]: !0 === t.highlighted,
            [sH.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, a.jsx)("div", {
                      className: sH.iconContainerLeft,
                      children: (0, a.jsx)(n, { color: "currentColor", className: sH.icon }),
                  })
                : null,
            (0, a.jsx)("div", { className: u()(sH.label, sW.Gy), children: t.label }),
            null != l
                ? (0, a.jsx)("div", {
                      className: sH.iconContainer,
                      children: (0, a.jsx)(l, { color: "currentColor", className: sH.icon }),
                  })
                : null,
        ],
    });
}
function sX(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = i.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, a.jsx)("img", { src: l, alt: "", className: u()(t, sW.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ed.intl.string(ed.t["5IEsGx"]), icon: sq.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ed.intl.string(ed.t.LYju5J), muted: !0 };
    return (0, a.jsx)("div", {
        className: u()(sH.menu, sW.MK),
        "aria-hidden": !0,
        children: (0, a.jsxs)("div", {
            className: sH.scroller,
            children: [
                (0, a.jsx)(sV, { item: s }),
                (0, a.jsx)("div", { className: sH.separator }),
                (0, a.jsx)(sV, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sY() {}
function sZ(e) {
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
        p,
        { projectId: g, exchanges: x } = e,
        {
            items: v,
            botIcon: j,
            appIconSrc: y,
        } = ((t = (0, c.bG)([k.default], () => k.default.getCurrentUser())),
        (n = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(g))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([so.A], () => so.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ed.intl.string(ec.default.JEYq8M)),
        (o = (0, c.bG)([k.default], () => (null != l ? k.default.getUser(l) : void 0), [l])),
        (f = sp("31337", s, { bot: !0, enabled: !(d = o?.bot === !0) })),
        (m = d ? o : f),
        (h = sp("31338", ed.intl.string(ec.default["9iAOsw"]), { discriminator: "0003" })),
        (p = sp("31339", (0, eb.mG)(t) ?? "", { enabled: null != t })),
        {
            items: i.useMemo(
                () =>
                    null == t || null == p || null == m || null == h
                        ? []
                        : (function (e, t, n, l) {
                              var r, a;
                              let { bot: i, currentUser: s, viewer: u, member: o } = t,
                                  c = [];
                              function d(e, t) {
                                  let {
                                          interactionName: n,
                                          messageType: l,
                                          menu: r,
                                      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                      a = String(c.length + 1),
                                      i = (0, sc.rh)({
                                          ...(0, sd.Ay)({
                                              channelId: sh.id,
                                              content: e,
                                              author: t,
                                              type: l ?? e9.lAJ.DEFAULT,
                                          }),
                                          id: a,
                                          state: e9.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: a,
                                                        name: n,
                                                        type: ss.G.APPLICATION_COMMAND,
                                                        user: (0, sd.Vi)(s),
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
                                              messageType: e9.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: e9.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(
                                              (function (e, t, n) {
                                                  let l = e.trim();
                                                  if (!l.startsWith("@")) return l;
                                                  let r = l.slice(1),
                                                      a = r.toLowerCase();
                                                  for (let e of [t.username, t.username.replace(sx, ""), n ?? ""]
                                                      .map((e) => e.trim())
                                                      .filter((e) => e.length > 0)
                                                      .sort((e, t) => t.length - e.length)) {
                                                      if (!a.startsWith(e.toLowerCase())) continue;
                                                      let n = r.slice(e.length);
                                                      if (!sv.test(n)) return `<@${t.id}>${n}`;
                                                  }
                                                  return l.replace(sg, `<@${t.id}>`);
                                              })(t.user, i, l),
                                              s,
                                          ),
                                              d(((r = t.bot), r.includes("<@") ? r : `<@${u.id}> ${r}`), i));
                                          break;
                                      case "event":
                                          d(((a = t.bot), a.split(`@${o.username}`).join(`<@${o.id}>`)), i);
                                  }
                              return c;
                          })(
                              x,
                              { bot: m, currentUser: t, viewer: p, member: h },
                              {
                                  targetMessage: ed.intl.string(ec.default["y+QYes"]),
                                  memberMessage: ed.intl.string(ec.default.BUTRDc),
                              },
                              s,
                          ),
                [x, m, s, t, p, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let w = sh.name;
    return (0, a.jsxs)("div", {
        className: sW.Ix,
        children: [
            (0, a.jsxs)("div", {
                className: sW.ZO,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(sD.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: w }),
                ],
            }),
            (0, a.jsx)("ol", {
                className: u()(sW.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, a.jsxs)(
                        "li",
                        {
                            className: null != r ? sW.Rz : void 0,
                            children: [
                                (0, a.jsx)(sK.A, {
                                    message: n,
                                    channel: sh,
                                    author: (0, sG.FT)(n.author, sh),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, a.jsx)(sB.A, { message: n, channel: sh }) : void 0,
                                    usernameClassName: r?.target === "user" ? sW.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, a.jsx)("div", {
                                          className: sW.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, a.jsxs)(sz.Ay, {
                                              children: [
                                                  (0, a.jsx)(sz.qv, {
                                                      label: ed.intl.string(ed.t.lfIHs4),
                                                      icon: sO.ReactionIcon,
                                                      onClick: sY,
                                                  }),
                                                  (0, a.jsx)(sz.qv, {
                                                      label: ed.intl.string(ed.t["5IEsGx"]),
                                                      icon: sq.ArrowAngleLeftUpIcon,
                                                      onClick: sY,
                                                  }),
                                                  (0, a.jsx)(sz.qv, {
                                                      label: ed.intl.string(ed.t["UKOtz+"]),
                                                      icon: sF.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sY,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, a.jsx)("div", {
                                          className: "user" === r.target ? sW.ET : sW.je,
                                          inert: !0,
                                          children: (0, a.jsx)(sX, {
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
            (0, a.jsxs)("div", {
                className: sW.DA,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(sU.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: ed.intl.formatToPlainString(ed.t["8lzR/R"], { channel: `#${w}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var sQ = n(332173);
function sJ(e) {
    let { name: t } = e;
    return (0, a.jsxs)(sQ.A, { children: ["/", t] });
}
function s0(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(iJ());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, a.jsx)(sJ, { name: e.name }, e.start) : e.text));
}
n(827669);
var s1 = n(757789),
    s2 = n(26137),
    s3 = n(231483),
    s4 = n(558393);
let s5 = { frame: ec.default.Z2bt4u, bot: ec.default.EbvC13, commands: ec.default.EbvC13, automod: ec.default.tiMvei },
    s7 = {
        user_widget: { server: ec.default.VlI3et, personal: ec.default.njJ4YL },
        overlay_widget: { server: ec.default.nUcjJ1, personal: ec.default.RDpKqP },
    };
function s6(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var s8 = n(573634);
let s9 = {
    frame: tj.GameControllerIcon,
    overlay_widget: s1.WindowTopIcon,
    user_widget: s2.UserCircleIcon,
    bot: ty.RobotIcon,
    commands: ty.RobotIcon,
    automod: s3.ShieldIcon,
};
function ue(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, a.jsxs)("div", {
        className: u()(s8.e7, l),
        children: [(0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function ut(e) {
    let { labels: t } = e;
    return (0, a.jsx)("ul", {
        className: s8.Ip,
        children: t.map((e) =>
            (0, a.jsx)(
                "li",
                {
                    className: s8.jw,
                    children: (0, a.jsx)(b.E, {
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
function un(e) {
    let { name: t, description: n } = e;
    return (0, a.jsxs)("li", {
        className: s8.lj,
        children: [
            (0, a.jsx)("span", {
                className: u()(s8.Vo, s8.G),
                children: (0, a.jsx)(tg.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, a.jsxs)("div", {
                className: s8.aV,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function ul(e) {
    let { commands: t } = e;
    return (0, a.jsx)("ul", {
        className: s8.wZ,
        children: t.map((e, t) => {
            let n = aw(e),
                l = e.description?.trim() ?? "";
            return (0, a.jsx)(
                "li",
                {
                    children: (0, a.jsxs)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, a.jsx)(sJ, { name: e.name })
                                : (0, a.jsx)(sQ.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function ur(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, a.jsx)("ul", {
        className: s8.p_,
        children: t.map((e, t) =>
            (0, a.jsx)(
                "li",
                {
                    className: s8.Aw,
                    children: (0, a.jsx)(b.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, a.jsx)(s0, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function ua(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: s } = e,
        u = s6(t) ? tg.AppsIcon : s9[t.kind],
        o = (function (e, t) {
            if (s6(e)) return ed.intl.string(ec.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = s7[e.kind];
                return ed.intl.string(t ? n.server : n.personal);
            }
            return ed.intl.string(s5[e.kind]);
        })(t, n),
        c = n && t.kind in s7 ? ed.intl.string(ec.default.UXJCSG) : null;
    return (0, a.jsxs)("section", {
        className: s8.s9,
        "aria-label": o,
        children: [
            (0, a.jsxs)("div", {
                className: s8.JQ,
                children: [
                    (0, a.jsx)("span", {
                        className: s8.Vo,
                        children: (0, a.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, a.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, a.jsx)("div", { className: s8.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, a.jsx)(b.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, a.jsx)(s0, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, a.jsx)(ur, { bullets: l, commandNames: s })
                  : null,
            i.length > 0 ? (0, a.jsx)("div", { className: s8.PG, children: i }) : null,
        ],
    });
}
function ui(e) {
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
                                let n = t.map(iJ()).join("|");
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
    return (0, a.jsxs)("div", {
        className: s8.aN,
        children: [
            (0, a.jsxs)("div", {
                className: s8.Lv,
                children: [(0, a.jsx)(v.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, a.jsxs)(
                    i.Fragment,
                    {
                        children: [
                            (0, a.jsx)("div", { className: s8.yF, role: "separator" }),
                            (0, a.jsx)(ua, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? s4.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ec.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = ay(e)) ? (0, av.A)(t, r) : ab(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ec.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: ab,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: ed.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, a.jsx)(
                                                      ue,
                                                      { caption: n, children: (0, a.jsx)(ut, { labels: l }) },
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
                                                        let n = ed.intl.string(ec.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eH.q7.APP_CHANNEL)) {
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
                                                            launchableAnywhere: t.surfaces.includes(eH.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eH.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, a.jsx)(
                                                                ue,
                                                                {
                                                                    className: s8.Iw,
                                                                    caption: ed.intl.formatToPlainString(
                                                                        ec.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, a.jsx)("ul", {
                                                                        className: s8.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, a.jsx)(
                                                                                un,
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
                                                            ? [ed.intl.string(ec.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [ed.intl.string(ec.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, a.jsx)(
                                                                    ue,
                                                                    {
                                                                        caption: ed.intl.string(ec.default.MY6UGJ),
                                                                        children: (0, a.jsx)(ut, { labels: r }),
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
                                                              ue,
                                                              {
                                                                  caption: ed.intl.string(ed.t["0hKkS+"]),
                                                                  children: (0, a.jsx)(ul, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...i,
                                            ];
                                        default:
                                            return i;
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
var us = n(633075),
    uu = n(591410),
    uo = n(27399);
function uc(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([k.default], () => k.default.getCurrentUser()),
        r = i.useMemo(() => new us.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, a.jsx)("div", {
              className: uo.H,
              children: (0, a.jsx)(uu.A, {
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
var ud = n(443863);
function uf(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: i4(i.width * t, 1920), height: i4(i.height * t, 1018) });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(iB, { projectId: n }),
            (0, a.jsx)("div", {
                className: ud.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": i5,
                    "--custom-conjure-plan-overlay-widget-end": i7,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, a.jsx)("img", { src: l, alt: r, className: ud.M7, onError: s }),
            }),
        ],
    });
}
function um(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t9.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, n8.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, lt.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function uh(e) {
    return new Promise((t) => setTimeout(t, e));
}
function up(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await uh(50);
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
            className: u()(ud.nj, ud.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(i3) },
            children: (0, a.jsx)(uf, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function ug(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: s, handleError: u } = (0, an._)(t, r);
    return s
        ? null
        : (0, a.jsx)(ep.D, {
              className: ud.xX,
              onClick: () => um(t, [{ id: r, alt: l }], 0),
              "aria-label": ed.intl.string(ec.default.TvAPIm),
              children: null == i ? null : (0, a.jsx)("img", { src: i, alt: l, className: ud.sN, onError: u }),
          });
}
function ux(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: o, handleError: d } = (0, an._)(t, r),
        [f, m] = i.useState(!1),
        [h, p] = i.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([sb.Ay], () => sb.Ay.useReducedMotion),
                [r, a] = i.useState(0),
                [s, u] = i.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            i.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => a((e) => (e + 1) % sj.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = i.useCallback((e) => {
                    (u(!0), a(e));
                }, []),
                m = i.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: sj.map((e) => ed.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ed.intl.string(ec.default.mjryK4),
        y = ed.intl.string(ec.default["rPpf5/"]),
        { generateImage: w } = (0, i$.R)({
            renderComponent: (e) =>
                null == s ? null : (0, a.jsx)(up, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return o
        ? null
        : (0, a.jsxs)("div", {
              className: ud.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, a.jsx)(ep.D, {
                      className: u()(ud.xX, ud.nj, { [ud.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(i3) },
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
                                  t = await (0, t9.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), uh(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, n8.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, lt.B)(n, l) },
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
                              startingIndex: g,
                              captureScene: null == s ? null : w,
                          }),
                      "aria-label": ed.intl.string(ec.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === g
                                ? (0, a.jsx)("img", { src: s, alt: j, className: ud.Ac, onError: d })
                                : (0, a.jsx)(uf, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, a.jsx)("div", {
                      className: ud._4,
                      role: "group",
                      "aria-label": ed.intl.string(ec.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, a.jsx)(
                              ep.D,
                              {
                                  className: u()(ud.c, { [ud.Cw]: g === t }),
                                  "aria-pressed": g === t,
                                  onClick: () => v(t),
                                  children: (0, a.jsx)(b.E, {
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
function uv(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: s, handleError: u } = (0, an._)(t, n);
    return s
        ? null
        : (0, a.jsx)("li", {
              children: (0, a.jsx)(ep.D, {
                  className: ud.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, a.jsx)("img", { src: i, alt: "", className: ud.rA, onError: u }),
              }),
          });
}
function ub(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ed.intl.formatToPlainString(ec.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, a.jsx)("section", {
              className: ud.Op,
              children: (0, a.jsxs)("div", {
                  className: ud.uW,
                  children: [
                      (0, a.jsx)(b.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ed.intl.string(ec.default.ubBJcy),
                      }),
                      (0, a.jsx)("ul", {
                          className: ud.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, a.jsx)(uv, { projectId: t, id: r, alt: i, onOpen: () => um(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function uj(e) {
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
        { projectId: g, proposal: x, version: v, onApprove: j } = e,
        [y, w] = i.useState(!1),
        k = i.useRef(!1),
        A = i.useRef(!1),
        I = i.useRef(!0);
    i.useEffect(
        () => (
            (I.current = !0),
            () => {
                I.current = !1;
            }
        ),
        [],
    );
    let C = null != j;
    (i.useEffect(() => {
        C || ((A.current = !1), (k.current = !1), w(!1));
    }, [C]),
        i.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [g, x]));
    let { botExchanges: S } =
            ((n = iz(x, eH.q7.APPLICATION_COMMANDS)),
            (l =
                iz(x, eH.q7.BOT) || n
                    ? null != x.bot
                        ? x.bot.interaction
                        : n && x.commands.some(iV)
                          ? "commands"
                          : null
                    : null),
            (r = i.useMemo(
                () =>
                    null == l
                        ? []
                        : iZ(x, l, {
                              message: ed.intl.string(ec.default.J7qggf),
                              reply: ed.intl.string(ec.default.nqYtiy),
                              event: ed.intl.string(ec.default["05lU9W"]),
                          }),
                [x, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = sr } = t,
                r = (0, c.bG)([st.default], () => st.default.locale),
                a = (0, c.bG)([e5.Ay], () => {
                    let t = e5.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = i.useState(sl);
                    return (
                        i.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t9.PK)(e, l.id).then(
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
                                                          ...sa(n),
                                                          ...(null != n.fallback ? { fallback: sa(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let a = i8.uW.safeParse(r);
                                  if (!a.success) return null;
                                  let i = a.data;
                                  return null == i[te.m.WIDGET_TOP] || null == i[te.m.WIDGET_BOTTOM]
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
                                                                    type: i8.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof a
                                                                ? (r[e] = { type: i8.oG.NUMBER, value: a })
                                                                : (r[e] = { type: i8.oG.STRING, value: a });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(si),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: sn,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return i.useMemo(() => (null == a || null == u ? null : { applicationId: a, rendererProps: u }), [a, u]);
        })(g, x),
        E = v?.superseded === !0,
        _ = i.useRef({ projectId: g, proposal: x, superseded: E, onApprove: j });
    _.current = { projectId: g, proposal: x, superseded: E, onApprove: j };
    let M = x.what_changed?.trim() ?? "",
        P =
            ((t = x.commands),
            i.useMemo(
                () =>
                    t
                        .filter((e) => "/" === aw(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((u =
                null == (s = i2(x))
                    ? null
                    : (x.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = x.design_image) && o.id !== i6(x)?.id ? o : null),
            (f = i6(x)),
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
                    null != f && null != h ? { experienceId: h, design: f, size: eX(x.overlay_widget ?? null) } : null,
            }),
        T = i.useMemo(
            () =>
                x.commands.some(iV)
                    ? iZ({ ...x, bot: void 0 }, "commands", {
                          message: ed.intl.string(ec.default.J7qggf),
                          reply: ed.intl.string(ec.default.nqYtiy),
                          event: ed.intl.string(ec.default["05lU9W"]),
                      })
                    : [],
            [x],
        ),
        L = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(g)?.name, [g]),
        $ = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(g)?.install_scope === "guild", [g]),
        D = (0, c.bG)(
            [e5.Ay, e3.A],
            () => {
                let e = e5.Ay.getProject(g)?.guild_id;
                return null != e ? (e3.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        O =
            E && null != v
                ? ed.intl.formatToPlainString(ec.default.YZ3qJs, { version: v.version })
                : ed.intl.string(ec.default["3b6e7o"]),
        q = E ? (0, a.jsx)(lM, { children: ed.intl.string(ec.default.hF2c41) }) : null;
    return (0, a.jsxs)(lP, {
        title: O,
        meta: q,
        superseded: E,
        bodyClassName: ud.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, a.jsx)("div", {
                className: ud.Qs,
                children: (0, a.jsx)(ui, {
                    appName: L ?? x.experiences?.[0]?.name ?? "",
                    inServer: $,
                    guild: D,
                    intro: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(b.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, a.jsx)(s0, { text: x.summary, commandNames: P }),
                            }),
                            (0, a.jsx)(ub, { projectId: g, proposal: x }),
                            "" !== M
                                ? (0, a.jsxs)("section", {
                                      className: ud.uW,
                                      children: [
                                          (0, a.jsx)(b.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: ed.intl.string(ec.default.iNS4dl),
                                          }),
                                          (0, a.jsx)(b.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, a.jsx)(s0, { text: M, commandNames: P }),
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
                                            ? (0, a.jsx)(ug, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: ed.intl.string(
                                                      null == (t = i2(x)) ? ec.default["3/aHX6"] : i0[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, a.jsx)(ux, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, a.jsxs)(a.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, a.jsx)(uc, { ...N }) : null;
                            case "automod":
                                return null != x.automod && x.automod.examples.length > 0
                                    ? (0, a.jsx)(s$, { automod: x.automod })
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
                                        (r = l.some((e) => "command" === e.kind || iX(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, a.jsx)(sZ, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == j || E
                ? null
                : (0, a.jsxs)("div", {
                      className: ud.qr,
                      children: [
                          (0, a.jsx)(p.$, {
                              variant: "primary",
                              size: "sm",
                              text: ed.intl.string(ec.default["6S+wRM"]),
                              disabled: y,
                              onClick: async () => {
                                  if (!k.current && !A.current) {
                                      ((k.current = !0), w(!0));
                                      try {
                                          let e = await aI(g, x),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !I.current ||
                                              t.projectId !== g ||
                                              t.proposal !== x ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((A.current = !0), t.onApprove());
                                      } finally {
                                          let e = _.current;
                                          e.projectId === g &&
                                              e.proposal === x &&
                                              ((k.current = !1), I.current && !A.current && w(!1));
                                      }
                                  }
                              },
                          }),
                          (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: ed.intl.string(ec.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function uy(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function uw(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && uy(t, e.status);
}
let uk = new WeakMap();
var uA = n(752605);
function uI(e) {
    let { projectId: t, publish: n } = e,
        l = (0, uA.A)(t, n);
    return (0, a.jsx)(p.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function uC(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e6.Ay)(t);
    return null != l && uw(l, n)
        ? (0, a.jsxs)(l6.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, a.jsx)(uI, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, a.jsx)(b.E, {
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
var uS = n(303345),
    uN = n(416473),
    uE = n(289830);
function u_(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [e5.Ay],
                    () => {
                        let t = e5.Ay.getProject(e);
                        return null != t && (0, e5.jf)(t);
                    },
                    [e],
                ),
                [r, a] = i.useState("idle"),
                [s, u] = i.useState(null),
                o = i.useCallback(async () => {
                    (a("sending"), u(null));
                    try {
                        (await (0, uN.Du)(e, t.trigger), a("on"));
                    } catch (e) {
                        (u(e instanceof uS.A ? e.message : ed.intl.string(ec.default.EXceox)), a("error"));
                    }
                }, [e, t.trigger]),
                [d] = i.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ed.intl.formatToPlainString(ec.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return ed.intl.formatToPlainString(ec.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? ed.intl.formatToPlainString(ec.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? ed.intl.formatToPlainString(ec.default["q4AgE/"], { count: t / 60 })
                          : ed.intl.formatToPlainString(ec.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, a.jsx)(lE, {
        title: ed.intl.string(ec.default.ZtfX9V),
        children: (0, a.jsxs)("div", {
            className: uE.r,
            children: [
                (0, a.jsxs)("div", {
                    className: uE.z,
                    children: [
                        (0, a.jsx)(b.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, a.jsx)(b.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: ed.intl.string(ec.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: ed.intl.string(ec.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, a.jsx)(p.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ed.intl.string(ec.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var uM = n(478016),
    uP = n(989271);
function uR(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = i.useId(),
        s = null == l;
    return (0, a.jsxs)(ep.D, {
        className: u()(uP.nM, { [uP.f1]: s, [uP.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ed.intl.formatToPlainString(ec.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, a.jsxs)("div", {
                className: uP.jo,
                children: [
                    n
                        ? (0, a.jsx)(uM.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: uP.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, a.jsx)(b.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: uP.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, a.jsx)(b.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function uT(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, a.jsx)(lE, {
        title: ed.intl.string(ec.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, a.jsx)(
                uR,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var uL = n(313537),
    u$ = n(125372);
let uD = {
        add_to_server: ec.default["7SD3ul"],
        remove_from_server: ec.default.ErhKil,
        change_server: ec.default["1E5/ay"],
    },
    uO = {
        add_to_server: ec.default["Wy+mGW"],
        remove_from_server: ec.default.vUWHZe,
        change_server: ec.default.MfnSEe,
    };
var uq = n(404938),
    uF = n(905399),
    uU = n(733791),
    uG = n(680032),
    uB = n(624048),
    uz = n(947275),
    uK = n(127062),
    uW = n(280645),
    uH = n(177953),
    uV = n(950305),
    uX = n(152367),
    uY = n(664121),
    uZ = n(32924);
let uQ = {
    bots: ty.RobotIcon,
    channels: tg.AppsIcon,
    test_app: uK.BeakerIcon,
    profile_widget: uW.IdCardIcon,
    overlay: tj.GameControllerIcon,
    automod: s3.ShieldIcon,
    collaboration: uH.GroupIcon,
    only_you: uV.UserIcon,
    location: uX.MagicWandIcon,
    server: uY.ServerIcon,
    settings: h.SettingsIcon,
};
function uJ(e) {
    let { rows: t } = e;
    return (0, a.jsxs)(l6.B, {
        gap: 8,
        children: [
            (0, a.jsx)(b.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ed.intl.string(ec.default["kG/2e8"]),
            }),
            (0, a.jsx)("div", {
                className: uZ.aP,
                children: t.map((e) => {
                    let t = uQ[e.key];
                    return (0, a.jsxs)(
                        "div",
                        {
                            className: uZ.nM,
                            children: [
                                (0, a.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: uZ.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function u0(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = i.useState(!1),
                [l, r] = i.useState(null);
            i.useEffect(() => (0, tT.GO)(e.id), [e.id]);
            let a = (0, uU.Bs)(e.id),
                s = (0, c.bG)(
                    [e5.Ay, tG.A],
                    () => {
                        let t = tG.A.getPublishStatus(e.id)?.publishState;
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
                [u, o] = i.useState(null),
                d = null == u ? a : u.target,
                f = null == u ? s : u.hasPreviewBuild,
                m = null != d || f,
                h = d?.appName ?? e.name,
                p = i.useMemo(() => (0, uG.wJ)(e, d, f), [e, d, f]),
                g = i.useCallback(async () => {
                    (n(!0), r(null), o({ target: a, hasPreviewBuild: s }), (0, uB.u6)(e.id));
                    try {
                        await (0, tT.kY)(e.id);
                    } catch {
                        return ((0, uB.MX)(e.id), r(ed.intl.string(ec.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, uz.Ay)(e, "removed"));
                    let t = e5.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ed.intl.formatToPlainString(t ? ec.default.tOu7uv : ec.default.TWYUzf, { app: h });
                }, [h, s, a, e]);
            return {
                appName: h,
                rows: p,
                destructive: m,
                keptChannels: null == d ? null : (0, uU.Mi)(d),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, a.jsx)(uq.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: ed.intl.formatToPlainString(ec.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: ed.intl.string(ed.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ed.intl.string(ec.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e && ((0, d.P0)({ text: e, variant: "success" }), (0, t7.s7)(), (0, uF.A)(t, null));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, a.jsxs)(l6.B, {
            gap: 12,
            children: [
                (0, a.jsx)(uJ, { rows: u }),
                null != f ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var u1 = n(691885);
function u2(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, u$.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        p = i.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rq.Ay, { guild: e, size: rq.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, a.jsx)(uq.a, {
        transitionState: n,
        onClose: l,
        title: ed.intl.formatToPlainString(u ? ec.default.M4jq44 : ec.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: ed.intl.string(ed.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ed.intl.string(u ? ec.default.MHSKBb : ec.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    if (null == e || null == c) return;
                    let n = e5.Ay.getProject(t);
                    ((0, d.P0)({ text: e, variant: "success" }), (0, t7.s7)(), null != n && (0, uF.A)(n, c.id));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, a.jsxs)(l6.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, a.jsx)(u1.l, {
                          label: ed.intl.string(ec.default.Uq5hU9),
                          options: p,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, a.jsx)(uJ, { rows: f }) : null,
            ],
        }),
    });
}
function u3(e) {
    var t;
    let n,
        l,
        r,
        i,
        s,
        u,
        o,
        d,
        f,
        m,
        h,
        g,
        x,
        { projectId: v, change: j, current: y, onReply: w } = e,
        {
            project: k,
            action: A,
            latest: I,
            done: C,
            note: S,
        } = ((n = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(v), [v])),
        (l = (0, uL.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (i = (0, c.bG)([e3.A], () => e3.A.getGuild(t)?.name, [t]) ?? ed.intl.string(ec.default["6bhivN"])),
        (s = (0, u$.Y3)(v).length > 0),
        (u = (0, c.bG)(
            [aO.A],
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
                })(aO.A.getMessages(v), j),
            [v, j],
        )),
        (o =
            (0, c.bG)(
                [aO.A],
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
                    })(aO.A.getMessages(v), j, l),
                [v, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (d = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && d && !o),
        (m = null != n && (0, e5.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (g = f && m ? { kind: j.action, label: ed.intl.string(uD[j.action]), disabled: h && !s } : null),
        (x = null),
        f && !m
            ? (x = ed.intl.string(ec.default.Kt9exT))
            : g?.disabled === !0 && (x = ed.intl.string(ec.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: u,
            done: o ? ed.intl.formatToPlainString(uO[j.action], { server: i }) : null,
            note: x,
        }),
        N = j.keep_label,
        E = y || I,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        P = C ?? (E ? S : null);
    return null != P || _
        ? (0, a.jsxs)(l6.B, {
              gap: 8,
              children: [
                  _
                      ? (0, a.jsxs)(l6.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, a.jsx)(p.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: A.label,
                                    disabled: A.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != k &&
                                            (A?.kind === "remove_from_server"
                                                ? ((e = { project: k }),
                                                  (0, t7.qf)((t) => (0, a.jsx)(u0, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, t7.qf)((e) => (0, a.jsx)(u2, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, a.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => w(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var u4 = n(431527),
    u5 = n(530557),
    u7 = n(628284),
    u6 = n(290713),
    u8 = n(383668),
    u9 = n(782973),
    oe = n(971824),
    ot = n(114339);
function on(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([aD.A], () => aD.A.getSettings(e), [e]),
                a = aZ(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: ed.intl.string(ec.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          ed.intl.formatToPlainString(ec.default["Z+FC3j"], {
                                              label: e,
                                              value: ed.intl.string(ec.default["w0Pnu+"]),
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
                                  body: ed.intl.string(ec.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: i.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, a),
                u = aQ(s.ask, r),
                o = (0, a$.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = i.useCallback(() => {
                    null != d && aK(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && m?.length === 1 && m[0] === u9.B;
            return {
                state: u,
                copy: {
                    title: ed.intl.string(ec.default["jZjP+I"]),
                    open: ed.intl.string(ec.default.d49riY),
                    saved: ed.intl.string(ec.default.AxBLLy),
                    superseded: ed.intl.string(ec.default["+uXDk+"]),
                },
                awaiting: s.awaiting,
                note: h ?? (p ? null : s.body),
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
        f = u()(ot.Nr, lv.XR, { [oe.O]: l.awaiting }),
        m = u()(f, { [ot.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, a.jsx)(u4.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: u5.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, a.jsx)(
            "article",
            {
                className: m,
                children: (0, a.jsx)(b.E, {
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
                    (0, a.jsx)(b.E, {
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
                        className: ot.Ol,
                        children: [
                            (0, a.jsx)("span", {
                                className: ot.bG,
                                "aria-hidden": !0,
                                children: (0, a.jsx)(u7.CircleCheckIcon, {
                                    size: "xs",
                                    color: np.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, a.jsx)("div", {
                        className: ot.o1,
                        children: (0, a.jsx)(p.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ed.intl.string(ed.t.bt75uw),
                            onClick: () => a0(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let g = (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(b.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, a.jsx)(u8.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === s
        ? (0, a.jsxs)("article", {
              className: f,
              children: [
                  g,
                  (0, a.jsx)("div", {
                      className: ot.o1,
                      children: (0, a.jsx)(p.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => a0(t, o),
                      }),
                  }),
              ],
          })
        : (0, a.jsx)(u6.A, {
              projectId: t,
              scopeKeys: o.request.keys,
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
                              ? (0, a.jsx)(b.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, a.jsx)("div", {
                              className: ot.o1,
                              children: (0, a.jsx)(p.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: ed.intl.string(ec.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var ol = n(642789),
    or = n(165648);
function oa(e) {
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
        x = i.useMemo(() => (0, nY.Jf)(n, l), [n, l]),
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
            className: n5.pj,
            "data-live": !1,
            children: (0, a.jsx)(n7, {
                glyph: (0, a.jsx)(ir.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ed.intl.string(ec.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nY.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = ih(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = ix(w);
    return (0, a.jsxs)("ol", {
        className: n5.pj,
        "data-live": A,
        children: [
            (0, a.jsx)(lA, {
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
                let l = null != e.task.helperMark ? im(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, a.jsx)(
                          iv,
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
            (0, a.jsx)(i_, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, a.jsx)("li", {
                      className: n5.YO,
                      children: (0, a.jsx)(lO, { todos: j, provisional: d, agents: I, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function oi(e) {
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
            secretRequestStatus: p = "open",
            settingsRequest: g,
            settingsAskId: x,
            publishCta: v,
            onPickIdea: j,
            pickedIdeaIds: y,
            onApprovePlan: w,
            sideReply: k = !1,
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
        $ = i.useMemo(
            () => ia({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: D, lastStreamedMessage: O, showsClosingMessage: q, closingContent: F } = $,
        U = (0, c.bG)([aD.A], () => null != aD.A.getSettings(t), [t]),
        G = (I ? C : void 0) ?? $.attachmentsHost,
        B = q && !I,
        z = null == d ? null : (0, a.jsx)(ll, { projectId: t, attachments: d }),
        K = null == z ? null : (0, a.jsx)("div", { className: n5.MT, children: z }),
        W = k
            ? (0, a.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return ed.intl.string(ec.default.Mv5OmK);
                          case "queued":
                              return ed.intl.string(ec.default["Po/2mi"]);
                          case "restarting":
                              return ed.intl.string(ec.default.Vj0woh);
                          default:
                              return ed.intl.string(ec.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, a.jsxs)("div", {
        className: n5.ue,
        children: [
            D.length > 0 && !I
                ? (0, a.jsx)("ol", {
                      className: n5.dO,
                      children: D.filter((e) => "todos" !== e.type).map((e) =>
                          (0, a.jsxs)(
                              "li",
                              {
                                  className: n5.DV,
                                  children: [
                                      (0, a.jsx)("div", {
                                          className: or.PT,
                                          children: (0, ol.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === G && e === O ? K : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, a.jsx)(uj, { projectId: t, proposal: r, version: s, onApprove: w })
                : B
                  ? (0, a.jsxs)("div", {
                        className: u()(n5.ky, lv.XR),
                        children: [
                            (0, a.jsx)("div", {
                                className: u()(or.PT, n5.cW),
                                children: (0, ol.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === G ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, a.jsx)(on, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: p,
                      awaiting: "open" === p ? h : void 0,
                  })
                : null,
            null != g && U ? (0, a.jsx)(on, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== G && ("closing" !== G || B) ? null : z,
            null != v ? (0, a.jsx)(uC, { projectId: t, cta: v }) : null,
            null != o && o.length > 0 ? (0, a.jsx)(uT, { ideas: o, pickedIdeaIds: y, onPick: j }) : null,
            null != S ? (0, a.jsx)(iL, { proposal: S, onRestore: N }) : null,
            null != M ? (0, a.jsx)(u3, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, a.jsx)(iR, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, a.jsx)(u_, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var os = n(408634),
    ou = n(783977),
    oo = n(140177),
    oc = n(339200),
    od = n(234320),
    of = n(191023),
    om = n(285796),
    oh = n(153171);
function op(e) {
    let { projectId: t } = e;
    return (0, a.jsx)(n9.p, {
        name: ed.intl.string(ec.default.xhFsEP),
        thumb: (0, a.jsxs)("span", {
            className: ny.PA,
            "aria-hidden": !0,
            children: [
                (0, a.jsx)(of.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, a.jsx)("span", {
                    className: ny.OY,
                    children: (0, a.jsx)(rj.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, a.jsx)(b.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: ed.intl.string(ec.default["9y+Dae"]),
        }),
        children: (0, a.jsx)("button", {
            type: "button",
            className: oh.o1,
            onClick: () => {
                Y(t)?.active === !1 ? et(t) : Z(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ed.intl.string(ec.default.N852dj),
            children: (0, a.jsx)(om.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function og(e) {
    let { send: t } = e;
    return (0, a.jsxs)(n9.p, {
        compact: !0,
        name: ed.intl.string(ec.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, a.jsx)(b.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: ed.intl.string(ec.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, a.jsx)(lC.y, { type: lC.t.SPINNING_CIRCLE_SIMPLE, className: oh.Rk }) : null,
            "failed" === t.status
                ? (0, a.jsx)(l9.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ed.intl.string(ec.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var ox = n(495642);
function ov(e) {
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
        (0, a.jsx)("span", { className: u()(ox.hN, { [ox.Oo]: n }), "aria-hidden": !0 })
    );
}
var ob = n(950189),
    oj = n(347111),
    oy = n(120234),
    ow = n(901173),
    ok = n(161431),
    oA = n(695184),
    oI = n(661191),
    oC = n(611555);
function oS(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(e), [e]),
        { creator: r, collaborators: a } = (0, oC.y)(l),
        s = (0, c.bG)([ta.default], () => ta.default.getId()),
        u = null != l && (0, eH.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        i.useEffect(() => {
            n && null != u && null != o && oA.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [rH.Ay, e3.A, k.default],
            () => {
                if (null == o) return [];
                let e = null != u ? e3.A.getGuild(u) : null,
                    t = (t) => (0, ow.mO)(t, o, null != e ? rH.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    i = null != e && n.has(oI.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : rH.Ay.getMemberIds(e.id)
                                  .map((e) => k.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (i ||
                                              (rH.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rV.$3({ permission: e9.xBc.MANAGE_GUILD, user: l, context: e })),
                                  ),
                    d = new Set();
                return [...[...(null != r ? [r] : []), ...a].filter(t), ...c].filter(
                    (e) => !(e.id === s || e.bot || d.has(e.id)) && (d.add(e.id), !0),
                );
            },
            [l, u, o, r, a, s],
        )
    );
}
var oN = n(957071),
    oE = n(927659),
    o_ = n(351906),
    oM = n(407653),
    oP = n(322915);
function oR(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: s } = e,
        u = (0, c.bG)([o_.A], () => o_.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, a.jsx)(
                      oE.Ay.User,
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
                      oE.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, a.jsx)(oM.A, { projectId: n, file: e.file, className: oP.Vk }),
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
    return (0, a.jsx)(oE.Ay, {
        id: t,
        className: oP.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, a.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ed.intl.string(ec.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, a.jsx)(oT, { titleId: o, title: ed.intl.string(ec.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, a.jsx)(oT, { titleId: d, title: ed.intl.string(ec.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function oT(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, a.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(b.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: oP.Gf, children: n }),
            l,
        ],
    });
}
var oL = n(50583),
    o$ = n(719442),
    oD = n(355622),
    oO = n(408018),
    oq = n(186306),
    oF = n(323350),
    oU = n(35277),
    oG = n(306749),
    oB = n(267102),
    oz = n(259691);
let oK = (0, sf.createChannelRecord)({ id: "1", type: e9.rbe.DM });
function oW(e) {
    let t = oc.VW.end(e, []);
    return { anchor: t, focus: t };
}
function oH(e) {
    return (0, oF.WO)(oc.VW.richValue(e), { mode: "raw" });
}
function oV(e, t) {
    ((e.children = (0, oO.x7)(t)), (e.selection = oW(e)), e.onChange());
}
function oX(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(a6.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, a.jsxs)("span", { ...t, contentEditable: !1, children: [(0, a.jsx)(oz.A, { attachmentId: r }), n] });
}
var oY = n(366811);
function oZ(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function oQ(e) {
    let t = oY.A.getState().path;
    return oZ(window.location.pathname, e) && (null == t || oZ(t, e));
}
function oJ(e, t) {
    return null != t && (0, t5.vq)(e) && t.contains(e);
}
var o0 = n(497437),
    o1 = n(465410);
let o2 = null;
function o3(e) {
    let { text: t, typed: n } = e;
    return (0, a.jsx)(os.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: u()(o0.xM, { [o0.s2]: n }),
    });
}
let o4 = i.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                aiPaused: l = !1,
                running: r,
                restoring: s = !1,
                onSend: o,
                onInterrupt: d,
                escapeScopeRef: f,
                onUploadFile: m,
                onApprove: h,
                onImport: p,
                onSendToOtherProjects: g,
                questionOpen: x = !1,
                secretPending: v = !1,
                onDraftHasTextChange: b,
                modelSettings: j,
                onModelSettingsChange: y,
                visible: w = !0,
            } = e,
            k = n && !l,
            A = (function (e) {
                let t = i.useContext(oB.Ay),
                    [n] = i.useState(() => {
                        let n = (0, o$.ie)();
                        return (
                            (n.children = (0, oO.x7)(e)),
                            (n.selection = oW(n)),
                            (0, oG.a)({
                                editor: n,
                                chatInputType: oD.oU.GENERIC_RICH_TEXTAREA,
                                channel: oK,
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
                                    for (let [t, l] of oc.VW.nodes(e, { at: [], match: oc.l5.isText }))
                                        for (let e of t.text.matchAll(a6.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        oq.o.withMergedEntry(e, () =>
                                            oc.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: a } of n.reverse())
                                                    oU.b.textToVoid(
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
            })(it.A.getDraft(t)),
            [I, S] = i.useState(() => oH(A));
        (0, oy.N$)(I);
        let E = i.useRef(I),
            [_, M] = i.useState(null),
            P = i.useCallback(() => {
                let e = oH(A);
                (e !== E.current && ((E.current = e), (0, oj.I)(t, e), S(e)),
                    M(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !oc.ZF.isCollapsed(t)) return null;
                            let [n] = oc.VW.node(e, t.anchor.path);
                            return oc.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(A),
                    ));
            }, [A, t]),
            R = i.useCallback((e) => oV(A, e), [A]),
            T = "" !== I.trim();
        i.useEffect(() => b?.(T), [T, b]);
        let $ = i.useRef(t);
        i.useLayoutEffect(() => {
            $.current !== t && (($.current = t), oV(A, it.A.getDraft(t)));
        }, [A, t]);
        let D = (0, c.bG)([sb.Ay], () => sb.Ay.isSubmitButtonEnabled),
            [O, q] = i.useState(!1),
            [F, U] = i.useState(!1);
        (i.useEffect(() => {
            r ? U(!1) : (O && U(!0), q(!1));
        }, [r, O]),
            i.useEffect(() => {
                if (!F) return;
                let e = setTimeout(() => U(!1), o7);
                return () => clearTimeout(e);
            }, [F]));
        let {
                drafts: G,
                addFiles: B,
                pasteFiles: K,
                removeDraft: W,
                settled: H,
                takeRefs: X,
            } = (0, nn.FM)({ projectId: t, surface: "chat", onUploadFile: m }),
            Q = V.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && z(n);
            }),
            en = V.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            el = i.useRef(en);
        i.useEffect(() => {
            let e = el.current;
            ((el.current = en), k && null != e && null != en && en !== e && oc.VW.focus(A));
        }, [en, k, A]);
        let er = i.useRef(0),
            [ea, ei] = i.useState(0),
            es = i.useRef(0),
            eu = i.useCallback(() => {
                ((es.current += 1), ei(es.current));
            }, []),
            eo = i.useCallback(() => ei(0), []),
            em = (0, t7.Rv)();
        ((0, ef.mL)(t, w && !em, (e) => {
            (R((0, ef.hC)(E.current, e)), k)
                ? (cancelAnimationFrame(er.current),
                  (er.current = requestAnimationFrame(() => {
                      (oc.VW.focus(A), (A.selection = oW(A)), A.onChange(), eu());
                  })))
                : eu();
        }),
            i.useEffect(() => () => cancelAnimationFrame(er.current), []));
        let ep = "" !== I.trim() || G.length > 0 || Q,
            eg = k && ep && H,
            [ex, ev] = i.useState(null);
        i.useEffect(() => {
            if (null == ex) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ev(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ex]);
        let eb = (0, ok.rU)(t),
            [ej, ey] = i.useState(null),
            [ew, ek] = i.useState(0),
            eA = i.useMemo(() => (null != _ && k ? (0, ow.OG)(_, _.length) : null), [_, k]),
            eI = eA?.start ?? null;
        i.useEffect(() => {
            null == eI ? ey(null) : (0, ok.IP)(t);
        }, [eI, t]);
        let eC = eI === ej ? null : eA,
            eS = oS(t, eC?.text ?? null),
            eE = oS(t, I.includes("@") ? "" : null, !1),
            e_ = i.useMemo(() => (null == eC ? [] : (0, ow.l$)(eS, eb, eC.text)), [eC, eS, eb]),
            eM = eC?.text;
        i.useEffect(() => ek(0), [eM]);
        let eP = e_.length > 0,
            eR = Math.min(ew, Math.max(0, e_.length - 1)),
            eT = i.useId(),
            eL = i.useCallback(
                (e) => {
                    let t = e_[e];
                    null != eC &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: a } = l.anchor;
                            (oU.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: a } }),
                                oU.b.insertText(e, `${n} `));
                        })(A, eC.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [e_, eC, A],
            ),
            e$ = i.useCallback(() => {
                if (!eg) return;
                let e = X(),
                    n = Q
                        ? (function (e) {
                              let t = Y(e);
                              if (null == t || !z(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? J(e);
                              return (
                                  Y(e)?.active === !1
                                      ? et(e)
                                      : Z(e, (e) => ({ ...e, history: L, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: a, messageKey: i } = (0, eN.Wx)(e, t, r),
                                          s = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                      (lU.set(i, s),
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
                                              capture: (t) => (0 === t ? l : J(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = nO(e),
                                                              r = nO(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              nD(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, t9.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, t9.n6)(e, t.id),
                                              send: (n) => (0, eN.dv)(e, t, [...r, n], { nonce: a }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lB(i, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (lU.delete(i),
                                                          window.setTimeout(() => {
                                                              (lB(i, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(t)
                        : null;
                o((0, ow.wl)(I, eE), e.length > 0 ? e : void 0, n ?? void 0);
                let l = (function (e, t, n) {
                    let l,
                        r,
                        a = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === a) return a;
                    null == o2 && (o2 = document.createElement("canvas").getContext("2d"));
                    let i = o2;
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
                })(o8(eG.current), eZ.current, (0, ow.Lj)(I));
                ("" !== l && ev(l), R(""), ey(null));
            }, [eg, Q, t, I, eE, o, X, R]),
            eD = i.useCallback(
                (e) => {
                    (e.preventDefault(), e$());
                },
                [e$],
            ),
            eO = i.useCallback(() => {
                null != d && !O && (q(!0), d(), k && oc.VW.focus(A));
            }, [d, O, k, A]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                a = i.useRef(r);
            (i.useEffect(() => {
                a.current = r;
            }),
                i.useEffect(() => {
                    if (!t) return;
                    let e = oJ(document.activeElement, l?.current);
                    function r(t) {
                        e = oJ(t.target, l?.current);
                    }
                    function i(t) {
                        var r, i, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !oQ(n) ||
                            Y(n)?.active === !0 ||
                            (N.get(n) ?? C).active ||
                            ((r = t.target),
                            (i = l?.current),
                            (s = e),
                            ((0, t5.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!oJ(r, i) &&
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
        })({ active: r && null != d && w, projectId: t, scopeRef: f, onEscape: eO });
        let eq = (r && null != d) || F,
            eF = i.useCallback(
                (e) => {
                    if (eP && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = e_.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), ek((eR + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eL(eR));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), ey(eC?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && Y(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), ee(t));
                        return;
                    }
                    if ("Escape" === e.key && r && null != d && oQ(t)) {
                        (e.preventDefault(), e.stopPropagation(), eO());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != h && (e.preventDefault(), h());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), e$());
                },
                [e$, h, r, d, eO, eP, e_.length, eR, eL, eC, t],
            ),
            eU = i.useCallback(
                (e) => {
                    k && K(e);
                },
                [k, K],
            );
        (0, od.Vo)({
            event: e9.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eU(t);
            },
        });
        let eG = i.useRef(null),
            eB = i.useCallback(() => {
                let e = E.current;
                g?.((0, ow.Lj)(e), () => {
                    E.current === e && R("");
                });
            }, [g, R]),
            [ez, eK] = i.useState(0),
            [eW, eH] = i.useState(!1);
        i.useEffect(() => {
            if (0 === I.length) return void eH(!1);
            let e = o8(eG.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eK(t);
            }
            eH(!0);
            let t = setTimeout(() => eH(!1), o5);
            return () => clearTimeout(t);
        }, [I]);
        let eV = i.useMemo(() => ({ "--custom-glow-x": `${ez}px` }), [ez]),
            eX = eW ? ` ${o0.EB}` : "",
            eY = s
                ? ed.intl.string(ec.default.qqlUiW)
                : l
                  ? ed.intl.string(ec.default.Z0hyNL)
                  : k
                    ? Q
                        ? ed.intl.string(ec.default["6rXxwa"])
                        : v
                          ? ed.intl.string(ec.default.VxH5vv)
                          : x
                            ? ed.intl.string(ec.default.IevBEw)
                            : ed.intl.string(r ? ec.default["0BJa/0"] : ec.default.TEeU7z)
                    : ed.intl.string(ec.default.zZ9NgM),
            eZ = i.useRef(0),
            eQ = i.useRef(null),
            eJ = i.useCallback((e) => {
                if ((eQ.current?.disconnect(), null == e)) return;
                eZ.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    eZ.current = e.clientWidth;
                });
                (t.observe(e), (eQ.current = t));
            }, []),
            e0 = i.useId(),
            e1 = i.useId(),
            e2 = ex ?? eY,
            e3 = "" === I && "" !== e2;
        return (0, a.jsxs)("form", {
            onSubmit: eD,
            className: o0.DA,
            children: [
                eP
                    ? (0, a.jsx)(oR, {
                          id: eT,
                          projectId: t,
                          suggestions: e_,
                          selectedIndex: eR,
                          onHover: ek,
                          onSelect: eL,
                      })
                    : null,
                G.length > 0 || Q
                    ? (0, a.jsxs)("div", {
                          className: o0.lN,
                          children: [
                              G.map((e) => (0, a.jsx)(nn.Nl, { draft: e, onRemove: W }, e.localId)),
                              Q ? (0, a.jsx)(op, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ea > 0
                    ? (0, a.jsx)("span", {
                          className: o0.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, a.jsx)(ov, { onDone: eo }, ea),
                      })
                    : null,
                (0, a.jsx)("span", { className: `${o0.wg} ${o0.LP}${eX}`, style: eV, "aria-hidden": !0 }),
                (0, a.jsx)("span", { className: `${o0.wg} ${o0.L3}${eX}`, style: eV, "aria-hidden": !0 }),
                (0, a.jsxs)("div", {
                    className: o0.VA,
                    ref: eG,
                    children: [
                        (0, a.jsx)(oN.A, {
                            navId: "conjure-composer-attach",
                            disabled: !k,
                            buttonClassName: `${o0.Y0} ${o0.nu}`,
                            iconClassName: o0.Qu,
                            onAddFiles: B,
                            onImport: p,
                            onSendToOtherProjects: null != g ? eB : void 0,
                        }),
                        e3
                            ? (0, a.jsx)("div", {
                                  ref: eJ,
                                  className: o0.ar,
                                  "aria-hidden": "true",
                                  children: (0, a.jsx)(o3, { text: e2, typed: null != ex }, w ? "visible" : "hidden"),
                              })
                            : null,
                        (0, a.jsx)(lS.A, { id: e1, children: ed.intl.string(ec.default.ldNl9x) }),
                        (0, a.jsx)(a6.Fu.Provider, {
                            value: t,
                            children: (0, a.jsx)(oo.A, {
                                editor: A,
                                containerClassName: u()(o0.sq, o1.dv),
                                className: o0.jp,
                                readOnly: !k,
                                canFocus: k,
                                onChange: P,
                                onBlur: () => M(null),
                                onKeyDown: eF,
                                onPaste: eU,
                                renderExtraElement: oX,
                                "aria-labelledby": e1,
                                "aria-describedby": e3 ? e0 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eP,
                                "aria-controls": eP ? eT : void 0,
                                "aria-activedescendant": eP ? ((0, oE.aI)(eR) ?? void 0) : void 0,
                            }),
                        }),
                        e3 ? (0, a.jsx)(lS.A, { id: e0, children: eY }) : null,
                        (0, a.jsx)("div", {
                            className: o0.Sz,
                            onMouseDown: eq ? o6 : void 0,
                            children: eq
                                ? (0, a.jsx)(eh.m, {
                                      text: ed.intl.string(ec.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)("button", {
                                          type: "button",
                                          className: `${o0.Y0} ${o0.$E} ${o0.PG}`,
                                          disabled: O || !r,
                                          onClick: eO,
                                          "aria-label": ed.intl.string(ec.default.wiguT0),
                                          children: (0, a.jsx)(ir.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != j && null != y
                                  ? (0, a.jsx)(ob.A, {
                                        settings: j.tierSettings,
                                        tiers: j.tiers,
                                        choices: j.choices,
                                        disabled: !k,
                                        onChange: y,
                                        className: `${o0.Y0} ${o0.$E}`,
                                        icon: (0, a.jsx)(ou.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        D
                            ? (0, a.jsx)("div", {
                                  className: o0.fF,
                                  children: (0, a.jsx)(oL.A, { type: "submit", disabled: !eg }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    o5 = 1500,
    o7 = 1e3;
function o6(e) {
    e.preventDefault();
}
function o8(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var o9 = n(772461),
    ce = n(825484);
function ct(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, a.jsxs)(l6.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": ed.intl.string(ec.default.W4DsVo),
        children: [
            (0, a.jsx)(b.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: ed.intl.string(ec.default.W4DsVo),
            }),
            (0, a.jsx)(b.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: ed.intl.format(ec.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, a.jsx)(b.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: ed.intl.format(ec.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, a.jsxs)(ce.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, a.jsx)(p.$, {
                        variant: "primary",
                        onClick: () => (0, o9.kA)(t, l, "once"),
                        text: ed.intl.string(ec.default.B05C3K),
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        onClick: () => (0, o9.kA)(t, l, "always"),
                        text: ed.intl.string(ec.default["rGv+om"]),
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        onClick: () => (0, o9.kA)(t, l, "deny"),
                        text: ed.intl.string(ec.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let cn = i.createContext(null);
function cl(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: o = !1,
            onContextMenu: c,
        } = e,
        d = i.useContext(cn),
        [f, m] = i.useState(() => sb.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: u()(ln.xk, { [ln.g5]: f, [ln.Qo]: s, [ln.q3]: o }),
        children: n,
    });
}
function cr(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function ca(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != cr(e) || r);
}
var ci = n(506774);
let cs = "conjureTipDismissals",
    cu = new Set(),
    co = new Set(),
    cc = 0;
function cd() {
    let e = ci.w.get(cs);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function cf(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return cu.has(((n = e.id), `${t}:${n}`));
        case "app":
            return cd().app[t]?.includes(e.id) === !0;
        case "forever":
            return cd().forever.includes(e.id);
    }
}
function cm(e, t) {
    if (null == e.dismissal || cf(e, t)) return;
    let n = cd();
    switch (e.dismissal) {
        case "session":
            var l;
            cu.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            ci.w.set(cs, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            ci.w.set(cs, { ...n, forever: [...n.forever, e.id] });
    }
    (cc++, co.forEach((e) => e()));
}
function ch(e) {
    return (co.add(e), () => co.delete(e));
}
let cp = {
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
            if (!t || n || r || a || i || ca(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    cg = new Map(),
    cx = "live_behind";
var cv = n(880084),
    cb = n(722268);
function cj(e, t, n) {
    let l = i.useMemo(() => aq(t), [t]),
        { saved: r, superseded: a } = aZ(e, l, n),
        s = (0, c.bG)(
            [aD.A],
            () => {
                let t = aD.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : aQ({ kind: "settings", request: l, askId: n, saved: r, superseded: a }, t).status;
            },
            [l, n, e, r, a],
        );
    return i.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var cy = n(985751);
function cw(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function ck(e) {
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
function cA(e) {
    return ck(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let cI = [6e4, 9e4, 12e4];
var cC = n(292771);
function cS(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([sb.Ay], () => sb.Ay.useReducedMotion),
        [r, s] = i.useState([{ presentation: t, leaving: !1 }]),
        o = r.find((e) => !e.leaving)?.presentation;
    o !== t &&
        s([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let d = i.useRef(null),
        f = i.useRef(null),
        m = i.useRef(null),
        h = i.useRef(o);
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
            c =
                null != a
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = a.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((f.current = c), (m.current = u));
        let p = h.current !== o;
        if (((h.current = o), !p || l || null == s || null == i || null == a || null == c)) return;
        let g = i.width / Math.max(1, c.width);
        (a.animate(
            [
                {
                    transform: `translate(${i.left - c.left}px, ${i.top - c.top}px) scale(${g})`,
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
            className: cC.wg,
            children: r.map((e) =>
                (0, a.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: u()(cC.qd, e.leaving ? cC.dv : cC.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var cN = n(247171);
function cE(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, a.jsxs)("div", {
        className: u()(cN.row, r),
        children: [
            (0, a.jsx)(b.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: u()(cN.gutter, cN[n]),
                "aria-hidden": !0,
                children: (0, a.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, a.jsx)("div", { className: cN.content, children: i }),
        ],
    });
}
var c_ = n(830205);
function cM(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(cE, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: c_.aK,
        children: (0, a.jsxs)("div", {
            className: c_.n8,
            children: [
                (0, a.jsx)(b.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: c_.Qq,
                    children: l,
                }),
                null != n
                    ? (0, a.jsx)("div", {
                          className: c_.X8,
                          children: (0, a.jsx)(eh.m, {
                              text: ed.intl.string(ed.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(th.K, {
                                  "aria-label": ed.intl.string(ed.t.WAI6xu),
                                  icon: nH.XSmallIcon,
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
function cP(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = i.useRef(!1),
        u = i.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e7.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e7.Zu)(await (0, tT.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e7.PR)(n)),
                            r = (0, e7.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eN.dv)(
                                e,
                                ed.intl.formatToPlainString(ec.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, d.P0)({ text: ed.intl.string(ec.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        p = () => {
            !u.current &&
                ((u.current = !0),
                (0, eN.dv)(
                    t,
                    ed.intl.formatToPlainString(ec.default.tPn7DK, { permissions: (0, e7.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, a.jsx)(cM, {
        icon: s3.ShieldIcon,
        children:
            "turned_off" === r
                ? ed.intl.format(ec.default["R/h9HT"], { permissions: f, count: m, onRemove: p })
                : "remove" === r
                  ? ed.intl.format(ec.default.SKdPYf, { permissions: f, count: m, onRemove: p })
                  : "allow_or_remove" === r
                    ? ed.intl.format(ec.default.cfst54, { permissions: f, onAllow: h, onRemove: p })
                    : ed.intl.format(ec.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var cR = n(443865),
    cT = n(716502);
function cL(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(cE, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: cT.Nr,
        children: (0, a.jsxs)("section", {
            className: cT.Qs,
            children: [
                l,
                null != n
                    ? (0, a.jsx)("div", {
                          className: cT.X8,
                          children: (0, a.jsx)(eh.m, {
                              text: ed.intl.string(ed.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(th.K, {
                                  "aria-label": ed.intl.string(ed.t.WAI6xu),
                                  icon: nH.XSmallIcon,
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
function c$(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: cT.DD,
        children: t,
    });
}
function cD(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: cT.rf,
        children: t,
    });
}
function cO(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: cT.o1, children: t });
}
let cq = {
    ...cp,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, a.jsxs)(cL, {
            icon: cR.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, a.jsx)(c$, { children: ed.intl.string(ec.default.OJlbhX) }),
                (0, a.jsx)(cD, { children: ed.intl.string(ec.default["3vJBni"]) }),
                (0, a.jsx)(cO, {
                    children: (0, a.jsx)(p.$, {
                        variant: "primary",
                        size: "sm",
                        text: ed.intl.string(ec.default["U/bLzU"]),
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
var cF = n(95635);
function cU(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, uA.A)(t, n);
    return (0, a.jsx)(cM, {
        icon: cF.UploadIcon,
        onDismiss: l,
        children: ed.intl.format(ec.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let cG = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && ca(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, a.jsx)(cP, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: cr(n),
                copy: (function (e) {
                    if (!ca(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = cr(e);
                    return null != t && null != n && rz.aI(rz.iu(t), rz.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rz.aI(rz.iu(l), rz.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: cx,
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
                (null != n.publishCta && uw(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(cx)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, a.jsx)(cU, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    cq,
];
var cB = n(817921);
function cz(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let a,
                s = (function (e, t, n, l, r) {
                    let a,
                        s = (0, e6.Ay)(e),
                        u = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, cb.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, cy.r)(d, r), (0, cy.r)(m, r)),
                        p = null != (0, aS.pL)(e),
                        g = (0, cb.$p)(e),
                        x = (0, c.bG)(
                            [tG.A],
                            () => tG.A.isProjectPublishing(e) || tG.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tG.A],
                            () => {
                                let t = tG.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tB.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, c.yK)(
                            [e5.Ay, cv.Ay],
                            () => {
                                if (e5.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e7.Zu)(e5.Ay.getIntegrationStatus(e)),
                                    n = cv.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e7.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = i.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || cw(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nZ.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        w = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!cw(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nZ.BL)(n)) return n;
                                    if (!(0, nZ.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != aC(t),
                        I = null == w || cA(w) ? null : w,
                        C = null == w || ck(w) || A ? null : w,
                        S = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = cj(e, S, o?.id),
                        E = S?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([aD.A], () => E > 0 && null == aD.A.getSettings(e), [E, e]),
                        M = (0, o9.WT)(e);
                    return {
                        projectId: e,
                        turn: I,
                        settledTurn: C,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (a = (0, nZ.Ji)(t)) || !!(0, nZ.B0)(t, t.lastIndexOf(a))) &&
                            (null == w || !cA(w)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != d ? Math.max(0, h - d) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != S,
                        publishEvalPending: p,
                        publishEvalShown: g,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = cg.get(`${e}:${n}`);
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
                        isDismissed: (t) => cf(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, cI);
            (i.useSyncExternalStore(ch, () => cc),
                (a = i.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                i.useEffect(() => {
                    a && cm(cp, t);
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
                })(e, s, s.isDismissed),
                d = [u, o].filter((e) => null != e);
            return (
                i.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of d)
                        0 !== s.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                cg.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => cm(e.tip, t) : void 0 },
                }))
            );
        })(cG, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, a.jsx)(cl, {
              role: "assistant",
              continuation: !0,
              children: (0, a.jsx)("div", {
                  className: cB.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, a.jsx)(cS, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var cK = n(52133);
function cW(e) {
    let { guildId: t, update: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            " ",
            ed.intl.format(n ? ec.default.esEGL5 : ec.default["XrN+Bg"], {
                onOpen: () => (0, eT.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var cH = n(521277);
function cV(e) {
    return (0, c.bG)([e5.Ay, so.A], () => {
        let t = e5.Ay.getProject(e);
        return null == t ? "" : (so.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var cX = n(951465),
    cY = n(591836);
function cZ(e) {
    var t, n, l;
    let r,
        i,
        { projectId: s, notice: u } = e,
        o = cV(s),
        d =
            null ==
            (i = (0, c.bG)([e5.Ay, e3.A], () => {
                let e = e5.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (e3.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        f = (0, c.cf)([e5.Ay, tG.A, e3.A, e4.A], () => {
            let e = e5.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eH.q7.AUTOMOD) === !0 ||
                    tG.A.getPublishStatus(s)?.surface === "automod",
                n = e3.A.getGuild(e.guild_id),
                l = null != n && e4.A.can(e9.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, a.jsxs)(b.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            ed.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ec.default.ESu5eZ
                        : ec.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ec.default.ZnQW4S
                          : ec.default.ev23Cw
                      : t.update
                        ? r
                            ? ec.default["LuS8a/"]
                            : ec.default.gQzuLC
                        : l
                          ? ec.default.KORRGl
                          : r
                            ? ec.default["/npn7F"]
                            : ec.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, eT.D5)({ type: "server", guildId: d.guildId });
                    },
                },
            ),
            null != f.guildId
                ? (0, a.jsx)(cW, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, a.jsx)(cQ, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cQ(e) {
    let { projectId: t, notice: n } = e,
        l = (0, cH.Ay)(t, n);
    return null == l
        ? null
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? ed.intl.format(ec.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, a.jsx)(
                                    ep.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cY.Z,
                                        onClick: () => (0, cH.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : ed.intl.format(ec.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, cH.tA)(t, l);
                                null != e && (0, cX.A)(e);
                            },
                        }),
              ],
          });
}
var cJ = n(505527),
    c0 = n(367790),
    c1 = n(354777),
    c2 = n(491182),
    c3 = n(74096),
    c4 = n(549587),
    c5 = n(448368),
    c7 = n(21299),
    c6 = n(538355),
    c8 = n(715628),
    c9 = n(752636),
    de = n(9842),
    dt = n(589022),
    dn = n(967198),
    dl = n(531685);
let dr = Object.freeze({ x: 0.5, y: 0.5 });
function da(e) {
    return "" !== e.trim();
}
function di(e) {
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
let ds = "[conjure:selected] ",
    du = " \u2014 ";
function dc(e) {
    if (!e.startsWith(ds)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(ds.length),
        a = r.indexOf(du),
        i = (-1 === a ? r : r.slice(0, a)).trim();
    return "" === i ? null : { label: i, body: l };
}
var dd = n(863071);
let df = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function dm(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function dh(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function dp(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = dh(e, t),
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
    if (dm(r) && dm(a)) {
        let n = 0,
            l = t;
        for (; n < 32 && dm(dh(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function dg(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([sb.Ay], () => sb.Ay.useReducedMotion),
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
                      for (; a > 0 && dp(t, a);) a--;
                      return a;
                  })(u.target, e, u.length)
                : e.length,
        }),
        r || u.length === e.length || (u = { target: e, length: e.length }),
        u !== a && s(u));
    let o = r && u.length < e.length,
        d = i.useRef(u);
    i.useLayoutEffect(() => {
        d.current = u;
    });
    let f = i.useRef(0),
        m = i.useRef(0);
    (i.useEffect(() => {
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
                                    for (; l > t + 1 && n - l < 12 && df.has(e.charAt(l - 1));) l--;
                                    return df.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + i));
                                let u = s;
                                for (; u < t.length && u - s < 32 && dp(t, u);) u++;
                                return u;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && s({ target: e.target, length: l });
                    }
                    f.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(f.current)
            );
    }, [o]),
        i.useEffect(() => {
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
var dx = n(624479),
    dv = n(890377),
    db = n(92446),
    dj = n(957565),
    dy = n(180227);
function dw(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, a.jsx)("div", {
              className: u()(dy.QE, { [dy.Rn]: t }),
              children: (0, a.jsx)(sz.Ay, {
                  children: n.map((e) =>
                      (0, a.jsx)(
                          sz.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function dk(e) {
    return dj.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ed.intl.string(ed.t.JrGD7E), icon: dx.CopyIcon, onClick: () => (0, dj.C)(e) }]
        : [];
}
function dA(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ed.intl.string(ec.default.CXtLD2),
                          tooltip: ed.intl.string(ec.default.DOb1HM),
                          icon: dv.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ed.intl.string(ec.default.urZwpN),
                          icon: nH.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, a.jsx)(dw, { groupStart: n, actions: [...r, ...dk(t)] });
}
function dI(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        i =
            null == l
                ? []
                : [{ id: "restore-version", label: ed.intl.string(ec.default.H8Jfhu), icon: nd.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: db.BugIcon, onClick: r }];
    return (0, a.jsx)(dw, { groupStart: n, actions: [...i, ...dk(t), ...s] });
}
var dC = n(767059);
let dS = (0, sf.createChannelRecord)({ id: "conjure-builder", type: e9.rbe.DM }),
    dN = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function dE(e, t) {
    return null == e ? e : (0, a.jsx)("div", { className: u()(dy.Yq, { [dy.x1]: t }), children: e });
}
function d_(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let dM = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function dP(e, t, n) {
    let { content: l } = (0, c6.A)(e, dM),
        r =
            i.useMemo(
                () => ((0, a6.aW)(e.content) || (0, dd.m)(e.content) ? (0, c1.z2)(ol.U, e, dM).content : null),
                [e],
            ) ?? l,
        s = i.useMemo(() => ({ message: e, channel: dS, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, a.jsx)(c3.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, c8.A)(s, r);
}
function dR(e) {
    let [t, n] = i.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = i.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = i.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, c7.m)(e, dS, t.usernameProfile, l),
        u = (0, c7.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([dn.A], () => dn.A.getGuildId()),
        d = (0, c.bG)([k.default], () => k.default.getCurrentUser()),
        f = i.useCallback(
            (t) => {
                let n = k.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, a.jsx)(dt.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let dT = { formatInline: !0, allowGameMentions: !0 };
function dL(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, c6.A)(n, dT),
        u = i.useMemo(() => {
            let e =
                "" === n.content
                    ? null
                    : (0, a6.aW)(n.content) || (0, dd.m)(n.content)
                      ? (0, c1.z2)(ol.U, n, dT).content
                      : s;
            return null == l
                ? e
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsxs)("span", {
                              className: dy.GV,
                              children: [
                                  (0, a.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: dy.Rj,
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
            [ri.A],
            () => ({
                isReplyAuthorBlocked: ri.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: ri.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, sG.X4)(n),
        m = (0, sG.X4)(t),
        h = dR(n);
    return (0, a.jsx)(c5.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: dS,
        referencedMessage: { state: de.a.LOADED, message: n },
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
function d$(e) {
    let { message: t, author: n } = e,
        l = dR(t);
    return (0, a.jsx)(c4.Ay, {
        message: t,
        channel: dS,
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
function dD(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, ej.vm)(l),
        c = i.useMemo(() => (0, sG.FT)(o, null), [o]),
        d = i.useMemo(() => dc(t), [t]),
        f = d?.body ?? t,
        m = (0, ow.Qu)(f),
        h = i.useMemo(() => {
            if (null == o) return null;
            let e = (0, sd.Ay)({ channelId: dS.id, content: f, author: o });
            return (0, sc.rh)({ ...e, timestamp: d_(n, e.timestamp), state: e9.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, a.jsx)(
              dO,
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
function dO(e) {
    let { message: t, author: n, content: l, selected: r, accessories: i, groupStart: s = !0, onQueuedAction: u } = e,
        o = dP(t, l);
    return (0, a.jsx)(c2.A, {
        className: dy.yE,
        author: n,
        childrenHeader: s ? (0, a.jsx)(d$, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, a.jsxs)("div", {
                      className: dy.zq,
                      children: [
                          (0, a.jsxs)("span", {
                              className: dy.GV,
                              children: [
                                  (0, a.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: dy.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, a.jsx)("span", { className: dy.WO, children: o }),
                      ],
                  }),
        childrenAccessories: dE(i, "" !== l),
        childrenButtons: (0, a.jsx)(dA, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function dq(e) {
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
        { text: f, revealing: m } = dg(t, { streaming: (0, c.bG)([dl.A], () => o && dl.A.isFocused(), [o]) }),
        h = i.useMemo(() => (0, sG.FT)(null, null), []),
        p = i.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        g = r?.userId,
        x = (0, ej.vm)(g),
        v = i.useMemo(() => (null == r ? null : dc(r.content)), [r]),
        b = i.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, sd.Ay)({ channelId: dS.id, content: v?.body ?? r.content, author: x });
            return (0, sc.rh)({ ...e, id: r.id, timestamp: d_(r.createdAt, e.timestamp), state: e9.cmJ.SENT });
        }, [r, v, x]),
        j = i.useMemo(() => (null == r ? void 0 : { channel_id: dS.id, message_id: r.id }), [r]),
        [y] = i.useState(() => (0, sd.Ay)({ channelId: dS.id, content: "", author: dN })),
        w = i.useMemo(
            () =>
                (0, sc.rh)({
                    ...y,
                    timestamp: d_(n, y.timestamp),
                    state: e9.cmJ.SENT,
                    ...(null != j ? { type: e9.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = i.useMemo(() => w.set("content", f), [w, f]),
        A = i.useMemo(
            () => (0, c9.A)({ message: w, channel: dS, author: p, guildId: void 0, isGroupStart: u }),
            [w, p, u],
        ),
        I = dP(k, f, dy.OS);
    return (0, a.jsxs)("div", {
        className: dy.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, a.jsx)(c2.A, {
                className: dy.yE,
                author: p,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, a.jsx)(dL, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: I,
                childrenAccessories: dE(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, a.jsx)("img", { className: dy.st, src: dC, alt: "" }) : null,
        ],
    });
}
var dF = n(981879);
function dU(e) {
    let { messageId: t, reaction: n } = e,
        l = i.useMemo(
            () =>
                (0, sc.rh)(
                    { ...(0, sd.Ay)({ channelId: dS.id, content: "" }), id: `conjure:${t}`, state: e9.cmJ.SENT },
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
                (lX.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: dS.id,
                    messageId: l.id,
                    users: [dN],
                    emoji: e,
                    reactionType: cJ.v6.NORMAL,
                }),
                    lX.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: dS.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cJ.v6.NORMAL,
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
        (0, a.jsx)("div", {
            className: dF.H,
            children: (0, a.jsx)(c0.A, {
                message: l,
                channel: dS,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var dG = n(442433);
n(775443);
var dB = n(990779),
    dz = n(155899);
function dK(e) {
    let { onSelect: t, onClose: n = dG.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, a.jsx)(td.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onSelect: t,
        children: (0, a.jsxs)(tf.rX, {
            children: [
                null != l
                    ? (0, a.jsx)(tf.Dr, {
                          id: "restore-version",
                          label: ed.intl.string(ec.default.H8Jfhu),
                          icon: nd.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, a.jsx)(tf.Dr, { id: "view-trace", label: "View Trace", icon: db.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function dW(e) {
    let t,
        {
            row: n,
            projectId: l,
            replyTo: r,
            onJumpTo: i,
            planVersion: s,
            pickedIdeaIds: u,
            secretRequestAwaiting: o,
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
        b = null != v && null != p ? () => dH(v, p) : void 0,
        j =
            ((t =
                (0, eP.BQ)() && "assistant" === x.role && (0, nZ.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [dB.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : dB.A.getTimingTraces(l).findLast((e) => {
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
    return (0, a.jsx)(cl, {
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
                          void (0, dG.jA)(t, (e) => (0, a.jsx)(dK, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, a.jsx)(dq, {
            groupStart: n.groupStart,
            buttons: (0, a.jsx)(dI, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != i ? () => i(w) : void 0,
            accessories: (0, a.jsx)(oi, {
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
                onCardReply: g,
                onRestoreProposal:
                    null != k && null != p && f
                        ? () =>
                              dH(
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
function dH(e, t) {
    (0, dz.F)({ onConfirm: () => t(e) });
}
var dV = n(288539),
    dX = n(677683),
    dY = n(677690),
    dZ = n(159711);
function dQ(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, c.bG)([dX.A], () => dX.A.getOutcome(l))),
            (n = (0, c.bG)(
                [ra.A, k.default, ri.A],
                () => {
                    let e = t?.status === "pinned" ? ra.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, rr.m1)(e, k.default, ri.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ed.intl.string(ec.default.UGAfl9);
    return null != r
        ? (0, a.jsx)(lE, {
              title: s,
              children: (0, a.jsx)(b.E, {
                  className: dZ.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ed.intl.formatToPlainString(ec.default.gKe6Lw, { channelName: i ?? "" })
                          : ed.intl.string(ec.default["+kpQ3v"]),
              }),
          })
        : (0, a.jsx)(lE, { title: s, children: (0, a.jsx)(dJ, { projectId: l }) });
}
function dJ(e) {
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
            let n = (0, c.bG)([e5.Ay], () => e5.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [rW.A, e4.A],
                        () =>
                            null == t
                                ? []
                                : rW.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === e9.rbe.GUILD_VOICE && e4.A.can(e9.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, a] = i.useState(null),
                [s, u] = i.useState(!1),
                [o, d] = i.useState(!1),
                f = l.find((e) => e.id === r) ?? null,
                m = n?.application_id,
                h = i.useCallback(async () => {
                    if (null == f || null == m) return;
                    (u(!0), d(!1));
                    let t = await (0, dY.pk)(f.id, m);
                    (u(!1), t ? (0, dY.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                p = i.useCallback(() => (0, dY.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: f,
                setPicked: a,
                pinning: s,
                failed: o,
                pin: h,
                skip: p,
            };
        })(t),
        m = (0, rF.A)(n, "voice"),
        h = i.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, a.jsx)("div", {
        className: dZ.r,
        children: (0, a.jsxs)(l6.B, {
            gap: 12,
            children: [
                (0, a.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ed.intl.string(ec.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, a.jsx)(l5.Z, {
                          selectionMode: "single",
                          label: ed.intl.string(ec.default.peOi1H),
                          placeholder: ed.intl.string(ec.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? ed.intl.string(ec.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, a.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ed.intl.string(ec.default.JVUsIY),
                      }),
                (0, a.jsxs)("div", {
                    className: dZ.o,
                    children: [
                        (0, a.jsx)(p.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ed.intl.string(ec.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, a.jsx)(p.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: ed.intl.string(ec.default.FYI3qr),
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
function d0(e, t, n) {
    return (0, a.jsx)(dV.A, { userId: e, content: `@${t}` }, n);
}
function d1(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            i.useEffect(() => {
                (0, ej.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([k.default], () => (null == l ? null : k.default.getUser(l)), [l]),
                a = (0, eb.tx)(r),
                s = cV(e),
                u =
                    (0, c.bG)([e3.A], () => (null == t.guild_id ? null : e3.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ed.intl.string(ec.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([e3.A], () => (null == o ? null : e3.A.getGuild(o)?.name), [o]),
                f = null == r || null == a ? null : { user: a, userHook: (e, t) => n(r.id, a, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? ed.intl.string(ec.default.R1tPlP);
                        return null == f
                            ? ed.intl.format(ec.default.NVM0sD, { app: s, server: u, newServer: e })
                            : ed.intl.format(ec.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? ed.intl.format(ec.default.Lwsrhg, { app: s, server: u })
                        : ed.intl.format(ec.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? ed.intl.format(ec.default.mT7EQG, { app: s, server: u })
                        : ed.intl.format(ec.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? ed.intl.format(ec.default["4LVIeo"], { app: s, server: u })
                        : ed.intl.format(ec.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? ed.intl.format(ec.default["4VQfid"], { channel: e, server: u })
                        : ed.intl.format(ec.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return ed.intl.format(ec.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return ed.intl.string(ec.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, d0),
        s = cj(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, a.jsx)(dQ, { projectId: t });
    let u = (0, a.jsx)(b.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, a.jsxs)(l6.B, {
              gap: 8,
              children: [u, (0, a.jsx)(on, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let d2 = i.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: i, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    lG.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, a6.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dD, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              null != t ? (0, a.jsx)(ll, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, a.jsx)(og, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, a.jsx)(dU, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: a9(l, u, i),
                        }),
                    });
                }
                case "prose":
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dq, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, a.jsx)(ll, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(oa, {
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
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dq, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, a.jsx)(cZ, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dq, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, a.jsx)(d1, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(oa, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, a.jsx)(cl, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(oa, {
                            projectId: l,
                            steps: d3,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, a.jsx)(dW, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, cK.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, cK.A)(e.row, t.row, ["message"]) &&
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
                (0, cK.A)(e.replyTo, t.replyTo) &&
                (0, cK.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    d3 = [],
    d4 = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    d5 = new WeakMap();
function d7(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function d6(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let d8 = ["wheel", "touchstart", "pointerdown", "keydown"];
function d9(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let fe = i.memo(function (e) {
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
            scrollerRef: p,
            stickToBottomRef: g,
            pinned: x,
            onUnpin: v,
            onPinToBottom: j,
            onScrollToBottom: y,
            handleRef: w,
            onShowsLatestChange: A,
        } = e,
        I = i.useRef(null),
        [C, S] = i.useState(null),
        N = i.useCallback((e) => {
            ((I.current = e), S(e));
        }, []),
        [E, _] = i.useState(null),
        M = i.useRef(0);
    i.useEffect(() => () => window.clearTimeout(M.current), []);
    let P = i.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        R = (0, c.bG)([tG.A], () => tG.A.getPublishStatus(t)),
        T = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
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
                                        let t = (0, nY.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        a = null != r.clarification && r.clarification.id === t,
                        i = d5.get(r);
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
                                (0, nZ.ST)(e) ||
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
                        let a = !(0, nZ.BL)(e),
                            i = ia({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = i.lastStreamedMessage?.key,
                            u = (0, nY.C6)(e.steps, { turnActive: a }),
                            { lastWork: o, open: c } = (0, nY.CT)(u, { turnActive: a }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && d4.test(n.prose.content)) f = !0;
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
                                        turnActive: nQ(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = d4.test(e.content ?? "");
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
                    (d5.set(r, { superseded: e, liveCard: a, planned: s }), n.push(...s));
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
                        if (null != l) return uy(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = uk.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), uk.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        $ = i.useMemo(() => L.map((e) => e.key), [L]),
        [D, O] = i.useState(null),
        q = (function (e, t, n) {
            if (null == t) return d7(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : d6(e, t.endKey, t.end - 1) + 1,
                a = d6(e, t.startKey, t.start);
            return (l && n && r - a > 120 && (a = r - 60), d7(e, a, r));
        })($, D, x),
        F = i.useRef(q),
        U = i.useRef($),
        G = i.useRef(L),
        B = i.useRef(null),
        z = i.useRef(null),
        K = i.useRef(new Set()),
        W = i.useRef(null),
        H = i.useRef(!1),
        V = i.useCallback(() => {
            let e = p.current?.getScrollerNode(),
                t = H.current ? d9(I.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [p]);
    i.useLayoutEffect(() => {
        let e = p.current?.getScrollerNode();
        if (null == e || null == C) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of d8) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of d8) e.removeEventListener(n, t);
        };
    }, [p, C]);
    let X = i.useCallback(() => {
            let e = p.current?.getScrollerNode(),
                t = I.current;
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
        }, [p]),
        Y = i.useCallback(() => {
            let e = p.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: a } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), d7(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!a && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), d7(e, n, l));
                }
                let i = Math.max(t.start - 30, t.end - 120);
                return i < t.start ? d7(e, i, t.end) : null;
            })(U.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: g.current,
            });
            "older" === n ? (0, eN.P6)(t) : null != n && O(n);
        }, [p, g, t]);
    i.useImperativeHandle(
        w,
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
                if (!U.current.includes(n.key)) return !1;
                (v(), (B.current = n));
                let l = F.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = p.current?.getScrollerNode(),
                        t = I.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else O(t);
                return !0;
            },
        }),
        [X, Y, v, p],
    );
    let Z = i.useRef(null),
        Q = i.useCallback(
            (e) => {
                var n;
                let l;
                ((Z.current = null), (H.current = !1));
                let r = I.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (v(), O(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let a = G.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === a) {
                    (0, eN.P6)(t) && (Z.current = e);
                    return;
                }
                (v(),
                    (z.current = () => {
                        (I.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = U.current), d7(n, (l = Math.max(0, a - 30)), l + 60))));
            },
            [P, v, t],
        );
    i.useEffect(() => {
        let e = Z.current;
        null != e && Q(e);
    }, [L, Q]);
    let J = i.useCallback(() => {
        null != y ? y() : p.current?.scrollToBottom();
    }, [y, p]);
    i.useLayoutEffect(() => {
        if (null == C) return;
        let e = C.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), g.current)) return void J();
                    (V(), X());
                }
            });
        return (t.observe(C), () => t.disconnect());
    }, [C, V, X, J, g]);
    let ee = null == q.endKey;
    (i.useLayoutEffect(() => A?.(ee), [ee, A]),
        i.useLayoutEffect(() => {
            ((F.current = q), (U.current = $), (G.current = L));
        }),
        i.useLayoutEffect(() => {
            let e = p.current?.getScrollerNode(),
                l = I.current,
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
                if (r && g.current && null != d9(l)) (v(), O(F.current), (H.current = !0), V());
                else if (i || s) ((H.current = !1), j?.(), O(null), J());
                else if (g.current) J();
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
        }, [t, n, L, $, q.start, q.end, T, p, J, g, v, j, V, X, Y]));
    let et = i.useMemo(() => aC(n), [n]),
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
        el = (0, c.bG)([aO.A], () => aO.A.getQueuedMessages(t), [t]),
        er = i.useMemo(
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
                        let a = new Set();
                        for (let e of r.ideas) l.has(e.implementation_prompt.trim()) && a.add(e.id);
                        n.set(r.render_id, a);
                    }
                    return n;
                })(n, el),
            [n, el],
        ),
        ea = i.useMemo(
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
        es =
            (ei?.role !== "assistant" || null == ei.awaitingUser || null == ei.secretRequest
                ? null
                : (0, nZ.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        eu = (0, c.bG)([aD.A], () => aD.A.getSettings(t)?.secrets, [t]),
        eo = (0, o9.WT)(t),
        ef = i.useMemo(() => (0, a$.Mv)(n, eu), [n, eu]);
    if (!(0, nZ.i_)(n)) {
        if ("loading" === l)
            return (0, a.jsx)("ol", {
                className: u()(ln.x7, ln.jH),
                "aria-busy": !0,
                children: (0, a.jsx)("li", { className: ln.Ub, children: (0, a.jsx)(lC.y, {}) }),
            });
        let e = "unavailable" === l ? ec.default.Td4Sf4 : ec.default.V1QiNz;
        return (0, a.jsx)("ol", {
            className: ln.x7,
            children: (0, a.jsx)(cl, { role: "assistant", children: (0, a.jsx)(dq, { content: ed.intl.string(e) }) }),
        });
    }
    return (0, a.jsx)(cn.Provider, {
        value: K,
        children: (0, a.jsxs)("ol", {
            ref: N,
            className: ln.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, a.jsx)(
                            d2,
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
                        d2,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? ea.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: er.get(n.render_id),
                            secretRequestAwaiting: l ? es : void 0,
                            secretRequestStatus: ef.get(n.render_id),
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
                    ? eo.map((e) =>
                          (0, a.jsx)(
                              cl,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, a.jsx)(dq, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, a.jsx)(ct, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != es && ee
                    ? (0, a.jsx)(cl, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, a.jsx)(dq, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, a.jsx)(b.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ed.intl.string(ec.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, a.jsx)(cz, { projectId: t, messages: n, draftHasText: !0 === o, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var ft = n(731084),
    fn = n(336288),
    fl = n(966507),
    fr = n(187447);
function fa(e) {
    let { activity: t, id: n } = e,
        l = (0, nX.j)(),
        { text: r, revealing: s } = dg(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: fr.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, a.jsx)(nK.Ch, {
                ref: o,
                onScroll: f,
                className: fr.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, a.jsx)("div", {
                    className: u()(or.PT, fr.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: sw.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var fi = n(53659);
function fs(e) {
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
            spoken: p,
            onSpokenChange: g,
        } = e,
        x = i.useRef(null),
        v = i.useId(),
        [j, y] = i.useState(null),
        w = (0, ft.xu)({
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
        k = (0, fl.A)(l),
        A = (0, ft.e5)(w, l, k),
        I = w === ft.kx["0"],
        C = w === ec.default.rOmyii,
        [S, N] = i.useState(p ?? A),
        [E, _] = i.useState(C);
    E !== C && _(C);
    let M = (0, nX.j)();
    (r || C || E || (0, ft.E4)(A, S) || (!M && !I)) && S !== A && N(A);
    let P = i.useRef(A);
    (i.useEffect(() => {
        P.current = A;
    }, [A]),
        i.useEffect(() => {
            E || g?.(S);
        }, [S, E, g]));
    let R = i.useRef(null),
        T = i.useRef(S);
    i.useEffect(() => {
        T.current = S;
    }, [S]);
    let L = i.useRef(I),
        $ = i.useRef(0);
    (i.useEffect(() => {
        ((L.current = I), !I && (0, ft.E8)(T.current) && N(P.current));
    }, [I]),
        i.useEffect(() => {
            if (!M) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? (($.current = (0, ft.E8)(T.current) ? $.current + 1 : 0), N((0, ft.Ov)($.current)))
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
    let D = null != t && "" !== t.text,
        O = t?.session ?? null,
        q = D && null != O && j === O,
        F = i.useCallback(() => {
            D && null != O && y((e) => (e === O ? null : O));
        }, [D, O]),
        U = i.useCallback(() => y(null), []);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: U,
        renderPopout: () => (0, a.jsx)(fa, { id: v, activity: t }),
        children: () =>
            (0, a.jsxs)(ep.D, {
                innerRef: x,
                className: u()(fi.hF, D && fi.Xd),
                "aria-label": ed.intl.string(
                    s
                        ? ec.default.qqlUiW
                        : w === ec.default.j8tmjK
                          ? ec.default.j8tmjK
                          : I
                            ? ft.kx["0"]
                            : ec.default["Uuj/gh"],
                ),
                "aria-expanded": q,
                "aria-describedby": q ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: F,
                children: [
                    (0, a.jsx)("span", {
                        className: fi.bl,
                        children: (0, a.jsx)(fn.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, a.jsx)("span", {
                        className: fi.xu,
                        "aria-hidden": !!d || !!I || !!C || void 0,
                        children:
                            M && !C
                                ? (0, a.jsx)(os.o, {
                                      ref: R,
                                      text: S,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: fi.yE,
                                  })
                                : (0, a.jsx)(b.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: fi.yE,
                                      children: S,
                                  }),
                    }),
                    C && null != l ? (0, a.jsx)(lS.A, { children: (0, ft.FC)(l) }) : null,
                ],
            }),
    });
}
let fu = { second: 1e3, minute: 6e4 };
function fo(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = i.useState(() => Date.now());
    return (
        i.useEffect(() => {
            let n;
            if (null == e) return;
            let r = fu[t];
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
var fc = n(719374);
function fd(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = fo(t);
    return (0, a.jsx)(b.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: fc.$,
        "data-conjure-turn-timer": !0,
        children: (0, n1.C7)(l),
    });
}
function ff(e) {
    let { startedAt: t } = e,
        n = fo(t, "minute");
    return (0, a.jsx)(lS.A, { role: "timer", children: (0, n1.Us)(n) });
}
var fm = n(885574),
    fh = n(242779),
    fp = n(436804);
function fg(e) {
    return e.toLocaleString();
}
function fx(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, a.jsxs)("div", {
        className: fp.Q$,
        children: [
            (0, a.jsxs)("div", {
                className: fp.mf,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, a.jsxs)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [fg((0, fh.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, a.jsxs)(b.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    fg(n.input_tokens),
                    " in \xb7 ",
                    fg(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${fg(n.cache_creation_input_tokens)} cache write \xb7 ${fg(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function fv(e) {
    let { project: t } = e,
        n = (0, fh.wU)(t.compaction),
        l = (0, fh.wU)(t.classifier),
        r = (0, fh.wU)(t.image),
        i = (0, fh.wV)(t.orchestrator, t.codegen),
        s = (0, fh.wV)(i, n);
    return (0, a.jsxs)("div", {
        className: fp.si,
        role: "dialog",
        "aria-label": ed.intl.string(ec.default.p5EGzq),
        children: [
            (0, a.jsx)("div", {
                className: fp.Q$,
                children: (0, a.jsxs)("div", {
                    className: fp.mf,
                    children: [
                        (0, a.jsx)(b.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: ed.intl.formatToPlainString(ec.default.gMuw5d, {
                                mp: fg((0, fh.a7)(t.cost_usd)),
                            }),
                        }),
                        (0, a.jsxs)(b.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, a.jsx)(fx, { label: ed.intl.string(ec.default["9Sj3SX"]), usage: i }),
            (0, a.jsx)(fx, { label: ed.intl.string(ec.default.ANCEo3), usage: n }),
            (0, a.jsx)(fx, { label: ed.intl.string(ec.default.ugL6D4), usage: l, cached: !1 }),
            (0, a.jsx)(fx, { label: ed.intl.string(ec.default.DHr5On), usage: r, cached: !1 }),
            (0, a.jsxs)("div", {
                className: fp.mf,
                children: [
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ed.intl.string(ec.default["8OUg09"]),
                    }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, fh.sj)(s) ? "\u2014" : `${Math.round(100 * (0, fh.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function fb(e) {
    let { project: t } = e,
        n = i.useRef(null);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(fv, { project: t }),
        children: (e) =>
            (0, a.jsx)(ep.D, {
                innerRef: n,
                className: fp.Y$,
                "aria-label": ed.intl.string(ec.default.Z96gxQ),
                ...e,
                children: (0, a.jsx)(fm.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var fj = n(990250);
function fy(e) {
    let { projectId: t, queued: n } = e,
        l = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
        r = (0, c.bG)([aO.A], () => !aO.A.isSaving(t), [t]),
        i = ed.intl.string(ec.default.hzgPbZ);
    return (0, a.jsxs)("div", {
        className: fj.nd,
        role: "dialog",
        "aria-label": i,
        "data-testid": "conjure-queued-card",
        children: [
            (0, a.jsxs)("div", {
                className: fj.wx,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-md/semibold", color: "text-default", children: i }),
                    (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, a.jsx)(nK.Ch, {
                className: fj.XG,
                children: (0, a.jsx)("ul", {
                    className: fj.p_,
                    children: n.map((e) =>
                        (0, a.jsx)(fw, { content: e.content, steerable: r, onAction: a9(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function fw(e) {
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
                  className: fj.o1,
                  children: [
                      n
                          ? (0, a.jsx)(l9.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: ed.intl.string(ec.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, a.jsx)(l9.Q, {
                          variant: "secondary",
                          textVariant: "body-xs/medium",
                          text: ed.intl.string(ec.default.urZwpN),
                          "aria-describedby": r,
                          onClick: () => l("cancel"),
                      }),
                  ],
              });
    return "" === t
        ? (0, a.jsxs)("li", {
              className: fj.AS,
              children: [
                  (0, a.jsx)(b.E, {
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ed.intl.string(ec.default["07XimM"]),
                  }),
                  f,
              ],
          })
        : (0, a.jsxs)("li", {
              className: fj.AS,
              children: [
                  (0, a.jsx)(b.E, {
                      id: r,
                      ref: s,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: u ? void 0 : 3,
                      className: fj.Qs,
                      children: t,
                  }),
                  c
                      ? (0, a.jsx)(l9.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: ed.intl.string(u ? ec.default.nEMoeN : ec.default["W+la29"]),
                            "aria-expanded": u,
                            onClick: () => o((e) => !e),
                        })
                      : null,
                  f,
              ],
          });
}
var fk = n(181585);
function fA(e) {
    let { projectId: t, queued: n, className: l } = e,
        r = i.useRef(null),
        s = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : ed.intl.string(ec.default["07XimM"]);
        })(n);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(fy, { projectId: t, queued: n }),
        children: (e) =>
            (0, a.jsxs)(ep.D, {
                innerRef: r,
                className: l,
                "aria-haspopup": "dialog",
                "data-testid": "conjure-queued-pill",
                ...e,
                children: [
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: ed.intl.formatToPlainString(ec.default.REnNUn, { count: n.length }),
                    }),
                    null == s || "" === s
                        ? null
                        : (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-default",
                              lineClamp: 1,
                              className: fk.V,
                              children: s,
                          }),
                ],
            }),
    });
}
var fI = n(997421);
function fC(e) {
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
            projectUsage: p,
            connState: g,
            queued: x,
        } = e,
        v = (0, eR.Zv)(t),
        j = (0, c.bG)([tG.A], () => tG.A.getPublishStatus(t)?.publishing === !0, [t]),
        y = (0, c.bG)([tG.A], () => (0, tB.fc)(tG.A.getPublishStatus(t), tG.A.getPublishAdds(t)), [t]),
        [w, k] = i.useState(null),
        A = i.useCallback(
            (e) =>
                k(
                    (0, ft.E8)(e) || e === ed.intl.string(ec.default.mKK6wB) || e === ed.intl.string(ec.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        I = null == p ? null : (0, ft.uc)(p),
        C = null != s,
        S = s ?? (n ? l : void 0),
        N = n || r || C || !0 === h;
    return (0, a.jsxs)("div", {
        className: fI.jf,
        children: [
            (0, a.jsxs)("div", {
                className: fI.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    N || o || v || j
                        ? (0, a.jsx)(fs, {
                              activity: d,
                              compacting: f,
                              retry: m,
                              saving: h,
                              restoring: r,
                              remixing: C,
                              recalling: o,
                              controlling: v,
                              publishPending: j && N,
                              publishing: j,
                              publishAdds: y,
                              spoken: w,
                              onSpokenChange: A,
                          })
                        : null,
                    null != S ? (0, a.jsx)(fd, { startedAt: S }) : null,
                ],
            }),
            null != S ? (0, a.jsx)(ff, { startedAt: S }) : null,
            0 === x.length ? null : (0, a.jsx)(fA, { projectId: t, queued: x, className: u()(fI.BP, fI.A1) }),
            null == p || null == I
                ? null
                : (0, a.jsxs)("span", {
                      className: fI.BP,
                      children: [
                          (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": I.aria,
                              children: I.text,
                          }),
                          (0, a.jsx)(fb, { project: p }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ed.intl.formatToPlainString(ec.default["tCo+ZM"], { status: (0, ft.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: fI.XF,
                      children: (0, ft.Db)(g),
                  }),
        ],
    });
}
var fS = n(698638),
    fN = n(608711);
function fE(e) {
    let t,
        n,
        l,
        r,
        {
            projectId: s,
            restoreState: u,
            onRestoreVersion: o,
            onImportProject: f,
            escapeScopeRef: m,
            visible: h = !0,
        } = e,
        p = (0, c.bG)([aO.A], () => aO.A.getMessages(s), [s]),
        g = (0, c.bG)([eN.Ay], () => eN.Ay.getConnState(s), [s]),
        x = (0, c.bG)([aO.A], () => aO.A.getProjectUsage(s), [s]),
        v = (0, c.bG)([aO.A], () => aO.A.getThinkingActivity(s), [s]),
        b = (0, c.bG)([aO.A], () => aO.A.isCompacting(s), [s]),
        j = (0, c.bG)([aO.A], () => aO.A.getModelRetry(s), [s]),
        y = (0, c.bG)([aO.A], () => aO.A.isSaving(s), [s]),
        w = (0, c.bG)([ah.A], () => ah.A.getModelSettings(s), [s]),
        k = i.useRef(null),
        A = i.useRef(null),
        I = i.useRef(null),
        C = i.useRef(null),
        {
            stickToBottomRef: S,
            pinned: N,
            atBottom: E,
            unpin: _,
            pinToBottom: M,
            scrollToBottom: P,
            releasePinHold: R,
            showsLatest: T,
            showsLatestRef: L,
            handleShowsLatestChange: $,
            updatePin: D,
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
                    for (let e of d8) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of d8) t.removeEventListener(e, f);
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
        })(A),
        O = i.useCallback(() => {
            (M(), I.current?.showLatest(P));
        }, [M, P]),
        q = i.useCallback(() => {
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
        F = i.useCallback(() => {
            (D(), I.current?.handleScroll());
            let e = C.current;
            null != e && (e.position = S.current ? null : (I.current?.snapshot() ?? null));
        }, [D, S]),
        U = i.useContext(eG.A) === s;
    i.useLayoutEffect(() => {
        if (!U) return;
        let e = { position: ez.A.getProjectView(s).chatScroll };
        return ((C.current = e), () => (0, eB.g7)(s, { chatScroll: e.position }));
    }, [U, s]);
    let G = i.useRef(!U);
    (i.useLayoutEffect(() => {
        if (G.current || !(0, nZ.i_)(p)) return;
        G.current = !0;
        let e = ez.A.getProjectView(s).chatScroll;
        null != e && I.current?.restore(e) !== !0 && null != C.current && (C.current.position = null);
    }, [p, s]),
        i.useLayoutEffect(() => {
            let e = k.current;
            if (null == e) return;
            let t = A.current?.getScrollerNode(),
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
                    r && (S.current ? P() : I.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [P, S]),
        i.useEffect(() => {
            (0, eN.ensureConnection)(s);
        }, [s]),
        (0, ie.E1)(s, (0, nX.j)()));
    let B = (function (e) {
            let t = (0, e6.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([e3.A], () => (null == n ? null : (e3.A.getGuild(n)?.name ?? null))),
                [r, a] = i.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: ed.intl.format("channel" === s ? ec.default["1cm4fj"] : ec.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(s),
        z = (function (e) {
            let t = (0, c.bG)([a4.A], () => a4.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : a5.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = a3.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? ed.intl.format(ec.default["bw/n4C"], { helpdeskURL: e })
                            : ed.intl.format(ec.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: ed.intl.formatToPlainString(ec.default.GHgG2B, { percent: l, limit: n }) };
        })(s),
        K =
            ((t = (0, c.bG)([aT.A], () => aT.A.getFailure(s))),
            (n = i.useCallback(() => (0, aL.CM)(s), [s])),
            null == t
                ? null
                : {
                      message: ed.intl.format(ec.default.Up6Ssw, { reason: t }),
                      retry: { text: ed.intl.string(ec.default["ywA+ET"]), onClick: n },
                  }),
        W = (0, c.bG)([aT.A], () => aT.A.getSetupStartedAt(s), [s]),
        H = i.useCallback(
            (e, t) => {
                (O(), (0, eN.dv)(s, e, t));
            },
            [O, s],
        ),
        V = i.useCallback(
            (e, t, n) => {
                (null != n && O(), (n ?? H)(e, t));
            },
            [O, H],
        ),
        X = i.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lU)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eN.re)(e, l.nonce),
                        (function (e) {
                            let t = lU.get(e);
                            (lU.delete(e), lB(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(s) ||
                aO.A.isThinking(s)) &&
                (0, eN.fu)(s);
        }, [s]),
        Y = i.useCallback(
            (e) => {
                (O(), (0, lK.RQ)(s, e.implementation_prompt));
            },
            [O, s],
        ),
        Z = i.useCallback(
            (e) => {
                (O(), (0, lK.RQ)(s, e));
            },
            [O, s],
        ),
        [Q, J] = (function (e) {
            let [t, n] = i.useState(() => il(e)),
                [l, r] = i.useState(e),
                a = l !== e,
                s = a ? il(e) : t;
            return (a && (r(e), n(s)), [s, n]);
        })(s),
        ee = i.useCallback(() => H(ed.intl.string(ec.default["t5CN3+"])), [H]),
        et = i.useCallback(
            (e, t, n) => {
                (O(), (0, lK.RQ)(s, e, { clarificationAnswers: t, attachments: n }));
            },
            [O, s],
        ),
        en = i.useCallback((e) => (0, ap.X)(s, e), [s]),
        el = i.useCallback((e) => (0, t9.vX)(s, e), [s]),
        er = i.useCallback((e) => (0, nn.gn)(s, "chat", Array.from(e), el), [s, el]),
        ea = u?.status === "restoring",
        ei = "open" === g && !ea,
        es = p[p.length - 1],
        eu = es?.render_id ?? null,
        eo = null != es && "assistant" === es.role && null != es.proposal,
        ef = es?.role === "assistant" ? (es.proposal ?? null) : null,
        em = null != ef ? es.id : null,
        ep = i.useMemo(() => aC(p), [p]),
        eg = i.useRef(!1),
        ex = i.useRef(null),
        ev = i.useRef(!0);
    (i.useEffect(
        () => (
            (ev.current = !0),
            () => {
                ev.current = !1;
            }
        ),
        [],
    ),
        i.useEffect(() => {
            ex.current = null;
        }, [s]),
        i.useEffect(() => {
            (ei && null != ep) || (ex.current = null);
        }, [ei, ep]));
    let eb = i.useRef({
        canSend: ei,
        pendingProposalMessageId: em,
        pendingPlanId: ep,
        lastMessageKey: eu,
        projectId: s,
    });
    i.useLayoutEffect(() => {
        eb.current = { canSend: ei, pendingProposalMessageId: em, pendingPlanId: ep, lastMessageKey: eu, projectId: s };
    }, [ei, em, ep, eu, s]);
    let ej = i.useCallback(async () => {
            let e = ep ?? em,
                t = null != e && ex.current?.key === e && ex.current.lastMessageKey === eu;
            if (!eg.current && ei && !t) {
                eg.current = !0;
                try {
                    if ((O(), null != ef && !(await aI(s, ef)))) return;
                    let e = eb.current;
                    if (!ev.current || !e.canSend || e.projectId !== s || e.pendingProposalMessageId !== em) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && ex.current?.key === t && ex.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (ex.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lK.RQ)(s, ed.intl.string(ec.default.Zc7gML)));
                } finally {
                    eg.current = !1;
                }
            }
        }, [ei, O, s, ef, em, ep, eu]),
        [ey, ew] = i.useState(null),
        ek = i.useMemo(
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
                                    !(0, nZ.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, nZ.BL)(t) ||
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
        eA = null != ek && ek.id !== ey ? ek : null,
        eI = i.useCallback(() => {
            null != eA && ew(eA.id);
        }, [eA]),
        [eC, eS] = i.useState(null),
        eE = (function (e) {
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
                                summary: ed.intl.string(ec.default["o2++BO"]),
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
        e_ = es?.appBuildRequest != null && (0, nZ.BL)(es) && es.appBuildRequest.id !== eC ? es.appBuildRequest : null,
        eM = eE.request ?? (null == eA ? e_ : null),
        eP = null == eE.request ? eA : null,
        eR = null != eM && eM === eE.request,
        { close: eT, sent: eL } = eE,
        e$ = eE.request?.id,
        eD = i.useCallback(() => {
            eR ? eT() : null != eM && eS(eM.id);
        }, [eM, eR, eT]),
        eO = i.useCallback(
            (e) => {
                (null != e$ && eL(e$),
                    (0, d.P0)({
                        text: ed.intl.formatToPlainString(ec.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [e$, eL],
        ),
        eq = (function (e, t) {
            let n = (0, c.bG)([aD.A], () => aD.A.getSettings(e), [e]),
                l = aW(),
                r = i.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aJ;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let a = (function (e, t, n, l) {
                                    let r = (0, nZ.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, a$.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let a = aH(e);
                                    return null == a
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: a,
                                              askId: e.id,
                                              saved: aX(e.id, t, l),
                                              superseded: aV(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == a) continue;
                                let { needed: i, form: s } = aQ(a, t);
                                return i > 0 ? { id: r.id, needed: i, form: s } : null;
                            }
                            return null;
                        })(t, n, l),
                    [t, n, l],
                ),
                [a, s] = i.useState(null),
                u = r?.id,
                o = i.useCallback(() => {
                    null != u && s(u);
                }, [u]);
            return { ask: null != r && r.id !== a ? r : null, dismiss: o };
        })(s, p),
        [eF, eU] = i.useState(null),
        eK = eP?.id ?? eM?.id,
        eW = null != eA || null != eM;
    i.useLayoutEffect(() => {
        let e = A.current?.getScrollerNode(),
            t = eF?.firstElementChild;
        if (null == eF || null == e || !(0, t5.vq)(t, HTMLElement) || null == eK) return;
        function n() {
            S.current && P();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eF.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eF, eK, A, P, S]);
    let eH = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([aO.A], () => aO.A.hasLoadedHistory(s), [s]),
            historyUnavailable: (0, c.bG)([aO.A], () => aO.A.isHistoryUnavailable(s), [s]),
            connState: g,
        }),
        eV = !(0, nZ.i_)(p),
        eX = "loading" === eH && eV,
        eY = i.useMemo(() => {
            for (let e = p.length - 1; e >= 0; e--) {
                let t = p[e];
                if ("assistant" === t.role && !(0, nZ.BL)(t)) return t;
            }
        }, [p]),
        eZ = null != eY,
        eQ = (0, aS.XY)(s, h, eZ, Q),
        eJ =
            ((l = (0, c.bG)([aO.A], () => aO.A.getMessages(s), [s])),
            (r = (0, c.bG)([aO.A], () => aO.A.getQueuedMessages(s), [s])),
            i.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(l, r),
                [l, r],
            )),
        e0 = null != eY ? (0, a7.S)(eY) : void 0,
        e1 = eo && ei ? ej : void 0,
        e2 = i.useCallback(() => {
            let e = eb.current;
            ev.current &&
                e.canSend &&
                e.projectId === s &&
                null != e.pendingPlanId &&
                (ex.current?.key !== e.pendingPlanId || ex.current.lastMessageKey !== e.lastMessageKey) &&
                ((ex.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                O(),
                (0, lK.RQ)(s, ed.intl.string(ec.default.EMgIuY)));
        }, [O, s]),
        [e4, e5] = i.useState(null),
        [e7, e8] = i.useState(eZ);
    (e7 !== eZ && (e8(eZ), eZ || e5(null)),
        i.useEffect(() => {
            if (!eZ) return;
            let e = A.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? e5(null)
                        : e5(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [eZ, eY?.steps, T]));
    let e9 = T ? e4 : "bottom",
        te = i.useMemo(() => {
            var e;
            return null != eY ? ((e = eY.steps), (0, nY.w)(e) ?? ed.intl.string(ec.default.t8skVB)) : "";
        }, [eY]),
        tt = i.useMemo(() => (null != eY ? ((0, nY.lt)(eY.steps) ?? eY.todos) : void 0), [eY]),
        tn = eY?.provisionalTodo,
        tl = null != eY && nQ(eY),
        tr = i.useMemo(() => {
            var e;
            return null != eY ? ((e = eY.steps), ix((0, nY.Jf)(e, !0).tasks)) : void 0;
        }, [eY]);
    return (0, a.jsxs)("section", {
        ref: k,
        "data-conjure-chat": !0,
        className: fN.TE,
        children: [
            ei
                ? (0, a.jsx)(nV.A, {
                      title: ed.intl.string(ec.default.gy7byi),
                      description: ed.intl.string(ec.default["dkv/WO"]),
                      icons: fS.ir,
                      onDrop: er,
                  })
                : null,
            (0, a.jsx)(lF, {
                onJumpToActivity: q,
                line: te,
                placement: eZ && "top" === e9 ? "top" : null,
                todos: tt,
                todosLive: tl,
                provisionalTodo: tn,
                agents: tr,
            }),
            (0, a.jsxs)("div", {
                className: fN.JX,
                children: [
                    (0, a.jsx)(nK.Ch, {
                        ref: A,
                        onScroll: F,
                        scrollbarGutter: eX ? "both-edges" : "stable",
                        className: E ? fN.N$ : `${fN.N$} ${fN.hB}`,
                        children: (0, a.jsx)(a6.Fu.Provider, {
                            value: s,
                            children: (0, a.jsx)(fe, {
                                projectId: s,
                                messages: p,
                                emptyState: eH,
                                liveClarificationId: eP?.id,
                                onPickIdea: ei ? Y : void 0,
                                onAskForIdeas: ei ? ee : void 0,
                                draftHasText: Q,
                                onApprovePlan: ei ? e2 : void 0,
                                onRestoreVersion: ea || eZ ? void 0 : o,
                                onCardReply: ei ? Z : void 0,
                                scrollerRef: A,
                                stickToBottomRef: S,
                                pinned: N,
                                onUnpin: _,
                                onPinToBottom: M,
                                onScrollToBottom: P,
                                handleRef: I,
                                onShowsLatestChange: $,
                            }),
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: fN.NJ,
                        children: (0, a.jsx)(fC, {
                            projectId: s,
                            thinking: eZ,
                            turnStartedAt: e0,
                            restoring: ea,
                            remixStartedAt: W,
                            recalling: eX,
                            thinkingActivity: v,
                            compacting: b,
                            retry: j,
                            saving: y,
                            projectUsage: x,
                            connState: g,
                            queued: eJ,
                        }),
                    }),
                    null == eP
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eU,
                              className: fN.B5,
                              children: (0, a.jsx)(
                                  am,
                                  { projectId: s, clarification: eP, onSubmit: ei ? et : void 0, onDismiss: eI },
                                  eP.id,
                              ),
                          }),
                    null == eM
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eU,
                              className: fN.B5,
                              children: (0, a.jsx)(
                                  rl,
                                  { projectId: s, request: eM, canSend: ei, onDismiss: eD, onSent: eR ? eO : void 0 },
                                  eM.id,
                              ),
                          }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: fN.Jx,
                children: [
                    (0, a.jsx)(lF, {
                        onJumpToActivity: q,
                        line: te,
                        placement: eZ && "bottom" === e9 ? "bottom" : null,
                        todos: tt,
                        todosLive: tl,
                        provisionalTodo: tn,
                        agents: tr,
                    }),
                    (0, a.jsx)(l4, { projectId: s }),
                    null == eQ ? null : (0, a.jsx)(aR, { pending: eQ }, eQ.publishTurnId),
                    null == K
                        ? null
                        : (0, a.jsx)("div", {
                              className: fN.qB,
                              children: (0, a.jsx)(nW.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: K.message,
                                  action: K.retry,
                              }),
                          }),
                    null == B
                        ? null
                        : (0, a.jsxs)("div", {
                              className: fN.Db,
                              children: [
                                  (0, a.jsx)(nW.w, { type: "warning", role: "status", message: B.message }),
                                  (0, a.jsx)("div", {
                                      className: fN.jU,
                                      children: (0, a.jsx)(eh.m, {
                                          text: ed.intl.string(ed.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, a.jsx)(th.K, {
                                              "aria-label": ed.intl.string(ed.t.WAI6xu),
                                              icon: nH.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: B.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == z
                        ? null
                        : (0, a.jsx)("div", {
                              className: fN.qB,
                              children: (0, a.jsx)(nW.w, {
                                  type: z.blocked ? "critical" : "warning",
                                  role: z.blocked ? "alert" : "status",
                                  message: z.message,
                              }),
                          }),
                    null == eq.ask ? null : (0, a.jsx)(a2, { projectId: s, ask: eq.ask, onDismiss: eq.dismiss }),
                    (0, a.jsx)(o4, {
                        projectId: s,
                        escapeScopeRef: m,
                        canSend: ei,
                        running: eZ,
                        restoring: ea,
                        onSend: V,
                        onInterrupt: ei ? X : void 0,
                        onUploadFile: el,
                        onImport: f,
                        onSendToOtherProjects: eW ? void 0 : eE.open,
                        onApprove: e1,
                        questionOpen: eW,
                        secretPending: eq.ask?.form.kind === "keys",
                        modelSettings: w,
                        onModelSettingsChange: en,
                        onDraftHasTextChange: J,
                        aiPaused: z?.blocked === !0,
                        visible: h,
                    }),
                ],
            }),
        ],
    });
}
var f_ = n(283973);
function fM(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [e5.Ay],
            () => {
                let e = e5.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e5.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = i.useRef(null);
    if (null == l) return null;
    let s = ed.intl.string(ec.default["08CnFY"]);
    return (0, a.jsx)(tm.Q, {
        targetElementRef: r,
        position: "bottom",
        align: "right",
        animationPosition: "top",
        ignoreModalClicks: !0,
        renderPopout: async () => {
            let { default: e } = await Promise.all([
                n.e(906430),
                n.e(441532),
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
            return (0, a.jsx)(t2.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: f_.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var fP = n(761508),
    fR = n(209695);
function fT(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fL(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function f$(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fD(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fO(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fq(e) {
    return ed.intl.string("preview" === e ? ec.default["2yLYlG"] : ec.default.eiAi57);
}
let fF = ["all", "preview", "stable", "web"];
function fU(e) {
    switch (e.reason) {
        case "local":
            return ed.intl.string(ec.default.mUeKML);
        case "unconfigured":
            return ed.intl.string(ec.default.bGefb5);
        case "unauthorized":
            return ed.intl.string(ec.default.KLx6Bb);
        default:
            return null != e.detail
                ? ed.intl.formatToPlainString(ec.default.t09Q6q, { detail: e.detail })
                : ed.intl.string(ec.default["t+tG59"]);
    }
}
function fG(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ed.intl.formatToPlainString(ec.default["XO/bN4"], {
              p50: fT(e.memory_p50_bytes ?? 0),
              p999: fT(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fB = {
    db: () => ec.default["7l+DFG"],
    db_preview: () => ec.default.FAuffi,
    runtime: () => ec.default["Gkl+ab"],
    runtime_preview: () => ec.default.ynpJzv,
    bot: () => ec.default["5/i0cj"],
    bot_preview: () => ec.default.m2jsnw,
};
var fz = n(911608),
    fK = n(177427),
    fW = n(400154);
function fH(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: fW.Mf, children: t });
}
function fV(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)("div", {
        className: fK.KE,
        children: [
            (0, a.jsx)("div", {
                className: fK.IQ,
                children:
                    "loading" === n
                        ? (0, a.jsx)(lC.y, { type: lC.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, a.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: ed.intl.string(ec.default.ZVByPX),
                            })
                          : null != t
                            ? (0, a.jsx)(b.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ed.intl.formatToPlainString(ec.default.INVO50, { time: fD(t) }),
                              })
                            : null,
            }),
            (0, a.jsx)(p.$, { variant: "secondary", size: "sm", text: ed.intl.string(ec.default.oKEgiu), onClick: l }),
        ],
    });
}
function fX(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function fY(e) {
    let { title: t, children: n } = e;
    return (0, a.jsxs)("section", {
        className: fK.uW,
        "aria-label": t,
        children: [
            (0, a.jsx)(b.E, { variant: "body-xs/semibold", color: "text-muted", className: fK.Gf, children: t }),
            n,
        ],
    });
}
function fZ(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: s } = e;
    return (0, a.jsxs)("div", {
        className: fK.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fK.x7,
                children: [
                    (0, a.jsxs)("span", {
                        className: fK.kS,
                        children: [i, (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, a.jsxs)("span", {
                        className: fK.kS,
                        children: [
                            s,
                            (0, a.jsx)(b.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function fQ(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = i >= 0.9;
    return (0, a.jsxs)("div", {
        className: fK.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fK.x7,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, a.jsx)(fz.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fK.dh : void 0,
            }),
        ],
    });
}
function fJ(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, a.jsx)(fZ, {
            label: ed.intl.string(ec.default.SXP7pD),
            value: ed.intl.string(ec.default.E5hKVi),
            hint: fU(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, a.jsx)(fZ, {
            label: ed.intl.string(ec.default.SXP7pD),
            value: "\u2014",
            hint: ed.intl.string(ec.default.AGvoMJ),
        });
    let l = fG(n);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fZ, { label: ed.intl.string(ec.default["H/X+FI"]), value: fL(n.cpu_ms) }),
            null != l ? (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.lmFmMO), value: l }) : null,
        ],
    });
}
function f0(e) {
    let { analytics: t } = e,
        n = ed.intl.string(ec.default.LoZwWn);
    if ("ok" !== t.status) return (0, a.jsx)(fY, { title: n, children: (0, a.jsx)(fX, { children: fU(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fB[t] : null) ? ed.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, a.jsx)(fY, {
        title: n,
        children:
            0 === l.length
                ? (0, a.jsx)(fX, { children: ed.intl.string(ec.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, a.jsx)(
                          fZ,
                          {
                              label: n,
                              value: ed.intl.formatToPlainString(ec.default["w/2voO"], { cpu: fL(t.cpu_ms) }),
                              hint: fG(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function f1(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, a.jsx)(i.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, a.jsx)(i.Fragment, { children: r("stable", l) }, "stable")),
        (0, a.jsx)(fY, {
            title: t,
            children: s.length > 0 ? s : (0, a.jsx)(fX, { children: ed.intl.string(ec.default.umcjif) }),
        })
    );
}
function f2(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(fZ, {
                      label: ed.intl.formatToPlainString(ec.default["01ZMS4"], { env: fq(n) }),
                      value: ((t = l.connected), ed.intl.string(t ? ec.default.Wv025I : ec.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, a.jsx)(fZ, {
                      label: ed.intl.string(ec.default["z1dh+F"]),
                      value: f$(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fD(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.Iz5GnJ), value: f$(l.guild_count) }),
                  (0, a.jsx)(fZ, {
                      label: ed.intl.string(ec.default["7UqtNv"]),
                      value: f$(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ed.intl.formatToPlainString(ec.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fD(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default["x3+JXJ"]),
                            value: f$(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, a.jsx)(fZ, { label: fq(n), value: ed.intl.string(ec.default.lTHQss) });
}
function f3(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, a.jsx)(fZ, {
        label: fq(t),
        value: ed.intl.formatToPlainString(ec.default["Xq+wHT"], {
            requests: f$(n.requests),
            failures: f$(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ed.intl.formatToPlainString(ec.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fD(n.last_failure.at),
                  })
                : ed.intl.formatToPlainString(ec.default["7KlGT6"], { time: fD(n.since) }),
    });
}
function f4(e) {
    let { env: t, runtime: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fZ, {
                label: ed.intl.formatToPlainString(ec.default["92gVTm"], { env: fq(t) }),
                value: f$(n.connections),
            }),
            n.schedules.map((e) =>
                (0, a.jsx)(
                    fZ,
                    {
                        label: ed.intl.formatToPlainString(ec.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? ed.intl.formatToPlainString(ec.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? ed.intl.formatToPlainString(ec.default.wxAWNv, { time: fD(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function f5(e) {
    let { env: t, metrics: n } = e;
    return (0, a.jsx)(fZ, {
        label: fq(t),
        value: ed.intl.formatToPlainString(ec.default.suAOj9, { calls: f$(n.calls), errors: f$(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function f7(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, a.jsx)(fY, {
            title: t,
            children: (0, a.jsx)(fX, { children: ed.intl.string(ec.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, a.jsxs)(fY, {
        title: t,
        children: [
            (0, a.jsx)(fZ, {
                label: ed.intl.string(ec.default.xtD4Zp),
                value: f$(n.requests),
                hint: ed.intl.formatToPlainString(ec.default["7KlGT6"], { time: fD(n.since) }),
            }),
            (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.gfRhR3), value: f$(n.errors), critical: n.errors > 0 }),
            r
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fQ, {
                              label: ed.intl.string(ec.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fL,
                          }),
                          (0, a.jsx)(fZ, {
                              label: ed.intl.string(ec.default.mSKImM),
                              value: fL(n.cpu_ms_total / n.requests),
                              hint: ed.intl.formatToPlainString(ec.default.JqMU05, {
                                  total: fL(n.cpu_ms_total),
                                  wall: fL(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, a.jsx)(fZ, {
                      label: ed.intl.string(ec.default.LEJ5r3),
                      value: ed.intl.string(ec.default["2Ekb2b"]),
                      hint: ed.intl.string(ec.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.xvmL1D), value: fL(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, a.jsx)(fZ, {
                      label: ed.intl.string(ec.default["4sQYwH"]),
                      value: f$(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, a.jsx)(fZ, {
                label: ed.intl.string(ec.default.bQenOy),
                value: f$(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ed.intl.formatToPlainString(ec.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.xgpn4Y), value: fO(n.build) }) : null,
        ],
    });
}
function f6(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ed.intl.string(ec.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fq("preview"), metrics: l },
                  { key: "stable", label: fq("stable"), metrics: n },
              ];
    return (0, a.jsx)(fY, {
        title: ed.intl.string(ec.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, a.jsx)(fZ, { label: n, value: "\u2014" }, t)
                : (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)(fZ, {
                                  label: ed.intl.formatToPlainString(ec.default.u7kJJ4, { env: n }),
                                  value: fT(l.r2_bytes),
                                  hint: ed.intl.formatToPlainString(
                                      l.r2_truncated ? ec.default.lH0oQw : ec.default.m9h02S,
                                      { count: f$(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, a.jsx)(fQ, {
                                        label: ed.intl.formatToPlainString(ec.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: s.db_bytes,
                                        formatValue: fT,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function f8(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)(fH, {
        children: [
            (0, a.jsx)(fV, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(f7, {
                              title: ed.intl.string(ec.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(f7, {
                              title: ed.intl.string(ec.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(f6, { status: t }),
                          null != t.bot
                              ? (0, a.jsx)(f1, {
                                    title: ed.intl.string(ec.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(f2, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, a.jsx)(f1, {
                                    title: ed.intl.string(ec.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(f3, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, a.jsx)(f1, {
                                    title: ed.intl.string(ec.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(f4, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, a.jsx)(f1, {
                                    title: ed.intl.string(ec.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(f5, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, a.jsx)(f0, { analytics: t.analytics }) : null,
                          (0, a.jsxs)(fY, {
                              title: ed.intl.string(ec.default.fQMpFp),
                              children: [
                                  (0, a.jsx)(fZ, {
                                      label: fq("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fO(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, a.jsx)(fZ, {
                                      label: fq("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? fO(t.deployments.stable_build)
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
var f9 = n(207438),
    me = n(683438),
    mt = n(564218),
    mn = n(488412),
    ml = n(667931);
function mr(e, t) {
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
var ma = n(36986),
    mi = n(311540),
    ms = n(747653),
    mu = n(880449);
function mo(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var mc = n(296032),
    md = n(872892);
let mf = { running: md.Vf, ok: md.mo, error: md.Sr };
function mm(e) {
    let { status: t } = e;
    return (0, a.jsx)("span", { className: `${md.Om} ${mf[t]}`, role: "img", "aria-label": mn.Pv[t] });
}
function mh(e, t) {
    (0, t7.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, a.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function mp(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, a.jsxs)(ep.D, {
        className: md.nM,
        onClick: n,
        children: [
            (0, a.jsxs)("div", {
                className: md.sU,
                children: [
                    (0, a.jsx)(mm, { status: (0, ml.lQ)(t) }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: md._k,
                        children: t.name,
                    }),
                    (0, a.jsx)(b.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, mn.LK)(t),
                    }),
                ],
            }),
            (0, a.jsx)(b.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, mn.Tl)(t),
            }),
            null == l
                ? null
                : (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function mg(e) {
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
            (0, mt.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tm.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(td.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": ed.intl.string(ec.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tf.rX, {
                    children: (0, a.jsx)(tf.Dr, {
                        id: "export",
                        label: ed.intl.string(ec.default.Vfxk7i),
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, a.jsx)(th.K, {
                ...e,
                buttonRef: l,
                icon: sF.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function mx(e) {
    let t,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        { projectId: m } = e,
        [h, p] = i.useState(""),
        g =
            ((t = (0, c.yK)([dB.A], () => dB.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [e5.Ay],
                () => {
                    let e = e5.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([ms.A], () => ms.A.getRecords())),
            (s = i.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, mu.x)(e) })),
                [l, r],
            )),
            (u = i.useMemo(() => mr(t, h), [t, h])),
            (o = i.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        mr(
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
                            for (; i < r.length && r[i].trace.started_at > e.started_at;) (a.push(mo(r[i])), (i += 1));
                            a.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(i)) a.push(mo(e));
                        return a;
                    })(u, o),
                [u, o],
            )),
            (f = i.useMemo(() => (0, mi.J)(ma.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return g.isEmpty
        ? (0, a.jsxs)("div", {
              className: md.Ie,
              children: [
                  (0, a.jsx)(b.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ed.intl.string(ec.default["25ufLG"]),
                  }),
                  (0, a.jsx)(b.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ed.intl.string(ec.default.HEpbKX),
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: md.nd,
              children: [
                  (0, a.jsxs)("div", {
                      className: md.Ko,
                      children: [
                          (0, a.jsx)("div", {
                              className: md.fH,
                              children: (0, a.jsx)(me.I, {
                                  query: h,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: ed.intl.string(ec.default.zNEBix),
                                  "aria-label": ed.intl.string(ec.default.zNEBix),
                              }),
                          }),
                          (0, a.jsx)(mg, { projectId: m, traces: g.workerTraces }),
                      ],
                  }),
                  (0, a.jsxs)(nK.Ch, {
                      className: md.XG,
                      children: [
                          (0, a.jsx)(mc.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, a.jsx)(b.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: ed.intl.string(ec.default.qr85rh),
                                })
                              : (0, a.jsx)("ul", {
                                    className: md.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, a.jsx)(
                                            "li",
                                            {
                                                children: (0, a.jsx)(mp, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, t7.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, a.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            mh(e, t.trace.id);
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
var mv = n(678708),
    mb = n(414499),
    mj = n(714800),
    my = n(81466),
    mw = n(424383),
    mk = n(816943),
    mA = n(268791),
    mI = n(514042),
    mC = n(872351),
    mS = n(708988),
    mN = n(417270);
let mE = "Restart Agent",
    m_ = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function mM(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function mP(e, t) {
    return { label: e, value: null != t && "" !== t ? fD(t) : "Unknown", icon: "calendar" };
}
function mR(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function mT(e, t, n, l) {
    let [r, a] = m_[n.status];
    return { label: e, value: `${mR(n.bytes)} of ${mR(n.max)} \xb7 ${r}`, hint: l, icon: t, state: a };
}
function mL(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fD(e.at);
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
let m$ = { main: "Main vs Remote", wip: "WIP vs Remote" };
function mD(e) {
    let t = `container ${mM(e.local)} \xb7 remote ${mM(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: m$[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${f$(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${f$(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${f$(n)} Ahead, ${f$(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let mO = ["main", "wip"],
    mq = {
        checkout: mv.FolderIcon,
        edit: rj.PencilIcon,
        remote: mb.CloudIcon,
        commits: mj.ListNumberedIcon,
        calendar: my.CalendarIcon,
        save: mw.SaveIcon,
        objects: uY.ServerIcon,
        download: mk.CloudDownloadIcon,
        size: mA.SpeedometerIcon,
        file: mI.FileIcon,
    },
    mF = {
        ok: [u7.CircleCheckIcon, np.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n6.WarningIcon, np.A.colors.ICON_FEEDBACK_WARNING],
        error: [om.CircleXIcon, np.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [mC.ArrowSmallUpIcon, np.A.colors.ICON_MUTED],
        behind: [mS.ArrowSmallDownIcon, np.A.colors.ICON_MUTED],
    };
function mU(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([dB.A], () => dB.A.getGitInfoState(t), [t]),
            load: i.useCallback(() => (0, f9.DK)(t), [t]),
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
                    `Updated ${fD(r)}`,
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
    return (0, a.jsxs)(fY, {
        title: ed.intl.string(ec.default.yMn68a),
        children: [
            (0, a.jsx)("div", {
                className: fW.Lj,
                children:
                    "" !== l.line &&
                    (0, a.jsx)(b.E, {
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
                    if (!e.running || null != e.localError) return [mL(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            mL(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : f$(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = mO.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(mD))
                        : l.push(
                              { label: "Main", value: mM(e.heads.main), icon: "remote" },
                              { label: "WIP", value: mM(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? f$(e.commits) : "Unknown", icon: "commits" },
                            mP("Oldest Commit", e.oldest),
                            mP("Newest Commit", e.newest),
                            mL(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${f$(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${f$(t.loose)} loose (${fT(t.looseBytes)}) \xb7 ${f$(t.packed)} packed in ${n} (${fT(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${f$(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${f$(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != a && l.push(a),
                        null != e.localBytes &&
                            l.push(
                                mT(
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
                                  mT("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        s = mq[r],
                        [u, o] = null != i ? mF[i] : [null, void 0];
                    return (0, a.jsx)(
                        fZ,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, a.jsx)(s, { size: "xs", color: np.A.colors.ICON_MUTED }),
                            state: null != u ? (0, a.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function mG(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([dB.A], () => dB.A.getRestartAgentState(e), [e]),
                [n, l] = i.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                a = "restarted" === t.phase ? t.instanceSince : null,
                s = i.useRef(a);
            (i.useEffect(() => {
                null != a && a !== s.current && ((s.current = a), (0, f9.DK)(e));
            }, [e, a]),
                i.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = dB.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, f9.gX)(e);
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
            let u = i.useCallback(() => (0, f9.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: mE,
                },
                restart: u,
            };
        })(t),
        d = i.useCallback(() => {
            (0, ei.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, a.jsxs)("div", {
        className: fW.Lj,
        children: [
            (0, a.jsxs)("div", {
                className: fW.nM,
                children: [
                    (0, a.jsx)(l8.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: mN.RetryIcon,
                        text: mE,
                        loading: l,
                        disabled: l,
                        onClick: d,
                    }),
                ],
            }),
            (0, a.jsx)(b.E, {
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
                            return `Restarted \xb7 new instance since ${fD(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fD(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function mB(e, t) {
    return (0, a.jsx)(fZ, {
        label: e,
        value: ed.intl.formatToPlainString(ec.default.yHJxuP, { count: f$((0, fh.aM)(t)) }),
        hint: ed.intl.formatToPlainString(ec.default.yxj1Va, {
            input: f$(t.input_tokens),
            output: f$(t.output_tokens),
            cacheRead: f$(t.cache_read_input_tokens),
        }),
    });
}
function mz(e) {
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
        { projectId: h, status: g, fetchState: x, onRefresh: v } = e,
        {
            lastTurn: j,
            lastCompaction: y,
            lastDecline: w,
            forceState: k,
            restartState: A,
            turnRunning: I,
            handleForceCompaction: C,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, c.bG)([dB.A], () => dB.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([dB.A], () => dB.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([dB.A], () => dB.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([dB.A], () => dB.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([dB.A], () => dB.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([aO.A], () => aO.A.isThinking(h), [h])),
        (o = i.useCallback(() => (0, f9.Lj)(h), [h])),
        (d = i.useCallback(() => (0, f9.Lj)(h, !0), [h])),
        (f = i.useCallback(() => (0, f9.bq)(h), [h])),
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
    return (0, a.jsxs)("div", {
        className: fW.Mf,
        children: [
            (0, a.jsx)(fV, { generatedAt: g?.generated_at ?? null, fetchState: x, onRefresh: v }),
            (0, a.jsx)(fY, {
                title: ed.intl.string(ec.default.JghNal),
                children:
                    null == E
                        ? (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ed.intl.string(ec.default.s0U5Fv),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(fZ, {
                                      label: ed.intl.string(ec.default["9nqym2"]),
                                      value: f$((0, fh.a7)(E.cost_usd)),
                                      hint: ed.intl.formatToPlainString(ec.default.NCdUIh, { count: f$(E.turns) }),
                                  }),
                                  mB(ed.intl.string(ec.default.xtxP0e), E.orchestrator),
                                  mB(ed.intl.string(ec.default["9Sj3SX"]), E.codegen),
                                  mB(ed.intl.string(ec.default.ANCEo3), (0, fh.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, a.jsx)(fZ, {
                                          label: ed.intl.string(ec.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${f$(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, a.jsx)(fY, {
                title: ed.intl.string(ec.default.dZHPE5),
                children:
                    null == j
                        ? (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ed.intl.string(ec.default.DfVjal),
                          })
                        : (0, a.jsxs)(a.Fragment, {
                              children: [
                                  mB(ed.intl.string(ec.default["7X3i9d"]), j.total),
                                  (0, a.jsx)(fZ, {
                                      label: ed.intl.string(ec.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, fh.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, a.jsxs)(fY, {
                title: ed.intl.string(ec.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(fQ, {
                                      label: ed.intl.string(ec.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: f$,
                                  }),
                                  (0, a.jsx)(fZ, {
                                      label: ed.intl.string(ec.default.mRbSns),
                                      value: `${f$(y.tokensBefore)} \u{2192} ${f$(y.tokensAfter)}`,
                                      hint: ed.intl.formatToPlainString(ec.default.Vq3skS, {
                                          count: f$(y.retainedMessages),
                                          time: fD(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? ed.intl.formatToPlainString(ec.default.GMLCNv, { ceiling: f$(P) })
                                      : ed.intl.string(ec.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default["4BX5KK"]),
                            value: `${f$(w.projected)} / ${f$(w.threshold)}`,
                            critical: !0,
                            hint: ed.intl.formatToPlainString(ec.default["6ngCax"], { time: fD(w.observedAt) }),
                        }),
                    (0, a.jsxs)("div", {
                        className: fW.Lj,
                        children: [
                            (0, a.jsx)(p.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ed.intl.string(ec.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: C,
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ed.intl.string(ec.default.wox6Ev);
                                    if ("pending" === e) return ed.intl.string(ec.default.OcPHQ1);
                                    let t = fD(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return ed.intl.formatToPlainString(ec.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ec.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ec.default.YZb4hK
                                              : ec.default.ZoUSVK;
                                    return ed.intl.formatToPlainString(n, {
                                        reason: e.reason ?? ed.intl.string(ec.default["8bqZ/R"]),
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(p.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: ed.intl.string(ec.default.ZxG2AI),
                                            onClick: S,
                                        }),
                                        (0, a.jsx)(b.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ed.intl.string(ec.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, a.jsxs)("div", {
                        className: fW.Lj,
                        children: [
                            (0, a.jsx)(p.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ed.intl.string(ec.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || I,
                                onClick: N,
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ed.intl.string(ec.default.mlok8D);
                                    if ("pending" === e) return ed.intl.string(ec.default["1ugSyK"]);
                                    let t = fD(e.observedAt);
                                    return ed.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ec.default["76mfqO"] : ec.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, a.jsx)(mG, { projectId: h }),
                ],
            }),
            (0, a.jsx)(mU, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, a.jsxs)(fY, {
                    title: ed.intl.string(ec.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(fZ, {
                                        label: ed.intl.string(ec.default.CLXHAs),
                                        value: fD(M.instance_since),
                                        hint: ed.intl.string(ec.default.UCwUEX),
                                    }),
                                    (0, a.jsx)(fZ, {
                                        label: ed.intl.string(ec.default["8V8e1Z"]),
                                        value: f$(M.sockets),
                                    }),
                                    (0, a.jsx)(fZ, {
                                        label: ed.intl.string(ec.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ed.intl.string(ec.default.Wv025I)
                                            : ed.intl.string(ec.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, a.jsx)(fZ, {
                                            label: ed.intl.string(ec.default["3oUYnv"]),
                                            value: f$(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, a.jsx)(fJ, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, a.jsxs)(fY, {
                    title: ed.intl.string(ec.default["LEIhp/"]),
                    children: [
                        (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default.IlDBN3),
                            value: f$(_.max_subagent_iterations),
                        }),
                        (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default["ZdzKR+"]),
                            value: ed.intl.formatToPlainString(ec.default.yHJxuP, {
                                count: f$(_.context_window_tokens),
                            }),
                        }),
                        (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default.cIhN2W),
                            value: ed.intl.formatToPlainString(ec.default.yHJxuP, {
                                count: f$(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, a.jsx)(fZ, {
                            label: ed.intl.string(ec.default["+fOn/q"]),
                            value: f$(_.max_user_message_chars),
                        }),
                        (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.kIHga0), value: f$(_.max_build_attempts) }),
                        (0, a.jsx)(fZ, { label: ed.intl.string(ec.default.Iw03yW), value: f$(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var mK = n(237528),
    mW = n(629584),
    mH = n(697361),
    mV = n(531893);
function mX(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, a.jsx)("div", {
              className: mV.ut,
              children: (0, a.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ed.intl.string(ec.default.h1SE6R),
              }),
          });
}
function mY(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, a.jsxs)("div", {
              className: mV.qf,
              children: [
                  (0, a.jsx)(b.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ed.intl.string(ec.default.h1SE6R),
                  }),
                  (0, a.jsx)(b.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ed.intl.string(ec.default["8SErdg"]),
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: mV.qf,
              children: [
                  (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function mZ(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, a.jsx)("div", {
              className: mV.ps,
              children: (0, a.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ed.intl.string(ec.default.V7Ri8H),
              }),
          })
        : null;
}
var mQ = n(109079);
let mJ = i.memo(function (e) {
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
        className: mQ.vK,
        children: [
            (0, a.jsx)(b.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: mQ.Mt,
                selectable: !0,
                children: (0, mH.R)(n.ts) ?? n.ts,
            }),
            (0, a.jsx)(b.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: mQ.dm,
                children: n.level,
            }),
            (0, a.jsxs)("div", {
                className: mQ.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, a.jsx)("span", { className: mQ.Cq, children: (0, a.jsx)(mK.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, a.jsx)("span", {
                            className: mQ.Cq,
                            title: n.build ?? void 0,
                            children: (0, a.jsx)(mK.v, {
                                text: ed.intl.string(ec.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, a.jsxs)(b.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, a.jsxs)(ep.D, {
                                      className: mQ.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ed.intl.string(ec.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, a.jsx)(n2.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, a.jsx)(n3.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, a.jsxs)(b.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  ed.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? ec.default.kUhyUv
                                                          : ec.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, a.jsx)(b.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: mQ.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, a.jsx)(b.E, {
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
function m0(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([fR.A], () => fR.A.getLogs(t), [t]),
        l = (0, c.bG)([fR.A], () => fR.A.getHistoryState(t, "logs")),
        [r, s] = i.useState("all"),
        [u, o] = i.useState(""),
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
        p = i.useMemo(
            () =>
                fF.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fq(e);
                            case "web":
                                return ed.intl.string(ec.default.IVzfVV);
                            default:
                                return ed.intl.string(ec.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, a.jsxs)("div", {
        className: mQ.$F,
        children: [
            (0, a.jsxs)("div", {
                className: mQ.y4,
                children: [
                    (0, a.jsx)(mW.I, {
                        look: "pill",
                        "aria-label": ed.intl.string(ec.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, a.jsx)("div", {
                        className: mQ.KT,
                        children: (0, a.jsx)(me.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: ed.intl.string(ec.default["m2+37Y"]),
                            "aria-label": ed.intl.string(ec.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, a.jsx)(mX, { state: l }),
            (0, a.jsxs)(nK.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: mQ.sx,
                children: [
                    (0, a.jsx)(mZ, { state: l }),
                    0 === n.length
                        ? (0, a.jsx)(mY, {
                              state: l,
                              emptyTitle: ed.intl.string(ec.default.S7qlPG),
                              emptyBody: ed.intl.string(ec.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, a.jsx)(b.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ed.intl.string(ec.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, a.jsx)(mJ, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var m1 = n(592465);
function m2(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eP.BQ)(),
        [r, s] = i.useState(() => (l && e_?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([dB.A], () => dB.A.getStatus(t), [t]),
        o = (0, c.bG)([dB.A], () => dB.A.getFetchState(t), [t]),
        f = i.useCallback(() => {
            ((0, f9.R7)(t), (0, f9.DK)(t));
        }, [t]);
    (i.useEffect(() => f(), [f]), i.useEffect(() => (0, eN.Rw)(t), [t]));
    let m = i.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == e_ || e_.projectId !== e) return null;
            let { traceId: t } = e_;
            return ((e_ = null), t);
        })(t);
        return null != e && (mh(t, e), !0);
    }, [t, l]);
    (i.useEffect(() => {
        m();
    }, [m]),
        eM(t, () => {
            m() && s("trace");
        }));
    let h = i.useCallback(() => {
            (0, dj.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: dB.A.getStatus(t),
                        last_turn_usage: dB.A.getLastTurnUsage(t),
                        last_compaction: dB.A.getLastCompaction(t),
                        last_compaction_decline: dB.A.getLastCompactionDecline(t),
                        timing_traces: dB.A.getTimingTraces(t),
                        logs: fR.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: ed.intl.string(ec.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = ed.intl.string(ec.default["Q4FN+H"]);
    return (0, a.jsxs)("section", {
        className: m1.nd,
        "aria-label": p,
        children: [
            (0, a.jsxs)(t2.Ay, {
                "aria-label": p,
                toolbar: (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(t2.Ay.Icon, {
                            icon: dx.CopyIcon,
                            tooltip: ed.intl.string(ec.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, a.jsx)(t2.Ay.Icon, {
                            icon: nH.XSmallIcon,
                            tooltip: ed.intl.string(ed.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, a.jsx)(t2.Ay.ChannelIcon, { icon: db.BugIcon, "aria-hidden": !0 }),
                    (0, a.jsx)(t2.Ay.Title, { children: p }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: m1.rf,
                children: [
                    (0, a.jsxs)(fP.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ed.intl.string(ec.default.RvvWIh),
                        className: m1.vR,
                        children: [
                            (0, a.jsx)(fP.V.Item, { id: "logs", children: ed.intl.string(ec.default["+VRYCm"]) }),
                            (0, a.jsx)(fP.V.Item, { id: "worker", children: ed.intl.string(ec.default["50D0FZ"]) }),
                            (0, a.jsx)(fP.V.Item, { id: "agent", children: ed.intl.string(ec.default.UkbTK1) }),
                            l
                                ? (0, a.jsx)(fP.V.Item, { id: "trace", children: ed.intl.string(ec.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, a.jsx)(m0, { projectId: t })
                        : "worker" === r
                          ? (0, a.jsx)(f8, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, a.jsx)(mx, { projectId: t })
                            : (0, a.jsx)(mz, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var m3 = n(365912),
    m4 = n(873715);
n(884868);
let m5 = Object.freeze({ x: -1, y: -1 });
function m7(e) {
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
var m6 = n(192888);
function m8(e, t) {
    return (0, m6.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(m7, () => ({ status: "failed" }));
}
var m9 = n(108308);
function he(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function ht(e) {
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
function hn(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o } = T(u),
        d = (0, eR.Zv)(u),
        f = (0, t7.Rv)(),
        [m, h] = i.useState(null),
        [p, g] = i.useState(!1),
        [x, v] = i.useState(!1),
        [j, y] = i.useState(null),
        [w, k] = i.useState(!1),
        A = i.useRef(null),
        I = i.useRef(null),
        C = i.useRef(null),
        [S, N] = i.useState(null),
        [E, _] = i.useState(!1),
        [M, R] = i.useState(null),
        [L, $] = i.useState(null),
        D = i.useRef(!1),
        [O, q] = i.useState(!1),
        F = (0, c.bG)([t8.A], () => t8.A.hasLayers()),
        U = o && !d && !f && !F;
    null == M || (U && M.projectId === u) || R(null);
    let G = M?.projectId ?? null;
    i.useEffect(() => {
        if (null != G) return () => (0, lK.xJ)(G, "design");
    }, [G]);
    let B = ns(r, U);
    i.useEffect(() => {
        if (!U || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (g(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, m4.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? ht(t.response) : null;
                    null == n ? v(!0) : h(n);
                },
                () => {
                    e && (g(!1), v(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [U, r, u]);
    let z = i.useRef(null);
    (i.useEffect(() => {
        if (!U || null == B || null == u) return;
        if (null == m) {
            z.current = B;
            return;
        }
        if (ni(z.current, B)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((z.current = B),
                (0, m4.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !V.current) return;
                    let t = ht(e.response);
                    null != t && h(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [U, B, m, u, r]),
        i.useEffect(() => {
            if (!U)
                return () => {
                    (y(null), R(null), h(null));
                };
        }, [U]));
    let K = i.useRef(null),
        W = i.useRef(null),
        H = i.useRef(!1),
        V = i.useRef(!1);
    i.useEffect(() => {
        ((V.current = U), U || ((K.current = null), (W.current = null), (C.current = null), k(!1)));
    }, [U]);
    let X = i.useCallback(
            function e() {
                if (H.current) return;
                let t = K.current;
                if (null == t) return;
                K.current = null;
                let n = r();
                null != n &&
                    ((H.current = !0),
                    m8(n, t).then((t) => {
                        if (((H.current = !1), V.current)) {
                            if ("picked" !== t.status || hi(t.target, en.current.rect, en.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = di(t.target);
                                (N((t) => (ha(t, e) ? t : e)),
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
        Z = i.useCallback(() => {
            if (null == M) return;
            let e = !D.current;
            ($({ at: M.at, label: M.label, draft: M.draft, instant: e }), q(e), R(null));
        }, [M]);
    (i.useEffect(() => {
        if (!O) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => q(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [O]),
        i.useEffect(() => {
            if (null == L) return;
            let e = setTimeout(() => $(null), hl);
            return () => clearTimeout(e);
        }, [L]));
    let Q = null == m || null == B || m.viewport.width < 1 ? 1 : B.width / m.viewport.width,
        J = null != m || x,
        et = i.useMemo(() => m?.elements ?? [], [m]),
        en = i.useRef({ rect: null, scale: 1 });
    i.useLayoutEffect(() => {
        en.current = { rect: B, scale: Q };
    }, [B, Q]);
    let el = i.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lK.xJ)(u, "design"),
                    (D.current = !1),
                    R({ projectId: u, target: e, anchor: t, draft: "", at: n, label: di(e) }));
            },
            [u],
        ),
        er = i.useCallback((e, t) => ({ x: (e.clientX - t.left) / Q, y: (e.clientY - t.top) / Q }), [Q]),
        ea = i.useCallback(() => {
            let e = C.current;
            if (null == e) return;
            let t = A.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = I.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    i.useLayoutEffect(ea);
    let ei = i.useCallback(
            (e) => {
                if (null == B) return;
                if (((C.current = { x: e.clientX, y: e.clientY }), ea(), k(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > hr || Math.abs(e.clientY - M.at.y) > hr) && (D.current = !0);
                    return;
                }
                if (!J) return void y(null);
                let t = er(e, B);
                if (E) {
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
                        n = null != e && hi(e, B, Q) ? null : e;
                    if (null != n) {
                        let e = di(n);
                        N((t) => (ha(t, e) ? t : e));
                    }
                    y((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = W.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((W.current = n), (K.current = n), X());
            },
            [B, Q, J, er, E, et, M, ea, X],
        ),
        es = U && (w || M?.target.marker != null);
    i.useEffect(() => {
        if (es)
            return () => {
                let e = r();
                null != e && m8(e, m5);
            };
    }, [es, r]);
    let eu = i.useCallback(() => {
        (k(!1), y(null), (W.current = null), (K.current = null));
    }, []);
    i.useEffect(() => {
        if (!U || !w || !J || E || null != M) return;
        let e = C.current,
            { rect: t, scale: n } = en.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((W.current = l), (K.current = l), X());
    }, [U, w, J, E, M, X]);
    let eo = i.useCallback(
            (e) => {
                if (null != M) return void Z();
                if (null == j || null == B) return;
                let t = er(e, B);
                el(
                    j,
                    (function (e, t, n) {
                        let { x: l, y: r, width: a, height: i } = e.rect;
                        return a < 1 || i < 1
                            ? dr
                            : { x: Math.min(1, Math.max(0, (t - l) / a)), y: Math.min(1, Math.max(0, (n - r) / i)) };
                    })(j, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [j, B, er, M, el, Z],
        ),
        ef = i.useCallback(() => {
            null != u && (y(null), Y(u)?.active === !0 ? ee(u) : P(u));
        }, [u]),
        em = i.useCallback(() => {
            null != u && (null != M ? Z() : ef());
        }, [u, M, Z, ef]),
        eh = i.useRef(em),
        ep = i.useRef(u),
        eg = i.useRef(ef);
    i.useLayoutEffect(() => {
        ((eh.current = em), (ep.current = u), (eg.current = ef));
    });
    let ex = i.useRef(null);
    i.useEffect(() => {
        if (U)
            return (
                t6.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t6.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eh.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t5.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, m3.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ep.current || Y(ep.current)?.active !== !0) && eg.current());
        }
    }, [U, s]);
    let ev = i.useCallback(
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
                    el(j, dr, { x: (B?.left ?? 0) + j.rect.x * Q, y: (B?.top ?? 0) + j.rect.y * Q }));
            },
            [u, M, et, j, el, em, B, Q],
        ),
        eb = i.useCallback(
            (e) => {
                null == u ||
                    null == M ||
                    ((da(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eN.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: a } = di(e),
                                    i = [r, a].filter((e) => "" !== e).join(": ");
                                return `${ds}${i}${du}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        Z(),
                        y(null)));
            },
            [u, M, Z],
        ),
        ej = i.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t9.vX)(u, e)), [u]),
        ey = o
            ? p
                ? ed.intl.string(ec.default["Eb/YV9"])
                : x
                  ? ed.intl.string(ec.default.FD30bh)
                  : ed.intl.string(ec.default.dTSqLF)
            : "",
        ew = U && null != B,
        ek = M?.target ?? null,
        eA = M ?? L,
        eI = M ?? (L?.instant === !0 ? null : L);
    return (0, t4.createPortal)(
        (0, a.jsxs)("div", {
            ref: ex,
            className: m9.Li,
            children: [
                (0, a.jsx)(lS.A, {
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
                                  className: m9.MT,
                                  style: { left: B.left, top: B.top, width: B.width, height: B.height },
                                  "data-plain-cursor": w ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": ed.intl.string(ec.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: ei,
                                  onMouseLeave: eu,
                                  onClick: eo,
                                  onKeyDown: ev,
                              }),
                              null != j && null == j.marker && null == M ? (0, a.jsx)(hs, { box: he(j, B, Q) }) : null,
                              (0, a.jsx)("div", {
                                  ref: A,
                                  className: m9.aZ,
                                  children: (0, a.jsx)("div", {
                                      className: m9.xz,
                                      "data-shown": null != j && null == M ? "" : void 0,
                                      "data-instant": O ? "" : void 0,
                                      children: (0, a.jsxs)(b.E, {
                                          variant: "body-xs/medium",
                                          className: m9.Ux,
                                          children: [
                                              null == S
                                                  ? null
                                                  : (0, a.jsx)("span", { className: m9.Tl, children: S.kind }),
                                              null == S || "" === S.name
                                                  ? null
                                                  : (0, a.jsxs)("span", { className: m9.kh, children: [" ", S.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, a.jsx)("div", {
                                  ref: I,
                                  className: m9.Y,
                                  children: w ? (0, a.jsx)("div", { className: m9.u }) : null,
                              }),
                              null == eI
                                  ? null
                                  : (0, a.jsx)("div", {
                                        className: m9.aZ,
                                        style: { transform: `translate3d(${eI.at.x + 20}px, ${eI.at.y + 20}px, 0)` },
                                        children: (0, a.jsx)("div", {
                                            className: m9.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, a.jsxs)(b.E, {
                                                variant: "body-xs/medium",
                                                className: m9.Ux,
                                                children: [
                                                    (0, a.jsx)("span", { className: m9.Tl, children: eI.label.kind }),
                                                    "" === eI.label.name
                                                        ? null
                                                        : (0, a.jsxs)("span", {
                                                              className: m9.kh,
                                                              children: [" ", eI.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, a.jsx)("div", { className: m9.D0, style: he(ek, B, Q), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == u
                                  ? null
                                  : (0, a.jsx)(nr, {
                                        projectId: u,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: B,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != M && da(eA.draft),
                                        onChange: (e) => {
                                            null != M && R({ ...M, draft: e });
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
let hl = 300,
    hr = 2;
function ha(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function hi(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function hs(e) {
    let { box: t } = e;
    return (0, a.jsx)("div", { className: m9.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var hu = n(318774),
    ho = n(91242),
    hc = n(253932),
    hd = n(251363),
    hf = n(697744),
    hm = n(944142),
    hh = n(532247),
    hp = n(501628);
function hg(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, hf.c)(),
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
            let l = (0, nX.j)();
            return (
                i.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = hc.Q_.useSetting();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, a.jsx)("div", {
                className: hp.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, a.jsx)(
                        "span",
                        {
                            className: hp.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function hx(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([hm.A], () => (s ? hm.A.getLiveReload(t) : null), [s, t]),
        o = (0, tD.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, hh.dv)(e),
                [r, a] = i.useState(null),
                [s, u] = i.useState(l),
                [o, d] = i.useState(t);
            s !== l && (u(l), d(t), a(null != l || o ? null : (0, hh.QP)(e, s)));
            let f = (0, c.bG)(
                    [ho.A],
                    () => {
                        let e = ho.A.getFrame(n);
                        return (0, tq.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, hd.ow)(null, n) && e();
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
        })(d, f, o),
        h = f ? null : (0, hh.h_)(d, u?.step ?? null, m);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(lS.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, a.jsx)("div", {
                      className: hp.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, a.jsx)(hg, { progress: h }),
                  })
                : null,
        ],
    });
}
let hv = 0;
var hb = n(782134),
    hj = n(878014),
    hy = n(357858),
    hw = n(343030),
    hk = n(759829),
    hA = n(11411),
    hI = n(206600),
    hC = n(240666),
    hS = n(306788);
function hN() {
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
var hE = n(462887),
    h_ = n(38021),
    hM = n(927066);
let hP = [h$(1579035), h$(1776415), h$(1973795), h$(2236968)],
    hR = [h$(0xf7f7f9), h$(0xf3f4f6), h$(0xefeff2), h$(0xeaecef)],
    hT = 1e3 / 30,
    hL = hN();
function h$(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
let hD = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    hO = `#version 300 es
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
function hq(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function hF(e) {
    let { className: t } = e,
        { theme: n } = (0, h_.wR)(),
        l = (0, hE.M)(n),
        r = (0, c.bG)([sb.Ay], () => sb.Ay.useReducedMotion),
        s = (0, nX.j)() && !r,
        o = i.useRef(null),
        [d] = i.useState(() => hL.take() ?? 7),
        f = i.useRef(d),
        [m, h] = i.useState(!1);
    return (i.useLayoutEffect(() => hL.hold(), []),
    i.useLayoutEffect(() => {
        let e = o.current;
        if (null == e || m) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = hq(t, t.VERTEX_SHADER, hD),
                l = null != n ? hq(t, t.FRAGMENT_SHADER, hO) : null,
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
        let n = l ? hP : hR,
            r = l ? 0.012 : 0.01,
            a = () => t.draw(f.current, n, r),
            i = null,
            u = null;
        (a(),
            hL.save(f.current),
            s &&
                (i = requestAnimationFrame(function e(t) {
                    ((i = requestAnimationFrame(e)),
                        (null != u && t - u < hT) ||
                            (null != u && ((f.current += ((t - u) / 1e3) * 0.045), hL.save(f.current)), (u = t), a()));
                })));
        let c = new ResizeObserver(() => {
            s || a();
        });
        c.observe(e);
        let d = (e) => {
            (e.preventDefault(), h(!0));
        };
        return (
            e.addEventListener("webglcontextlost", d),
            () => {
                (null != i && cancelAnimationFrame(i),
                    c.disconnect(),
                    e.removeEventListener("webglcontextlost", d),
                    t.dispose());
            }
        );
    }, [s, l, m]),
    m)
        ? (0, a.jsx)("div", { className: u()(t, hM.N), "aria-hidden": !0 })
        : (0, a.jsx)("canvas", { ref: o, className: u()(t, hM.J), "aria-hidden": !0 });
}
var hU = n(178630),
    hG = n(798556);
let hB = [
        [ec.default["3eDPxr"], ec.default["9roTln"]],
        [ec.default.swzUJ3, ec.default.h9rT1n],
        [ec.default["UNrBO+"], ec.default["S/2dV7"]],
        [ec.default["5BJABd"], ec.default.jJEtPS],
        [ec.default.UIr83d, ec.default["3MFXfs"]],
    ],
    hz = hN();
function hK(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        s = (0, nX.j)(),
        o = (0, c.bG)([aO.A], () => null != r && null != aC(aO.A.getMessages(r)), [r]) && !l,
        [d, f] = i.useState(!1),
        [m, h] = i.useState(!1),
        p = d || m || !s || o,
        { rotation: g, continued: x } = (function (e) {
            let [t] = i.useState(hz.take),
                [n, l] = i.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * hB.length),
                    previous: null,
                })),
                r = i.useRef(t?.nextRotateAt ?? null),
                { index: a } = n;
            return (
                i.useLayoutEffect(() => hz.hold(), []),
                i.useEffect(() => {
                    if (e) {
                        ((r.current = null), hz.save({ index: a, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), hz.save({ index: a, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % hB.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, a]),
                { rotation: n, continued: null != t }
            );
        })(p),
        [v, j] = i.useState(x);
    o && (v || d || m) && (j(!1), f(!1), h(!1));
    let y = i.useCallback((e) => {
        e.target.matches(":focus-visible") && h(!0);
    }, []);
    return (0, a.jsxs)("div", {
        className: u()(t, hG.zr, { [hU.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, a.jsx)(hF, { className: hG.Tp }),
            o
                ? (0, a.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: u()(hG.Qs, hG.Hu),
                      children: [
                          (0, a.jsx)("div", {
                              className: hG.L0,
                              children: (0, a.jsx)(hS.TopicsIcon, {
                                  size: "md",
                                  color: np.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, a.jsx)(b.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: ed.intl.string(ec.default.YkMlvW),
                          }),
                          (0, a.jsx)(b.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: ed.intl.string(ec.default["6JvkWE"]),
                          }),
                      ],
                  })
                : (0, a.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: u()(hG.Qs, hG.Xq, { [hG.Hu]: !v }),
                      "aria-label": ed.intl.string(ec.default.apJvcn),
                      "aria-live": p ? "polite" : "off",
                      tabIndex: 0,
                      onMouseOver: () => f(!0),
                      onMouseLeave: () => f(!1),
                      onFocus: y,
                      onBlur: () => h(!1),
                      children: [
                          (0, a.jsx)(b.E, {
                              className: hG.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: ed.intl.string(ec.default["J/dKqN"]),
                          }),
                          (0, a.jsx)("div", {
                              className: hG.t$,
                              children: hB.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, g);
                                  return (0, a.jsxs)(
                                      "div",
                                      {
                                          className: hG.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, a.jsx)(b.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: ed.intl.string(n),
                                              }),
                                              (0, a.jsx)(b.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: ed.intl.string(l),
                                              }),
                                          ],
                                      },
                                      t,
                                  );
                              }),
                          }),
                      ],
                  }),
            l ? (0, a.jsx)(lS.A, { tag: "div", role: "status", children: ed.intl.string(ed.t.ZTNur7) }) : null,
        ],
    });
}
let hW = { width: 1 / 0, height: 1 / 0 };
function hH(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hW;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var hV = n(685364),
    hX = n(944100);
function hY(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let hZ = { opacity: "", visibility: "", clipPath: "" };
var hQ = n(924464);
function hJ(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: o, landscape: d } = (0, c.cf)([tO.A], () => ({
            mobile: tO.A.isBuilderPreviewMobile(),
            landscape: tO.A.isBuilderPreviewLandscape(),
        })),
        f = i.useRef(null),
        m = i.useRef(null),
        h = i.useRef(null),
        p = i.useRef(null),
        g = i.useRef(null),
        [x, v] = i.useState(null),
        [b, j] = i.useState({ mobile: o, landscape: d });
    i.useLayoutEffect(() => {
        let e = m.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = hZ;
        function a(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function i() {
            (null != l && a(l, hZ), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = hX.A.getFrameEntry(n)?.container ?? null,
                        u = hX.A.getWinningTarget(n),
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
                                        null != l && ((n *= hY(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, hY(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = hX.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), i());
            }
        );
    }, [n, m]);
    let y = b.mobile !== o || b.landscape !== d,
        w = y && !s && !r;
    y && !w && j({ mobile: o, landscape: d });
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
                    s || (g.current = (0, hV.Tr)(e)),
                    () => {
                        e.classList.contains(hU.I0) || (0, hV.jp)(e);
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
                ((g.current = e), j({ mobile: o, landscape: d }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, hV.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function a(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", a);
            let i = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", a), window.clearTimeout(i));
            };
        }, [w, o, d]),
        i.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && null != x && ((g.current = null), (0, hV.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        I = b.mobile
            ? hH(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        C = null == I ? void 0 : { width: I.width + (A?.borderWidth ?? 0), height: I.height + (A?.borderHeight ?? 0) };
    return (0, a.jsx)("div", {
        ref: f,
        className: hQ.dw,
        children: (0, a.jsx)("div", {
            ref: m,
            className: u()(hQ.hq, { [hU.Gt]: l, [hU.kH]: !s, [hU.I0]: r, [hU.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: C,
            children: (0, a.jsx)("div", { ref: p, className: u()(hQ.R9, hU.hv), children: t }),
        }),
    });
}
var h0 = n(347927);
function h1(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, a.jsxs)("div", {
        className: u()(h0.Bf, l && h0.Qx),
        children: [
            (0, a.jsxs)("div", {
                className: h0.Ux,
                children: [
                    (0, a.jsx)(v.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, a.jsx)(b.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var h2 = n(332383),
    h3 = n(957272);
let h4 = u()(h3.qs, hU.Gt);
function h5(e) {
    let [t, n] = i.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        s = `${t}:${r}`;
    return !0 === e.moved ? (0, a.jsx)(h7, { ...e, onRetry: l }, s) : (0, a.jsx)(h6, { ...e, onRetry: l }, s);
}
function h7(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: s = !1, onRetry: u } = e,
        o = (0, tq.VA)(t, n),
        c = null != (0, hk.A)(o),
        { data: d, isLoading: f } = (0, tn.YY)(t),
        m = null != d && !(0, hj.D)(d),
        h = m || (null == d && f),
        [p, g] = i.useState(!1),
        [x, v] = i.useState(!1),
        b = i.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tT.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && u());
        }, [t, u]),
        j = i.useRef({ surface: n, launch: l });
    return (i.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    i.useEffect(() => {
        if (h || null != ho.A.getFrame(o)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await t$.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
                } catch {
                    e || g(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, o, h]),
    c)
        ? (0, a.jsx)(h6, { ...e })
        : m
          ? (0, a.jsx)(h9, { state: hI.n.Error, framed: r, plainLoading: s, onRetry: b, retrying: x })
          : (0, a.jsx)(h9, { state: p ? hI.n.Error : hI.n.Loading, framed: r, plainLoading: s, onRetry: u });
}
function h6(e) {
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
        { frame: m, state: h } = (0, hI.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = i.useState(!1),
        x = i.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tT.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, hC.A)(t, n), h === hI.n.Launched)) {
        let e = (0, a.jsx)(hA.A, { frameId: m.id, level: hw.A.WithinAppContent, className: h3.Z7, overlay: r });
        return (0, ts.Q5)(n) ? (0, a.jsx)(h8, { frame: m, framed: s, plainLoading: d, children: e }) : e;
    }
    return u && h === hI.n.DoesNotSupportSurface
        ? (0, a.jsx)(h9, { state: hI.n.Error, framed: s, plainLoading: d, onRetry: x, retrying: p })
        : (0, a.jsx)(h9, { state: h, framed: s, plainLoading: d, isAutomod: o, projectId: c, onRetry: f });
}
function h8(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: s, nativeView: u } = (0, h2.X7)(t),
        o = i || s;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            o
                ? null
                : (0, a.jsx)("div", {
                      className: h3.bX,
                      "data-conjure-preview-loading": "",
                      role: "status",
                      children: (0, a.jsx)("div", {
                          className: n && !l ? h4 : h3.qs,
                          "data-conjure-preview-full-bleed": n && !l ? "" : void 0,
                          children: (0, a.jsx)(lC.y, {}),
                      }),
                  }),
            (0, a.jsx)(hJ, { frameId: t.id, framed: n, hidden: !o, instant: u, children: r }),
        ],
    });
}
function h9(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: s,
            retrying: u = !1,
        } = e,
        o = n ? h4 : h3.qs;
    switch (t) {
        case hI.n.RenderingElsewhere:
            return (0, a.jsx)("div", {
                className: o,
                children: (0, a.jsx)(h1, {
                    title: ed.intl.string(ec.default["9kpdo7"]),
                    body: ed.intl.string(ec.default.iIA8Nj),
                }),
            });
        case hI.n.NoApplication:
            return (0, a.jsx)(hK, { className: h3.qs, framed: n, projectId: i });
        case hI.n.DoesNotSupportSurface:
            return (0, a.jsx)("div", {
                className: o,
                children: (0, a.jsx)(h1, {
                    wide: r,
                    title: ed.intl.string(r ? ec.default.JZvIcM : ec.default["7k4GyN"]),
                    body: ed.intl.string(r ? ec.default.VXcQmF : ec.default.zdIy3R),
                }),
            });
        case hI.n.Error:
            return (0, a.jsxs)("div", {
                className: o,
                children: [
                    (0, a.jsx)(v.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: ed.intl.string(ec.default.lTPbnG),
                    }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: h3.tj,
                        children: ed.intl.string(ec.default.e6GiAZ),
                    }),
                    (0, a.jsx)("div", {
                        className: h3.pb,
                        children: (0, a.jsx)(p.$, {
                            size: "sm",
                            variant: "secondary",
                            text: ed.intl.string(ec.default["WFJ/vb"]),
                            onClick: s,
                            loading: u,
                        }),
                    }),
                ],
            });
        case hI.n.AwaitingLaunch:
        case hI.n.Loading:
            return (0, a.jsx)("div", {
                className: l ? h3.qs : o,
                "data-conjure-preview-full-bleed": n && !l ? "" : void 0,
                "data-conjure-preview-loading": "",
                role: "status",
                children: (0, a.jsx)(lC.y, {}),
            });
    }
}
var pe = n(308528),
    pt = n(334738),
    pn = n(5206),
    pl = n(365971);
let pr = null,
    pa = new Map();
var pi = n(703462);
function ps(e) {
    let { message: t } = e;
    return (0, a.jsxs)("div", {
        className: u()(pi.fB, hU.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, a.jsx)(tg.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function pu(e) {
    let { channel: t } = e,
        n = i.useRef(null);
    return (
        (0, hV.Ay)(n),
        (0, a.jsx)("div", {
            ref: n,
            className: u()(pi.gK, hU.Gt, hU.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, a.jsx)("div", {
                className: u()(pi.$w, hU.hv),
                children: (0, a.jsx)(pn.A, { channel: t, guild: null, chatInputType: oD.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function po(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eL.f)("ConjureDmPreview"),
        [o, d] = i.useState(null),
        f = o?.previewApplicationId === r ? o.channelId : null,
        m = (0, c.bG)(
            [ra.A, ta.default],
            () =>
                null != f
                    ? ra.A.getChannel(f)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== pr) return null;
                            let l = pa.get(`${t}:${n}`),
                                r = null != l ? ra.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(ta.default.getId(), l, r)
                      : null,
            [f, s, l, r],
        );
    ((t = m?.id ?? null),
        i.useEffect(() => {
            null != t && pe.A.preload(e9.ME, t);
        }, [t]),
        (n = (0, c.bG)([dl.A], () => dl.A.isFocused())),
        i.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, pl.Xg)();
            return (
                (0, pt.yl)(t, e),
                () => {
                    (0, pt.dm)(t, e);
                }
            );
        }, [t, n]));
    let [h, p] = i.useState(null),
        g = h === r;
    return (i.useEffect(() => {
        if (null != m || g) return;
        let e = !1;
        return (
            (s
                ? (async function (e, t) {
                      let n = ta.default.getId(),
                          l = await (0, eK.CN)(e);
                      if (null == n || ta.default.getId() !== n) return l;
                      pr !== n && (pa.clear(), (pr = n));
                      let r = `${e}:${t}`;
                      (pa.delete(r), pa.set(r, l));
                      let a = pa.keys().next();
                      return (pa.size > 8 && !0 !== a.done && pa.delete(a.value), l);
                  })(l, r)
                : (0, eK.CN)(l)
            ).then(
                (t) => {
                    e || d({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || p(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, m, g, s]),
    g)
        ? (0, a.jsx)(ps, { message: ed.intl.string(ec.default["VP/O8s"]) })
        : null == m
          ? (0, a.jsx)("div", {
                className: u()(pi.fB, hU.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, a.jsx)(lC.y, {}),
            })
          : (0, a.jsx)(pu, { channel: m });
}
var pc = n(765671),
    pd = n(596977),
    pf = n(582063);
function pm(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eK.vX)(t, n?.id ?? null);
    }
    let u = ed.intl.string(ec.default.Gl3XtE),
        o = ed.intl.string(ec.default["3FvcrY"]);
    return (0, a.jsxs)("div", {
        className: pf.aF,
        children: [
            (0, a.jsx)(eh.m, {
                text: u,
                position: "top",
                children: (0, a.jsx)(th.K, {
                    icon: rk.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, a.jsx)("div", {
                className: pf.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: ed.intl.formatToPlainString(ec.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: ed.intl.string(ec.default.wVJL0P),
                          }),
            }),
            (0, a.jsx)(eh.m, {
                text: o,
                position: "top",
                children: (0, a.jsx)(th.K, {
                    icon: n3.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
let ph = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function pp() {
    (0, d.P0)({ text: ed.intl.string(ec.default.jj3abP), variant: "critical" });
}
function pg(e) {
    let { projectId: t } = e,
        n = i.useRef(null),
        l = i.useRef(null),
        r = ed.intl.string(ec.default["xd/1IW"]);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(tm.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsx)(px, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, a.jsx)("div", {
                        ref: n,
                        className: pf.m2,
                        children: (0, a.jsx)(eh.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, a.jsx)(th.K, {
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
            (0, a.jsx)("input", {
                ref: l,
                type: "file",
                accept: ph.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (ph.includes(n.type)
                                ? n.size > le.aI
                                    ? (0, d.P0)({ text: ed.intl.string(ec.default.T8Spiu), variant: "critical" })
                                    : (0, lu.M$)(t, n).catch(pp)
                                : (0, d.P0)({ text: ed.intl.string(ec.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function px(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([iU.A], () => iU.A.getBackground(t)),
        i = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, a.jsxs)(td.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ed.intl.string(ec.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, a.jsxs)(tf.rX, {
                children: [
                    (0, a.jsx)(tf.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ed.intl.string(ec.default.uQpDky),
                        icon: r9.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, a.jsx)(tf.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ed.intl.string(ec.default.AiAz8J),
                        icon: mN.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, lu.Og)(t).catch(pp));
                        },
                    }),
                ],
            }),
            (0, a.jsx)(tf.rX, {
                children: (0, a.jsx)(tf.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ed.intl.string(ec.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, lu.Y1)(t, !i) || pp();
                    },
                }),
            }),
        ],
    });
}
function pv(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: o, height: c } = (0, pc.Ay)(),
        { captures: d, selected: f } = iF(n),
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
        })({ width: o, height: c }, f, l),
        h = i.useRef(null);
    return (
        (0, hV.Tf)(h),
        i.useEffect(() => (0, pd.L0)(), []),
        (0, a.jsxs)("div", {
            ref: h,
            className: u()(pf.JH, hU.Gt),
            children: [
                (0, a.jsx)(iB, { projectId: n, gameCaptures: !0 }),
                (0, a.jsx)("div", {
                    ref: s,
                    className: pf.dw,
                    children: (0, a.jsx)("div", {
                        className: pf.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, a.jsx)(h5, {
                            applicationId: t,
                            surface: ts.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, a.jsx)(pg, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, a.jsx)(pm, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var pb = n(869146),
    pj = n(187645);
let py = [],
    pw = u()(pj.t, pj.L);
function pk(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = py } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([ho.A], () => (0, ts.Mm)(e, ho.A.getAllFrames()), [e]),
            r = (0, h2.Fh)(l, t),
            a = (0, c.bG)([pb.A], () => pb.A.getWindowOpen(e9.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tq.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tq.VA)(e, u),
            d = i.useRef(u);
        (i.useLayoutEffect(() => {
            d.current = u;
        }),
            i.useEffect(() => {
                if (null == o) return;
                let t = setTimeout(async function () {
                    let t = d.current;
                    if (null == t || null == o) return;
                    s.add(o);
                    let n = "instanceKey" in t ? t.instanceKey : void 0;
                    try {
                        await t$.A.launchFrame({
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
        [ho.A],
        () =>
            (0, ts.Mm)(t, ho.A.getAllFrames())
                .filter((e) => (0, tq.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t4.createPortal)(
        (0, a.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, a.jsx)(hA.A, { frameId: e, level: hw.A.Backstage, className: pw }, e)),
        }),
        document.body,
    );
}
function pA(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, a.jsx)(h1, {
        title: ed.intl.string(ec.default.xlEjZ8),
        body: ed.intl.string(ec.default["4ByPbd"]),
        children: (0, a.jsx)(p.$, {
            size: "sm",
            variant: "primary",
            text: ed.intl.string(ec.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var pI = n(187097),
    pC = n(388664),
    pS = n(384739);
function pN(e) {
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
                        await (0, tT.qQ)(e);
                    } catch {
                        s.current && (a(!0), l(!1));
                        return;
                    }
                    ((0, pC.A)(await (0, pS.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, a.jsxs)(h1, {
        wide: !0,
        title: ed.intl.string(ec.default.HSmn1d),
        body: ed.intl.string(ec.default["5ptUPz"]),
        children: [
            (0, a.jsx)(p.$, {
                size: "sm",
                variant: "primary",
                text: ed.intl.string(ec.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, a.jsx)("div", {
                      role: "alert",
                      children: (0, a.jsx)(b.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: ed.intl.string(ec.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var pE = n(652227);
let p_ = u()(pE.qs, hU.Gt);
function pM(e) {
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
            overlayWidgetSize: g = eV,
            projectId: x,
            renderFrameOverlay: v,
            paused: j = !1,
            onResume: y,
            plainLoading: w = !1,
        } = e,
        k = (0, c.bG)([aT.A], () => null != x && null != aT.A.getSetupStartedAt(x), [x]),
        A = (0, c.bG)([aT.A], () => null != x && aT.A.isStarting(x), [x]),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, tn.YY)(n ? t : null),
                a = null != l && (0, hj.D)(l),
                s = n && null != t && (null != l ? !a : null == r);
            return (
                i.useEffect(() => {
                    a && null != e && lX.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [a, e]),
                i.useEffect(() => {
                    if (s && null != t)
                        return (
                            lX.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => lX.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tT.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (k || A) && "frame" === m && f.modes.includes("frame")),
        C = (0, c.bG)(
            [e5.Ay, tG.A],
            () => {
                if (null == x) return !1;
                let e = tG.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : e5.Ay.getProject(x)?.preview_supported_surfaces?.includes(eH.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        S = (0, uB.ss)(x),
        N = "settling" === S;
    if (d?.type === "checking") return (0, a.jsx)(pP, { plainLoading: w });
    if (d?.type === "bot_install" && !N)
        return (0, a.jsx)("div", {
            className: p_,
            children: (0, a.jsx)(pA, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (d?.type === "bot_live" && !N)
        return (0, a.jsx)("div", {
            className: p_,
            children: (0, a.jsx)(h1, {
                title: ed.intl.string(ec.default.d2sT9m),
                body: ed.intl.string(ec.default.w80StK),
                children: (0, a.jsx)(p.$, {
                    size: "sm",
                    variant: "primary",
                    text: ed.intl.string(ec.default.EhlAIs),
                    onClick: d.onOpenBotDm,
                }),
            }),
        });
    if (!o)
        return w
            ? (0, a.jsx)("div", { className: pE.qs, children: (0, a.jsx)(lC.y, {}) })
            : (0, a.jsx)(hK, { className: pE.qs, framed: !0, loading: k, projectId: x });
    if (null == t) return null;
    if (N)
        return (0, a.jsxs)("div", {
            className: u()(p_, pE.Lk),
            role: "status",
            children: [
                (0, a.jsx)(lC.y, {}),
                (0, a.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ed.intl.string(ec.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !j) return (0, a.jsx)(pP, { plainLoading: w });
    let E = (0, eJ.yf)(f, m);
    return (0, a.jsxs)(pR, {
        children: [
            (0, ts.Q5)(l) && !j
                ? (0, a.jsx)(pk, {
                      applicationId: t,
                      shownFrameId: E ? (0, tq.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            E
                ? j
                    ? (0, a.jsx)(pT, { projectId: x, onResume: y })
                    : (0, a.jsx)(h5, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: v?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === S && f.modes.includes("frame"),
                          isAutomod: C,
                          projectId: x,
                          plainLoading: w,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, a.jsx)("div", {
                          className: p_,
                          children: (0, a.jsx)(h1, {
                              wide: !0,
                              title: ed.intl.string(ec.default["08U+YO"]),
                              body: ed.intl.string(ec.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, a.jsx)("div", {
                            className: pE.qs,
                            children: (0, a.jsx)(pN, { projectId: x, applicationId: h }),
                        })
                      : (0, a.jsx)(pI.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, a.jsx)(pv, { applicationId: t, projectId: x, size: g, frameOverlay: v?.(tq.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, a.jsx)(po, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function pP(e) {
    let { plainLoading: t } = e;
    return (0, a.jsx)("div", {
        className: t ? pE.qs : p_,
        "data-conjure-preview-full-bleed": t ? void 0 : "",
        role: "status",
        children: (0, a.jsx)(lC.y, {}),
    });
}
function pR(e) {
    let { children: t } = e,
        [n] = i.useState(() => null == hz.take());
    return (0, a.jsx)("div", { "data-conjure-entrance": !0, className: u()(pE.RG, { [pE.Lj]: n }), children: t });
}
function pT(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, hy.Pu)(t),
        (0, a.jsx)("div", {
            className: p_,
            children: (0, a.jsx)(h1, {
                wide: !0,
                title: ed.intl.string(ec.default.MMWEH2),
                body: ed.intl.string(ec.default.iKSu55),
                children:
                    null != n
                        ? (0, a.jsx)(p.$, {
                              size: "sm",
                              variant: "primary",
                              icon: hb.PlayIcon,
                              text: ed.intl.string(ec.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var pL = n(175841),
    p$ = n(156548),
    pD = n(750506),
    pO = n(867193),
    pq = n(539197),
    pF = n(977020);
function pU(e) {
    let { projectId: t } = e,
        n = (0, pq.X2)(t),
        l = (function (e) {
            let [t, n] = i.useState(null);
            return (
                i.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, pq.Ie)(e);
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
        className: pF.$Q,
        style: { left: r, top: s, width: o, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [pq.t$]: "",
        children: [
            n.presses > 0
                ? (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)("div", { className: u()(pF.hN, pF.vW), style: f(n.pressX, n.pressY) }),
                              (0, a.jsx)("div", { className: u()(pF.hN, pF.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, a.jsx)("svg", {
                className: u()(pF.UE, { [pF.SP]: n.shown, [pF.Vq]: n.pressed, [pF.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, a.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var pG = n(417760);
function pB(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([aO.A], () => null != e && aO.A.isThinking(e)),
                [n, l] = i.useState(!1),
                [r, a] = i.useState(t);
            (t !== r && (a(t), t || l(!1)),
                i.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = i.useCallback(() => {
                null != e && (l(!0), (0, eN.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        o = (0, eR.CU)(n),
        d = "controlling" === t,
        f = ed.intl.string(d ? (o ? ec.default["VJW/5P"] : ec.default["+hD2Iz"]) : ec.default["h+i1r9"]),
        m =
            null != r
                ? (0, a.jsx)(p.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: ed.intl.string(ec.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, a.jsxs)("div", {
              className: u()(pG.M0, pG.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, a.jsx)(fn.i, { size: 12, color: "currentColor" })
                      : (0, a.jsx)(pL.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "none", className: pG.ID, children: f }),
                  d ? (0, a.jsx)(lS.A, { children: ed.intl.string(ec.default.fg1sor) }) : null,
                  d ? (0, a.jsx)("div", { className: pG.lC, children: m }) : null,
              ],
          })
        : (0, a.jsxs)("div", {
              className: pG.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, a.jsxs)("div", {
                      className: pG.sp,
                      children: [
                          (0, a.jsx)(pL.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, a.jsx)(fn.i, { size: 12, color: "currentColor" }) : null,
                          (0, a.jsxs)("div", {
                              className: pG.f4,
                              children: [
                                  (0, a.jsx)(b.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: pG.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, a.jsx)(b.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: pG.Rb,
                                            children: ed.intl.string(ec.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, a.jsx)("div", { className: pG.lC, children: m }) : null,
              ],
          });
}
function pz(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eR.Zv)(null != n && n === l ? t : null),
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
        c = (0, t7.Rv)(),
        d = (0, p$.cR)(s);
    i.useEffect(() => {
        u && d && null != s && (0, p$.BL)(s);
    }, [u, d, s]);
    let [f, m] = i.useState(null),
        [h, p] = i.useState(null),
        [g, x] = i.useState(null),
        v = "idle" !== o;
    i.useEffect(() => {
        if (!v) return;
        function e() {
            let e = na(r());
            m((t) => (ni(t, e) ? t : e));
            let t = null == h ? null : na(h);
            (x((e) => (ni(e, t) ? e : t)), null != h && (0, pO.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, pO.C)(0));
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
            let [e] = i.useContext(pD.uY),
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
                      className: pG.D,
                      "data-phase": o,
                      children: (0, a.jsx)("div", {
                          className: pG.QF,
                          children: (0, a.jsx)(pB, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t4.createPortal)(
                (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(lS.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? ed.intl.string(ec.default.oWcemF)
                                : "handoff" === o
                                  ? ed.intl.string(ec.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t4.createPortal)(
                      (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: pG.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, a.jsx)(ov, {}),
                              }),
                              (0, a.jsx)("div", {
                                  className: pG.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, a.jsx)(pU, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var pK = n(621884),
    pW = n(853555),
    pH = n(327152);
let pV = { width: 1280, height: 720 },
    pX = new Map(),
    pY = !1;
function pZ() {
    let e = new Map();
    for (let t of new Set([...aO.A.getActivityOrderedProjectIds(), ...(0, eR.T7)()])) {
        if (!(aO.A.isThinking(t) || (0, eR.wK)(t)) || eW.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e5.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, ts.Rc)(t), (0, ts.Th)(t)].find(tq.x1);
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
            hX.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, pH.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        pX.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = pj.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    pQ(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (pX.set(e, l),
                    (l.unregisterLookup = (0, pW.Ng)(e, () => (0, hd.n5)(n, t))),
                    hX.A.registerFrameTarget(t, n, hw.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of pX) pQ(t.element, e, t.frameId);
}
function pQ(e, t, n) {
    if (ho.A.getFrame(n)?.surface.type === o.U.OVERLAY) {
        let l = eZ(e5.Ay.getProject(t));
        (e.classList.remove(pj.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, pH.Pn)(n, l));
        return;
    }
    let l = tO.A.isBuilderPreviewMobile();
    e.classList.toggle(pj.L, !l);
    let r = l ? hH(tO.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, pH.Pn)(n, r ?? pV));
}
var pJ = n(873727),
    p0 = n(47671),
    p1 = n(418842),
    p2 = n(413599);
let p3 = 0;
var p4 = n(487887);
let p5 = null;
var p7 = n(780338),
    p6 = n(782603),
    p8 = n(189714);
function p9(e) {
    let { projectId: t } = e,
        n = (0, p8.iI)(t),
        l = i.useRef(null),
        r = ed.intl.string(ed.t.h850Ss);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: l,
        animation: tm.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(td.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(tf.rX, {
                    children: (0, a.jsx)(tf.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ed.intl.string(n ? ec.default.s9rCuH : ec.default["a+i/As"]),
                        action: () => (0, p8.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: s } = t;
            return (0, a.jsx)(t2.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: s ? null : r,
                icon: n ? p7.BellSlashIcon : p6.BellIcon,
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
            mainClassName: o,
            header: d,
            controlBar: f,
            solidToolbar: m,
            fullBleedApp: h,
            connectBuilder: p,
            previewPanelId: g,
            previewPanelLabelledBy: x,
            content: v,
            sidebar: b,
            showsFrame: j,
            paused: y,
        } = e,
        [w, k] = i.useState(null),
        A = (0, tD.A)(l, s),
        I = A?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([p2.A], () => (0, pJ.x4)(p2.A.theme)),
            l = (0, c.bG)([p0.A], () => p0.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: a,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([sb.Ay], () => ({
                reducedMotion: sb.Ay.useReducedMotion,
                fontScale: (0, pJ.U0)(),
                highContrast: sb.Ay.isHighContrastModeEnabled,
                forcedColors: sb.Ay.useForcedColors,
                underlineLinks: sb.Ay.alwaysShowLinkDecorations,
            })),
            d = hc.hH.useSetting(),
            f = (0, c.bG)([o_.A], () => o_.A.hidePersonalInformation),
            m = (0, p1.C)(),
            h = (0, c.bG)(
                [ho.A, tO.A],
                () =>
                    tO.A.isBuilderPreviewMobile() &&
                    ho.A.getFrame(t)?.applicationId === tO.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            p = i.useRef(!1),
            g = i.useRef(!1),
            x = i.useRef(null),
            v = i.useCallback(() => {
                let l = (0, hd.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let i = {
                    revision: ++p3,
                    baseTheme: n,
                    customTheme: (0, pJ.Lq)(),
                    uiDensity: m,
                    messageDisplayCompact: d,
                    fontScale: a,
                    reducedMotion: r,
                    highContrast: s,
                    forcedColors: u,
                    underlineLinks: o,
                    formFactor: h,
                    hidePersonalInformation: f,
                };
                (0, m6.W)(l, "set-env", i, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, u, a, h, t, f, s, d, e, r, m, o]),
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
                let n = (0, hd.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            i.useEffect(() => {
                function n(n) {
                    n.target === (0, hd.n5)(e, t) && ((x.current = null), j());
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
    })(w, I),
        i.useEffect(() => {
            if (null != t && p) return (0, pW.Ng)(t, () => (0, hd.n5)(w, I));
        }, [t, p, w, I]));
    let C = i.useCallback(() => (0, hd.ow)(w, I), [w, I]),
        S = i.useCallback(() => (j ? (0, hd.ow)(w, I) : w), [j, w, I]),
        N = m || h,
        E = null == f ? null : (0, a.jsx)("div", { className: ge.Fr, children: f });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: u()(ge.Mh, o),
                children: [
                    d,
                    (0, a.jsxs)("div", {
                        className: ge.dw,
                        children: [
                            m ? E : null,
                            (0, a.jsxs)("div", {
                                className: u()(ge.Ji, { [ge.g3]: N }),
                                "data-conjure-full-bleed-canvas": N ? "" : void 0,
                                children: [
                                    (0, a.jsx)("div", { className: ge.qj }),
                                    h ? null : (0, a.jsx)("div", { className: ge.p0 }),
                                    m ? null : E,
                                    (0, a.jsxs)("div", {
                                        className: ge.jN,
                                        children: [
                                            y || !p
                                                ? null
                                                : (0, a.jsx)(pz, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: S,
                                                      frameId: I,
                                                  }),
                                            (0, a.jsx)("div", {
                                                ref: k,
                                                id: g,
                                                role: null == g ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                className: ge.fm,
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
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(hn, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: C,
                              toggleRef: n,
                          }),
                          (0, a.jsx)(nG, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: C }),
                      ],
                  }),
        ],
    });
}
function gn(e) {
    var t, n, l;
    let r,
        s,
        {
            projectId: d,
            designFeedbackToggleRef: f,
            applicationId: m,
            previewApplicationId: h,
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
            restoreState: M,
            previewReady: P,
            previewGate: R,
            availability: T,
            activeMode: L,
            widgetApplicationId: $,
            overlayWidgetSize: D,
            previewPaused: O = !1,
            onResumePreview: q,
        } = e;
    (0, pK.k)(w ? d : null, w ? $ : null);
    let F = p.type === o.U.MAIN || (0, ts.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tO.A], () => ({
            mobile: tO.A.isBuilderPreviewMobile(),
            landscape: tO.A.isBuilderPreviewLandscape(),
        }));
        i.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? p4.aX.LANDSCAPE : p4.aX.PORTRAIT), (p5 = e));
                else {
                    if (p5 !== e) return;
                    ((l = p4.aX.UNHANDLED), (p5 = null));
                }
                lX.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(F ? m : null);
    let U = i.useRef(null),
        [G, B] = i.useState(0);
    ((t = w ? d : null),
        i.useEffect(() => {
            if (null == t) return;
            (0, nz.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nz.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let z = (0, eJ.yf)(T, L),
        K = null != m && (0, ts.Q5)(p);
    ((n = K ? m : null),
        (l = K && z ? (0, tq.VA)(m, p) : null),
        (r = i.useRef(l)),
        i.useEffect(() => {
            r.current = l;
        }),
        i.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, ts.Mm)(n)) e.id !== r.current && (0, tl.r)(e.id);
                };
        }, [n]),
        (s = i.useRef(0)),
        i.useLayoutEffect(() => {
            F && ((s.current = ++hv), (0, eK.HV)(m));
        }, [m, F]),
        i.useEffect(() => {
            if (!F) return;
            let e = s.current;
            return () => {
                e === hv && (0, eK.HV)(null);
            };
        }, [m, F]),
        i.useEffect(() => {
            if (null != d && w)
                return (
                    pY ||
                        ((pY = !0),
                        aO.A.addChangeListener(pZ),
                        e5.Ay.addChangeListener(pZ),
                        ho.A.addChangeListener(pZ),
                        tO.A.addChangeListener(pZ),
                        eW.A.addChangeListener(pZ),
                        (0, eR.W3)(pZ),
                        pZ()),
                    (0, eN.y5)(d)
                );
        }, [d, w]),
        i.useLayoutEffect(() => {
            let e = U.current;
            if (null == e) return;
            function t() {
                null != e && B(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let W = Math.max(450, G - 320),
        H = (0, t3.P)({ maxWidth: W, minWidth: 450 }),
        V = w && (I || F);
    return (0, a.jsx)("div", {
        className: ge.cL,
        children: (0, a.jsx)("div", {
            ref: U,
            className: ge.LB,
            children: (0, a.jsx)(gt, {
                projectId: d,
                designFeedbackToggleRef: f,
                applicationId: m,
                previewApplicationId: h,
                surface: p,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: k,
                previewPanelLabelledBy: A,
                showsFrame: z,
                paused: O,
                mainClassName: null == v ? void 0 : u()(ge.ez, { [ge.zt]: I }),
                content: (0, a.jsx)(pM, {
                    applicationId: m,
                    previewApplicationId: h,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: P,
                    previewGate: R,
                    availability: T,
                    activeMode: L,
                    widgetApplicationId: $,
                    overlayWidgetSize: D,
                    projectId: d,
                    paused: O,
                    onResume: q,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, a.jsx)(hx, { projectId: d, applicationId: m, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != d && V
                        ? (0, a.jsx)("div", {
                              className: I ? u()(ge.v7, { [ge.z4]: H, [ge.iu]: H && null != b }) : ge.LL,
                              children: (0, a.jsx)(t1.A, {
                                  sidebarType: t1.X.CallChatSidebar,
                                  maxWidth: W,
                                  capturePointer: !0,
                                  children: (0, a.jsx)("div", {
                                      className: ge.cO,
                                      children: E
                                          ? (0, a.jsx)(m2, { projectId: d, onClose: _ ?? (() => {}) }, d)
                                          : (0, a.jsxs)(a.Fragment, {
                                                children: [
                                                    (0, a.jsx)(hu.Ay, { projectId: d }),
                                                    (0, a.jsx)(gl, { projectId: d, onClose: C }),
                                                    (0, a.jsx)("div", {
                                                        className: ge.cb,
                                                        children: (0, a.jsx)(
                                                            fE,
                                                            {
                                                                projectId: d,
                                                                restoreState: M,
                                                                onRestoreVersion: S,
                                                                onImportProject: N,
                                                                escapeScopeRef: U,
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
function gl(e) {
    let { projectId: t, onClose: n } = e,
        l = ed.intl.string(ec.default.vLoFRs),
        r = ed.intl.string(ec.default.JD6Oit);
    return (0, a.jsx)(t2.Ay, {
        "aria-label": l,
        toolbar: (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(fM, { projectId: t }),
                (0, a.jsx)(p9, { projectId: t }),
                (0, a.jsx)(t2.Ay.Icon, { icon: t0.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, a.jsx)(t2.Ay.Title, { children: l }),
    });
}
var gr = n(609731),
    ga = n(788120),
    gi = n(473935),
    gs = n(785389),
    gu = n(421682),
    go = n(860402);
let gc = new Set();
var gd = n(530165),
    gf = n(127139),
    gm = n(167483),
    gh = n(256616),
    gp = n(719588),
    gg = n(273569);
function gx(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function gv(e) {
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
            pinnedToRail: p = !1,
            onPinToRail: g,
            onUnpinFromRail: x,
            onCloseMenu: v,
        } = e,
        b = (0, gp.A)(t, n),
        j = (0, uU.CU)(t),
        y = (0, uU.nO)(t),
        w = (0, gd.UC)(t),
        { pending: k, connect: A } = (function (e, t) {
            let [n, l] = i.useState(gc),
                r = i.useRef(gc),
                a = i.useCallback((e) => {
                    ((r.current = (0, gs.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: i.useCallback(
                    (n) => {
                        if (null == e) return;
                        let i = (0, gs.K9)(r.current, n.type);
                        null != i &&
                            ((r.current = i),
                            l(i),
                            (async function () {
                                let l = await (0, go.JI)(e, n.type);
                                (a(n.type), "url" === l.type)
                                    ? (0, gu.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gs.rq)(l.error)
                                              ? ed.intl.string(ec.default["jCQ/1B"])
                                              : ed.intl.string(ec.default.POxkSh),
                                      );
                            })().catch(() => a(n.type)));
                    },
                    [t, e, a],
                ),
            };
        })(t, gx),
        I = (0, c.bG)([aD.A], () => aD.A.getDeclaredConnections(t), [t]),
        C = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                a = [];
            for (let { connection: e, offer: i } of (t &&
                a.push({
                    id: "preview-refresh",
                    label: ed.intl.string(ec.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                a.push(
                    "authorize" === i
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: ed.intl.formatToPlainString(ec.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: ed.intl.formatToPlainString(ec.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return a;
        })({ canRefresh: !1, refreshPending: !1, offers: i.useMemo(() => (0, gs.Xl)(I), [I]), connectPending: k }),
        S = i.useMemo(() => new Map(I.map((e) => [e.type, e])), [I]);
    return (0, a.jsxs)(td.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onClose: v,
        onSelect: v,
        children: [
            h && (null != g || null != x)
                ? (0, a.jsx)(tf.rX, {
                      children:
                          p && null != x
                              ? (0, a.jsx)(tf.Dr, {
                                    id: "unpin-from-rail",
                                    label: ed.intl.string(ec.default.fQk4Zq),
                                    icon: gr.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: gr.PinUprightSlashIcon },
                                    action: x,
                                })
                              : p || null == g
                                ? null
                                : (0, a.jsx)(tf.Dr, {
                                      id: "pin-to-rail",
                                      label: ed.intl.string(ec.default.ACVCM1),
                                      icon: ga.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: ga.PinUprightIcon },
                                      action: g,
                                  }),
                  })
                : null,
            null != m
                ? (0, a.jsx)(tf.rX, {
                      children: (0, a.jsx)(tf.Dr, { id: "remix", label: ed.intl.string(ec.default.SKQZHi), action: m }),
                  })
                : null,
            (0, a.jsxs)(tf.rX, {
                children: [
                    r
                        ? (0, a.jsx)(tf.Dr, {
                              id: "move",
                              label: ed.intl.string(ec.default.J9OF2X),
                              action: () => (0, gg.A)(t, l),
                          })
                        : null,
                    (0, a.jsx)(tf.Dr, { id: "export", label: ed.intl.string(ec.default.WsEEP7), action: s }),
                    (0, a.jsx)(tf.Dr, { id: "history", label: ed.intl.string(ec.default["3hIVou"]), action: u }),
                ],
            }),
            dj.p5 || null != d
                ? (0, a.jsxs)(tf.rX, {
                      children: [
                          dj.p5
                              ? (0, a.jsx)(tf.Dr, {
                                    id: "copy-project-id",
                                    label: ed.intl.string(ec.default["nm/zuU"]),
                                    icon: gi.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gi.IdIcon },
                                    action: () => (0, gf.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, a.jsx)(tf.sL, {
                                    id: "debug",
                                    label: ed.intl.string(ec.default.Mt5k9d),
                                    leftIcon: db.BugIcon,
                                    leadingAccessory: { type: "icon", icon: db.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || C.length > 0
                ? (0, a.jsxs)(tf.rX, {
                      children: [
                          null != o
                              ? (0, a.jsx)(tf.Dr, {
                                    id: "connect-tool",
                                    label: ed.intl.string(ec.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          C.map((e) =>
                              (0, a.jsx)(
                                  tf.Dr,
                                  {
                                      id: e.id,
                                      label: e.label,
                                      disabled: e.disabled,
                                      dontCloseOnAction: !0,
                                      action: () => {
                                          let t = null == e.connectionType ? null : S.get(e.connectionType);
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
                ? (0, a.jsxs)(tf.rX, {
                      children: [
                          j
                              ? (0, a.jsx)(tf.Dr, {
                                    id: "unpublish",
                                    label: ed.intl.string(ec.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gh.A)({ project: e });
                                    },
                                })
                              : null,
                          y
                              ? (0, a.jsx)(tf.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: ed.intl.string(ec.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e5.Ay.getProject(t);
                                        null != e && (0, gh.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, a.jsx)(tf.Dr, {
                              id: "delete",
                              label: ed.intl.string(ed.t.oyYWHE),
                              color: "danger",
                              action: b,
                          }),
                      ],
                  })
                : null,
            null != w
                ? (0, a.jsx)(tf.rX, {
                      children: (0, a.jsx)(tf.Dr, {
                          id: "unpublish-from-server",
                          label: ed.intl.string(ec.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e5.Ay.getProject(t);
                              null != e && (0, gm.A)({ project: e, target: w, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gb(e) {
    let t = i.useRef(null),
        n = ed.intl.string(ed.t["UKOtz+"]);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tm.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gv, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)(w.A.Icon, {
                ref: t,
                icon: sF.MoreHorizontalIcon,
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
var gj = n(31300),
    gy = n(646270),
    gw = n(831453),
    gk = n(358618),
    gA = n(80291),
    gI = n(152916),
    gC = n(65051),
    gS = n(51906),
    gN = n(851767),
    gE = n(555755),
    g_ = n(150981),
    gM = n(113494),
    gP = n(86147),
    gR = n(729475),
    gT = n(12470),
    gL = n(811893),
    g$ = n(387758),
    gD = n(715482),
    gO = n(429582),
    gq = n(475815);
function gF(e) {
    let {
            projectId: t,
            previewPaused: n,
            pauseDisabled: l,
            onTogglePreviewPaused: r,
            drawing: i,
            fullscreenFrame: s,
            onTogglePopout: u,
            poppedOut: o,
            onCloseMenu: d,
        } = e,
        f = (function (e, t) {
            let n = (0, p$.cR)(e?.id ?? null),
                l = (0, eR.Zv)(t),
                r = (0, c.bG)(
                    [pb.A, ho.A],
                    () => null != e && pb.A.getWindowOpen(e9.MLl.ACTIVITY_POPOUT) && ho.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tq.x1)(e) || r || l) return null;
            let a = (0, p$.fl)(e.id);
            return null != a && (0, gq.Ub)(a) ? { active: n, toggle: () => (0, p$.U8)(e.id) } : null;
        })(s, t),
        m = n ? hb.PlayIcon : gM.PauseIcon,
        h = f?.active === !0 ? gP.FullscreenExitIcon : gR.FullscreenEnterIcon,
        p = o ? gT.WindowReturnIcon : gL.WindowLaunchIcon,
        g = ed.intl.string(ec.default.WjdaFw),
        x = (0, pW.UJ)(t),
        v = null != x ? (0, gO.FO)(x) : null;
    return (0, a.jsx)(td.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, a.jsxs)(tf.rX, {
            children: [
                (0, a.jsx)(tf.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ed.intl.string(n ? ec.default.ZKd2Cw : ec.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != f
                    ? (0, a.jsx)(tf.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ed.intl.string(f.active ? ed.t.Z7MyNB : ed.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, a.jsx)(tf.Dr, {
                          id: "toggle-popout",
                          icon: p,
                          leadingAccessory: { type: "icon", icon: p },
                          label: ed.intl.string(o ? ed.t["NKV/MO"] : ed.t["3Zypbv"]),
                          subtext: i && !o ? g : void 0,
                          disabled: i && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, a.jsx)(tf.Dr, {
                          id: "open-devtools",
                          icon: g$.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: g$.AngleBracketsIcon },
                          label: ed.intl.string(ec.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gU(e) {
    let t = i.useRef(null),
        n = ed.intl.string(ed.t["UKOtz+"]);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tm.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gF, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: s } = r;
            return (0, a.jsx)(t2.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? n2.ChevronSmallDownIcon : gD.ChevronLargeDownIcon,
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
var gG = n(705609);
function gB(e) {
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
function gz(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(t2.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gK(e) {
    var t;
    let n,
        l,
        r,
        s,
        h,
        g,
        x,
        v,
        b,
        y,
        w,
        A,
        I,
        C,
        S,
        N,
        {
            project: E,
            toolbar: _,
            activeMode: M,
            activeTarget: P,
            onCloseApp: R,
            onAdd: T,
            widgetRefreshApplicationId: L,
            previewPaused: $,
            onTogglePreviewPaused: D,
            onTogglePopout: O,
            poppedOut: q,
            agentDrivingPreview: F,
            previewControlsBlocked: U,
            blockedPreviewControlLabel: G,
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
            rotatePreviewLabel: er,
            handleRotatePreview: ei,
        } = _,
        es = "frame" === M,
        eu = (0, j.A)(Y?.id),
        { pending: eo, refresh: ef } = (0, gA.A)(L),
        em = ea(E.id) && !$,
        ep =
            ((n = (0, tz.A)(E)),
            (l = (0, uL.fL)(E)),
            (r = E?.application_id ?? null),
            (s = E?.id ?? null),
            (g = null != (h = P?.mode === "frame" && P.surface === o.U.APP_CHANNEL ? P : null)),
            (x = h?.view?.id ?? null),
            (v = h?.appChannel ?? null),
            (b = (0, c.bG)(
                [ra.A, e4.A, k.default, ri.A, tG.A],
                () => {
                    if (!n || !g || null == l || null == r || null == s) return null;
                    let e = tG.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(ra.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === e9.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    e4.A.can(e9.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != x) {
                        let n = e.filter((e) => e.view === x),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, rr.m1)(e, k.default, ri.A) === (0, gC.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != v) {
                        let e = (0, gC.A)(v);
                        return t.find((t) => (0, rr.m1)(t, k.default, ri.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, g, l, r, s, x, v],
            )),
            n
                ? P?.mode === "widget"
                    ? { type: "profile" }
                    : null != l && null != b
                      ? { type: "app_channel", guildId: l, channelId: b }
                      : null
                : null),
        eg =
            ((t = P?.mode === "widget"),
            (y = (0, tz.A)(E)),
            (w = (0, c.bG)([ta.default], () => ta.default.getId())),
            (A = t && ("guild" === E.install_scope || E.owner_user_id === w)),
            (I = y && E.supported_surfaces?.includes(eH.q7.PROFILE_WIDGET) === !0),
            (C = (0, c.bG)(
                [e5.Ay, tL.A],
                () =>
                    "user" === E.install_scope &&
                    (e5.Ay.getIntegrationStatus(E.id) ?? tL.A.getIntegrationStatus(E.id))
                        ?.owner_authorization_revoked === !0,
                [E.id, E.install_scope],
            )),
            (S = A && I && !C),
            i.useEffect(() => {
                S && (0, gS.yO)((0, su.eO)(w));
            }, [S, w]),
            (N = (0, c.bG)(
                [gN.A],
                () => {
                    if (!S) return !1;
                    let e = gN.A.getUserProfile(w);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, us.E)(e, E.application_id));
                },
                [S, w, E.application_id],
            )),
            t ? (A && !S ? "publish_first" : y && null != N ? (N ? "add" : "open") : null) : null),
        ex = i.useCallback(
            () =>
                (0, eT.D5)({
                    type: "profile_widget",
                    guildId: "guild" === E.install_scope ? (E.guild_id ?? void 0) : void 0,
                    applicationId: E.application_id,
                }),
            [E.application_id, E.guild_id, E.install_scope],
        ),
        ev = (0, gE.A)(E, ex, { showToast: d.P0, turnOnServerWidget: g_.A }),
        eb = es ? (0, gI.A)(Y) : null,
        ej = (0, c.bG)([tW.A], () => tW.A.isPinned(E.id), [E.id]),
        ey = es && (0, tV._)(E, !0),
        ew = ed.intl.string(ec.default.B6hJQC),
        ek = null;
    if ("publish_first" === eg) {
        let e = ed.intl.string(ec.default.kDnsfQ);
        ek = (0, a.jsx)(eh.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, a.jsx)(p.$, {
                variant: "primary",
                size: "sm",
                text: ew,
                "aria-label": `${ew}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eg
            ? (ek = (0, a.jsx)(p.$, {
                  variant: "primary",
                  size: "sm",
                  text: ew,
                  loading: ev.adding,
                  disabled: ev.disabled,
                  onClick: ev.add,
              }))
            : "open" === eg
              ? (ek = (0, a.jsx)(p.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ed.intl.string(ec.default["+W6q0F"]),
                    onClick: ex,
                }))
              : ep?.type === "app_channel"
                ? (ek = (0, a.jsx)(p.$, {
                      variant: "secondary",
                      size: "sm",
                      text: ed.intl.string(ec.default.BNaTA3),
                      onClick: () => (0, eT.D5)(ep),
                  }))
                : ey &&
                  (ej
                      ? W ||
                        (ek = (0, a.jsx)(p.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ed.intl.string(ec.default.g9lhyb),
                            onClick: () => (0, tX.gD)(E.id),
                        }))
                      : (ek = (0, a.jsx)(p.$, {
                            variant: "primary",
                            size: "sm",
                            icon: ga.PinUprightIcon,
                            text: ed.intl.string(ec.default.srLfk0),
                            onClick: () => (0, tX.x9)(E.id, E.name),
                        })));
    let eA = null;
    "widget" === M
        ? null != L &&
          (eA = (0, a.jsx)(gz, {
              icon: f.RefreshIcon,
              label: ed.intl.string(ec.default["/nOi5n"]),
              disabled: eo,
              onClick: ef,
          }))
        : (0, tq.x1)(Z) &&
          (eA = (0, a.jsx)(gz, {
              icon: f.RefreshIcon,
              label: ed.intl.string(ec.default.FZIHQN),
              disabled: Q,
              onClick: J,
          }));
    let eI = G(et),
        eC = G(er),
        eS =
            null != z || null != eA || es || eu
                ? (0, a.jsxs)("div", {
                      className: K ? gG.RL : gG.Io,
                      children: [
                          z,
                          es
                              ? (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(gz, {
                                            icon: ee ? gj.ScreenIcon : gy.MobilePhoneIcon,
                                            label: eI,
                                            disabled: U,
                                            onClick: en,
                                        }),
                                        ee
                                            ? (0, a.jsx)(t2.Ay.Icon, {
                                                  icon: gw.RotateIcon,
                                                  tooltip: eC,
                                                  "aria-label": eC,
                                                  role: "switch",
                                                  "aria-checked": el,
                                                  selected: el,
                                                  disabled: U,
                                                  onClick: ei,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          eA,
                          null != eb
                              ? (0, a.jsx)(gz, {
                                    icon: eb.muted ? gk.VoiceXIcon : tx.VoiceNormalIcon,
                                    label: eb.label,
                                    onClick: eb.toggle,
                                })
                              : null,
                          eu
                              ? (0, a.jsx)(gz, {
                                    icon: m.DoorExitIcon,
                                    label: ed.intl.string(ec.default["/TlGcK"]),
                                    onClick: R,
                                })
                              : null,
                          es
                              ? (0, a.jsx)(gU, {
                                    projectId: E.id,
                                    previewPaused: $,
                                    pauseDisabled: !$ && F,
                                    onTogglePreviewPaused: D,
                                    drawing: em,
                                    fullscreenFrame: $ ? null : Y,
                                    onTogglePopout: O,
                                    poppedOut: q,
                                    smallChevron: K,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, a.jsxs)("div", {
        "data-conjure-entrance": H ? "" : void 0,
        className: u()(gG.M0, { [gG.fR]: K, [tQ.CI]: H }),
        onFocus: K ? gB : void 0,
        children: [
            (0, a.jsx)(tP, {
                targets: V,
                activeTarget: P,
                projectName: E.name,
                onSelect: X,
                onAdd: T,
                panelId: B,
                solid: K,
            }),
            (0, a.jsxs)("div", { className: gG.o1, children: [K ? null : ek, eS, K ? ek : null] }),
        ],
    });
}
function gW(e) {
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
        f = i.useRef(null),
        p = ed.intl.string(ed.t["UKOtz+"]),
        g = c ? gT.WindowReturnIcon : gL.WindowLaunchIcon;
    return (0, a.jsx)(tm.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: tm.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: i } = e;
            return (0, a.jsxs)(td.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": ed.intl.string(ed.t.ogxXGq),
                onClose: i,
                onSelect: i,
                children: [
                    null != o || null != d
                        ? (0, a.jsxs)(tf.rX, {
                              children: [
                                  null != o
                                      ? (0, a.jsx)(tf.Dr, {
                                            id: "toggle-popout",
                                            label: ed.intl.string(c ? ed.t["NKV/MO"] : ed.t["3Zypbv"]),
                                            icon: g,
                                            leadingAccessory: { type: "icon", icon: g },
                                            action: o,
                                        })
                                      : null,
                                  null != d
                                      ? (0, a.jsx)(tf.Dr, {
                                            id: "close-app",
                                            label: ed.intl.string(ec.default["/TlGcK"]),
                                            icon: m.DoorExitIcon,
                                            leadingAccessory: { type: "icon", icon: m.DoorExitIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != s || null != u
                        ? (0, a.jsxs)(tf.rX, {
                              children: [
                                  null != s
                                      ? (0, a.jsx)(tf.Dr, {
                                            id: "edit-app",
                                            label: ed.intl.string(ec.default.jMMrDM),
                                            icon: uX.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: uX.MagicWandIcon },
                                            action: s,
                                        })
                                      : null,
                                  null != u
                                      ? (0, a.jsx)(tf.Dr, {
                                            id: "settings",
                                            label: ed.intl.string(ec.default.FzfmQ8),
                                            icon: h.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: h.SettingsIcon },
                                            action: u,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, a.jsx)(tf.rX, {
                        children: n
                            ? (0, a.jsx)(tf.Dr, {
                                  id: "unpin",
                                  label: ed.intl.string(ec.default.fQk4Zq),
                                  icon: gr.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: gr.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, a.jsx)(tf.Dr, {
                                  id: "pin",
                                  label: ed.intl.string(ec.default.ACVCM1),
                                  icon: ga.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: ga.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, a.jsx)(w.A.Icon, {
                ref: f,
                icon: sF.MoreHorizontalIcon,
                tooltip: l ? null : p,
                "aria-label": p,
                "aria-haspopup": "menu",
                "aria-expanded": l,
                selected: l,
                onClick: n,
            });
        },
    });
}
var gH = n(962998),
    gV = n(278416),
    gX = n(456106),
    gY = n(995273),
    gZ = n(580342),
    gQ = n(134431),
    gJ = n(118512),
    g0 = n(78921),
    g1 = n(98329);
let g2 = {
        ...g0.P,
        name: gV.TagIcon,
        description: fm.CircleInformationIcon,
        icon: of.ImageIcon,
        cover: gX.ImageTextIcon,
        permission: s3.ShieldIcon,
    },
    g3 = [
        { group: "added", label: () => ed.intl.string(ec.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => ed.intl.string(ec.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => ed.intl.string(ec.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => ed.intl.string(ec.default.TK2mQq), color: "text-feedback-warning" },
    ];
function g4(e) {
    let { change: t } = e,
        n = g2[t.icon];
    if ("cant_add" === t.group)
        return (0, a.jsxs)("li", {
            className: g1.ml,
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g1.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: g1.xZ,
                    children: (0, a.jsx)(b.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, a.jsx)("div", {
                          className: g1.qn,
                          children: (0, a.jsx)(b.E, {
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
        className: g1.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g1.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: l ? g1.Ep : g1.xZ,
                children: (0, a.jsx)(b.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, a.jsx)("div", {
                      className: g1.qn,
                      children: (0, a.jsx)(b.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function g5(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, e6.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: c,
            pendingBotPermissions: f,
            viewPlacement: m,
            appChannelsLimitCaption: h,
            removedAppChannelIds: g,
        } = (0, gQ._k)(l),
        x = o.length > 0 || c,
        j = u.length > 0,
        y = o.length > 0 || u.some((e) => "cant_add" !== e.group),
        w = y || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        k = i.useId(),
        A = `${k}-summary`,
        I = i.useRef(null);
    ((0, gZ.A)(l),
        i.useEffect(() => {
            I.current?.focus({ preventScroll: !0 });
        }, []));
    let C = s?.status?.publishedAt,
        S = null == C ? 0 / 0 : Date.parse(C);
    return (0, a.jsxs)("div", {
        ref: I,
        className: g1.SW,
        role: "dialog",
        "aria-labelledby": k,
        tabIndex: -1,
        children: [
            (0, a.jsxs)("div", {
                className: g1.Qs,
                children: [
                    (0, a.jsxs)("div", {
                        className: g1.wx,
                        children: [
                            (0, a.jsx)(v.D, {
                                id: k,
                                variant: "heading-md/semibold",
                                children: ed.intl.string(ec.default.XhR1Pu),
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: ed.intl.string(y ? ec.default.VkrhaO : ec.default.zujdWF),
                            }),
                        ],
                    }),
                    x || j
                        ? (0, a.jsxs)("div", {
                              className: g1.TN,
                              children: [
                                  x
                                      ? (0, a.jsxs)("section", {
                                            className: g1.Os,
                                            "aria-labelledby": A,
                                            children: [
                                                (0, a.jsx)(b.E, {
                                                    id: A,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: ed.intl.string(ec.default.wwaNfN),
                                                }),
                                                o.length > 0
                                                    ? (0, a.jsx)("ul", {
                                                          className: g1.QW,
                                                          children: o.map((e, t) =>
                                                              (0, a.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: g1.lW,
                                                                      children: [
                                                                          (0, a.jsx)("span", {
                                                                              className: g1.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, a.jsx)("div", {
                                                                              className: g1.g5,
                                                                              children: (0, a.jsx)(b.E, {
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
                                                          className: g1.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, a.jsx)(b.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: ed.intl.string(ec.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  g3.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${k}-${t}`;
                                      return (0, a.jsxs)(
                                          "section",
                                          {
                                              className: g1.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, a.jsx)(b.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, a.jsx)("ul", {
                                                      className: g1.Ge,
                                                      children: r.map((e) => (0, a.jsx)(g4, { change: e }, e.key)),
                                                  }),
                                                  "cant_add" === t && null != h
                                                      ? (0, a.jsx)(b.E, {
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
                className: g1.qr,
                children: [
                    (0, a.jsx)("div", {
                        className: g1.Ub,
                        children: Number.isNaN(S)
                            ? null
                            : (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: ed.intl.formatToPlainString(ec.default.NuKw7I, { time: (0, gY.jb)(S) }),
                              }),
                    }),
                    (0, a.jsx)(p.$, {
                        variant: w ? "primary" : "secondary",
                        text: ed.intl.string(ec.default["120EFN"]),
                        disabled: null == s || s.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n, l) {
                                    let { projectId: r, publishOptions: a, entryPoint: i } = e;
                                    (0, gJ.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tT.rj)(r, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, d.P0)({
                                                    text: ed.intl.string(ec.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, e6.FZ)(
                                            r,
                                            i,
                                            a,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, gJ.zv)(r, !1);
                                    }
                                })(t, f, m, g));
                        },
                    }),
                ],
            }),
        ],
    });
}
function g7(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, gJ.d8)(t),
        s = i.useCallback(() => {
            ((0, gJ.GC)(), n.current?.focus());
        }, [n]);
    return (0, a.jsx)(tm.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, t5.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, gJ.GC)();
        },
        renderPopout: () => (null == r ? null : (0, a.jsx)(g5, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var g6 = n(323140);
function g8() {
    return (0, a.jsx)(lC.y, { type: lC.t.SPINNING_CIRCLE_SIMPLE, className: g6.Hv, itemClassName: g6.C5 });
}
function g9(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: o, text: c, hint: d } = n,
        f = (0, uA.A)(t.id, r, l),
        m = (function (e, t) {
            let { changes: n, listed: l } = (0, gQ._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, o),
        h = (0, gJ.sB)(t.id),
        g = (0, gJ.ZJ)(t.id),
        x = (0, gd.UC)(t.id),
        v = i.useRef(null),
        b = h || "publishing" === s,
        j = d ?? ("up_to_date" === s ? ed.intl.string(ec.default.fkonYz) : null),
        y = null != r && !("guild" !== t.install_scope && "secondary" === m && !b && !g),
        [w] = i.useState(y);
    return y
        ? (0, a.jsx)("div", {
              "data-conjure-entrance": !0,
              className: u()(g6.As, { [tQ.CI]: !w }),
              onMouseDown:
                  r.disabled || b
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, gH.dx)(t.id);
                        },
              onContextMenu:
                  null == x
                      ? void 0
                      : (e) => {
                            (0, dG.jA)(e, () =>
                                (0, a.jsx)(td.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": ed.intl.string(ed.t.ogxXGq),
                                    onClose: dG.Z_,
                                    onSelect: dG.Z_,
                                    children: (0, a.jsx)(tf.Dr, {
                                        id: "unpublish-from-server",
                                        label: ed.intl.string(ec.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gm.A)({ project: t, target: x, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, a.jsx)(g7, {
                  projectId: t.id,
                  buttonRef: v,
                  children: (e) =>
                      (0, a.jsx)(eh.m, {
                          text: e ? null : j,
                          targetElementRef: v,
                          children: (0, a.jsx)(p.$, {
                              buttonRef: v,
                              size: "sm",
                              variant: b ? "primary" : m,
                              icon: b ? g8 : void 0,
                              text:
                                  h && "publishing" !== s
                                      ? ed.intl.string(ec.default.Rhx0rn)
                                      : "secondary" === o
                                        ? ed.intl.string(ec.default["120EFN"])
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
var xe = n(631417);
function xt(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: s = !1 } = e,
        u = ed.intl.string(ec.default.FzfmQ8);
    return (0, a.jsx)(w.A, {
        hideSearch: !0,
        toolbar: n,
        className: xe.wx,
        "aria-label": t,
        children: (0, a.jsxs)("div", {
            className: xe.QF,
            children: [
                null == r
                    ? (0, a.jsx)(uX.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: np.A.colors.ICON_STRONG,
                          className: xe.Kk,
                      })
                    : null,
                null != l
                    ? (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)(w.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, a.jsx)(w.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r
                    ? null != i
                        ? (0, a.jsx)(eh.m, {
                              asContainer: !0,
                              text: u,
                              position: "bottom",
                              children: (0, a.jsx)(ep.D, {
                                  className: xe.FF,
                                  onClick: i,
                                  "aria-label": u,
                                  children: (0, a.jsx)(re.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, a.jsx)(re.A, { project: r, size: "title", className: xe.VJ })
                    : null,
                (0, a.jsx)(w.A.Title, { className: xe.Qw, wrapperClassName: xe.DD, children: t }),
                s
                    ? (0, a.jsxs)(b.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: xe.qY,
                          children: [
                              (0, a.jsx)(rj.PencilIcon, {
                                  size: "xxs",
                                  color: np.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              ed.intl.string(ec.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
function xn(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: s, onBack: I, guildId: C, mode: S = "editor" } = e,
        N = "pinned" === S,
        [E, _] = i.useState(!1),
        R = N && !E,
        L = i.useContext(eG.A),
        [$] = i.useState(() => (null != L ? ez.A.getProjectView(L) : null)),
        [D, O] = i.useState(!N && ($?.chatOpen ?? !0)),
        [q, F] = i.useState(!N && ($?.debugOpen ?? !1));
    i.useEffect(() => {
        null != L && (0, eB.g7)(L, { chatOpen: D, debugOpen: q });
    }, [L, D, q]);
    let U = i.useCallback(
            (e) => {
                null != L && (0, eB.g7)(L, { previewSelection: e });
            },
            [L],
        ),
        G = (0, eP.Qy)(),
        B = (0, eL.f)("ConjureSelectedProjectScreen"),
        z = i.useCallback(() => O(!0), []),
        K = i.useCallback(() => {
            (F(!1), O(!0));
        }, []),
        { restoreState: W, handleRestoreVersion: H } = (function (e, t) {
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
                            function c() {
                                return s.current && a.current === o;
                            }
                            ((u.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eF.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (i &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: ed.intl.formatToPlainString(ec.default.Z4n6LX, {
                                                            title: (0, eq.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eU.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: ed.intl.string(ec.default["PSdo+w"]),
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
        })(r, K),
        Q = r?.id ?? null,
        {
            integrationStatus: J,
            isPreviewApplicationLoading: el,
            checkingIntegration: er,
            previewReady: em,
            hasFrame: eh,
        } = (function (e) {
            let [t, n] = i.useState(null),
                l = e?.id ?? null,
                r = i.useRef(l),
                a = i.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [e5.Ay, tL.A],
                    () => (null == l ? null : (e5.Ay.getIntegrationStatus(l) ?? tL.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, tn.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                p = (0, eJ.Qg)({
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
                            await (0, tn.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, p, u]);
            let g = i.useCallback(async () => {
                if (null == l || r.current !== l) return;
                a.current?.abort();
                let e = new AbortController();
                ((a.current = e), n(null));
                try {
                    await ((0, tT.CG)(l)?.catch(() => (0, tT.U1)(l, e.signal)) ?? (0, tT.U1)(l, e.signal));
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
                    isPreviewApplicationLoading: o,
                    checkingIntegration: d,
                    previewReady: f,
                    hasFrame: m,
                }
            );
        })(r),
        ep = (0, c.bG)([tG.A], () => (null == Q ? null : tG.A.getPublishStatus(Q)), [Q]),
        eg = (0, c.bG)([tU.A], () => (null == Q ? null : tU.A.getPublishStatus(Q)), [Q]),
        ex = (0, tB.YF)(ep, eg, r, J),
        ev = ep?.previewAppChannels ?? J?.preview_app_channels ?? eg?.previewAppChannels,
        eb = ex?.views?.views,
        ej = ex?.publishState ?? null,
        ey = ep?.publishState ?? eg?.publishState ?? null,
        ew = (0, c.bG)(
            [eN.Ay],
            () => {
                if (null == Q) return !1;
                let e = eN.Ay.getConnState(Q);
                return "failed" === e || "closed" === e;
            },
            [Q],
        ),
        ek = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, c.cf)(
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
            return i.useMemo(
                () =>
                    null == t
                        ? null
                        : {
                              title: l ?? ed.intl.string(ec.default.sU2td9),
                              body: r ?? ed.intl.format(ec.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(Q),
        eA = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
        eC = (0, c.bG)([eN.Ay], () => null != Q && eN.Ay.isAccessRefused(Q, eA), [Q, eA]),
        {
            availability: eS,
            activeMode: eE,
            setMode: e_,
            frameSurface: eV,
            frameSurfaceOptions: eX,
            setFrameSurface: eY,
            appChannel: e0,
            setAppChannel: e1,
            view: e2,
            setView: tc,
            frameLaunchParams: td,
            widgetApplicationId: tf,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: a,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                    mainCardOnly: d = !1,
                    supportsOverlay: f = !1,
                    previewAppChannels: m = tu,
                    previewViews: h = to,
                    initialSelection: p,
                    onSelectionChange: g,
                } = e,
                [x, v] = i.useState(p?.mode ?? null),
                [b, j] = i.useState(p?.frameSurface ?? null),
                [y, w] = i.useState(p?.appChannel ?? null),
                [k, A] = i.useState(p?.view ?? null),
                [I, C] = i.useState(t);
            I !== t && (C(t), null != I && (v(null), j(null), w(null), A(null)));
            let S = i.useRef(g);
            (i.useLayoutEffect(() => {
                S.current = g;
            }),
                i.useEffect(() => {
                    S.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, c.bG)([ta.default], () => ta.default.getId()),
                { applicationWidgetConfig: _ } = (0, tt.A)(E, N ?? void 0),
                M = _?.surfaces,
                P = (0, eJ.yZ)({
                    widgetTop: M?.[te.m.WIDGET_TOP] != null,
                    widgetBottom: M?.[te.m.WIDGET_BOTTOM] != null,
                    miniProfile: M?.[te.m.MINI_PROFILE] != null,
                }),
                R = null != N && (d ? P.hasMainCard : P.hasAny),
                { data: T } = (0, tn.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: $, isLoading: D } = (0, tn.YY)(t ?? void 0),
                O = l || (0, tr.X)($),
                q = null != t && D && null == $,
                F = (0, eJ.P5)(r, {
                    legacy: { hasFrame: O, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                U = h.length > 0,
                G = (0, eJ.Xm)({
                    installScope: a,
                    ...F,
                    hasFrame: F.hasFrame || U,
                    hasOverlay: f,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                B = i.useMemo(() => (0, ti.ku)(r, h), [r, h]),
                {
                    frameSurface: z,
                    view: K,
                    appChannel: W,
                } = (0, ti.hv)({ frameSurface: b, appChannel: y, view: k }, B, m, h),
                H = K?.id ?? W,
                V = i.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                i.useEffect(() => {
                    null != t && (0, ts.sY)(t, z, H);
                }, [t, z, H]),
                i.useEffect(() => {
                    if (null == t) return;
                    let e = U
                            ? h.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : m.length > 1
                              ? m
                              : [],
                        n = B.map(ti.BR),
                        l = !U && (0 === e.length || B.includes(o.U.MAIN));
                    for (let r of (0, ts.Mm)(t)) {
                        let t = (0, ts._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === o.U.APP_CHANNEL ? l : !U) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tl.r)(r.id);
                    }
                }, [t, U, h, m, B]),
                {
                    availability: G,
                    isResolving: q,
                    activeMode: q ? null : (0, eJ.Qs)(x, G),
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
            declaredActivity: eh,
            previewSupportedSurfaces: r?.preview_supported_surfaces,
            installScope: r?.install_scope ?? null,
            ownerAuthorizationRevoked: J?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: J?.test_app_authorization_missing === !0,
            supportsOverlay: r?.preview_supported_surfaces?.includes(eH.q7.OVERLAY) === !0,
            previewAppChannels: ev,
            previewViews: eb,
            initialSelection: $?.previewSelection,
            onSelectionChange: U,
        }),
        tm = eZ(r);
    ((0, eQ.x)(Q, (e) => {
        eS.modes.includes(e) && e_(e);
    }),
        eM(Q, () => {
            (O(!0), F(!0));
        }));
    let th = eS.modes.includes("frame"),
        tp = (0, c.bG)([eW.A], () => eW.A.isPaused(Q), [Q]),
        tg = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: a,
                    previewAppChannels: s,
                    previewViews: u,
                    frameLaunchParams: d,
                    setMode: f,
                    setFrameSurface: m,
                    setAppChannel: h,
                    setView: p,
                } = e,
                g = i.useMemo(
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
                        })(n, a, s, u),
                    [n, a, s, u],
                ),
                x = i.useCallback(
                    (e) => {
                        ("frame" === e.mode &&
                            (m(e.surface), null != e.appChannel && h?.(e.appChannel), null != e.view && p?.(e.view.id)),
                            f(e.mode));
                    },
                    [h, m, f, p],
                ),
                v = (0, c.bG)([tO.A], () => tO.A.isBuilderPreviewMobile()),
                b = ed.intl.string(v ? ec.default.tKGF0Q : ec.default.peqEOY),
                j = i.useCallback(() => (0, eK.GG)(!v), [v]),
                y = (0, c.bG)([tO.A], () => tO.A.isBuilderPreviewLandscape()),
                w = ed.intl.string(y ? ec.default.tunI2l : ec.default.DoNdjA),
                k = i.useCallback(() => (0, eK.Lw)(!y), [y]),
                A = (0, ts.jS)(t),
                I = d?.customId,
                C = i.useMemo(() => (0, ts.Op)(A, r, I), [A, r, I]),
                S = i.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === I ? [] : [(0, ts.Op)(A, e.surface, t)];
                        }),
                    [g, A, I],
                ),
                N = (0, tD.A)(t?.preview_application_id ?? null, C),
                E = (0, tD.A)(t?.preview_application_id ?? null, tq.ZN),
                _ = "overlay" === l ? E : N,
                M = (0, tq.x1)(_) && _.data.proxyTicketRefreshing,
                P = i.useCallback(() => {
                    if (null != _ && !M)
                        for (let e of "overlay" === l ? [_] : (0, ts.Mm)(_.applicationId))
                            (0, tq.x1)(e) && !e.data.proxyTicketRefreshing && t$.A.refreshProxyTicket(e.id);
                }, [l, _, M]);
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
                isRefreshing: M,
                handleRefresh: P,
            };
        })({
            project: r,
            modes: eS.modes,
            activeMode: eE,
            frameSurface: eV,
            frameSurfaceOptions: eX,
            previewAppChannels: ev,
            previewViews: eb,
            frameLaunchParams: td,
            setMode: e_,
            setFrameSurface: eY,
            setAppChannel: e1,
            setView: tc,
        }),
        { previewSurface: tx, backgroundPreviewSurfaces: tv, previewFrame: tb } = tg,
        tj = (0, j.A)(tb?.id),
        ty = (0, y.A)(tb),
        tw = th && !tp,
        tk = ea(Q),
        tA = ty.isPoppedOut ? ec.default.pmkK8i : tp ? ec.default.Yet11p : null,
        tI = null != tA;
    function tC(e) {
        return null == tA ? e : ed.intl.formatToPlainString(tA, { label: e });
    }
    let tS = i.useCallback(() => O(!1), []),
        tN = i.useCallback(() => {
            (_(!0), O(!0));
        }, []);
    i.useEffect(() => {
        if (N) return (0, tH._9)(Q, tN);
    }, [N, Q, tN]);
    let tE = i.useCallback(() => {
            (null != Q && et(Q),
                tg.mobilePreview && tg.handleToggleMobilePreview(),
                eS.modes.includes("frame") &&
                    (e_("frame"), eV !== o.U.APP_CHANNEL && eX.includes(o.U.APP_CHANNEL) && eY(o.U.APP_CHANNEL)),
                _(!1),
                O(!1),
                F(!1));
        }, [Q, tg, eS.modes, e_, eV, eX, eY]),
        tM = (0, c.bG)([tW.A], () => tW.A.isPinned(Q), [Q]),
        tP = (0, tV._)(r, th),
        t0 = i.useCallback(() => {
            null != r && (0, tX.x9)(r.id, r.name);
        }, [r]),
        t1 = i.useCallback(() => {
            null != r && (0, tX.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t2,
            designFeedbackToggleRef: t3,
            agentDrivingPreview: t4,
            designFeedbackLabel: t5,
            handleToggleDesignFeedback: t7,
        } = (function (e, t, n) {
            let { active: l } = T(e);
            i.useEffect(() => {
                null != e && l && !t && P(e);
            }, [e, l, t]);
            let r = i.useRef(null),
                a = (0, eR.Zv)(e),
                s = ed.intl.string(a ? ec.default.Sme0T0 : l ? ec.default.vn5Rzu : ec.default["cl/Jyl"]),
                u = i.useCallback(() => {
                    if (null != e) {
                        if (l) return void P(e);
                        (n(), M(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: a,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(Q, tw && (!ty.isPoppedOut || tk), K),
        [t6] = i.useState(() => A.isPlatformEmbedded && (0, tR.qM)());
    i.useEffect(() => {
        null != Q && tk && !tw && et(Q);
    }, [Q, tk, tw]);
    let t8 = i.useCallback(() => {
            null != Q &&
                (K(),
                (function (e) {
                    let t = Y(e);
                    if (null != t) {
                        t.active || Z(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = V.getState();
                    V.setState({ byProject: { ...n, [e]: X } });
                })(Q),
                en(Q, "marker"));
        }, [Q, K]),
        t9 = i.useCallback(
            (e) => {
                null != Q && (K(), (0, ef.MP)(Q, e));
            },
            [Q, K],
        ),
        ne = i.useCallback(() => {
            null != Q && ee(Q);
        }, [Q]),
        nt =
            tI && !tk
                ? tC(ed.intl.string(ec.default["XWU+XF"]))
                : ed.intl.string(tk ? ec.default.tuQ5f3 : t4 ? ec.default.agwlrD : ec.default["XWU+XF"]),
        nn = tI ? tC(ed.intl.string(ec.default["cl/Jyl"])) : t5,
        nl = i.useCallback(() => {
            F((e) => !e && (O(!0), !0));
        }, []),
        nr = i.useCallback(() => F(!1), []),
        na = i.useCallback(() => {
            null != Q && (0, eK._j)(Q);
        }, [Q]),
        ni = i.useCallback(() => {
            null != Q && (tp ? (0, eK._j)(Q) : (0, eK.di)(Q, tb?.id));
        }, [Q, tp, tb?.id]),
        ns = i.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tb?.id), (0, eN.Bn)(e), (0, tl.r)(t), (0, eK.rO)(e)), I());
        }, [r, tb?.id, I]),
        nu =
            ((t = (0, eo.z)(r)),
            (n = i.useCallback(
                (e) => {
                    if (null == r) return;
                    let t = r.id,
                        n = (0, eu.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, ei.A)({
                              title: ed.intl.formatToPlainString(ec.default["Gm+u1+"], { name: r.name }),
                              subtitle: ed.intl.string(ec.default.M7H3sJ),
                              confirmText: ed.intl.string(ec.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  z();
                                  try {
                                      await (0, es.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, d.P0)({ text: (0, es.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, z],
            )),
            { onExport: t, onImport: (l = (0, eu.yN)(n)).open, importInput: l.input }),
        no = i.useCallback(async () => {
            if (
                !(
                    null == Q ||
                    (await (async function (e, t) {
                        return (0, e7.Qq)(e5.Ay.getIntegrationStatus(e))
                            ? (await (0, e8.b)(e), e5.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, e6.vL)(e, t)) !== "failed";
                    })(Q, C))
                )
            ) {
                let e, t;
                (0, d.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != Q ? e5.Ay.getProject(Q)?.guild_id : null) ?? C)
                                    ? e3.A.getGuild(e)
                                    : null) && e4.A.can(e9.xBc.MANAGE_GUILD, t)
                            ? ed.intl.string(ec.default.omAJZf)
                            : ed.intl.string(ec.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [Q, C]),
        nc = i.useCallback(() => {
            null != r && (0, eT.D5)({ type: "bot_dm", botUserId: (0, tF.Du)(r) });
        }, [r]),
        nd = (function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eH._7)(e),
                a = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && a && t?.preview_ready === !0 && (0, e7.Qq)(t),
                u = (0, c.bG)([eN.Ay], () => null != l && eN.Ay.isPreviewBotReady(l), [l]),
                [o, d] = i.useState(null);
            u && null != l && o !== l && d(l);
            let f = s && o !== l;
            return (
                i.useEffect(() => {
                    if (!f || null == l) return;
                    let e = setTimeout(() => d(l), 5e3);
                    return () => clearTimeout(e);
                }, [f, l]),
                f
            );
        })(r, J, eE),
        nf = eS.modes.includes("frame") || r?.preview_supported_surfaces?.includes(eH.q7.OVERLAY) === !0,
        nm = (0, eJ.aN)(eE, {
            installScope: r?.install_scope ?? null,
            previewReady: em,
            integrationInstalled: J?.integration_installed ?? null,
        }),
        nh =
            null != r &&
            (0, eJ.rO)(eE, {
                installScope: r.install_scope,
                previewReady: em,
                publishState: ey,
                hasFrame: nf,
                usesPreviewApp: (0, eH._7)(r),
            }),
        np =
            nm &&
            !nh &&
            !nf &&
            null != r &&
            (0, eH._7)(r) &&
            (r.supported_surfaces?.length ?? 0) > 0 &&
            null == ey &&
            !ew,
        ng =
            nd || np
                ? { type: "checking" }
                : nh
                  ? { type: "bot_live", onOpenBotDm: nc }
                  : nm
                    ? { type: "bot_install", onAddBot: no, loading: el }
                    : er && null == J
                      ? { type: "checking" }
                      : void 0,
        nx = (0, c.bG)([e5.Ay], () => null != Q && e5.Ay.isProjectDeleting(Q), [Q]);
    i.useEffect(() => {
        ((null == r && s) || nx) && I();
    }, [r, s, nx, I]);
    let nv = (0, tK.A)(Q, C, er || el),
        { publishOptions: nb, pendingChanges: nj } = nv,
        ny = (0, tz.A)(r),
        nw = i.useCallback(() => {
            null != r && (0, tY.A)(r, C);
        }, [r, C]),
        nk = "frame" === eE && !tp && (0, tq.x1)(tb) && (ty.isPoppedOut || ty.canPopout),
        nA = i.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eO.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: W?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, W?.status, H],
        );
    (0, eD.z)(Q, nA);
    let nI =
            null == r || eC
                ? void 0
                : () =>
                      (0, tZ.A)(r.id, {
                          guildId: C,
                          isPreview: !0,
                          onOpenChat: z,
                          onOpenDatabaseHistory: () => nA("database"),
                      }),
        nC = eS.modes.includes("widget") && "available" === eS.profileState ? tf : null,
        nS = null != ek,
        nN = null == r || nS ? null : (0, a.jsx)(g9, { project: r, button: nv }, r.id),
        nE = ed.intl.string(ec.default.FzfmQ8),
        n_ = ed.intl.string(ec.default.xjJAQm),
        nM = ed.intl.string(ec.default.FZIHQN),
        nP = ed.intl.string(ec.default["/TlGcK"]),
        nR = (0, a.jsx)(xt, {
            title: r?.name ?? ed.intl.string(ec.default.G1WwgK),
            project: r,
            onOpenProjectSettings: R ? void 0 : nI,
            draft: !R && nj && !nS,
            actions:
                null == r
                    ? null
                    : R
                      ? (0, a.jsxs)("div", {
                            className: g6.FO,
                            children: [
                                (0, tq.x1)(tg.refreshFrame)
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: f.RefreshIcon,
                                          tooltip: nM,
                                          "aria-label": nM,
                                          disabled: tg.isRefreshing,
                                          onClick: tg.handleRefresh,
                                      })
                                    : null,
                                tj
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: m.DoorExitIcon,
                                          tooltip: nP,
                                          "aria-label": nP,
                                          onClick: ns,
                                      })
                                    : null,
                                (0, a.jsx)(gW, {
                                    projectId: r.id,
                                    pinned: tM,
                                    onPin: t0,
                                    onUnpin: t1,
                                    onEdit: eC ? void 0 : tN,
                                    onOpenSettings: nI,
                                    onTogglePopout: nk ? (ty.isPoppedOut ? ty.popIn : ty.popOut) : void 0,
                                    poppedOut: ty.isPoppedOut,
                                    onCloseApp: (0, tq.x1)(tb) ? ns : void 0,
                                }),
                            ],
                        })
                      : (0, a.jsxs)("div", {
                            className: g6.FO,
                            children: [
                                (0, a.jsx)(eI, { projectId: r.id, guildId: C }),
                                null != nI
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: h.SettingsIcon,
                                          tooltip: nE,
                                          "aria-label": nE,
                                          onClick: nI,
                                      })
                                    : null,
                                (0, a.jsx)(gb, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: C,
                                    isOwner: (0, e5.PV)(r),
                                    onExport: nu.onExport,
                                    onHistory: nA,
                                    onConnectTool: B ? () => (0, e$.A)(r.id) : void 0,
                                    onToggleDebug: G ? nl : void 0,
                                    debugOpen: q,
                                    onRemix: ny && (null == ek || ek.disabled) && (0, e5.H_)(r) ? nw : void 0,
                                    canPinToRail: tP,
                                    pinnedToRail: tM,
                                    onPinToRail: t0,
                                    onUnpinFromRail: t1,
                                }),
                                (0, a.jsxs)("div", {
                                    className: g6.Cl,
                                    children: [
                                        (0, a.jsx)(tJ, { projectId: r.id }, r.id),
                                        nN,
                                        N
                                            ? (0, a.jsx)(p.$, {
                                                  variant: "primary",
                                                  size: "sm",
                                                  text: ed.intl.string(ec.default["OqbD+H"]),
                                                  onClick: tE,
                                              })
                                            : null,
                                    ],
                                }),
                                D || eC
                                    ? null
                                    : (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)("div", { className: g6.YJ, "aria-hidden": !0 }),
                                              (0, a.jsx)(w.A.Icon, {
                                                  icon: g.PanelOpenIcon,
                                                  tooltip: n_,
                                                  "aria-label": n_,
                                                  onClick: z,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nT = i.useId(),
        nL = (function (e, t) {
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
        })(eE, eV, e0, e2),
        n$ = th
            ? t6
                ? (0, a.jsx)(w.A.Icon, {
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: nt,
                      "aria-label": nt,
                      role: "switch",
                      "aria-checked": tk,
                      selected: tk,
                      disabled: (tI || t4) && !tk,
                      onClick: tk ? ne : t8,
                  })
                : (0, a.jsx)(w.A.Icon, {
                      ref: t3,
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: nn,
                      "aria-label": nn,
                      role: "switch",
                      "aria-checked": t2,
                      selected: t2,
                      disabled: tI || t4,
                      onClick: t7,
                  })
            : null,
        nD = !R && null != r && ((null == ep && !!ew) || (null != ej && "nothing_built" !== ej)),
        [nO, nq] = i.useState(() => ({ projectId: Q, shown: nD }));
    nO.projectId !== Q && nq({ projectId: Q, shown: nD });
    let nF = nO.projectId === Q ? nO.shown : nD,
        nU = nD
            ? (0, a.jsx)(gK, {
                  solid: B,
                  editToggle: n$,
                  project: r,
                  toolbar: tg,
                  activeMode: eE,
                  activeTarget: nL,
                  onCloseApp: ns,
                  onAdd: t9,
                  widgetRefreshApplicationId: nC,
                  previewPaused: tp,
                  onTogglePreviewPaused: ni,
                  onTogglePopout: nk ? (ty.isPoppedOut ? ty.popIn : ty.popOut) : void 0,
                  poppedOut: ty.isPoppedOut,
                  agentDrivingPreview: t4,
                  previewControlsBlocked: tI,
                  blockedPreviewControlLabel: tC,
                  previewPanelId: nT,
                  hidePinnedAppOpen: N,
                  animateEntrance: !nF,
              })
            : null;
    return (0, a.jsxs)("div", {
        className: u()(g6.nj, tQ.TU),
        children: [
            nu.importInput,
            (0, a.jsx)("main", {
                className: g6.JX,
                children:
                    null == r
                        ? (0, a.jsxs)("div", {
                              className: g6.j5,
                              children: [
                                  nR,
                                  (0, a.jsxs)("div", {
                                      className: g6.sD,
                                      children: [
                                          (0, a.jsx)(v.D, {
                                              variant: "heading-lg/semibold",
                                              children: ed.intl.string(ec.default.G1WwgK),
                                          }),
                                          (0, a.jsx)(b.E, {
                                              variant: "body-md/normal",
                                              color: "text-muted",
                                              children: ed.intl.string(ec.default.fINulo),
                                          }),
                                          (0, a.jsx)(p.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: ed.intl.string(ec.default["WFJ/vb"]),
                                              onClick: () => (0, tT.EY)(C),
                                          }),
                                      ],
                                  }),
                              ],
                          })
                        : eC
                          ? (0, a.jsxs)("div", {
                                className: g6.j5,
                                children: [
                                    nR,
                                    (0, a.jsx)("div", {
                                        className: g6.sD,
                                        children: (0, a.jsx)(v.D, {
                                            variant: "heading-lg/semibold",
                                            children: ed.intl.string(ec.default.Y2sGrh),
                                        }),
                                    }),
                                ],
                            })
                          : null != ek
                            ? (0, a.jsx)(e6.bI.Provider, {
                                  value: nb,
                                  children: (0, a.jsxs)("div", {
                                      className: g6.j5,
                                      children: [
                                          nR,
                                          (0, a.jsxs)("div", {
                                              className: g6.$b,
                                              children: [
                                                  (0, a.jsx)(v.D, {
                                                      variant: "heading-lg/semibold",
                                                      children: ek.title,
                                                  }),
                                                  (0, a.jsx)(b.E, {
                                                      variant: "body-md/normal",
                                                      color: "text-muted",
                                                      children: ek.body,
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              })
                            : (0, a.jsx)(e6.bI.Provider, {
                                  value: nb,
                                  children: (0, a.jsx)(
                                      gn,
                                      {
                                          projectId: r.id,
                                          designFeedbackToggleRef: t3,
                                          applicationId: r.preview_application_id,
                                          previewApplicationId: r.preview_application_id,
                                          surface: tx,
                                          frameLaunchParams: td,
                                          backgroundPreviewSurfaces: tv,
                                          header: nR,
                                          controlBar: nU,
                                          solidToolbar: B,
                                          fullBleedApp: R,
                                          connectBuilder: !R,
                                          previewPanelId: null == nU ? void 0 : nT,
                                          previewPanelLabelledBy: null == nU || null == nL ? void 0 : t_(nT, nL),
                                          chatOpen: !R && D,
                                          onCloseChat: tS,
                                          debugOpen: G && q,
                                          onCloseDebug: nr,
                                          onRestoreVersion: H,
                                          onImportProject: (0, e5.PV)(r) ? nu.onImport : void 0,
                                          restoreState: W,
                                          previewReady: em,
                                          previewGate: ng,
                                          availability: eS,
                                          activeMode: eE,
                                          widgetApplicationId: tf,
                                          overlayWidgetSize: tm,
                                          previewPaused: tp,
                                          onResumePreview: na,
                                      },
                                      r.id,
                                  ),
                              }),
            }),
        ],
    });
}
