n.d(t, { A: () => gG });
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
    C = n(839214);
let I = Object.freeze({ active: !1 }),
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
    let t = i.useCallback(() => (null == e ? I : (N.get(e) ?? I)), [e]);
    return i.useSyncExternalStore(R, t, t);
}
(n(134528), n(947204));
let L = { past: [], present: [], future: [] };
function D(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function $(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function q(e, t, n) {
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
function O(e) {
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
    return O(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let K = [3, 6, 12],
    W = [10, 20, 40],
    H = new Map(),
    V = (0, C.D)(() => ({ byProject: {} })),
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
                    return D(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return D(
                        e,
                        e.present.map((e) => (e.id === t.id ? q(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : D(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : D(e, []);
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
    ed = n(146587);
let ef = null,
    em = new Set();
function eh(e) {
    return (
        em.add(e),
        () => {
            em.delete(e);
        }
    );
}
var ep = n(778712),
    eg = n(866665),
    ex = n(939249),
    ev = n(97808),
    eb = n(573435),
    ej = n(342296),
    ey = n(427262),
    ew = n(503275),
    ek = n(315780),
    eA = n(497147);
let eC = ep._3.SIZE_24,
    eI = (0, ep.FT)(eC);
function eS(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, c.bG)([ek.A], () => ek.A.getActiveUserIds(t), [t]),
        r = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id);
    i.useEffect(() => {
        for (let e of l) e !== r && (0, ew.Y_)(e);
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
        className: eA.WM,
        role: "group",
        "aria-label": ed.intl.string(ec.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, a.jsx)(
                    eb.Ay,
                    {
                        className: l ? eA.RO : void 0,
                        width: eI,
                        height: eI,
                        mask: l ? eb.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, a.jsx)(eN, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, a.jsxs)(b.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: eA.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function eN(e) {
    let { user: t, guildId: n } = e,
        l = i.useRef(null);
    return (0, a.jsx)(ej.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: i } = r;
            return (0, a.jsx)(eE, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: i });
        },
    });
}
function eE(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: i } = e,
        s = (0, ey.mG)(t);
    return (0, a.jsx)(eg.m, {
        text: i ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, a.jsx)(ex.D, {
            ...r,
            innerRef: l,
            className: eA.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, a.jsx)(ev.eu, { src: t.getAvatarURL(n, (0, ep.FT)(eC)), size: eC, "aria-hidden": !0 }),
        }),
    });
}
var e_ = n(596556);
let eM = new Set(),
    eP = null;
function eR(e, t) {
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
                eM.add(t),
                () => {
                    eM.delete(t);
                }
            );
        }, [e]));
}
var eT = n(400421),
    eL = n(573083),
    eD = n(971079),
    e$ = n(61577),
    eq = n(686507),
    eO = n(192308),
    eF = n(128761),
    eU = n(503922),
    eG = n(967008),
    eB = n(777847),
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
var e4 = n(260498),
    e7 = n(814662),
    e8 = n(738604),
    e6 = n(378749),
    e9 = n(598748),
    te = n(294323),
    tt = n(627363),
    tn = n(457827),
    tl = n(25451),
    tr = n(46653),
    ta = n(373677),
    ti = n(754027);
let ts = [],
    tu = [];
var to = n(52724),
    tc = n(165862),
    td = n(477782),
    tf = n(265872),
    tm = n(408278),
    th = n(499373),
    tp = n(323384),
    tg = n(983851),
    tx = n(794083),
    tv = n(861004),
    tb = n(687966),
    tj = n(430392);
let ty = { [o.U.APP_CHANNEL]: tp.AppsIcon, [o.U.VOICE_CHANNEL]: tg.VoiceNormalIcon, [o.U.MAIN]: tx.ActivitiesIcon };
function tw(e) {
    switch (e.mode) {
        case "frame":
            return ty[e.surface];
        case "widget":
            return tv.UserSquareIcon;
        case "overlay":
            return tb.GameControllerIcon;
        case "bot":
            return tj.RobotIcon;
    }
}
var tk = n(989171);
let tA = [
    {
        id: "app-channel",
        icon: tw({ mode: "frame", surface: o.U.APP_CHANNEL }),
        label: ec.default.giV2I7,
        prompt: ec.default.cmSEup,
    },
    { id: "bot", icon: tw({ mode: "bot" }), label: ec.default.hPEQqZ, prompt: ec.default.we48he },
    { id: "profile-widget", icon: tw({ mode: "widget" }), label: ec.default.UZRBAV, prompt: ec.default.fQjSfg },
    { id: "overlay-widget", icon: tw({ mode: "overlay" }), label: ec.default.SvQFfA, prompt: ec.default["2mTz98"] },
];
function tC(e) {
    return ed.intl.string(!0 === e ? ec.default.SWSZlt : ec.default.h2z6Lc);
}
function tI(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, a.jsx)(tc.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tC(l),
        onClose: r,
        onSelect: r,
        children: (0, a.jsx)(td.rX, {
            children: tA.map((e) => {
                let { id: n, icon: l, label: r, prompt: i } = e;
                return (0, a.jsx)(
                    td.Dr,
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
function tS(e) {
    let t = i.useRef(null),
        n = tC(e.solid);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tf.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(tI, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)("div", {
                ref: t,
                className: tk.W,
                children: (0, a.jsx)(eg.m, {
                    text: i ? null : n,
                    children: (0, a.jsx)(tm.K, {
                        icon: th.PlusMediumIcon,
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
var tN = n(388155);
function tE(e, t) {
    return `${e}-tab-${e5(t).replace(/\s+/g, "-")}`;
}
function t_(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tM(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: c, solid: d = !1 } = e,
        f = null == n ? null : e5(n),
        m = t.some((e) => e5(e) === f) ? f : t.length > 0 ? e5(t[0]) : null,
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
                for (let e of (i.observe(t), t.querySelectorAll(`.${tN.Mf}`))) i.observe(e);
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
        let l = (0, to.C)({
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
            n = e.currentTarget.closest(`.${tN.Mf}`);
        null != t && null != n && t_(t, n);
    }
    return (
        i.useLayoutEffect(() => {
            let e = h.current,
                t = g.current;
            null != e && null != t && t_(e, t);
        }, [f]),
        (0, a.jsxs)("div", {
            className: u()(tN.Os, { [tN.F$]: d }),
            children: [
                (0, a.jsx)("div", {
                    ref: h,
                    className: u()(tN.vR, { [tN.e$]: x.left, [tN.Rh]: x.right }),
                    children: (0, a.jsx)("div", {
                        ref: p,
                        className: tN.gj,
                        role: "tablist",
                        "aria-label": ed.intl.string(ec.default.I2ucou),
                        children: t.map((e) => {
                            let t = e5(e),
                                n = t === f,
                                i = (function (e, t) {
                                    if ("bot" === e.mode) return ed.intl.string(ec.default.gThNz6);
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
                                                : ed.intl.formatToPlainString(ec.default["6xVl+N"], {
                                                      surface: (0, e3.X)(e.surface),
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
                                s = tw(e);
                            return (0, a.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: u()(tN.Mf, { [tN.yR]: n, [tN.Vh]: d }),
                                    children: (0, a.jsxs)(ex.D, {
                                        id: tE(c, e),
                                        className: tN.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? c : void 0,
                                        tabIndex: t === m ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: j,
                                        children: [
                                            (0, a.jsx)(s, { size: "xs", color: "currentColor", className: tN.Ll }),
                                            (0, a.jsx)(b.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tN.Gn,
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
                (0, a.jsx)(tS, { onAdd: s, panelId: c, solid: d }),
            ],
        })
    );
}
var tP = n(27184),
    tR = n(233470),
    tT = n(153207),
    tL = n(625180),
    tD = n(672929),
    t$ = n(111534),
    tq = n(165610),
    tO = n(722701),
    tF = n(533835),
    tU = n(557175),
    tG = n(827813),
    tB = n(331779),
    tz = n(697712),
    tK = n(137801),
    tW = n(95264),
    tH = n(616334),
    tV = n(811587);
function tX(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [e4.Ay, tO.A],
            () => {
                let e = e4.Ay.getProject(t),
                    n = tO.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, e4.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tV.lE)(n)) };
            },
            [t],
        ),
        r = i.useRef(null);
    return l
        ? (0, a.jsx)(tf.Q, {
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
                  (0, a.jsx)(p.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: ed.intl.string(ed.t.RDE0Sc),
                  }),
          })
        : null;
}
var tY = n(450030),
    tZ = n(812771),
    tQ = n(58736),
    tJ = n(743898),
    t0 = n(333007),
    t1 = n(621466),
    t2 = n(775121),
    t3 = n(186111),
    t5 = n(989145),
    t4 = n(81369),
    t7 = n(826745),
    t8 = n(34595),
    t6 = n(470779);
function t9(e) {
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
        } = (0, t8.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        C = i.useRef(null),
        I = (f || b.length > 0) && k && !m,
        S = i.useCallback(() => {
            if (!I) return;
            let e = A();
            c(e.length > 0 ? e : void 0);
        }, [I, A, c]),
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
        D = Math.max(n.x, T),
        $ = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, a.jsxs)("div", {
        ref: _,
        className: u()(t6.M0, { [t6.ho]: N && !m, [t6.ET]: m }),
        style: { left: D, top: $ },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)("input", {
                              ref: C,
                              type: "file",
                              multiple: !0,
                              className: t6.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, a.jsx)(eg.m, {
                              position: "bottom",
                              text: ed.intl.string(ec.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, a.jsx)("button", {
                                  type: "button",
                                  className: t6.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": ed.intl.string(ec.default.lgvqSB),
                                  children: (0, a.jsx)(t4.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t6.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, a.jsx)(t7.y, {
                autoFocus: !0,
                rows: 1,
                className: t6.hF,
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
                      className: t6.ZO,
                      children: b.map((e) => (0, a.jsx)(t8.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function ne(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nt(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function nn(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = i.useState(() => (t ? ne(e()) : null));
    return (
        i.useEffect(() => {
            if (!t) return;
            function n() {
                let t = ne(e());
                l((e) => (nt(e, t) ? e : t));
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
var nl = n(876798),
    nr = n(48507),
    na = n(193885),
    ni = n(744898),
    ns = n(803656),
    nu = n(241326),
    no = n(972213),
    nc = n(646514);
function nd(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nf(e, t, n) {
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
let nm = nf("red", nd(nc.A.unsafe_rawColors.RED_400), () => ed.intl.string(ec.default.tvXfjt)),
    nh = [
        nm,
        nf("yellow", nd(nc.A.unsafe_rawColors.YELLOW_300), () => ed.intl.string(ec.default.FYuaJ1)),
        nf("green", nd(nc.A.unsafe_rawColors.GREEN_360), () => ed.intl.string(ec.default["Vv+paS"])),
        nf("blue", nd(nc.A.unsafe_rawColors.BLUE_345), () => ed.intl.string(ec.default.k9b1QJ)),
        nf("white", nd(nc.A.unsafe_rawColors.WHITE), () => ed.intl.string(ec.default["1sOXwH"])),
    ];
function np(e) {
    return nh.find((t) => t.id === e) ?? nm;
}
var ng = n(39416);
function nx(e) {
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
function nv(e) {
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
function nb(e) {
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
function nj(e) {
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
let ny = K.map((e) => nj(Math.min(16, e + 3))),
    nw = W.map((e) => nj(Math.min(16, e / 2.5))),
    nk = [ec.default.jZtZUr, ec.default.cTQdD0, ec.default.J3ucEg],
    nA = {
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
function nC(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, a.jsx)(eg.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)("span", {
            className: ng.z6,
            "data-active": l ? "" : void 0,
            children: (0, a.jsx)(nl.k, {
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
function nI(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(eg.m, {
        text: n,
        position: "left",
        children: (0, a.jsx)(tm.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nS(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = i.useState(!1),
        o = i.useCallback(() => u(!1), []),
        c = i.useCallback(() => u((e) => !e), []);
    return (0, a.jsxs)("div", {
        className: ng.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, a.jsx)("div", {
                      className: ng.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nN(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = np(n.colorId),
        h = nA[o],
        p = ed.intl.string(ec.default.hUm825),
        g = ed.intl.string(ec.default.n5IA3a),
        x = ed.intl.string(ec.default.r5dX6t),
        v = ed.intl.string(ec.default.VfYqDq);
    return (0, a.jsxs)("div", {
        className: ng.t$,
        children: [
            (0, a.jsx)("div", {
                className: ng.NT,
                children: (0, a.jsx)(nC, {
                    icon: nv,
                    label: ed.intl.string(ec.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => en(t, "pick"),
                }),
            }),
            (0, a.jsxs)("div", {
                className: ng.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ed.intl.string(ec.default["0IAEFf"]),
                children: [
                    (0, a.jsx)(nC, {
                        icon: nx,
                        label: ed.intl.string(ec.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => en(t, "move"),
                    }),
                    (0, a.jsx)(nC, {
                        icon: nr.LettersIcon,
                        label: ed.intl.string(ec.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => en(t, "text"),
                    }),
                    (0, a.jsx)(nS, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nC, {
                                icon: na.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (en(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            ny.map((n, l) =>
                                (0, a.jsx)(
                                    nC,
                                    {
                                        icon: n,
                                        label: ed.intl.string(nk[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (Z(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nS, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, a.jsx)(nC, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (en(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nA).map((n) =>
                                (0, a.jsx)(
                                    nC,
                                    {
                                        icon: nA[n].icon,
                                        label: nA[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (en(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nS, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, a.jsx)(nC, {
                                icon: nb,
                                label: g,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (en(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nw.map((n, l) =>
                                (0, a.jsx)(
                                    nC,
                                    {
                                        icon: n,
                                        label: ed.intl.string(nk[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (Z(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), P(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, a.jsx)(nS, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, a.jsx)(nI, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nh.map((n) =>
                                (0, a.jsx)(
                                    nC,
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
                    (0, a.jsx)("div", { className: ng.Gz, role: "separator" }),
                    (0, a.jsx)(nI, {
                        icon: ni.UndoIcon,
                        label: ed.intl.string((0, A.cX)() ? ec.default["j/XmBQ"] : ec.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, a.jsx)(nI, {
                        icon: ns.RedoIcon,
                        label: ed.intl.string((0, A.cX)() ? ec.default.C7jhpn : ec.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, a.jsx)(nI, {
                        icon: nu.TrashIcon,
                        label: ed.intl.string(ec.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, a.jsx)("div", { className: ng.Gz, role: "separator" }),
                    (0, a.jsx)(nI, { icon: no.XLargeIcon, label: ed.intl.string(ec.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nE = nc.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    n_ = nc.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nM = nc.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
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
                    (e.strokeStyle = nM),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nR(e) {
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
let nT = { dx: 0, dy: 0 },
    nL = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nD = 1;
function n$(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = V.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = T(s),
        d = (0, eO.Rv)(),
        f = (0, c.bG)([t3.A], () => t3.A.hasLayers()),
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
        let t = await (0, tP.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, t0.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tP.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (i.useEffect(() => {
        if (null != s) return (Q(s, g), () => Q(s, null));
    }, [s, g]),
    null == s || null == u || !u.active || d || f)
        ? null
        : (0, a.jsx)(nq, { projectId: s, state: u, capturing: m, resolveIframe: r });
}
function nq(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = nn(r),
        [u, o] = i.useState(null),
        [c, d] = i.useState(0),
        [f, m] = i.useState(null),
        [h, p] = i.useState(nT),
        g = i.useRef(null),
        x = i.useRef(null),
        v = i.useRef(null),
        b = i.useRef(null),
        j = i.useRef(null),
        { tool: y, history: w } = n,
        k = np(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? K[n.markerSize] : "eraser" === n.tool ? W[n.eraserSize] : null,
        I = "eraser" === y ? null : k.value,
        S = i.useMemo(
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
                                  a(n, `fill="none" stroke="${n_}" stroke-width="4"`),
                                  a(n, `fill="none" stroke="${nE}" stroke-width="2"`),
                                  a(3, `fill="${t ?? nE}" stroke="${n_}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(i)}") ${r} ${r}, crosshair`;
                      })(C, I),
            [C, I],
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
            i = null == a ? w.present : w.present.map((e) => (e.id === a.id ? q(e, h.dx, h.dy) : e)),
            u = v.current;
        nP(r, null == u ? i : [...i, u], { width: s.width, height: s.height });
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
                id: `mark-${nD++}`,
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
                        if (!O(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nD++}`,
                                kind: "erase",
                                width: W[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nD++}`,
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
                                id: `mark-${nD++}`,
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
        D = i.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(nT), el(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && F(n, s) ? (el(t, { type: "commit", shape: n }), er(t)) : _());
        }, [t, s, h, _]),
        $ = i.useCallback(() => ee(t), [t]),
        z = i.useCallback(() => el(t, { type: "undo" }), [t]),
        H = i.useCallback(() => el(t, { type: "redo" }), [t]),
        V = i.useCallback(() => el(t, { type: "clear" }), [t]),
        X = i.useRef({ tool: y, selected: N, exit: $, undo: z, redo: H });
    if (
        (i.useLayoutEffect(() => {
            X.current = { tool: y, selected: N, exit: $, undo: z, redo: H };
        }),
        i.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t1.Cw)((0, t1.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nL[s];
                null != u && (e.preventDefault(), en(t, u));
            }
        }, [t, E]),
        i.useEffect(() => {
            if (A && E) return (t2.A.disable(), () => t2.A.enable());
        }, [A, E]),
        !E || null == s)
    )
        return null;
    let Y = Math.max(8, s.left - c - 8),
        Z = null == N ? null : B(null == b.current ? N : q(N, h.dx, h.dy), s);
    return (0, t0.createPortal)(
        (0, a.jsxs)("div", {
            children: [
                (0, a.jsx)("div", {
                    className: ng.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, a.jsxs)("div", {
                    className: ng.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, a.jsx)("canvas", {
                            ref: g,
                            className: ng.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": ed.intl.string(ec.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : S },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: D,
                            onPointerCancel: D,
                        }),
                        null == Z
                            ? null
                            : (0, a.jsxs)("div", {
                                  className: ng.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, a.jsx)("span", { className: ng.p$, "data-corner": "nw" }),
                                      (0, a.jsx)("span", { className: ng.p$, "data-corner": "ne" }),
                                      (0, a.jsx)("span", { className: ng.p$, "data-corner": "sw" }),
                                      (0, a.jsx)("span", { className: ng.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, a.jsx)(t9, {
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
                          onUploadFile: (e) => (0, t5.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, a.jsx)("div", {
                    ref: x,
                    className: ng.ej,
                    style: { left: Y, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, a.jsx)(nN, { projectId: t, state: n, onExit: $, onUndo: z, onRedo: H, onClear: V }),
                }),
            ],
        }),
        document.body,
    );
}
var nO = n(308081),
    nF = n(516521),
    nU = n(683071),
    nG = n(789645),
    nB = n(65593),
    nz = n(218394),
    nK = n(115982),
    nW = n(886540);
function nH(e) {
    return !(0, nW.BL)(e) && !0 !== e.stopRequested;
}
var nV = n(683063),
    nX = n(56681),
    nY = n(615839),
    nZ = n(847374),
    nQ = n(320448),
    nJ = n(344587),
    n0 = n(59678);
function n1(e) {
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
        { text: v, phase: j } = (0, nJ.Q)(n),
        y = m ? nZ.ChevronSmallDownIcon : nQ.ChevronSmallRightIcon,
        w = null != o,
        k = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: n0.hd, children: t }),
                (0, a.jsx)(b.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: u()(n0.qo, { [n0._q]: "exit" === j, [n0.GD]: "enter" === j }),
                    children: v,
                }),
                w ? (0, a.jsx)(y, { size: "xs", color: "currentColor", className: n0.nD }) : null,
            ],
        }),
        A = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("span", { className: n0.$m, children: k }),
                l
                    ? (0, a.jsx)("span", {
                          className: n0.pw,
                          "aria-hidden": !0,
                          children: (0, a.jsx)("span", { className: u()(n0.$m, n0.Yj), children: k }),
                      })
                    : null,
            ],
        });
    return (0, a.jsxs)("li", {
        ref: p,
        className: n0.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": c,
        "data-connects-down": d,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != s ? { "--custom-conjure-shimmer-tint": s } : void 0,
        children: [
            w
                ? (0, a.jsx)(ex.D, {
                      tag: "div",
                      className: u()(n0.ep, n0.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": ed.intl.formatToPlainString(ec.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, a.jsx)("div", { className: n0.ep, children: A }),
            (0, a.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: n0.BA, children: o }),
        ],
    });
}
var n2 = n(738188),
    n3 = n(256905),
    n5 = n(922329),
    n4 = n(666476),
    n7 = n(800284),
    n8 = n(986109);
function n6(e) {
    let { projectId: t, attachments: n } = e,
        l = n.filter(n9),
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback((e) => {
            s((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []);
    return (0, a.jsx)("div", {
        className: n8.KT,
        children: n.map((e, n) =>
            null == e.id
                ? (0, a.jsx)(le, { name: e.name }, n)
                : n9(e)
                  ? (0, a.jsx)(
                        ln,
                        {
                            projectId: t,
                            viewableImages: l,
                            viewerIndex: l.indexOf(e),
                            unavailableIds: r,
                            markUnavailable: u,
                        },
                        n,
                    )
                  : (0, a.jsx)(lt, { projectId: t, id: e.id, name: e.name }, n),
        ),
    });
}
function n9(e) {
    return null != e.id && n4.XB.has(e.content_type);
}
function le(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? ed.intl.formatToPlainString(ec.default.nd81jR, { name: t }) : t;
    return (0, a.jsx)(n5.p, { name: l, compact: !0 });
}
function lt(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, s] = i.useState(!1),
        u = i.useCallback(() => {
            (0, n7.c)(t, n).then(
                (e) => {
                    e || s(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, a.jsx)(le, { name: l, unavailable: !0 })
        : (0, a.jsx)(n5.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: ed.intl.formatToPlainString(ec.default["g5+7Vs"], { name: l }),
              onClick: u,
          });
}
function ln(e) {
    let { projectId: t, viewableImages: n, viewerIndex: l, unavailableIds: r, markUnavailable: s } = e,
        { id: u, name: o } = n[l],
        [c, d] = i.useState(null),
        f = r.has(u),
        [m, h] = i.useState(0);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, t5.PK)(t, u).then(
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
                    : { type: "IMAGE", url: await (0, t5.PK)(t, e.id), alt: e.name, onDownload: (0, n7.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[l] &&
                    (0, n3.R)({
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
        ? (0, a.jsx)(le, { name: o, unavailable: !0 })
        : (0, a.jsx)(n5.n, {
              name: o,
              thumbSrc: c,
              ariaLabel: ed.intl.formatToPlainString(ec.default.GtNukg, { name: o }),
              onClick: p,
              onThumbError: () => {
                  (d(null),
                      (0, t5.n6)(t, u).then(
                          (e) => {
                              e ? 0 === m && h(1) : s(u);
                          },
                          () => {},
                      ));
              },
          });
}
var ll = n(463660),
    lr = n(730134);
function la(e) {
    let { userId: t } = e,
        n = (0, c.bG)([k.default], () => k.default.getUser(t), [t]),
        l = (0, ey.tx)(n);
    if (null == n || null == l) return null;
    let r = ed.intl.formatToPlainString(ec.default["664n2O"], { name: l });
    return (0, a.jsx)(eg.m, {
        text: r,
        ariaHidden: !0,
        children: (0, a.jsx)("span", {
            className: n0.jz,
            role: "img",
            "aria-label": r,
            children: (0, a.jsx)(lr.A, { user: n, size: ep._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let li = /^(.*?)\s*\(([^()]+)\)$/,
    ls = /^([\s\S]*?)\s\((exit \d+)\)$/,
    lu = /[[\]{}<>`\xab\xbb;$\\=]/,
    lo = /'[^']*'|"[^"]*"/,
    lc = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function ld(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, a.jsxs)("span", { className: n0.SS, children: [(0, a.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(b.E, { tag: "span", variant: lc[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function lf(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? ls : li).exec(t);
    return null == r || lu.test(r[2]) || lo.test(r[2])
        ? ld(t, n)
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  ld(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? n0.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? n0.eh
                                  : n0.zH),
                            (0, a.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var lm = n(162052);
function lh(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, s] = i.useState(!1),
        o = i.useId(),
        c = i.useCallback(() => s((e) => !e), []),
        d = (0, nK.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = u()(n0.iq, { [lm.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        j = null != t ? n.screenshots : [],
        y = null != t ? n.attachments : [];
    if (0 === f.length && 0 === j.length && 0 === y.length)
        return (0, a.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: n0.Dx,
            children: (0, a.jsx)(b.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, a.jsx)(lf, { text: d, variant: x, prose: !0 }),
            }),
        });
    let w = r ? nZ.ChevronSmallDownIcon : nQ.ChevronSmallRightIcon;
    return (0, a.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: n0.Dx,
        children: [
            (0, a.jsxs)(ex.D, {
                tag: "div",
                className: n0.kG,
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
                        children: (0, a.jsx)(lf, { text: d, variant: x, prose: !0 }),
                    }),
                    (0, a.jsx)(w, { size: "xs", color: "currentColor", className: n0.Ue }),
                ],
            }),
            (0, a.jsxs)("div", {
                id: o,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: n0.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, a.jsxs)(
                            "div",
                            {
                                className: n0.l6,
                                children: [
                                    (0, a.jsx)(b.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: u()({ [lm.Hz]: l && h }),
                                        children: (0, a.jsx)(lf, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, a.jsx)(la, { userId: r }) : null,
                                    null != i
                                        ? (0, a.jsx)(eg.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, a.jsx)("span", {
                                                  className: n0.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, a.jsx)(n2.WarningIcon, {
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
                              className: n0.y8,
                              children: j.map((e) => (0, a.jsx)(lg, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && y.length > 0 ? (0, a.jsx)(n6, { projectId: t, attachments: y }) : null,
                ],
            }),
        ],
    });
}
function lp() {}
function lg(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = i.useState(null),
        [s, u] = i.useState(!1);
    i.useEffect(() => {
        let e = !1;
        return (
            (0, ll.aF)(t, n).then(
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
            (0, ll.aF)(t, n).then((e) => {
                (0, n3.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, lp);
        }, [t, n, o]);
    return s ? null : (0, a.jsx)(n5.n, { name: o, thumbSrc: l, ariaLabel: o, onClick: c, onThumbError: () => u(!0) });
}
var lx = n(895253);
function lv(e) {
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
            (0, a.jsx)("path", { fill: "currentColor", d: lx.fy }),
            (0, a.jsx)("path", { fill: "currentColor", d: lx.tE, className: u()(n0.Z$, n0.KH) }),
            (0, a.jsx)("path", { fill: "currentColor", d: lx.tW, className: u()(n0.Z$, n0.Q_) }),
        ],
    });
}
function lb(e) {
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
        c = (0, nK.SY)(n),
        d = (0, nX.Q7)(ed.intl.string(ec.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, nY.nY)(f) : null != c ? (0, nK.WQ)(c) : (l ?? ed.intl.string(ec.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, a.jsx)(n1, {
        glyph: (0, a.jsx)(nV.u, {
            asset: (0, a.jsx)(lv, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, a.jsx)("span", { className: n0.nC, children: (0, a.jsx)(lv, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && u),
        connectsDown: s,
        detail: h
            ? (0, a.jsx)("ol", {
                  className: n0.dO,
                  children: n.map((e) => (0, a.jsx)(lh, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var lj = n(643278),
    ly = n(289873),
    lw = n(140735),
    lk = n(138212);
function lA(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: s, ...o } = e,
        c = u()(lk.wx, null != n && lk.o5, i),
        d = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(b.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, a.jsxs)("section", {
        className: u()(lk.Nr, r),
        ...o,
        children: [
            null != s
                ? (0, a.jsx)(ex.D, { className: c, ...s, children: d })
                : (0, a.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var lC = n(148590);
function lI(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function lS(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: o, ...c } = e,
        d = i.useId(),
        [f, m] = i.useState(!l),
        [h, p] = i.useState(l);
    h !== l && (p(l), m(!l));
    let g = i.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, a.jsxs)(lA, {
        ...c,
        title: t,
        trailing: x
            ? (0, a.jsxs)("span", {
                  className: lC.ZY,
                  children: [
                      n,
                      l
                          ? (0, a.jsx)(nQ.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: u()(lC.vg, f && lC.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: u()(l && lC.y6, !f && lC.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, a.jsx)("div", {
                id: d,
                className: u()(l && lC.PH, !f && lC.yB),
                inert: !f,
                children: (0, a.jsx)("div", {
                    className: lC.p7,
                    children: (0, a.jsx)("div", { className: r, children: o }),
                }),
            }),
        ],
    });
}
n(321073);
var lN = n(883646);
let lE = [];
function l_(e) {
    let { status: t } = e;
    return (0, a.jsxs)("span", {
        className: u()(lN.xL, {
            [lN.Vb]: "in_progress" === t,
            [lN.cT]: "completed" === t,
            [lN.GZ]: "unfinished" === t,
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
            (0, a.jsx)(ly.y, {
                type: ly.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: lN.Qd,
                itemClassName: lN.xB,
                "aria-hidden": !0,
            }),
            (0, a.jsx)("svg", {
                className: lN.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, a.jsx)("path", { className: lN.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function lM(e) {
    let { agents: t, active: n } = e,
        l = i.useMemo(() => (n ? t : lE), [n, t]),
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
        className: lN.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: s } = n;
                return (0, a.jsx)(
                    nV.u,
                    {
                        asset: (0, a.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, a.jsx)("span", {
                            className: lN.MA,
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
                      className: lN.qA,
                      children: `+${g}`,
                  })
                : null,
        ],
    });
}
function lP(e) {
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
            ((t = (r ?? lE).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lE),
                [t],
            ));
    return (0, a.jsxs)("ul", {
        className: lN.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, a.jsxs)(
                    "li",
                    {
                        className: u()(lN.AS, { [lN.J1]: "completed" === n }),
                        "data-arriving": o.has(e.id) ? "true" : void 0,
                        children: [
                            (0, a.jsx)(l_, { status: n }),
                            (0, a.jsx)(b.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: lN.iV,
                                selectable: !0,
                                children: (0, a.jsx)("span", {
                                    className: lN.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, a.jsx)(lM, { agents: c.get(e.id) ?? lE, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, a.jsxs)("li", {
                      className: lN.AS,
                      "data-provisional": !0,
                      children: [
                          (0, a.jsx)(l_, { status: "pending" }),
                          (0, a.jsx)(b.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: lN.iV,
                              selectable: !0,
                              children: (0, a.jsx)("span", { className: lN.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lR(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ed.intl.formatToPlainString(ec.default["P/I+JW"], { completed: u, total: o }),
        d = ed.intl.formatToPlainString(ec.default["7tzwKB"], { completed: u, total: o });
    return (0, a.jsx)(lS, {
        title: ed.intl.string(ec.default.RtzECX),
        meta: (0, a.jsx)(lI, { children: c }),
        superseded: s,
        className: lN.Nr,
        bodyClassName: lN.rf,
        beforeBody: r && !s ? (0, a.jsx)(lw.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, a.jsx)(lP, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var lT = n(903847);
function lL(e) {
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
        [I, S] = i.useState(v);
    (I !== v && (S(v), v ? k(!0) : C(!1)),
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
              className: lT.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, a.jsxs)("div", {
                      className: u()(lT.vK, { [lT.ho]: g && d, [lT.ET]: !d }),
                      children: [
                          null == c
                              ? (0, a.jsx)("ol", {
                                    className: u()(lT.Rk, n0.pj),
                                    "data-live": "true",
                                    children: (0, a.jsx)(n1, {
                                        glyph: (0, a.jsx)(lv, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, a.jsx)(ex.D, {
                                    className: lT.pZ,
                                    onClick: c,
                                    "aria-label": ed.intl.string(ec.default.hEK6qu),
                                    children: (0, a.jsx)("ol", {
                                        className: u()(lT.Rk, n0.pj),
                                        "data-live": "true",
                                        children: (0, a.jsx)(n1, {
                                            glyph: (0, a.jsx)(lv, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, a.jsx)(eg.m, {
                                    text: ed.intl.string(ec.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, a.jsx)(ex.D, {
                                        className: lT.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": ed.intl.string(ec.default.RtzECX),
                                        children: (0, a.jsx)(lj.ClipboardListIcon, {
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
                            className: u()(lT.vB, { [lT.pg]: v && A, [lT.ui]: !v }),
                            children: (0, a.jsx)(lR, {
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
let lD = new Map(),
    l$ = (0, C.D)(() => ({ byMessageKey: {} }));
function lq(e, t) {
    let { [e]: n, ...l } = l$.getState().byMessageKey;
    l$.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lO = n(195880),
    lF = n(287111),
    lU = n(16619);
function lG(e) {
    let t = (0, lU.qh)("ConjureClarificationProjectPicker");
    return i.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lB = n(337232),
    lz = n(890497),
    lK = n(103557),
    lW = n(29073),
    lH = n(590077);
function lV(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        o = (function (e, t, n, l, r) {
            let a = lG(e),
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
                I = n && !m && (k.length > 0 ? "" !== C : o.length > 0),
                S = i.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, lF.RQ)(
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
                    },
                    [r, e],
                ),
                N = i.useCallback(() => {
                    let t, n;
                    if (!I) return;
                    if (0 === k.length) return void S(o);
                    (h(!0), g(!1));
                    let l =
                        ((t = e4.Ay.getProject(e)?.name ?? e),
                        (n = ed.intl.formatToPlainString(ec.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lO.m)() }), x.current.set(e.projectId, t)),
                                (0, lB.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = k.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: C }))];
                        if (t.length === k.length || v.current) {
                            n.length > 0 && S(n);
                            return;
                        }
                        (c(n), u(k.filter((e) => !t.includes(e)).map((e) => e.projectId)), h(!1), g(!0));
                    });
                }, [I, S, o, e, k, C]),
                E = i.useCallback(() => {
                    ((v.current = !0), o.length > 0 && !m && S(o), l());
                }, [S, o, l, m]);
            return {
                projects: j,
                targetIds: w,
                setTargetIds: A,
                prompt: d,
                setPrompt: f,
                sending: m,
                failed: p,
                canSubmit: I,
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
        className: u()(lW.nd, lW.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, a.jsxs)("div", {
                className: lW.wx,
                children: [
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lW.TK,
                        children: n.summary,
                    }),
                    (0, a.jsx)(tm.K, {
                        icon: nG.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: o.dismiss,
                        "aria-label": ed.intl.string(ec.default.KQUuAZ),
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: lH.r,
                children: [
                    0 === c.length
                        ? (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ed.intl.string(ec.default.TbbzW5),
                          })
                        : (0, a.jsx)(lz.Z, {
                              label: ed.intl.string(ec.default["29gr8j"]),
                              placeholder: ed.intl.string(ec.default.twlOb6),
                              options: c,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...o.targetIds],
                              onSelectionChange: o.setTargetIds,
                              disabled: o.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, a.jsx)(lK.f, {
                        label: ed.intl.string(ec.default.XZNsDA),
                        value: o.prompt,
                        onChange: o.setPrompt,
                        maxLength: 4e3,
                        disabled: o.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: o.failed ? ed.intl.string(ec.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: lW.qr,
                children: (0, a.jsx)("div", {
                    className: lW.zt,
                    children: (0, a.jsx)(p.$, {
                        variant: "primary",
                        size: "sm",
                        text: ed.intl.string(ec.default.gG4j6o),
                        disabled: !o.canSubmit,
                        loading: o.sending,
                        onClick: o.submit,
                    }),
                }),
            }),
        ],
    });
}
var lX = n(47167),
    lY = n(734057),
    lZ = n(994500),
    lQ = n(360047);
function lJ(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var l0 = n(652215);
function l1(e) {
    return 0 === e.options.length && null == e.input;
}
function l2(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function l3(e, t, n) {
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
function l5(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function l4(e, t, n, l) {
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
let l7 = {
    [l0.rbe.GUILD_TEXT]: "text",
    [l0.rbe.GUILD_VOICE]: "voice",
    [l0.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [l0.rbe.GUILD_STAGE_VOICE]: "stage",
    [l0.rbe.GUILD_FORUM]: "forum",
    [l0.rbe.GUILD_MEDIA]: "media",
};
function l8(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lY.A.getChannel(t)?.type) ? void 0 : l7[n];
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
let l6 = { channel: "#", role: "@", user: "@", project: "", server: "" },
    l9 = {
        channel: [ec.default["9+dfPT"], ec.default.pGSJqE],
        role: [ec.default["2VkCoD"], ec.default.c8YlX8],
        user: [ec.default.GZIAxl, ec.default["4bptbQ"]],
        project: [ec.default.twlOb6, ec.default.twlOb6],
        server: [ec.default.ZWXDeI, ec.default.ZWXDeI],
    };
function re(e, t) {
    return ed.intl.string(l9[e][+!!t]);
}
var rt = n(658675),
    rn = n(22231),
    rl = n(123292),
    rr = n(900797),
    ra = n(331322),
    ri = n(771871),
    rs = n(700915),
    ru = n(985965),
    ro = n(831819);
function rc(e) {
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
            className: ro.Nz,
            children: (0, a.jsxs)(ra.B, {
                gap: 4,
                children: [
                    (0, a.jsx)(rs.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, a.jsx)(ru.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, a.jsxs)("div", {
                              className: ro.em,
                              children: [
                                  (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(b.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, a.jsx)(rl.Q, {
                                                    text: ed.intl.string(ec.default.I5F6YX),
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
                              className: ro.zM,
                              children: [
                                  (0, a.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, a.jsx)(ri.z, {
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
var rd = n(155078);
function rf(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let rm = [];
function rh(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ed.intl.string(ec.default.ZZ641e)
          : ed.intl.string(1 === e.options.length ? ec.default["2g3gk9"] : ec.default.dkzChE);
}
var rp = n(762026);
function rg(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function rx(e, t) {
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
var rv = n(682163),
    rb = n(300344),
    rj = n(614733),
    ry = n(904363),
    rw = n(950902),
    rk = n(136722),
    rA = n(778858),
    rC = n(808728),
    rI = n(696451),
    rS = n(71393),
    rN = n(488926),
    rE = n(426035),
    r_ = n(246338);
let rM = rk.kg(l0.xBc.VIEW_CHANNEL, l0.xBc.SEND_MESSAGES);
var rP = n(384017);
function rR(e) {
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
        return l8(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rP.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, a.jsx)(lz.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, a.jsx)(lz.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function rT(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, rb.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: a, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === a.input && "safety_alerts_channel" === a.default),
                (n = (0, c.bG)(
                    [e4.Ay],
                    () => {
                        let e = t ? e4.Ay.getProject(l) : null;
                        return null == e ? null : (0, rE.ug)(e);
                    },
                    [l, t],
                )),
                i.useEffect(() => {
                    null == r || null == n || rI.Ay.isMember(r, n) || rA.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [rC.A, rI.Ay, rS.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = rS.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rC.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let i = (0, r_.Lp)(l, a.channel_filter).find((t) => t.id === e);
                        if (null == i) return null;
                        if (null != n && rI.Ay.isMember(r, n))
                            return rN.$3({ permission: rM, user: n, context: i }) ? i : null;
                        let s = i.permissionOverwrites[r]?.deny ?? rk.BY;
                        return rk.X8(s, rM) ? null : i;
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
                            o(((e = []), l8("channel", [d.id], () => (0, lX.m1)(d, k.default, lZ.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, a.jsx)(rR, { ...r, guildId: n, options: s, placeholder: re("channel", !0 === r.question.multi_select) });
}
function rL(e) {
    let { guildId: t, ...n } = e,
        l = (0, ry.A)(t);
    return (0, a.jsx)(rR, { ...n, guildId: t, options: l, placeholder: re("role", !0 === n.question.multi_select) });
}
function rD(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, rj.A)(t);
    return (0, a.jsx)(rR, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: re("user", !0 === n.question.multi_select),
    });
}
function r$(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lG(t),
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
    return 0 === s.length ? n : (0, a.jsx)(rR, { ...l, options: s, placeholder: re("project", !1) });
}
function rq(e) {
    let t = e.target;
    (0, t1.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rO(e) {
    let { fallback: t, ...n } = e,
        l = (0, lU.z9)("ConjureClarificationEntityPicker"),
        r = i.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rv.Ay, { guild: e, size: rv.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, a.jsx)("div", {
              onFocus: rq,
              onMouseUp: rq,
              children: (0, a.jsx)(rR, { ...n, options: r, placeholder: re("server", !1) }),
          });
}
function rF(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, rw.Tj)(t, !0);
    if ("project" === l.question.input) return (0, a.jsx)(r$, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, a.jsx)(rO, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, a.jsx)(rT, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, a.jsx)(rL, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, a.jsx)(rD, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rU = n(87221),
    rG = n(26430),
    rB = n(750943),
    rz = n(173936),
    rK = n(95477),
    rW = n(490707),
    rH = n(907702);
function rV(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: o, handleError: c } = (0, rW._)(t, n),
        [d, f] = i.useState(null),
        m = null != s && d === s;
    return o
        ? (0, a.jsxs)("span", {
              className: u()(rH.Gt, rH.b6),
              children: [
                  (0, a.jsx)(rU.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ed.intl.string(ec.default.lhgD88),
                  }),
              ],
          })
        : (0, a.jsx)("span", {
              className: u()(rH.Gt, { [rH.iP]: !m }),
              children:
                  null != s
                      ? (0, a.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rH.Sl,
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
function rX(e) {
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
        className: u()(rH.Vs, { [rH.Q9]: s, [rH.RX]: o }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, a.jsxs)(ex.D, {
                className: u()(rH.Up, { [rH.XF]: null != r.image }),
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
                        className: rH.$_,
                        children: [
                            null != r.image
                                ? (0, a.jsx)(rV, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, a.jsx)("span", { className: rH.Gt }),
                            (0, a.jsx)("span", {
                                className: rH.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, a.jsx)(rt.P, { checked: s, disabled: o })
                                    : (0, a.jsx)(ri.T, { checked: s, disabled: o }),
                            }),
                        ],
                    }),
                    (0, a.jsx)(b.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rH.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, rd.E)(t) : "")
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
                      className: rH.B4,
                      children: (0, a.jsx)(eg.m, {
                          text: ed.intl.string(ec.default.HQEXJM),
                          children: (0, a.jsx)(tm.K, {
                              icon: nu.TrashIcon,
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
                        className: rH.B4,
                        children: (0, a.jsx)(eg.m, {
                            text: ed.intl.string(ec.default["4/eeDD"]),
                            children: (0, a.jsx)(tm.K, {
                                icon: rG.MaximizeIcon,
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
function rY(e) {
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
                    Promise.all(n.map((e) => (0, t5.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, n3.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        a = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, n7.B)(t, n[l].image.attachment_id),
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
        className: rH.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, a.jsxs)("div", {
                      ref: h,
                      className: u()(rH.fF, "gallery" === m ? rH.nV : rH.nM, { [rH.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, a.jsx)(
                                  rX,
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
                                    rX,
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
            (0, a.jsx)(rZ, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ed.intl.string(/\bicons?\b/i.test(n.question) ? ec.default.qU4WN6 : ec.default.cbMDDB),
            }),
        ],
    });
}
function rZ(e) {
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
        className: rH.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, a.jsxs)("div", {
                className: rH.QJ,
                children: [
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rB.ImagePlusIcon,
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
                              icon: rz.LinkIcon,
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
                        className: rH.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lF.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, a.jsxs)("div", {
                      className: rH.vG,
                      children: [
                          (0, a.jsx)("div", {
                              className: rH.Hs,
                              children: (0, a.jsx)(rK.k, {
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
                              className: rH.gd,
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
                                  (0, a.jsx)(rl.Q, {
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
function rQ(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: o } = e,
        c = i.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, a.jsxs)(ex.D, {
        className: u()(rP.uK, { [rP.ue]: l, [rP.h4]: !0 === o }),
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
                ? (0, a.jsx)("span", { className: rP.dy, children: (0, a.jsx)(rt.P, { checked: o, disabled: l }) })
                : (0, a.jsx)("span", { className: rP.Gy, "aria-hidden": !0, children: n }),
            (0, a.jsxs)("span", {
                className: rP.qO,
                children: [
                    (0, a.jsx)("span", {
                        className: rP.l8,
                        children: (0, a.jsx)(b.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rP.ed,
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
                      className: rP.rM,
                      children: ed.intl.string(ec.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rJ(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return rf(n)
        ? (0, a.jsx)(rY, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: s, own: u })
        : (0, a.jsx)(a.Fragment, {
              children: n.options.map((e, t) =>
                  (0, a.jsx)(
                      rQ,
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
let r0 = [],
    r1 = [];
function r2(e) {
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
        f = !0 === n.multi_select ? ed.intl.string(ec.default.tE8qbz) : rh(n);
    return (0, a.jsxs)("div", {
        className: u()(rP.Ge, rP.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, a.jsx)(b.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rP.aK,
                      children: f,
                  }),
            (0, a.jsx)(rJ, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: rx(o, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && rf(n))
                ? null
                : (0, a.jsxs)("div", {
                      className: rP.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rP.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(rn.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, a.jsx)("span", { className: u()(rP.Pu, rP.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, a.jsx)("div", {
                      className: rP.$0,
                      children: (0, a.jsx)(rl.Q, {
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
function r3(e) {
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
                                let l = lJ(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, a] = i.useState({}),
                [s, u] = i.useState({}),
                o = i.useRef(new Set());
            i.useEffect(() => {
                for (let e of Object.values(l))
                    o.current.has(e.key) ||
                        (o.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, lQ.LW)(e, t);
                                a((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [e4.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e4.Ay.getProject(e)])),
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
                                callerHasPreview: null == h || (0, eX._7)(h),
                                callerHostedExternally: !1,
                            },
                            g = s[i.key] ?? o.build,
                            x = t.questions.find((e) => e.id === a);
                        return {
                            sides: p,
                            callerProject: h ?? null,
                            targetProject: d[i.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, rp.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, rp.Bw)(p, g),
                            value: g,
                            aria: (0, rp.sr)(p),
                            onChange: (e) => u((t) => ({ ...t, [i.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, x),
        [A, C] = i.useState(!1),
        [I, S] = i.useState(0),
        [N, E] = i.useState(null),
        [_, M] = i.useState(null),
        [P, R] = i.useState(null),
        [T, L] = i.useState(!1),
        D = i.useRef(null),
        [$, q] = i.useState(null),
        O = i.useRef(null),
        F = i.useRef(0),
        U = null == r,
        G = l.questions.length,
        B = Math.min(I, G - 1),
        z = l.questions[B],
        [K, W] = i.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = i.useState(null),
        Y = f[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = rf(z),
        J = Z ? ed.intl.string(ec.default.tE8qbz) : rh(z),
        ee = Z
            ? (h[z.id] ?? r0)
            : ((t = o[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : rm),
        et = (function (e, t, n) {
            let [l, r] = i.useState({}),
                [a, s] = i.useState({}),
                [u, o] = i.useState({}),
                c = ed.intl.string(ec.default.wTsP5l),
                d = i.useCallback((e) => l[e] ?? null, [l]),
                f = i.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : rg(t[e.id])),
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
                        if (u) return rx(h, f(i));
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
                                    null != l && (0, t5.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t5.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !rg(e[d])) return e;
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
                                (0, t5.gm)(e, t).then(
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
        { text: er, phase: ea } = (0, nJ.Q)(z.question),
        ei = er === z.question,
        es = ei && V?.id === z.id && V.truncated;
    i.useLayoutEffect(() => {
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
    let eu = ed.intl.string(H ? ed.t.iTcuma : ed.t.dcl9MQ),
        eo = i.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let a = l5(t, n);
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
                                              let r = lJ(e, t, [n]);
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
                                              return (0, lQ.Ol)(t, n, l);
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
            let e = D.current,
                t = O.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    i.useLayoutEffect(() => {
        let e = D.current,
            t = O.current;
        if (null == e || null == t) return;
        em();
        let n = new ResizeObserver(em);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [em]);
    let eh = N?.moves;
    i.useEffect(() => {
        if (null == eh) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [eh]);
    let ep = i.useCallback(
            (e) => {
                let t = l3(l, e, B);
                null == t ? eo(e) : ef(t, t < B ? "back" : "forward");
            },
            [l, B, eo, ef],
        ),
        ev = i.useCallback(
            (e) => {
                if (U) return;
                let t = { ...o, [z.id]: e };
                (d(t), ep(t));
            },
            [ep, o, U, z.id],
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
        eA = i.useMemo(() => (Z ? l4(z, ee, Y, ek(z)) : null), [Y, Z, ek, z, ee]),
        eC = x[z.id] ?? r1,
        eI = k(z.id),
        eS = i.useMemo(() => {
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
                          ...eC.map((t) => (t.name.startsWith(l6[e]) ? t.name : `${l6[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, j, eC, z.id, z.input]),
        eN = i.useCallback(
            (e, t) => {
                (v((t) => ({ ...t, [z.id]: e })), y((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eE = i.useCallback(() => C(!0), []),
        e_ = i.useCallback(() => C(!1), []),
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
                        ? l4(z, [t.optionId], Y)
                        : l4(z, [], Y, t)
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
        [eL, eD] = i.useState(!1),
        [e$, eq] = i.useState(!1);
    i.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eD(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eO = i.useCallback(() => {
            null != s && (eq(!0), setTimeout(s, 150));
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
                          return null == l3(e, r, n) && "" === l5(e, r) ? null : r;
                      })(l, o, B)
                    : null,
            [o, l, B, eF],
        ),
        eG = null != eU,
        eB = (null != eF || eG) && !U,
        ez = B === G - 1,
        eK = i.useCallback(() => {
            U || (null != eF ? ev(eF) : null != eU && (d(eU), ep(eU)));
        }, [ep, U, eF, ev, eU]),
        eW = i.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t1.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t1.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t1.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ej
                            ? (e.preventDefault(), eb())
                            : "ArrowRight" === e.key && eB && (e.preventDefault(), eK())));
            },
            [ej, eB, eb, eK],
        ),
        eH =
            Q && !0 !== z.upload
                ? null
                : (0, a.jsxs)("div", {
                      className: rP.Xy,
                      children: [
                          (0, a.jsx)("span", {
                              className: rP.Gy,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(rn.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, a.jsx)(t7.y, {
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
                              placeholder: ed.intl.string(l1(z) ? ec.default.yLN1x6 : ec.default["tOC+tn"]),
                              "aria-label": ed.intl.formatToPlainString(ec.default["4JeYPB"], { question: z.question }),
                              disabled: U,
                              rows: 1,
                              className: rP.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, a.jsxs)("section", {
        className: u()(rP.$O, { [rP.fI]: eL && !e$, [rP.Oh]: e$ }),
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
                className: rP.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, a.jsxs)("div", {
                        ref: D,
                        className: rP.wx,
                        children: [
                            (0, a.jsx)(b.E, {
                                ref: q,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: u()(lW.TK, rP.R_, { [rP.TB]: "exit" === ea, [rP.JU]: "enter" === ea }),
                                children: er,
                            }),
                            es || H
                                ? (0, a.jsx)("div", {
                                      className: lW.Q7,
                                      children: (0, a.jsx)(eg.m, {
                                          text: eu,
                                          children: (0, a.jsx)(tm.K, {
                                              icon: H ? rr.ChevronSmallUpIcon : nZ.ChevronSmallDownIcon,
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
                                : (0, a.jsx)(ex.D, {
                                      className: u()(lW.gb, lW.Q7),
                                      onClick: eO,
                                      "aria-label": ed.intl.string(ec.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, a.jsx)(nG.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, a.jsx)("div", {
                        className: rP.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, a.jsxs)("div", {
                            className: rP.I,
                            children: [
                                (0, a.jsxs)("div", {
                                    ref: O,
                                    className: rP.Ge,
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
                                                  className: rP.aK,
                                                  children: J,
                                              }),
                                        (0, a.jsx)(rJ, {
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
                                                                  ((n = t[z.id] ?? r0),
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
                                            ? (0, a.jsx)(rF, {
                                                  projectId: n,
                                                  question: z,
                                                  value: eC,
                                                  disabled: U,
                                                  onChange: eN,
                                                  onFocus: eE,
                                                  onBlur: e_,
                                                  fallback: l2(z) ? null : eH,
                                              })
                                            : null,
                                        null != eI ? (0, a.jsx)(rc, { link: eI, disabled: U }) : null,
                                        null != z.note
                                            ? (0, a.jsx)(b.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rP.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        l2(z) ? eH : null,
                                        !0 === z.upload
                                            ? (0, a.jsx)("div", {
                                                  className: rP.$0,
                                                  children: (0, a.jsx)(rl.Q, {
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
                                          r2,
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
            G > 1 || Z || Q || null != z.input || !0 === z.optional || l1(z)
                ? (0, a.jsxs)("div", {
                      className: lW.qr,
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
                              className: lW.zt,
                              children: [
                                  ej
                                      ? (0, a.jsx)(rl.Q, {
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
var r5 = n(557744),
    r4 = n(223347),
    r7 = n(611599);
n(205816);
var r8 = n(155718),
    r6 = n(886094);
function r9(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let ae = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function at(e) {
    let t = Object.hasOwn(ae, e) ? ae[e] : e;
    return Object.hasOwn(l0.xBc, t) ? l0.xBc[t] : null;
}
function an(e) {
    return e.type === r8.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === r8.kc.USER || e.type === r8.kc.MESSAGE
          ? ""
          : "/";
}
let al = new r7.Vy("allowConjurePlanPermissions"),
    ar = new Map();
async function aa(e, t) {
    if (ar.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = e4.Ay.getProject(e);
        if (null != n && null == n.guild_id) return;
        if (null == e4.Ay.getIntegrationStatus(e))
            try {
                await (0, tR.U1)(e);
            } catch (e) {
                al.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = e4.Ay.getProject(e),
                r = l?.guild_id == null ? null : rS.A.getGuild(l.guild_id),
                a = e4.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e7.Qq)(a)) return null;
            let i = rk.WQ(rk.iu(a?.approved_bot_permissions ?? "0"), rk.iu(a?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = at(t);
                    return null == n || rk.aI(n, l0.xBc.ADMINISTRATOR) || rk.X8(i, n) ? e : rk.WQ(e, n);
                }, rk.BY);
            return rk.aI(s, rk.BY) ? null : (0, rE.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tR.rj)(e, l);
            } catch (e) {
                al.warn("Could not allow the plan permissions", e);
            }
    })();
    ar.set(e, n);
    try {
        return (await n, !0);
    } finally {
        ar.get(e) === n && ar.delete(e);
    }
}
function ai(e) {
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
var as = n(890698),
    au = n(27232),
    ao = n(505930);
let ac = [1, 2, 3, 4, 5];
n(786986);
var ad = n(693654);
function af(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = i.useId(),
        o = i.useId();
    return (0, a.jsxs)("div", {
        className: ad.zm,
        children: [
            (0, a.jsx)(b.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, as.wy)(t) }),
            (0, a.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: ad.uf,
                children: ac.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? au.StarIcon : ao.StarOutlineIcon;
                    return (0, a.jsxs)(
                        "label",
                        {
                            className: ad.uK,
                            children: [
                                (0, a.jsx)("input", {
                                    type: "radio",
                                    name: o,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: ad.hF,
                                    "aria-label": (0, as.MF)(t, e),
                                }),
                                (0, a.jsx)("span", {
                                    className: u()(ad.d4, { [ad.cO]: i }),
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
function am(e) {
    let { pending: t } = e,
        n = (0, as.PM)(t),
        l = i.useId();
    return (0, a.jsxs)("section", {
        className: ad.Nr,
        "aria-labelledby": l,
        children: [
            (0, a.jsx)("div", {
                className: ad.X8,
                children: (0, a.jsx)(eg.m, {
                    text: ed.intl.string(ed.t.WAI6xu),
                    asContainer: !0,
                    children: (0, a.jsx)(tm.K, {
                        "aria-label": ed.intl.string(ed.t.WAI6xu),
                        icon: nG.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, a.jsxs)(ra.B, {
                gap: 12,
                children: [
                    (0, a.jsxs)(ra.B, {
                        gap: 4,
                        className: ad.wx,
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
                    (0, a.jsxs)(ra.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, a.jsx)(
                                    af,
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
                    (0, a.jsx)(lK.f, {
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
                    (0, a.jsx)(ra.B, {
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
var ah = n(894443),
    ap = n(525530),
    ag = n(564963),
    ax = n(442331),
    av = n(513425);
function ab(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ed.intl.string(ec.default.F2yVHg) };
}
var aj = n(512976),
    ay = n(661095);
let aw = new Set(),
    ak = new Set();
function aA(e) {
    return (
        ak.add(e),
        () => {
            ak.delete(e);
        }
    );
}
function aC(e) {
    if (!aw.has(e)) for (let t of ((aw = new Set([...aw, e])), ak)) t();
}
function aI() {
    return i.useSyncExternalStore(aA, () => aw);
}
function aS(e) {
    if ("assistant" !== e.role) return null;
    let t = ab(e.projectEvent);
    return null != t ? t : (0, nW.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function aN(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let a = e.length - 1; a >= 0; a--) {
        let i = e[a],
            s = null != i ? aS(i) : null;
        if (null == i || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(i.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function aE(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ed.intl.string(ec.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let a = e[r];
                null != a &&
                    ("user" === a.role ? (l = l || a.content.trim() === n) : l && null != aS(a) && t.add(a.id));
            }
            return t;
        })(t).has(e)
    );
}
let a_ = [];
function aM(e, t, n) {
    let l = aI(),
        r = (0, c.bG)([av.A], () => null != n && aE(n, av.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([av.A], () => null != n && aN(av.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [ax.A, lY.A],
            () => {
                var n;
                let l = ax.A.getSettings(e);
                return null == t || null == l
                    ? a_
                    : ((n = (e) => lY.A.getChannel(e)?.name ?? null),
                      (0, aj.f8)(t, l).flatMap((e) => {
                          let t = (0, aj.Fk)(e, l);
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
                                                      })(t.def, (0, ay.MQ)(l, t.def), n),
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
function aP(e, t) {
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
            let l = (0, aj.f8)(e, t);
            return l.length > 0 && 0 === (0, aj.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? a
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, aj.xn)(n, t),
        needed: (0, aj.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let aR = new Set();
function aT(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eO.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, a.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, tH.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => aC(i) : void 0,
    });
}
var aL = n(694264);
function aD(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = i.useCallback(() => aT(t, n.form), [n, t]),
        s = ed.intl.string(ec.default.DLw3tf);
    return (0, a.jsxs)("section", {
        className: aL.M,
        "aria-label": s,
        children: [
            (0, a.jsxs)("div", {
                className: aL.P,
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
            (0, a.jsx)(eg.m, {
                text: ed.intl.string(ec.default["920tul"]),
                asContainer: !0,
                children: (0, a.jsx)(tm.K, {
                    "aria-label": ed.intl.string(ec.default["920tul"]),
                    icon: nG.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var a$ = n(975571),
    aq = n(427123);
let aO = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var aF = n(874421),
    aU = n(932111),
    aG = n(940874);
function aB(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, aG.tp)(e, t.id, n);
}
var az = n(404373),
    aK = n(89222);
function aW(e) {
    return "" !== aK.A.getDraft(e).trim();
}
var aH = n(29080);
function aV(e) {
    var t;
    let n,
        l,
        { steps: r, content: a, hasProposal: i, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nK.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nK.Lf)(r) }),
    };
}
var aX = n(62617),
    aY = n(182368);
let aZ = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    aQ = {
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
    aJ = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = i.useMemo(
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, aX.Z)(),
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
                        () => (0, aX.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, a.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, aX.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: aY.u, tint: "var(--illo-purple-40)" },
    };
function a0(e) {
    return { ...aJ[e], name: ed.intl.string(aQ[e]()) };
}
function a1(e) {
    return aZ.includes(e) ? a0(e) : void 0;
}
function a2(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % aZ.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, aZ[(t + n) % aZ.length]);
            }),
            l
        );
    })(e))
        t.set(n, a0(l));
    return t;
}
function a3(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ed.intl.string(ec.default.KcFvbo);
}
function a5(e) {
    let t = (0, nK.SY)(e.steps);
    return null != t ? (0, nK.WQ)(t) : a3(e.task);
}
function a4(e) {
    let t = a2(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? a1(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: a3(e.task),
                      todoId: e.task.todoId,
                      line: a5(e),
                  },
              ];
    });
}
function a7(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nK.SY)(n.steps),
        d = o
            ? a5(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(a3(e));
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
                                  duration: (0, nY.MB)(e.durationMs),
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
                                    className: n0.dO,
                                    children: n.steps.map((e) =>
                                        (0, a.jsx)(lh, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, a.jsx)(
                                  "div",
                                  {
                                      className: n0.iq,
                                      children: (0, a.jsx)(lf, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, a.jsx)(n1, {
        glyph: (0, a.jsx)(nV.u, {
            asset: (0, a.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: a3(u),
            position: "left",
            children: (0, a.jsx)("span", {
                className: n0.nC,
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
var a8 = n(998445),
    a6 = n(643210),
    a9 = n(648127),
    ie = n(372795),
    it = n(163897);
let il = "conjure-browser-viewer";
function ir(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [a6.A],
            () =>
                n.flatMap((e) => {
                    let n = a6.A.getTab(t, e);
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
        className: it.kR,
        "aria-label": ed.intl.string(ec.default.Uvkr1G),
        children: l.map((e) =>
            (0, a.jsx)("li", { children: (0, a.jsx)(ia, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function ia(e) {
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
        c = (0, eO.Ry)(il),
        [d, f] = i.useState(!1),
        m = i.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, a9.i)(l.session);
    return (0, a.jsxs)(ex.D, {
        innerRef: s,
        className: u()(it.Nr, h && it.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eO.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, a.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: il },
                )
            );
        },
        "aria-label": ed.intl.formatToPlainString(ec.default.G3a822, { title: p }),
        children: [
            (0, a.jsxs)("div", {
                className: it.Gt,
                children: [
                    (0, a.jsx)(ie.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !o || c || h,
                        className: it.Ji,
                        "aria-label": ed.intl.formatToPlainString(ec.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, a.jsx)("div", {
                              className: it.qf,
                              children: (0, a.jsx)(a8.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, a.jsx)("div", {
                              className: it.HS,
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
                className: it.pG,
                children: [
                    (0, a.jsx)("span", { className: u()(it.W9, h && it.oM) }),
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
var ii = n(268409);
let is = new WeakMap(),
    iu = new WeakMap();
function io(e) {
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
            [av.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = is.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iu.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iu.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (is.set(e, n), n);
                })(av.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, a.jsx)("li", { className: ii.h, children: (0, a.jsx)(ir, { projectId: t, sessionIds: u }) });
}
var ic = n(765178),
    id = n(413334);
function im(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: s,
            actions: u,
            ownerOnly: o,
            error: d,
        } = (function (e, t, n, l) {
            let r = (0, c.bG)(
                    [e4.Ay],
                    () => {
                        let t = e4.Ay.getProject(e);
                        return null != t && (0, e4.PV)(t);
                    },
                    [e],
                ),
                a = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(e)?.owner_user_id, [e]),
                s = (0, c.bG)(
                    [av.A],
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
                        })(av.A.getMessages(e), t, a),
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
                            await (0, tR.r)(e);
                        } catch {
                            ((f.current = !1), h(!1));
                            let e = ed.intl.string(ec.default["xSbZZ/"]);
                            (g(e), ic.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            o("allowed"),
                            ic.O.announce(ed.intl.string(ec.default["3uwqln"]), "polite"),
                            l(ed.intl.string(ec.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = i.useCallback(() => {
                    null == l ||
                        f.current ||
                        ((f.current = !0),
                        o("declined"),
                        ic.O.announce(ed.intl.string(ec.default["7xEld5"]), "polite"),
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
        (0, a.jsx)(lA, {
            title: ed.intl.string(ec.default["6dsBR+"]),
            children: (0, a.jsx)("div", {
                className: id.r,
                children: (0, a.jsxs)(ra.B, {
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
                            ? (0, a.jsxs)(ra.B, {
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
var ih = n(469393);
function ip(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eF.lG)(t.authored_at);
    return (0, a.jsx)(lA, {
        title: ed.intl.string(ec.default["t+b0rz"]),
        children: (0, a.jsxs)("div", {
            className: ih.r,
            children: [
                (0, a.jsxs)("div", {
                    className: ih.z,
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
var ig = n(288610),
    ix = n(493490),
    iv = n(17742);
let ib = [];
function ij(e) {
    let t = (0, c.bG)([ix.A], () => (null != e ? ix.A.getCaptures(e) : ib)),
        n = (0, c.bG)([ix.A], () => (null != e ? ix.A.getSelectedCapture(e) : null)),
        [l, r] = i.useState(null),
        a = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        i.useEffect(() => {
            if (null == e || null == n || null == a) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iv._F)(e, n);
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
var iy = n(714917),
    iw = n(970211);
function ik(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([iy.A], () => (null != e ? iy.A.getBackground(e) : null)),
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
                                r = await (0, ll.Mg)(e, l);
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
        o = ij(n ? t : null);
    return null != o.selected
        ? null != o.src
            ? (0, a.jsx)("img", { className: iw.F1, src: o.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, a.jsx)("img", {
                className: u()(iw.LO, { [iw.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function iA(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let iC = ["command", "user_command", "message_command", "message"],
    iI = new Set([r8.kc.CHAT, r8.kc.USER, r8.kc.MESSAGE]);
function iS(e) {
    return e.type ?? r8.kc.CHAT;
}
function iN(e) {
    return iI.has(iS(e));
}
function iE(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function i_(e, t) {
    let n = iC.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !iE(e)), ...n.filter(iE)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || iE(r) || l.push(r);
    }
    return iC.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function iM(e, t, n) {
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
    let s = e.commands.filter(iN).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (iS(e)) {
                    case r8.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case r8.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(iE),
        o = a.length > 0 ? i_([...a, ...u], !0) : i_("both" === t ? [...s, i] : s, !1);
    return o.length > 0 ? o : [r];
}
var iP = n(377941),
    iR = n.n(iP);
let iT = {
        [eX.q7.APP_CHANNEL]: ec.default["3/aHX6"],
        [eX.q7.VOICE_CHANNEL]: ec.default["3/aHX6"],
        [eX.q7.ACTIVITY]: ec.default["3/aHX6"],
        [eX.q7.OVERLAY]: ec.default["rPpf5/"],
        [eX.q7.PROFILE_WIDGET]: null,
        [eX.q7.AUTOMOD]: null,
        [eX.q7.BOT]: null,
        [eX.q7.APPLICATION_COMMANDS]: null,
    },
    iL = [eX.q7.ACTIVITY, eX.q7.APP_CHANNEL, eX.q7.VOICE_CHANNEL, eX.q7.OVERLAY];
function iD(e) {
    return iL.find((t) => iA(e, t)) ?? null;
}
let i$ = 1920 / 1018;
function iq(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let iO = iq(24, 1018),
    iF = iq(24, 1920);
function iU(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var iG = n(90947),
    iB = (((l = {}).IMAGE = "image"), l),
    iz = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    iK = n(773669);
let iW = [],
    iH = {},
    iV = {};
function iX(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function iY(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: iB.IMAGE,
        visibility: iz.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var iZ = n(127258),
    iQ = n(803306),
    iJ = n(587895),
    i0 = n(432005),
    i1 = n(963852),
    i2 = n(95701),
    i3 = n(619019);
let i5 = new i2.nA({ id: "1337", guild_id: "1337", type: l0.rbe.GUILD_TEXT, name: "preview" });
function i4(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        a = (0, c.bG)([k.default], () => k.default.getUser(e), [e]);
    return (
        i.useEffect(() => {
            r && a?.username !== t && (0, iQ.nj)(new i3.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, a, e, t, l, n]),
        a
    );
}
let i7 = /^@\S+/;
var i8 = n(775602);
let i6 = [ec.default["3eTjcV"], ec.default.l3j5nS];
var i9 = n(486020),
    se = n(46054),
    st = n(200700);
let sn = {
        alert: { label: () => ed.intl.string(ec.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ed.intl.string(ec.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ed.intl.string(ec.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ed.intl.string(ec.default.RGzFNK), blockedStyle: !1 },
    },
    sl = {
        blocked: { label: () => ed.intl.string(ec.default.YdnZ8q), tone: "red" },
        alert: { label: () => ed.intl.string(ec.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ed.intl.string(ec.default.RGzFNK), tone: "green" },
    },
    sr = ["blocked", "alert", "allowed"],
    sa = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function si(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ed.intl.formatToPlainString(ed.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, st.getFriendlyDurationString)(n))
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
var ss = n(984097),
    su = n(13673);
let so = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function sc(e) {
    let { example: t } = e,
        n = si(t);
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
let sd = ["glazedgamer", "sprinkles", "donutking"];
function sf(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: i, blockedStyle: s } = sn[n.outcome];
    return (0, a.jsxs)("li", {
        className: u()(ss.nM, { [u()(ss.HV, su.DX)]: s }),
        children: [
            (0, a.jsx)(lw.A, { children: `${i()}: ` }),
            (0, a.jsx)("span", {
                className: ss.my,
                children: (0, a.jsx)(ev.eu, {
                    src: (0, i9.AE)(void 0, void 0),
                    size: ep._3.SIZE_24,
                    "aria-label": ed.intl.string(ec.default["1yI0xV"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: ss.fw,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), se.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, a.jsx)(sc, { example: n }) : null,
                ],
            }),
        ],
    });
}
function sm(e) {
    let { group: t, firstIndex: n } = e,
        l = i.useId(),
        r = sl[t.section],
        s = new Set(t.examples.map(si)),
        u = 1 === s.size ? t.examples.map(si)[0] : null;
    return (0, a.jsxs)("div", {
        className: ss.UO,
        children: [
            (0, a.jsxs)("div", {
                className: ss.RZ,
                children: [
                    (0, a.jsx)(b.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: so[r.tone],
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
                                      className: ss.IQ,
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
                className: ss.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, a.jsx)(sf, { example: e, username: sd[(n + t) % sd.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function sh(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            sr
                .map((e) => ({ section: e, examples: t.filter((t) => sa[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, a.jsxs)("div", {
        className: ss.Nr,
        children: [
            "" !== r
                ? (0, a.jsx)("div", {
                      className: ss.hk,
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
                    sm,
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
var sp = n(276293),
    sg = n(460905),
    sx = n(110384),
    sv = n(365199),
    sb = n(633018),
    sj = n(763754),
    sy = n(267508),
    sw = n(194085),
    sk = n(20851),
    sA = n(692508),
    sC = n(798819);
function sI(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, a.jsxs)("div", {
        className: u()(sC.item, sC.labelContainer, sC.colorDefault, {
            [sC.focused]: !0 === t.highlighted,
            [sC.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, a.jsx)("div", {
                      className: sC.iconContainerLeft,
                      children: (0, a.jsx)(n, { color: "currentColor", className: sC.icon }),
                  })
                : null,
            (0, a.jsx)("div", { className: u()(sC.label, sA.Gy), children: t.label }),
            null != l
                ? (0, a.jsx)("div", {
                      className: sC.iconContainer,
                      children: (0, a.jsx)(l, { color: "currentColor", className: sC.icon }),
                  })
                : null,
        ],
    });
}
function sS(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = i.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, a.jsx)("img", { src: l, alt: "", className: u()(t, sA.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ed.intl.string(ed.t["5IEsGx"]), icon: sx.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ed.intl.string(ed.t.LYju5J), muted: !0 };
    return (0, a.jsx)("div", {
        className: u()(sC.menu, sA.MK),
        "aria-hidden": !0,
        children: (0, a.jsxs)("div", {
            className: sC.scroller,
            children: [
                (0, a.jsx)(sI, { item: s }),
                (0, a.jsx)("div", { className: sC.separator }),
                (0, a.jsx)(sI, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sN() {}
function sE(e) {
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
        (n = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(g))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([iJ.A], () => iJ.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ed.intl.string(ec.default.JEYq8M)),
        (o = (0, c.bG)([k.default], () => (null != l ? k.default.getUser(l) : void 0), [l])),
        (f = i4("31337", s, { bot: !0, enabled: !(d = o?.bot === !0) })),
        (m = d ? o : f),
        (h = i4("31338", ed.intl.string(ec.default["9iAOsw"]), { discriminator: "0003" })),
        (p = i4("31339", (0, ey.mG)(t) ?? "", { enabled: null != t })),
        {
            items: i.useMemo(
                () =>
                    null == t || null == p || null == m || null == h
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
                                      i = (0, i0.rh)({
                                          ...(0, i1.Ay)({
                                              channelId: i5.id,
                                              content: e,
                                              author: t,
                                              type: l ?? l0.lAJ.DEFAULT,
                                          }),
                                          id: a,
                                          state: l0.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: a,
                                                        name: n,
                                                        type: iZ.G.APPLICATION_COMMAND,
                                                        user: (0, i1.Vi)(s),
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
                                              messageType: l0.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: l0.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(i7, `<@${i.id}>`)), s),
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
                          ),
                [x, m, t, p, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === v.length) return null;
    let w = i5.name;
    return (0, a.jsxs)("div", {
        className: sA.Ix,
        children: [
            (0, a.jsxs)("div", {
                className: sA.ZO,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(sp.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: w }),
                ],
            }),
            (0, a.jsx)("ol", {
                className: u()(sA.TE, "group-spacing-16"),
                children: v.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, a.jsxs)(
                        "li",
                        {
                            className: null != r ? sA.Rz : void 0,
                            children: [
                                (0, a.jsx)(sk.A, {
                                    message: n,
                                    channel: i5,
                                    author: (0, sj.FT)(n.author, i5),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, a.jsx)(sy.A, { message: n, channel: i5 }) : void 0,
                                    usernameClassName: r?.target === "user" ? sA.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, a.jsx)("div", {
                                          className: sA.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, a.jsxs)(sw.Ay, {
                                              children: [
                                                  (0, a.jsx)(sw.qv, {
                                                      label: ed.intl.string(ed.t.lfIHs4),
                                                      icon: sg.ReactionIcon,
                                                      onClick: sN,
                                                  }),
                                                  (0, a.jsx)(sw.qv, {
                                                      label: ed.intl.string(ed.t["5IEsGx"]),
                                                      icon: sx.ArrowAngleLeftUpIcon,
                                                      onClick: sN,
                                                  }),
                                                  (0, a.jsx)(sw.qv, {
                                                      label: ed.intl.string(ed.t["UKOtz+"]),
                                                      icon: sv.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sN,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, a.jsx)("div", {
                                          className: "user" === r.target ? sA.ET : sA.je,
                                          inert: !0,
                                          children: (0, a.jsx)(sS, {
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
                className: sA.DA,
                "aria-hidden": !0,
                children: [
                    (0, a.jsx)(sb.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var s_ = n(332173);
function sM(e) {
    let { name: t } = e;
    return (0, a.jsxs)(s_.A, { children: ["/", t] });
}
function sP(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(iR());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, a.jsx)(sM, { name: e.name }, e.start) : e.text));
}
n(827669);
var sR = n(757789),
    sT = n(26137),
    sL = n(231483),
    sD = n(558393);
let s$ = { frame: ec.default.Z2bt4u, bot: ec.default.EbvC13, commands: ec.default.EbvC13, automod: ec.default.tiMvei },
    sq = {
        user_widget: { server: ec.default.VlI3et, personal: ec.default.njJ4YL },
        overlay_widget: { server: ec.default.nUcjJ1, personal: ec.default.RDpKqP },
    };
function sO(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sF = n(573634);
let sU = {
    frame: tb.GameControllerIcon,
    overlay_widget: sR.WindowTopIcon,
    user_widget: sT.UserCircleIcon,
    bot: tj.RobotIcon,
    commands: tj.RobotIcon,
    automod: sL.ShieldIcon,
};
function sG(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, a.jsxs)("div", {
        className: u()(sF.e7, l),
        children: [(0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sB(e) {
    let { labels: t } = e;
    return (0, a.jsx)("ul", {
        className: sF.Ip,
        children: t.map((e) =>
            (0, a.jsx)(
                "li",
                {
                    className: sF.jw,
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
function sz(e) {
    let { name: t, description: n } = e;
    return (0, a.jsxs)("li", {
        className: sF.lj,
        children: [
            (0, a.jsx)("span", {
                className: u()(sF.Vo, sF.G),
                children: (0, a.jsx)(tp.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, a.jsxs)("div", {
                className: sF.aV,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sK(e) {
    let { commands: t } = e;
    return (0, a.jsx)("ul", {
        className: sF.wZ,
        children: t.map((e, t) => {
            let n = an(e),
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
                                ? (0, a.jsx)(sM, { name: e.name })
                                : (0, a.jsx)(s_.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sW(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, a.jsx)("ul", {
        className: sF.p_,
        children: t.map((e, t) =>
            (0, a.jsx)(
                "li",
                {
                    className: sF.Aw,
                    children: (0, a.jsx)(b.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, a.jsx)(sP, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sH(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: s } = e,
        u = sO(t) ? tp.AppsIcon : sU[t.kind],
        o = (function (e, t) {
            if (sO(e)) return ed.intl.string(ec.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sq[e.kind];
                return ed.intl.string(t ? n.server : n.personal);
            }
            return ed.intl.string(s$[e.kind]);
        })(t, n),
        c = n && t.kind in sq ? ed.intl.string(ec.default.UXJCSG) : null;
    return (0, a.jsxs)("section", {
        className: sF.s9,
        "aria-label": o,
        children: [
            (0, a.jsxs)("div", {
                className: sF.JQ,
                children: [
                    (0, a.jsx)("span", {
                        className: sF.Vo,
                        children: (0, a.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, a.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, a.jsx)("div", { className: sF.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, a.jsx)(b.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, a.jsx)(sP, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, a.jsx)(sW, { bullets: l, commandNames: s })
                  : null,
            i.length > 0 ? (0, a.jsx)("div", { className: sF.PG, children: i }) : null,
        ],
    });
}
function sV(e) {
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
                                let n = t.map(iR()).join("|");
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
        className: sF.aN,
        children: [
            (0, a.jsxs)("div", {
                className: sF.Lv,
                children: [(0, a.jsx)(v.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, a.jsxs)(
                    i.Fragment,
                    {
                        children: [
                            (0, a.jsx)("div", { className: sF.yF, role: "separator" }),
                            (0, a.jsx)(sH, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? sD.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ec.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = at(e)) ? (0, r6.A)(t, r) : r9(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ec.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: r9,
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
                                                      sG,
                                                      { caption: n, children: (0, a.jsx)(sB, { labels: l }) },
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
                                                            (0, a.jsx)(
                                                                sG,
                                                                {
                                                                    className: sF.Iw,
                                                                    caption: ed.intl.formatToPlainString(
                                                                        ec.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, a.jsx)("ul", {
                                                                        className: sF.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, a.jsx)(
                                                                                sz,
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
                                                                    sG,
                                                                    {
                                                                        caption: ed.intl.string(ec.default.MY6UGJ),
                                                                        children: (0, a.jsx)(sB, { labels: r }),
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
                                                              sG,
                                                              {
                                                                  caption: ed.intl.string(ed.t["0hKkS+"]),
                                                                  children: (0, a.jsx)(sK, { commands: e.commands }),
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
var sX = n(633075),
    sY = n(591410),
    sZ = n(27399);
function sQ(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([k.default], () => k.default.getCurrentUser()),
        r = i.useMemo(() => new sX.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, a.jsx)("div", {
              className: sZ.H,
              children: (0, a.jsx)(sY.A, {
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
var sJ = n(443863);
function s0(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: iq(i.width * t, 1920), height: iq(i.height * t, 1018) });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ik, { projectId: n }),
            (0, a.jsx)("div", {
                className: sJ.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": iO,
                    "--custom-conjure-plan-overlay-widget-end": iF,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, a.jsx)("img", { src: l, alt: r, className: sJ.M7, onError: s }),
            }),
        ],
    });
}
function s1(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t5.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, n3.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, n7.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function s2(e) {
    return new Promise((t) => setTimeout(t, e));
}
function s3(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await s2(50);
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
            className: u()(sJ.nj, sJ.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(i$) },
            children: (0, a.jsx)(s0, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function s5(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: s, handleError: u } = (0, rW._)(t, r);
    return s
        ? null
        : (0, a.jsx)(ex.D, {
              className: sJ.xX,
              onClick: () => s1(t, [{ id: r, alt: l }], 0),
              "aria-label": ed.intl.string(ec.default.TvAPIm),
              children: null == i ? null : (0, a.jsx)("img", { src: i, alt: l, className: sJ.sN, onError: u }),
          });
}
function s4(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: o, handleError: d } = (0, rW._)(t, r),
        [f, m] = i.useState(!1),
        [h, p] = i.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([i8.Ay], () => i8.Ay.useReducedMotion),
                [r, a] = i.useState(0),
                [s, u] = i.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            i.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => a((e) => (e + 1) % i6.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = i.useCallback((e) => {
                    (u(!0), a(e));
                }, []),
                m = i.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: i6.map((e) => ed.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ed.intl.string(ec.default.mjryK4),
        y = ed.intl.string(ec.default["rPpf5/"]),
        { generateImage: w } = (0, ig.R)({
            renderComponent: (e) =>
                null == s ? null : (0, a.jsx)(s3, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return o
        ? null
        : (0, a.jsxs)("div", {
              className: sJ.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, a.jsx)(ex.D, {
                      className: u()(sJ.xX, sJ.nj, { [sJ.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(i$) },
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
                                  t = await (0, t5.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), s2(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, n3.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, n7.B)(n, l) },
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
                                ? (0, a.jsx)("img", { src: s, alt: j, className: sJ.Ac, onError: d })
                                : (0, a.jsx)(s0, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, a.jsx)("div", {
                      className: sJ._4,
                      role: "group",
                      "aria-label": ed.intl.string(ec.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, a.jsx)(
                              ex.D,
                              {
                                  className: u()(sJ.c, { [sJ.Cw]: g === t }),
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
function s7(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: s, handleError: u } = (0, rW._)(t, n);
    return s
        ? null
        : (0, a.jsx)("li", {
              children: (0, a.jsx)(ex.D, {
                  className: sJ.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, a.jsx)("img", { src: i, alt: "", className: sJ.rA, onError: u }),
              }),
          });
}
function s8(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ed.intl.formatToPlainString(ec.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, a.jsx)("section", {
              className: sJ.Op,
              children: (0, a.jsxs)("div", {
                  className: sJ.uW,
                  children: [
                      (0, a.jsx)(b.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ed.intl.string(ec.default.ubBJcy),
                      }),
                      (0, a.jsx)("ul", {
                          className: sJ.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, a.jsx)(s7, { projectId: t, id: r, alt: i, onOpen: () => s1(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function s6(e) {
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
    let I = null != j;
    (i.useEffect(() => {
        I || ((A.current = !1), (k.current = !1), w(!1));
    }, [I]),
        i.useEffect(() => {
            ((A.current = !1), (k.current = !1), w(!1));
        }, [g, x]));
    let { botExchanges: S } =
            ((n = iA(x, eX.q7.APPLICATION_COMMANDS)),
            (l =
                iA(x, eX.q7.BOT) || n
                    ? null != x.bot
                        ? x.bot.interaction
                        : n && x.commands.some(iN)
                          ? "commands"
                          : null
                    : null),
            (r = i.useMemo(
                () =>
                    null == l
                        ? []
                        : iM(x, l, {
                              message: ed.intl.string(ec.default.J7qggf),
                              reply: ed.intl.string(ec.default.nqYtiy),
                              event: ed.intl.string(ec.default["05lU9W"]),
                          }),
                [x, l],
            )),
            { botInteraction: l, botExchanges: r }),
        N = (function (e, t) {
            let { widget_config: n, widget_preview: l = iV } = t,
                r = (0, c.bG)([iK.default], () => iK.default.locale),
                a = (0, c.bG)([e4.Ay], () => {
                    let t = e4.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = i.useState(iH);
                    return (
                        i.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t5.PK)(e, l.id).then(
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
                                                          ...iX(n),
                                                          ...(null != n.fallback ? { fallback: iX(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let a = iG.uW.safeParse(r);
                                  if (!a.success) return null;
                                  let i = a.data;
                                  return null == i[e9.m.WIDGET_TOP] || null == i[e9.m.WIDGET_BOTTOM]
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
                                                                    type: iG.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof a
                                                                ? (r[e] = { type: iG.oG.NUMBER, value: a })
                                                                : (r[e] = { type: iG.oG.STRING, value: a });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(iY),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: iW,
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
                        .filter((e) => "/" === an(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        R =
            ((u =
                null == (s = iD(x))
                    ? null
                    : (x.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = x.design_image) && o.id !== iU(x)?.id ? o : null),
            (f = iU(x)),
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
        T = i.useMemo(
            () =>
                x.commands.some(iN)
                    ? iM({ ...x, bot: void 0 }, "commands", {
                          message: ed.intl.string(ec.default.J7qggf),
                          reply: ed.intl.string(ec.default.nqYtiy),
                          event: ed.intl.string(ec.default["05lU9W"]),
                      })
                    : [],
            [x],
        ),
        L = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(g)?.name, [g]),
        D = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(g)?.install_scope === "guild", [g]),
        $ = (0, c.bG)(
            [e4.Ay, rS.A],
            () => {
                let e = e4.Ay.getProject(g)?.guild_id;
                return null != e ? (rS.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        q =
            E && null != v
                ? ed.intl.formatToPlainString(ec.default.YZ3qJs, { version: v.version })
                : ed.intl.string(ec.default["3b6e7o"]),
        O = E ? (0, a.jsx)(lI, { children: ed.intl.string(ec.default.hF2c41) }) : null;
    return (0, a.jsxs)(lS, {
        title: q,
        meta: O,
        superseded: E,
        bodyClassName: sJ.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, a.jsx)("div", {
                className: sJ.Qs,
                children: (0, a.jsx)(sV, {
                    appName: L ?? x.experiences?.[0]?.name ?? "",
                    inServer: D,
                    guild: $,
                    intro: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(b.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, a.jsx)(sP, { text: x.summary, commandNames: P }),
                            }),
                            (0, a.jsx)(s8, { projectId: g, proposal: x }),
                            "" !== M
                                ? (0, a.jsxs)("section", {
                                      className: sJ.uW,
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
                                              children: (0, a.jsx)(sP, { text: M, commandNames: P }),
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
                                            ? (0, a.jsx)(s5, {
                                                  projectId: g,
                                                  design: R.ui.design,
                                                  alt: ed.intl.string(
                                                      null == (t = iD(x)) ? ec.default["3/aHX6"] : iT[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === R.overlay?.experienceId
                                            ? (0, a.jsx)(s4, {
                                                  projectId: g,
                                                  design: R.overlay.design,
                                                  size: R.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, a.jsxs)(a.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != N ? (0, a.jsx)(sQ, { ...N }) : null;
                            case "automod":
                                return null != x.automod && x.automod.examples.length > 0
                                    ? (0, a.jsx)(sh, { automod: x.automod })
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
                                        (r = l.some((e) => "command" === e.kind || iE(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, S, T);
                                return t.length > 0 ? (0, a.jsx)(sE, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: P,
                }),
            }),
            null == j || E
                ? null
                : (0, a.jsxs)("div", {
                      className: sJ.qr,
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
                                          let e = await aa(g, x),
                                              t = _.current;
                                          if (
                                              !e ||
                                              !C.current ||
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
                                              ((k.current = !1), C.current && !A.current && w(!1));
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
function s9(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function ue(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && s9(t, e.status);
}
let ut = new WeakMap();
var un = n(752605);
function ul(e) {
    let { projectId: t, publish: n } = e,
        l = (0, un.A)(t, n);
    return (0, a.jsx)(p.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function ur(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e8.Ay)(t);
    return null != l && ue(l, n)
        ? (0, a.jsxs)(ra.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, a.jsx)(ul, { projectId: t, publish: l }),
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
var ua = n(303345),
    ui = n(416473),
    us = n(289830);
function uu(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [e4.Ay],
                    () => {
                        let t = e4.Ay.getProject(e);
                        return null != t && (0, e4.jf)(t);
                    },
                    [e],
                ),
                [r, a] = i.useState("idle"),
                [s, u] = i.useState(null),
                o = i.useCallback(async () => {
                    (a("sending"), u(null));
                    try {
                        (await (0, ui.Du)(e, t.trigger), a("on"));
                    } catch (e) {
                        (u(e instanceof ua.A ? e.message : ed.intl.string(ec.default.EXceox)), a("error"));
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
    return (0, a.jsx)(lA, {
        title: ed.intl.string(ec.default.ZtfX9V),
        children: (0, a.jsxs)("div", {
            className: us.r,
            children: [
                (0, a.jsxs)("div", {
                    className: us.z,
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
var uo = n(478016),
    uc = n(989271);
function ud(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = i.useId(),
        s = null == l;
    return (0, a.jsxs)(ex.D, {
        className: u()(uc.nM, { [uc.f1]: s, [uc.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ed.intl.formatToPlainString(ec.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, a.jsxs)("div", {
                className: uc.jo,
                children: [
                    n
                        ? (0, a.jsx)(uo.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: uc.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, a.jsx)(b.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: uc.G9,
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
function uf(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = i.useState(() => new Set()),
        u = i.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, a.jsx)(lA, {
        title: ed.intl.string(ec.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, a.jsx)(
                ud,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var um = n(313537),
    uh = n(125372);
let up = {
        add_to_server: ec.default["7SD3ul"],
        remove_from_server: ec.default.ErhKil,
        change_server: ec.default["1E5/ay"],
    },
    ug = {
        add_to_server: ec.default["Wy+mGW"],
        remove_from_server: ec.default.vUWHZe,
        change_server: ec.default.MfnSEe,
    };
var ux = n(404938),
    uv = n(733791),
    ub = n(680032),
    uj = n(624048),
    uy = n(947275),
    uw = n(127062),
    uk = n(280645),
    uA = n(177953),
    uC = n(950305),
    uI = n(152367),
    uS = n(664121),
    uN = n(32924);
let uE = {
    bots: tj.RobotIcon,
    channels: tp.AppsIcon,
    test_app: uw.BeakerIcon,
    profile_widget: uk.IdCardIcon,
    overlay: tb.GameControllerIcon,
    automod: sL.ShieldIcon,
    collaboration: uA.GroupIcon,
    only_you: uC.UserIcon,
    location: uI.MagicWandIcon,
    server: uS.ServerIcon,
    settings: h.SettingsIcon,
};
function u_(e) {
    let { rows: t } = e;
    return (0, a.jsxs)(ra.B, {
        gap: 8,
        children: [
            (0, a.jsx)(b.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ed.intl.string(ec.default["kG/2e8"]),
            }),
            (0, a.jsx)("div", {
                className: uN.aP,
                children: t.map((e) => {
                    let t = uE[e.key];
                    return (0, a.jsxs)(
                        "div",
                        {
                            className: uN.nM,
                            children: [
                                (0, a.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: uN.Kk,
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
function uM(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = i.useState(!1),
                [l, r] = i.useState(null);
            i.useEffect(() => (0, tR.GO)(e.id), [e.id]);
            let a = (0, uv.Bs)(e.id),
                s = (0, c.bG)(
                    [e4.Ay, tO.A],
                    () => {
                        let t = tO.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e4.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                p = i.useMemo(() => (0, ub.wJ)(e, d, f), [e, d, f]),
                g = i.useCallback(async () => {
                    (n(!0), r(null), o({ target: a, hasPreviewBuild: s }), (0, uj.u6)(e.id));
                    try {
                        await (0, tR.kY)(e.id);
                    } catch {
                        return ((0, uj.MX)(e.id), r(ed.intl.string(ec.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, uy.Ay)(e, "removed"));
                    let t = e4.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ed.intl.formatToPlainString(t ? ec.default.tOu7uv : ec.default.TWYUzf, { app: h });
                }, [h, s, a, e]);
            return {
                appName: h,
                rows: p,
                destructive: m,
                keptChannels: null == d ? null : (0, uv.Mi)(d),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, a.jsx)(ux.a, {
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
                    null != e &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eO.s7)(),
                        (0, eB.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, a.jsxs)(ra.B, {
            gap: 12,
            children: [
                (0, a.jsx)(u_, { rows: u }),
                null != f ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var uP = n(691885);
function uR(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, uh.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        p = i.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, a.jsx)(rv.Ay, { guild: e, size: rv.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, a.jsx)(ux.a, {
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
                    null != e &&
                        null != c &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eO.s7)(),
                        (0, eB.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, a.jsxs)(ra.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, a.jsx)(uP.l, {
                          label: ed.intl.string(ec.default.Uq5hU9),
                          options: p,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, a.jsx)(u_, { rows: f }) : null,
            ],
        }),
    });
}
function uT(e) {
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
            latest: C,
            done: I,
            note: S,
        } = ((n = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(v), [v])),
        (l = (0, um.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === j.action ? j.guild_id : l),
        (i = (0, c.bG)([rS.A], () => rS.A.getGuild(t)?.name, [t]) ?? ed.intl.string(ec.default["6bhivN"])),
        (s = (0, uh.Y3)(v).length > 0),
        (u = (0, c.bG)(
            [av.A],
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
                })(av.A.getMessages(v), j),
            [v, j],
        )),
        (o =
            (0, c.bG)(
                [av.A],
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
                    })(av.A.getMessages(v), j, l),
                [v, j, l],
            ) &&
            null != n &&
            ("remove_from_server" === j.action ? !r : r)),
        (d = "add_to_server" === j.action || null == j.guild_id || l === j.guild_id),
        (f = null != n && ("add_to_server" === j.action ? !r : r) && d && !o),
        (m = null != n && (0, e4.PV)(n)),
        (h = "remove_from_server" !== j.action),
        (g = f && m ? { kind: j.action, label: ed.intl.string(up[j.action]), disabled: h && !s } : null),
        (x = null),
        f && !m
            ? (x = ed.intl.string(ec.default.Kt9exT))
            : g?.disabled === !0 && (x = ed.intl.string(ec.default.NXvmoQ)),
        {
            project: n,
            action: g,
            latest: u,
            done: o ? ed.intl.formatToPlainString(ug[j.action], { server: i }) : null,
            note: x,
        }),
        N = j.keep_label,
        E = y || C,
        _ = E && null != A,
        M = y && _ && null != N && null != w,
        P = I ?? (E ? S : null);
    return null != P || _
        ? (0, a.jsxs)(ra.B, {
              gap: 8,
              children: [
                  _
                      ? (0, a.jsxs)(ra.B, {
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
                                                  (0, eO.qf)((t) => (0, a.jsx)(uM, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, eO.qf)((e) => (0, a.jsx)(uR, { ...e, ...t }))));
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
var uL = n(431527),
    uD = n(530557),
    u$ = n(628284),
    uq = n(290713),
    uO = n(383668),
    uF = n(782973),
    uU = n(971824),
    uG = n(114339);
function uB(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([ax.A], () => ax.A.getSettings(e), [e]),
                a = aM(e, l?.request ?? null, l?.askId),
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
                u = aP(s.ask, r),
                o = (0, ag.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = i.useCallback(() => {
                    null != d && aC(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && m?.length === 1 && m[0] === uF.B;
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
        f = u()(uG.Nr, lm.XR, { [uU.O]: l.awaiting }),
        m = u()(f, { [uG.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, a.jsx)(uL.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: uD.KeyIcon })),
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
                        className: uG.Ol,
                        children: [
                            (0, a.jsx)("span", {
                                className: uG.bG,
                                "aria-hidden": !0,
                                children: (0, a.jsx)(u$.CircleCheckIcon, {
                                    size: "xs",
                                    color: nc.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: uG.o1,
                        children: (0, a.jsx)(p.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ed.intl.string(ed.t.bt75uw),
                            onClick: () => aT(t, l.editForm),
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
                ? (0, a.jsx)(uO.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: uG.o1,
                      children: (0, a.jsx)(p.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => aT(t, o),
                      }),
                  }),
              ],
          })
        : (0, a.jsx)(uq.A, {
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
                              className: uG.o1,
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
var uz = n(642789),
    uK = n(165648);
function uW(e) {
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
        x = i.useMemo(() => (0, nK.Jf)(n, l), [n, l]),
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
            className: n0.pj,
            "data-live": !1,
            children: (0, a.jsx)(n1, {
                glyph: (0, a.jsx)(aH.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ed.intl.string(ec.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nK.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = a2(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        C = a4(w);
    return (0, a.jsxs)("ol", {
        className: n0.pj,
        "data-live": A,
        children: [
            (0, a.jsx)(lb, {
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
                let l = null != e.task.helperMark ? a1(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, a.jsx)(
                          a7,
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
            (0, a.jsx)(io, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, a.jsx)("li", {
                      className: n0.YO,
                      children: (0, a.jsx)(lR, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uH(e) {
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
        D = i.useMemo(
            () => aV({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: $, lastStreamedMessage: q, showsClosingMessage: O, closingContent: F } = D,
        U = (0, c.bG)([ax.A], () => null != ax.A.getSettings(t), [t]),
        G = (C ? I : void 0) ?? D.attachmentsHost,
        B = O && !C,
        z = null == d ? null : (0, a.jsx)(n6, { projectId: t, attachments: d }),
        K = null == z ? null : (0, a.jsx)("div", { className: n0.MT, children: z }),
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
        className: n0.ue,
        children: [
            $.length > 0 && !C
                ? (0, a.jsx)("ol", {
                      className: n0.dO,
                      children: $.filter((e) => "todos" !== e.type).map((e) =>
                          (0, a.jsxs)(
                              "li",
                              {
                                  className: n0.DV,
                                  children: [
                                      (0, a.jsx)("div", {
                                          className: uK.PT,
                                          children: (0, uz.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === G && e === q ? K : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, a.jsx)(s6, { projectId: t, proposal: r, version: s, onApprove: w })
                : B
                  ? (0, a.jsxs)("div", {
                        className: u()(n0.ky, lm.XR),
                        children: [
                            (0, a.jsx)("div", {
                                className: u()(uK.PT, n0.cW),
                                children: (0, uz.U)(F, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === G ? K : null,
                            W,
                        ],
                    })
                  : null,
            null != f
                ? (0, a.jsx)(uB, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: p,
                      awaiting: "open" === p ? h : void 0,
                  })
                : null,
            null != g && U ? (0, a.jsx)(uB, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== G && ("closing" !== G || B) ? null : z,
            null != v ? (0, a.jsx)(ur, { projectId: t, cta: v }) : null,
            null != o && o.length > 0 ? (0, a.jsx)(uf, { ideas: o, pickedIdeaIds: y, onPick: j }) : null,
            null != S ? (0, a.jsx)(ip, { proposal: S, onRestore: N }) : null,
            null != M ? (0, a.jsx)(uT, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, a.jsx)(im, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, a.jsx)(uu, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : W,
        ],
    });
}
var uV = n(408634),
    uX = n(783977),
    uY = n(140177),
    uZ = n(339200),
    uQ = n(234320),
    uJ = n(191023),
    u0 = n(285796),
    u1 = n(153171);
function u2(e) {
    let { projectId: t } = e;
    return (0, a.jsx)(n5.p, {
        name: ed.intl.string(ec.default.xhFsEP),
        thumb: (0, a.jsxs)("span", {
            className: ng.PA,
            "aria-hidden": !0,
            children: [
                (0, a.jsx)(uJ.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, a.jsx)("span", {
                    className: ng.OY,
                    children: (0, a.jsx)(rn.PencilIcon, {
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
            className: u1.o1,
            onClick: () => {
                Y(t)?.active === !1 ? et(t) : Z(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ed.intl.string(ec.default.N852dj),
            children: (0, a.jsx)(u0.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function u3(e) {
    let { send: t } = e;
    return (0, a.jsxs)(n5.p, {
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
            "uploading" === t.status ? (0, a.jsx)(ly.y, { type: ly.t.SPINNING_CIRCLE_SIMPLE, className: u1.Rk }) : null,
            "failed" === t.status
                ? (0, a.jsx)(rl.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ed.intl.string(ec.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var u5 = n(495642);
function u4(e) {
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
        (0, a.jsx)("span", { className: u()(u5.hN, { [u5.Oo]: n }), "aria-hidden": !0 })
    );
}
var u7 = n(950189),
    u8 = n(347111),
    u6 = n(120234),
    u9 = n(901173),
    oe = n(161431),
    ot = n(695184),
    on = n(661191),
    ol = n(611555);
function or(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(e), [e]),
        { creator: r, collaborators: a } = (0, ol.y)(l),
        s = (0, c.bG)([tr.default], () => tr.default.getId()),
        u = null != l && (0, eX.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        i.useEffect(() => {
            n && null != u && null != o && ot.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [rI.Ay, rS.A, k.default],
            () => {
                if (null == o) return [];
                let e = null != u ? rS.A.getGuild(u) : null,
                    t = (t) => (0, u9.mO)(t, o, null != e ? rI.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    i = null != e && n.has(on.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : rI.Ay.getMemberIds(e.id)
                                  .map((e) => k.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (i ||
                                              (rI.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rN.$3({ permission: l0.xBc.MANAGE_GUILD, user: l, context: e })),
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
var oa = n(957071),
    oi = n(927659),
    os = n(351906),
    ou = n(407653),
    oo = n(322915);
function oc(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: s } = e,
        u = (0, c.bG)([os.A], () => os.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, a.jsx)(
                      oi.Ay.User,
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
                      oi.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, a.jsx)(ou.A, { projectId: n, file: e.file, className: oo.Vk }),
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
    return (0, a.jsx)(oi.Ay, {
        id: t,
        className: oo.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, a.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ed.intl.string(ec.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, a.jsx)(od, { titleId: o, title: ed.intl.string(ec.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, a.jsx)(od, { titleId: d, title: ed.intl.string(ec.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function od(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, a.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(b.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: oo.Gf, children: n }),
            l,
        ],
    });
}
var of = n(50583),
    om = n(719442),
    oh = n(355622),
    op = n(408018),
    og = n(186306),
    ox = n(323350),
    ov = n(35277),
    ob = n(306749),
    oj = n(267102),
    oy = n(259691);
let ow = (0, i2.createChannelRecord)({ id: "1", type: l0.rbe.DM });
function ok(e) {
    let t = uZ.VW.end(e, []);
    return { anchor: t, focus: t };
}
function oA(e) {
    return (0, ox.WO)(uZ.VW.richValue(e), { mode: "raw" });
}
function oC(e, t) {
    ((e.children = (0, op.x7)(t)), (e.selection = ok(e)), e.onChange());
}
function oI(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(aU.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, a.jsxs)("span", { ...t, contentEditable: !1, children: [(0, a.jsx)(oy.A, { attachmentId: r }), n] });
}
var oS = n(366811);
function oN(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function oE(e) {
    let t = oS.A.getState().path;
    return oN(window.location.pathname, e) && (null == t || oN(t, e));
}
function o_(e, t) {
    return null != t && (0, t1.vq)(e) && t.contains(e);
}
var oM = n(497437),
    oP = n(465410);
let oR = null;
function oT(e) {
    let { text: t, typed: n } = e;
    return (0, a.jsx)(uV.o, {
        text: t,
        variant: "body-md/normal",
        delay: null,
        duration: 1e3,
        className: u()(oM.xM, { [oM.s2]: n }),
    });
}
let oL = i.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: s,
                aiPaused: o = !1,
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
                onDraftHasTextChange: w,
                modelSettings: k,
                onModelSettingsChange: A,
                visible: C = !0,
            } = e,
            S = s && !o,
            E = (function (e) {
                let t = i.useContext(oj.Ay),
                    [n] = i.useState(() => {
                        let n = (0, om.ie)();
                        return (
                            (n.children = (0, op.x7)(e)),
                            (n.selection = ok(n)),
                            (0, ob.a)({
                                editor: n,
                                chatInputType: oh.oU.GENERIC_RICH_TEXTAREA,
                                channel: ow,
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
                                    for (let [t, l] of uZ.VW.nodes(e, { at: [], match: uZ.l5.isText }))
                                        for (let e of t.text.matchAll(aU.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        og.o.withMergedEntry(e, () =>
                                            uZ.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: a } of n.reverse())
                                                    ov.b.textToVoid(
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
            })(aK.A.getDraft(r)),
            [_, M] = i.useState(() => oA(E));
        (0, u6.N$)(_);
        let P = i.useRef(_),
            [R, T] = i.useState(null),
            D = i.useCallback(() => {
                let e = oA(E);
                (e !== P.current && ((P.current = e), (0, u8.I)(r, e), M(e)),
                    T(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uZ.ZF.isCollapsed(t)) return null;
                            let [n] = uZ.VW.node(e, t.anchor.path);
                            return uZ.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            $ = i.useCallback((e) => oC(E, e), [E]),
            q = "" !== _.trim();
        i.useEffect(() => w?.(q), [q, w]);
        let O = i.useRef(r);
        i.useLayoutEffect(() => {
            O.current !== r && ((O.current = r), oC(E, aK.A.getDraft(r)));
        }, [E, r]);
        let F = (0, c.bG)([i8.Ay], () => i8.Ay.isSubmitButtonEnabled),
            [U, G] = i.useState(!1),
            [B, K] = i.useState(!1);
        (i.useEffect(() => {
            d ? K(!1) : (U && K(!0), G(!1));
        }, [d, U]),
            i.useEffect(() => {
                if (!B) return;
                let e = setTimeout(() => K(!1), o$);
                return () => clearTimeout(e);
            }, [B]));
        let {
                drafts: W,
                addFiles: H,
                pasteFiles: X,
                removeDraft: Q,
                settled: en,
                takeRefs: el,
            } = (0, t8.FM)({ projectId: r, surface: "chat", onUploadFile: g }),
            er = V.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && z(t);
            }),
            ea = V.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            ei = i.useRef(ea);
        i.useEffect(() => {
            let e = ei.current;
            ((ei.current = ea), S && null != e && null != ea && ea !== e && uZ.VW.focus(E));
        }, [ea, S, E]);
        let es = i.useRef(0),
            [eu, eo] = i.useState(0),
            em = i.useRef(0),
            ep = i.useCallback(() => {
                ((em.current += 1), eo(em.current));
            }, []),
            ex = i.useCallback(() => eo(0), []);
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
            S)
                ? (cancelAnimationFrame(es.current),
                  (es.current = requestAnimationFrame(() => {
                      (uZ.VW.focus(E), (E.selection = ok(E)), E.onChange(), ep());
                  })))
                : ep();
        }),
            (n = i.useSyncExternalStore(eh, () => ef)),
            (l = i.useRef(t)),
            i.useLayoutEffect(() => {
                l.current = t;
            }),
            i.useEffect(() => {
                C && null != n && n === ef && n.projectId === r && ((ef = null), l.current(n.text));
            }, [n, r, C]),
            i.useEffect(() => () => cancelAnimationFrame(es.current), []));
        let ev = "" !== _.trim() || W.length > 0 || er,
            eb = S && ev && en,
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
        let ew = (0, oe.rU)(r),
            [ek, eA] = i.useState(null),
            [eC, eI] = i.useState(0),
            eS = i.useMemo(() => (null != R && S ? (0, u9.OG)(R, R.length) : null), [R, S]),
            eN = eS?.start ?? null;
        i.useEffect(() => {
            null == eN ? eA(null) : (0, oe.IP)(r);
        }, [eN, r]);
        let eE = eN === ek ? null : eS,
            eM = or(r, eE?.text ?? null),
            eP = or(r, _.includes("@") ? "" : null, !1),
            eR = i.useMemo(() => (null == eE ? [] : (0, u9.l$)(eM, ew, eE.text)), [eE, eM, ew]),
            eT = eE?.text;
        i.useEffect(() => eI(0), [eT]);
        let eL = eR.length > 0,
            eD = Math.min(eC, Math.max(0, eR.length - 1)),
            e$ = i.useId(),
            eq = i.useCallback(
                (e) => {
                    let t = eR[e];
                    null != eE &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: a } = l.anchor;
                            (ov.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: a } }),
                                ov.b.insertText(e, `${n} `));
                        })(E, eE.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eR, eE, E],
            ),
            eO = i.useCallback(() => {
                if (!eb) return;
                let e = el(),
                    t = er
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
                                          { nonce: a, messageKey: i } = (0, e_.Wx)(e, t, r),
                                          s = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                      (lD.set(i, s),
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
                                                              l = nR(e),
                                                              r = nR(e);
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
                                                  (0, t5.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, t5.n6)(e, t.id),
                                              send: (n) => (0, e_.dv)(e, t, [...r, n], { nonce: a }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lq(i, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (lD.delete(i),
                                                          window.setTimeout(() => {
                                                              (lq(i, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, u9.wl)(_, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        a = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === a) return a;
                    null == oR && (oR = document.createElement("canvas").getContext("2d"));
                    let i = oR;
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
                })(oO(eK.current), e0.current, (0, u9.Lj)(_));
                ("" !== n && ey(n), $(""), eA(null));
            }, [eb, er, r, _, eP, m, el, $]),
            eF = i.useCallback(
                (e) => {
                    (e.preventDefault(), eO());
                },
                [eO],
            ),
            eU = i.useCallback(() => {
                null != h && !U && (G(!0), h(), S && uZ.VW.focus(E));
            }, [h, U, S, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                a = i.useRef(r);
            (i.useEffect(() => {
                a.current = r;
            }),
                i.useEffect(() => {
                    if (!t) return;
                    let e = o_(document.activeElement, l?.current);
                    function r(t) {
                        e = o_(t.target, l?.current);
                    }
                    function i(t) {
                        var r, i, s;
                        "Escape" !== t.key ||
                            t.isComposing ||
                            !oE(n) ||
                            Y(n)?.active === !0 ||
                            (N.get(n) ?? I).active ||
                            ((r = t.target),
                            (i = l?.current),
                            (s = e),
                            ((0, t1.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!o_(r, i) &&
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
        })({ active: d && null != h && C, projectId: r, scopeRef: p, onEscape: eU });
        let eG = (d && null != h) || B,
            eB = i.useCallback(
                (e) => {
                    if (eL && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eR.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eI((eD + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eq(eD));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eA(eE?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && Y(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), ee(r));
                        return;
                    }
                    if ("Escape" === e.key && d && null != h && oE(r)) {
                        (e.preventDefault(), e.stopPropagation(), eU());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != x && (e.preventDefault(), x());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eO());
                },
                [eO, x, d, h, eU, eL, eR.length, eD, eq, eE, r],
            ),
            ez = i.useCallback(
                (e) => {
                    S && X(e);
                },
                [S, X],
            );
        (0, uQ.Vo)({
            event: l0.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return ez(t);
            },
        });
        let eK = i.useRef(null),
            eW = i.useCallback(() => {
                let e = P.current;
                b?.((0, u9.Lj)(e), () => {
                    P.current === e && $("");
                });
            }, [b, $]),
            [eH, eV] = i.useState(0),
            [eX, eY] = i.useState(!1);
        i.useEffect(() => {
            if (0 === _.length) return void eY(!1);
            let e = oO(eK.current);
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
            let t = setTimeout(() => eY(!1), oD);
            return () => clearTimeout(t);
        }, [_]);
        let eZ = i.useMemo(() => ({ "--custom-glow-x": `${eH}px` }), [eH]),
            eQ = eX ? ` ${oM.EB}` : "",
            eJ = f
                ? ed.intl.string(ec.default.qqlUiW)
                : o
                  ? ed.intl.string(ec.default.Z0hyNL)
                  : S
                    ? er
                        ? ed.intl.string(ec.default["6rXxwa"])
                        : y
                          ? ed.intl.string(ec.default.VxH5vv)
                          : j
                            ? ed.intl.string(ec.default.IevBEw)
                            : ed.intl.string(d ? ec.default["0BJa/0"] : ec.default.TEeU7z)
                    : ed.intl.string(ec.default.zZ9NgM),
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
            className: oM.DA,
            children: [
                eL
                    ? (0, a.jsx)(oc, {
                          id: e$,
                          projectId: r,
                          suggestions: eR,
                          selectedIndex: eD,
                          onHover: eI,
                          onSelect: eq,
                      })
                    : null,
                W.length > 0 || er
                    ? (0, a.jsxs)("div", {
                          className: oM.lN,
                          children: [
                              W.map((e) => (0, a.jsx)(t8.Nl, { draft: e, onRemove: Q }, e.localId)),
                              er ? (0, a.jsx)(u2, { projectId: r }) : null,
                          ],
                      })
                    : null,
                eu > 0
                    ? (0, a.jsx)("span", {
                          className: oM.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, a.jsx)(u4, { onDone: ex }, eu),
                      })
                    : null,
                (0, a.jsx)("span", { className: `${oM.wg} ${oM.LP}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsx)("span", { className: `${oM.wg} ${oM.L3}${eQ}`, style: eZ, "aria-hidden": !0 }),
                (0, a.jsxs)("div", {
                    className: oM.VA,
                    ref: eK,
                    children: [
                        (0, a.jsx)(oa.A, {
                            navId: "conjure-composer-attach",
                            disabled: !S,
                            buttonClassName: `${oM.Y0} ${oM.nu}`,
                            iconClassName: oM.Qu,
                            onAddFiles: H,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eW : void 0,
                        }),
                        e7
                            ? (0, a.jsx)("div", {
                                  ref: e2,
                                  className: oM.ar,
                                  "aria-hidden": "true",
                                  children: (0, a.jsx)(oT, { text: e4, typed: null != ej }, C ? "visible" : "hidden"),
                              })
                            : null,
                        (0, a.jsx)(lw.A, { id: e5, children: ed.intl.string(ec.default.ldNl9x) }),
                        (0, a.jsx)(aU.Fu.Provider, {
                            value: r,
                            children: (0, a.jsx)(uY.A, {
                                editor: E,
                                containerClassName: u()(oM.sq, oP.dv),
                                className: oM.jp,
                                readOnly: !S,
                                canFocus: S,
                                onChange: D,
                                onBlur: () => T(null),
                                onKeyDown: eB,
                                onPaste: ez,
                                renderExtraElement: oI,
                                "aria-labelledby": e5,
                                "aria-describedby": e7 ? e3 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? e$ : void 0,
                                "aria-activedescendant": eL ? ((0, oi.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e7 ? (0, a.jsx)(lw.A, { id: e3, children: eJ }) : null,
                        (0, a.jsx)("div", {
                            className: oM.Sz,
                            onMouseDown: eG ? oq : void 0,
                            children: eG
                                ? (0, a.jsx)(eg.m, {
                                      text: ed.intl.string(ec.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)("button", {
                                          type: "button",
                                          className: `${oM.Y0} ${oM.$E} ${oM.PG}`,
                                          disabled: U || !d,
                                          onClick: eU,
                                          "aria-label": ed.intl.string(ec.default.wiguT0),
                                          children: (0, a.jsx)(aH.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != k && null != A
                                  ? (0, a.jsx)(u7.A, {
                                        settings: k.tierSettings,
                                        tiers: k.tiers,
                                        choices: k.choices,
                                        disabled: !S,
                                        onChange: A,
                                        className: `${oM.Y0} ${oM.$E}`,
                                        icon: (0, a.jsx)(uX.FiltersHorizontalIcon, {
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
                                  className: oM.fF,
                                  children: (0, a.jsx)(of.A, { type: "submit", disabled: !eb }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    oD = 1500,
    o$ = 1e3;
function oq(e) {
    e.preventDefault();
}
function oO(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oF = n(772461),
    oU = n(825484);
function oG(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, a.jsxs)(ra.B, {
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
            (0, a.jsxs)(oU.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, a.jsx)(p.$, {
                        variant: "primary",
                        onClick: () => (0, oF.kA)(t, l, "once"),
                        text: ed.intl.string(ec.default.B05C3K),
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        onClick: () => (0, oF.kA)(t, l, "always"),
                        text: ed.intl.string(ec.default["rGv+om"]),
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "secondary",
                        onClick: () => (0, oF.kA)(t, l, "deny"),
                        text: ed.intl.string(ec.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
let oB = i.createContext(null);
function oz(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: o = !1,
            onContextMenu: c,
        } = e,
        d = i.useContext(oB),
        [f, m] = i.useState(() => i8.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: u()(n8.xk, { [n8.g5]: f, [n8.Qo]: s, [n8.q3]: o }),
        children: n,
    });
}
function oK(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oW(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oK(e) || r);
}
var oH = n(165963);
let oV = {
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
            if (!t || n || r || a || i || oW(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oX = new Map(),
    oY = "live_behind";
var oZ = n(880084),
    oQ = n(722268);
function oJ(e, t, n) {
    let l = i.useMemo(() => ab(t), [t]),
        { saved: r, superseded: a } = aM(e, l, n),
        s = (0, c.bG)(
            [ax.A],
            () => {
                let t = ax.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : aP({ kind: "settings", request: l, askId: n, saved: r, superseded: a }, t).status;
            },
            [l, n, e, r, a],
        );
    return i.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var o0 = n(985751);
function o1(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function o2(e) {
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
function o3(e) {
    return o2(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let o5 = [6e4, 9e4, 12e4];
var o4 = n(292771);
function o7(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([i8.Ay], () => i8.Ay.useReducedMotion),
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
            className: o4.wg,
            children: r.map((e) =>
                (0, a.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: u()(o4.qd, e.leaving ? o4.dv : o4.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var o8 = n(247171);
function o6(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, a.jsxs)("div", {
        className: u()(o8.row, r),
        children: [
            (0, a.jsx)(b.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: u()(o8.gutter, o8[n]),
                "aria-hidden": !0,
                children: (0, a.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, a.jsx)("div", { className: o8.content, children: i }),
        ],
    });
}
var o9 = n(830205);
function ce(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o6, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: o9.aK,
        children: (0, a.jsxs)("div", {
            className: o9.n8,
            children: [
                (0, a.jsx)(b.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: o9.Qq,
                    children: l,
                }),
                null != n
                    ? (0, a.jsx)("div", {
                          className: o9.X8,
                          children: (0, a.jsx)(eg.m, {
                              text: ed.intl.string(ed.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tm.K, {
                                  "aria-label": ed.intl.string(ed.t.WAI6xu),
                                  icon: nG.XSmallIcon,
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
function ct(e) {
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
                        let n = (0, e7.Zu)(await (0, tR.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e7.PR)(n)),
                            r = (0, e7.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, e_.dv)(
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
                (0, e_.dv)(
                    t,
                    ed.intl.formatToPlainString(ec.default.tPn7DK, { permissions: (0, e7.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, a.jsx)(ce, {
        icon: sL.ShieldIcon,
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
var cn = n(443865),
    cl = n(716502);
function cr(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, a.jsx)(o6, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: cl.Nr,
        children: (0, a.jsxs)("section", {
            className: cl.Qs,
            children: [
                l,
                null != n
                    ? (0, a.jsx)("div", {
                          className: cl.X8,
                          children: (0, a.jsx)(eg.m, {
                              text: ed.intl.string(ed.t.WAI6xu),
                              asContainer: !0,
                              children: (0, a.jsx)(tm.K, {
                                  "aria-label": ed.intl.string(ed.t.WAI6xu),
                                  icon: nG.XSmallIcon,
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
function ca(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: cl.DD,
        children: t,
    });
}
function ci(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: cl.rf,
        children: t,
    });
}
function cs(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: cl.o1, children: t });
}
let cu = {
    ...oV,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, a.jsxs)(cr, {
            icon: cn.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, a.jsx)(ca, { children: ed.intl.string(ec.default.OJlbhX) }),
                (0, a.jsx)(ci, { children: ed.intl.string(ec.default["3vJBni"]) }),
                (0, a.jsx)(cs, {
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
var co = n(95635);
function cc(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, un.A)(t, n);
    return (0, a.jsx)(ce, {
        icon: co.UploadIcon,
        onDismiss: l,
        children: ed.intl.format(ec.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let cd = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oW(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, a.jsx)(ct, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oK(n),
                copy: (function (e) {
                    if (!oW(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oK(e);
                    return null != t && null != n && rk.aI(rk.iu(t), rk.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || rk.aI(rk.iu(l), rk.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oY,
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
                (null != n.publishCta && ue(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oY)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, a.jsx)(cc, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    cu,
];
var cf = n(817921);
function cm(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let a,
                s = (function (e, t, n, l, r) {
                    let a,
                        s = (0, e8.Ay)(e),
                        u = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oQ.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, o0.r)(d, r), (0, o0.r)(m, r)),
                        p = null != (0, as.pL)(e),
                        g = (0, oQ.$p)(e),
                        x = (0, c.bG)(
                            [tO.A],
                            () => tO.A.isProjectPublishing(e) || tO.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tO.A],
                            () => {
                                let t = tO.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tV.lE)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, c.yK)(
                            [e4.Ay, oZ.Ay],
                            () => {
                                if (e4.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e7.Zu)(e4.Ay.getIntegrationStatus(e)),
                                    n = oZ.Ay.getTurnedOffBotPermissions(e);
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
                                        if ("assistant" !== l.role || o1(l) || "side_reply" === l.kind) continue;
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
                                if (!o1(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nW.BL)(n)) return n;
                                    if (!(0, nW.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != ai(t),
                        C = null == w || o3(w) ? null : w,
                        I = null == w || o2(w) || A ? null : w,
                        S = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = oJ(e, S, o?.id),
                        E = S?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([ax.A], () => E > 0 && null == ax.A.getSettings(e), [E, e]),
                        M = (0, oF.WT)(e);
                    return {
                        projectId: e,
                        turn: C,
                        settledTurn: I,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (a = (0, nW.Ji)(t)) || !!(0, nW.B0)(t, t.lastIndexOf(a))) &&
                            (null == w || !o3(w)) &&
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
                            let l = oX.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oH.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, o5);
            ((0, oH.$p)(),
                (a = i.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                i.useEffect(() => {
                    a && (0, oH.qv)(oV, t);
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
                                oX.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, oH.qv)(e.tip, t) : void 0 },
                }))
            );
        })(cd, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, a.jsx)(oz, {
              role: "assistant",
              continuation: !0,
              children: (0, a.jsx)("div", {
                  className: cf.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, a.jsx)(o7, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var ch = n(52133),
    cp = n(345942),
    cg = n(727419),
    cx = n(576705);
function cv(e) {
    let { guildId: t, update: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            " ",
            ed.intl.format(n ? ec.default.esEGL5 : ec.default["XrN+Bg"], {
                onOpen: () => cg.A.open(t, l0.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var cb = n(521277);
function cj(e) {
    return (0, c.bG)([e4.Ay, iJ.A], () => {
        let t = e4.Ay.getProject(e);
        return null == t ? "" : (iJ.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var cy = n(951465),
    cw = n(591836);
function ck(e) {
    var t, n, l;
    let r,
        i,
        { projectId: s, notice: u } = e,
        o = cj(s),
        d =
            null ==
            (i = (0, c.bG)([e4.Ay, rS.A], () => {
                let e = e4.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (rS.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        f = (0, c.cf)([e4.Ay, tO.A, rS.A, cx.A], () => {
            let e = e4.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eX.q7.AUTOMOD) === !0 ||
                    tO.A.getPublishStatus(s)?.surface === "automod",
                n = rS.A.getGuild(e.guild_id),
                l = null != n && cx.A.can(l0.xBc.MANAGE_GUILD, n);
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
                        null != d && (0, cp.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, a.jsx)(cv, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, a.jsx)(cA, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cA(e) {
    let { projectId: t, notice: n } = e,
        l = (0, cb.Ay)(t, n);
    return null == l
        ? null
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? ed.intl.format(ec.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, a.jsx)(
                                    ex.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cw.Z,
                                        onClick: () => (0, cb.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : ed.intl.format(ec.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, cb.tA)(t, l);
                                null != e && (0, cy.A)(e);
                            },
                        }),
              ],
          });
}
var cC = n(73153),
    cI = n(505527),
    cS = n(367790),
    cN = n(354777),
    cE = n(491182),
    c_ = n(74096),
    cM = n(549587),
    cP = n(448368),
    cR = n(21299),
    cT = n(538355),
    cL = n(715628),
    cD = n(752636),
    c$ = n(9842),
    cq = n(589022),
    cO = n(967198),
    cF = n(531685);
let cU = Object.freeze({ x: 0.5, y: 0.5 });
function cG(e) {
    return "" !== e.trim();
}
function cB(e) {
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
let cz = "[conjure:selected] ",
    cK = " \u2014 ";
function cW(e) {
    if (!e.startsWith(cz)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(cz.length),
        a = r.indexOf(cK),
        i = (-1 === a ? r : r.slice(0, a)).trim();
    return "" === i ? null : { label: i, body: l };
}
var cH = n(863071);
let cV = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cX(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cY(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function cZ(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cY(e, t),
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
    if (cX(r) && cX(a)) {
        let n = 0,
            l = t;
        for (; n < 32 && cX(cY(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cQ(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([i8.Ay], () => i8.Ay.useReducedMotion),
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
                      for (; a > 0 && cZ(t, a);) a--;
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
                                    for (; l > t + 1 && n - l < 12 && cV.has(e.charAt(l - 1));) l--;
                                    return cV.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + i));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cZ(t, u);) u++;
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
var cJ = n(624479),
    c0 = n(890377),
    c1 = n(92446),
    c2 = n(957565),
    c3 = n(180227);
function c5(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, a.jsx)("div", {
              className: u()(c3.QE, { [c3.Rn]: t }),
              children: (0, a.jsx)(sw.Ay, {
                  children: n.map((e) =>
                      (0, a.jsx)(
                          sw.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function c4(e) {
    return c2.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ed.intl.string(ed.t.JrGD7E), icon: cJ.CopyIcon, onClick: () => (0, c2.C)(e) }]
        : [];
}
function c7(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ed.intl.string(ec.default.CXtLD2),
                          tooltip: ed.intl.string(ec.default.DOb1HM),
                          icon: c0.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ed.intl.string(ec.default.urZwpN),
                          icon: nG.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, a.jsx)(c5, { groupStart: n, actions: [...r, ...c4(t)] });
}
function c8(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        i =
            null == l
                ? []
                : [{ id: "restore-version", label: ed.intl.string(ec.default.H8Jfhu), icon: ni.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: c1.BugIcon, onClick: r }];
    return (0, a.jsx)(c5, { groupStart: n, actions: [...i, ...c4(t), ...s] });
}
var c6 = n(767059);
let c9 = (0, i2.createChannelRecord)({ id: "conjure-builder", type: l0.rbe.DM }),
    de = {
        id: "conjure-conjure",
        username: "Conjuring",
        global_name: "Conjuring",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function dt(e, t) {
    return null == e ? e : (0, a.jsx)("div", { className: u()(c3.Yq, { [c3.x1]: t }), children: e });
}
function dn(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let dl = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function dr(e, t, n) {
    let { content: l } = (0, cT.A)(e, dl),
        r =
            i.useMemo(
                () => ((0, aU.aW)(e.content) || (0, cH.m)(e.content) ? (0, cN.z2)(uz.U, e, dl).content : null),
                [e],
            ) ?? l,
        s = i.useMemo(() => ({ message: e, channel: c9, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, a.jsx)(c_.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cL.A)(s, r);
}
function da(e) {
    let [t, n] = i.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = i.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = i.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cR.m)(e, c9, t.usernameProfile, l),
        u = (0, cR.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cO.A], () => cO.A.getGuildId()),
        d = (0, c.bG)([k.default], () => k.default.getCurrentUser()),
        f = i.useCallback(
            (t) => {
                let n = k.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, a.jsx)(cq.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let di = { formatInline: !0, allowGameMentions: !0 };
function ds(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cT.A)(n, di),
        u = i.useMemo(() => {
            let e =
                "" === n.content
                    ? null
                    : (0, aU.aW)(n.content) || (0, cH.m)(n.content)
                      ? (0, cN.z2)(uz.U, n, di).content
                      : s;
            return null == l
                ? e
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsxs)("span", {
                              className: c3.GV,
                              children: [
                                  (0, a.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: c3.Rj,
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
            [lZ.A],
            () => ({
                isReplyAuthorBlocked: lZ.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lZ.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, sj.X4)(n),
        m = (0, sj.X4)(t),
        h = da(n);
    return (0, a.jsx)(cP.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: c9,
        referencedMessage: { state: c$.a.LOADED, message: n },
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
function du(e) {
    let { message: t, author: n } = e,
        l = da(t);
    return (0, a.jsx)(cM.Ay, {
        message: t,
        channel: c9,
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
function dc(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, ew.vm)(l),
        c = i.useMemo(() => (0, sj.FT)(o, null), [o]),
        d = i.useMemo(() => cW(t), [t]),
        f = d?.body ?? t,
        m = (0, u9.Qu)(f),
        h = i.useMemo(() => {
            if (null == o) return null;
            let e = (0, i1.Ay)({ channelId: c9.id, content: f, author: o });
            return (0, i0.rh)({ ...e, timestamp: dn(n, e.timestamp), state: l0.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, a.jsx)(
              dd,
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
function dd(e) {
    let { message: t, author: n, content: l, selected: r, accessories: i, groupStart: s = !0, onQueuedAction: u } = e,
        o = dr(t, l);
    return (0, a.jsx)(cE.A, {
        className: c3.yE,
        author: n,
        childrenHeader: s ? (0, a.jsx)(du, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, a.jsxs)("div", {
                      className: c3.zq,
                      children: [
                          (0, a.jsxs)("span", {
                              className: c3.GV,
                              children: [
                                  (0, a.jsx)(x.ExperimentalDirectSelectIcon, {
                                      className: c3.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, a.jsx)("span", { className: c3.WO, children: o }),
                      ],
                  }),
        childrenAccessories: dt(i, "" !== l),
        childrenButtons: (0, a.jsx)(c7, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function df(e) {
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
        { text: f, revealing: m } = cQ(t, { streaming: (0, c.bG)([cF.A], () => o && cF.A.isFocused(), [o]) }),
        h = i.useMemo(() => (0, sj.FT)(null, null), []),
        p = i.useMemo(() => ({ ...h, nick: "Conjuring", colorString: "var(--text-brand)" }), [h]),
        g = r?.userId,
        x = (0, ew.vm)(g),
        v = i.useMemo(() => (null == r ? null : cW(r.content)), [r]),
        b = i.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, i1.Ay)({ channelId: c9.id, content: v?.body ?? r.content, author: x });
            return (0, i0.rh)({ ...e, id: r.id, timestamp: dn(r.createdAt, e.timestamp), state: l0.cmJ.SENT });
        }, [r, v, x]),
        j = i.useMemo(() => (null == r ? void 0 : { channel_id: c9.id, message_id: r.id }), [r]),
        [y] = i.useState(() => (0, i1.Ay)({ channelId: c9.id, content: "", author: de })),
        w = i.useMemo(
            () =>
                (0, i0.rh)({
                    ...y,
                    timestamp: dn(n, y.timestamp),
                    state: l0.cmJ.SENT,
                    ...(null != j ? { type: l0.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = i.useMemo(() => w.set("content", f), [w, f]),
        A = i.useMemo(
            () => (0, cD.A)({ message: w, channel: c9, author: p, guildId: void 0, isGroupStart: u }),
            [w, p, u],
        ),
        C = dr(k, f, c3.OS);
    return (0, a.jsxs)("div", {
        className: c3.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, a.jsx)(cE.A, {
                className: c3.yE,
                author: p,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, a.jsx)(ds, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: dt(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, a.jsx)("img", { className: c3.st, src: c6, alt: "" }) : null,
        ],
    });
}
var dm = n(981879);
function dh(e) {
    let { messageId: t, reaction: n } = e,
        l = i.useMemo(
            () =>
                (0, i0.rh)(
                    { ...(0, i1.Ay)({ channelId: c9.id, content: "" }), id: `conjure:${t}`, state: l0.cmJ.SENT },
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
                (cC.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: c9.id,
                    messageId: l.id,
                    users: [de],
                    emoji: e,
                    reactionType: cI.v6.NORMAL,
                }),
                    cC.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: c9.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cI.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cC.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cC.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, a.jsx)("div", {
            className: dm.H,
            children: (0, a.jsx)(cS.A, {
                message: l,
                channel: c9,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var dp = n(442433);
n(775443);
var dg = n(990779),
    dx = n(155899);
function dv(e) {
    let { onSelect: t, onClose: n = dp.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, a.jsx)(tc.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onSelect: t,
        children: (0, a.jsxs)(td.rX, {
            children: [
                null != l
                    ? (0, a.jsx)(td.Dr, {
                          id: "restore-version",
                          label: ed.intl.string(ec.default.H8Jfhu),
                          icon: ni.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, a.jsx)(td.Dr, { id: "view-trace", label: "View Trace", icon: c1.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function db(e) {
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
        b = null != v && null != p ? () => dj(v, p) : void 0,
        j =
            ((t =
                (0, eT.BQ)() && "assistant" === x.role && (0, nW.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [dg.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : dg.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eP = { projectId: e, traceId: t }), [...eM])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, a.jsx)(oz, {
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
                          void (0, dp.jA)(t, (e) => (0, a.jsx)(dv, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, a.jsx)(df, {
            groupStart: n.groupStart,
            buttons: (0, a.jsx)(c8, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != i ? () => i(w) : void 0,
            accessories: (0, a.jsx)(uH, {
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
                              dj(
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
function dj(e, t) {
    (0, dx.F)({ onConfirm: () => t(e) });
}
var dy = n(288539),
    dw = n(677683),
    dk = n(677690),
    dA = n(159711);
function dC(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, c.bG)([dw.A], () => dw.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lY.A, k.default, lZ.A],
                () => {
                    let e = t?.status === "pinned" ? lY.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lX.m1)(e, k.default, lZ.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ed.intl.string(ec.default.UGAfl9);
    return null != r
        ? (0, a.jsx)(lA, {
              title: s,
              children: (0, a.jsx)(b.E, {
                  className: dA.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ed.intl.formatToPlainString(ec.default.gKe6Lw, { channelName: i ?? "" })
                          : ed.intl.string(ec.default["+kpQ3v"]),
              }),
          })
        : (0, a.jsx)(lA, { title: s, children: (0, a.jsx)(dI, { projectId: l }) });
}
function dI(e) {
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
            let n = (0, c.bG)([e4.Ay], () => e4.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [rC.A, cx.A],
                        () =>
                            null == t
                                ? []
                                : rC.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === l0.rbe.GUILD_VOICE && cx.A.can(l0.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, dk.pk)(f.id, m);
                    (u(!1), t ? (0, dk.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                p = i.useCallback(() => (0, dk.tg)(e, { status: "skipped" }), [e]);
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
        m = (0, rb.A)(n, "voice"),
        h = i.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, a.jsx)("div", {
        className: dA.r,
        children: (0, a.jsxs)(ra.B, {
            gap: 12,
            children: [
                (0, a.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ed.intl.string(ec.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, a.jsx)(lz.Z, {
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
                    className: dA.o,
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
function dS(e, t, n) {
    return (0, a.jsx)(dy.A, { userId: e, content: `@${t}` }, n);
}
function dN(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            i.useEffect(() => {
                (0, ew.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([k.default], () => (null == l ? null : k.default.getUser(l)), [l]),
                a = (0, ey.tx)(r),
                s = cj(e),
                u =
                    (0, c.bG)([rS.A], () => (null == t.guild_id ? null : rS.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ed.intl.string(ec.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([rS.A], () => (null == o ? null : rS.A.getGuild(o)?.name), [o]),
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
        })(t, l, dS),
        s = oJ(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, a.jsx)(dC, { projectId: t });
    let u = (0, a.jsx)(b.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, a.jsxs)(ra.B, {
              gap: 8,
              children: [u, (0, a.jsx)(uB, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let dE = i.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: i, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    l$.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, aU.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(dc, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              null != t ? (0, a.jsx)(n6, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, a.jsx)(u3, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, a.jsx)(dh, { messageId: u.id, reaction: u.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: aB(l, u, i),
                        }),
                    });
                }
                case "prose":
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(df, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, a.jsx)(n6, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uW, {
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
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(df, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, a.jsx)(ck, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, a.jsx)(df, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, a.jsx)(dN, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uW, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, a.jsx)(oz, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, a.jsx)(uW, {
                            projectId: l,
                            steps: d_,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, a.jsx)(db, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, ch.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, ch.A)(e.row, t.row, ["message"]) &&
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
                (0, ch.A)(e.replyTo, t.replyTo) &&
                (0, ch.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    d_ = [],
    dM = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    dP = new WeakMap();
function dR(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function dT(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let dL = ["wheel", "touchstart", "pointerdown", "keydown"];
function dD(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let d$ = i.memo(function (e) {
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
        C = i.useRef(null),
        [I, S] = i.useState(null),
        N = i.useCallback((e) => {
            ((C.current = e), S(e));
        }, []),
        [E, _] = i.useState(null),
        M = i.useRef(0);
    i.useEffect(() => () => window.clearTimeout(M.current), []);
    let P = i.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        R = (0, c.bG)([tO.A], () => tO.A.getPublishStatus(t)),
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
                                        let t = (0, nK.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        a = null != r.clarification && r.clarification.id === t,
                        i = dP.get(r);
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
                                (0, nW.ST)(e) ||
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
                        let a = !(0, nW.BL)(e),
                            i = aV({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = i.lastStreamedMessage?.key,
                            u = (0, nK.C6)(e.steps, { turnActive: a }),
                            { lastWork: o, open: c } = (0, nK.CT)(u, { turnActive: a }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && dM.test(n.prose.content)) f = !0;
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
                                        turnActive: nH(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = dM.test(e.content ?? "");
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
                    (dP.set(r, { superseded: e, liveCard: a, planned: s }), n.push(...s));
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
                        if (null != l) return s9(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = ut.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), ut.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        D = i.useMemo(() => L.map((e) => e.key), [L]),
        [$, q] = i.useState(null),
        O = (function (e, t, n) {
            if (null == t) return dR(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dT(e, t.endKey, t.end - 1) + 1,
                a = dT(e, t.startKey, t.start);
            return (l && n && r - a > 120 && (a = r - 60), dR(e, a, r));
        })(D, $, x),
        F = i.useRef(O),
        U = i.useRef(D),
        G = i.useRef(L),
        B = i.useRef(null),
        z = i.useRef(null),
        K = i.useRef(new Set()),
        W = i.useRef(null),
        H = i.useRef(!1),
        V = i.useCallback(() => {
            let e = p.current?.getScrollerNode(),
                t = H.current ? dD(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [p]);
    i.useLayoutEffect(() => {
        let e = p.current?.getScrollerNode();
        if (null == e || null == I) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of dL) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dL) e.removeEventListener(n, t);
        };
    }, [p, I]);
    let X = i.useCallback(() => {
            let e = p.current?.getScrollerNode(),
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
        }, [p]),
        Y = i.useCallback(() => {
            let e = p.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: a } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), dR(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!a && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), dR(e, n, l));
                }
                let i = Math.max(t.start - 30, t.end - 120);
                return i < t.start ? dR(e, i, t.end) : null;
            })(U.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: g.current,
            });
            "older" === n ? (0, e_.P6)(t) : null != n && q(n);
        }, [p, g, t]);
    i.useImperativeHandle(
        w,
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
                if (!U.current.includes(n.key)) return !1;
                (v(), (B.current = n));
                let l = F.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = p.current?.getScrollerNode(),
                        t = C.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else q(t);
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
                let r = C.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (v(), q(F.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), P(e));
                    return;
                }
                let a = G.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === a) {
                    (0, e_.P6)(t) && (Z.current = e);
                    return;
                }
                (v(),
                    (z.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    q(((n = U.current), dR(n, (l = Math.max(0, a - 30)), l + 60))));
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
        if (null == I) return;
        let e = I.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), g.current)) return void J();
                    (V(), X());
                }
            });
        return (t.observe(I), () => t.disconnect());
    }, [I, V, X, J, g]);
    let ee = null == O.endKey;
    (i.useLayoutEffect(() => A?.(ee), [ee, A]),
        i.useLayoutEffect(() => {
            ((F.current = O), (U.current = D), (G.current = L));
        }),
        i.useLayoutEffect(() => {
            let e = p.current?.getScrollerNode(),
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
                if (r && g.current && null != dD(l)) (v(), q(F.current), (H.current = !0), V());
                else if (i || s) ((H.current = !1), j?.(), q(null), J());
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
            K.current = new Set(D);
        }, [t, n, L, D, O.start, O.end, T, p, J, g, v, j, V, X, Y]));
    let et = i.useMemo(() => ai(n), [n]),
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
        ei =
            (ea?.role !== "assistant" || null == ea.awaitingUser || null == ea.secretRequest
                ? null
                : (0, nW.BL)(ea)
                  ? ea.awaitingUser
                  : null) ?? void 0,
        es = (0, c.bG)([ax.A], () => ax.A.getSettings(t)?.secrets, [t]),
        eu = (0, oF.WT)(t),
        eo = i.useMemo(() => (0, ag.Mv)(n, es), [n, es]);
    if (!(0, nW.i_)(n)) {
        if ("loading" === l)
            return (0, a.jsx)("ol", {
                className: u()(n8.x7, n8.jH),
                "aria-busy": !0,
                children: (0, a.jsx)("li", { className: n8.Ub, children: (0, a.jsx)(ly.y, {}) }),
            });
        let e = "unavailable" === l ? ec.default.Td4Sf4 : ec.default.V1QiNz;
        return (0, a.jsx)("ol", {
            className: n8.x7,
            children: (0, a.jsx)(oz, { role: "assistant", children: (0, a.jsx)(df, { content: ed.intl.string(e) }) }),
        });
    }
    return (0, a.jsx)(oB.Provider, {
        value: K,
        children: (0, a.jsxs)("ol", {
            ref: N,
            className: n8.x7,
            children: [
                L.slice(O.start, O.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, a.jsx)(
                            dE,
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
                        dE,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ei : void 0,
                            secretRequestStatus: eo.get(n.render_id),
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
                    ? eu.map((e) =>
                          (0, a.jsx)(
                              oz,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, a.jsx)(df, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, a.jsx)(oG, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ei && ee
                    ? (0, a.jsx)(oz, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, a.jsx)(df, {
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
                ee ? (0, a.jsx)(cm, { projectId: t, messages: n, draftHasText: !0 === o, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dq = n(731084),
    dO = n(336288),
    dF = n(187447);
function dU(e) {
    let { activity: t, id: n } = e,
        l = (0, nz.j)(),
        { text: r, revealing: s } = cQ(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: dF.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, a.jsx)(nF.Ch, {
                ref: o,
                onScroll: f,
                className: dF.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, a.jsx)("div", {
                    className: u()(uK.PT, dF.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: se.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dG = n(53659);
function dB(e) {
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
            onSpokenChange: p,
        } = e,
        g = i.useRef(null),
        x = i.useId(),
        [v, j] = i.useState(null),
        y = (0, dq.xu)({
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
        w = ed.intl.string(y),
        k = y === dq.kx["0"],
        [A, C] = i.useState(h ?? w),
        I = (0, nz.j)();
    (l || (0, dq.E4)(w, A) || (!I && !k)) && A !== w && C(w);
    let S = i.useRef(w);
    (i.useEffect(() => {
        S.current = w;
    }, [w]),
        i.useEffect(() => {
            p?.(A);
        }, [A, p]));
    let N = i.useRef(null),
        E = i.useRef(A);
    i.useEffect(() => {
        E.current = A;
    }, [A]);
    let _ = i.useRef(k),
        M = i.useRef(0);
    (i.useEffect(() => {
        ((_.current = k), !k && (0, dq.E8)(E.current) && C(S.current));
    }, [k]),
        i.useEffect(() => {
            if (!I) return;
            let e = 0,
                t = 0;
            function n() {
                _.current
                    ? ((M.current = (0, dq.E8)(E.current) ? M.current + 1 : 0), C((0, dq.Ov)(M.current)))
                    : S.current !== E.current
                      ? C(S.current)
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
        }, [I]));
    let P = null != t && "" !== t.text,
        R = t?.session ?? null,
        T = P && null != R && v === R,
        L = i.useCallback(() => {
            P && null != R && j((e) => (e === R ? null : R));
        }, [P, R]),
        D = i.useCallback(() => j(null), []);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: T,
        onRequestClose: D,
        renderPopout: () => (0, a.jsx)(dU, { id: x, activity: t }),
        children: () =>
            (0, a.jsxs)(ex.D, {
                innerRef: g,
                className: u()(dG.hF, P && dG.Xd),
                "aria-label": ed.intl.string(
                    r
                        ? ec.default.qqlUiW
                        : y === ec.default.j8tmjK
                          ? ec.default.j8tmjK
                          : k
                            ? dq.kx["0"]
                            : ec.default["Uuj/gh"],
                ),
                "aria-expanded": T,
                "aria-describedby": T ? x : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": ed.intl.string(y),
                onClick: L,
                children: [
                    (0, a.jsx)("span", {
                        className: dG.bl,
                        children: (0, a.jsx)(dO.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, a.jsx)("span", {
                        className: dG.xu,
                        "aria-hidden": !!c || !!k || void 0,
                        children: I
                            ? (0, a.jsx)(uV.o, {
                                  ref: N,
                                  text: A,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dG.yE,
                              })
                            : (0, a.jsx)(b.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dG.yE,
                                  children: A,
                              }),
                    }),
                ],
            }),
    });
}
let dz = { second: 1e3, minute: 6e4 };
function dK(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = i.useState(() => Date.now());
    return (
        i.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dz[t];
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
var dW = n(719374);
function dH(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dK(t);
    return (0, a.jsx)(b.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dW.$,
        "data-conjure-turn-timer": !0,
        children: (0, nY.C7)(l),
    });
}
function dV(e) {
    let { startedAt: t } = e,
        n = dK(t, "minute");
    return (0, a.jsx)(lw.A, { role: "timer", children: (0, nY.Us)(n) });
}
var dX = n(885574),
    dY = n(242779),
    dZ = n(436804);
function dQ(e) {
    return e.toLocaleString();
}
function dJ(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, a.jsxs)("div", {
        className: dZ.Q$,
        children: [
            (0, a.jsxs)("div", {
                className: dZ.mf,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, a.jsxs)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dQ((0, dY.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, a.jsxs)(b.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dQ(n.input_tokens),
                    " in \xb7 ",
                    dQ(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dQ(n.cache_creation_input_tokens)} cache write \xb7 ${dQ(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function d0(e) {
    let { project: t } = e,
        n = (0, dY.wU)(t.compaction),
        l = (0, dY.wU)(t.classifier),
        r = (0, dY.wU)(t.image),
        i = (0, dY.wV)(t.orchestrator, t.codegen),
        s = (0, dY.wV)(i, n);
    return (0, a.jsxs)("div", {
        className: dZ.si,
        role: "dialog",
        "aria-label": ed.intl.string(ec.default.p5EGzq),
        children: [
            (0, a.jsx)("div", {
                className: dZ.Q$,
                children: (0, a.jsxs)("div", {
                    className: dZ.mf,
                    children: [
                        (0, a.jsx)(b.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: ed.intl.formatToPlainString(ec.default.gMuw5d, {
                                mp: dQ((0, dY.a7)(t.cost_usd)),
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
            (0, a.jsx)(dJ, { label: ed.intl.string(ec.default["9Sj3SX"]), usage: i }),
            (0, a.jsx)(dJ, { label: ed.intl.string(ec.default.ANCEo3), usage: n }),
            (0, a.jsx)(dJ, { label: ed.intl.string(ec.default.ugL6D4), usage: l, cached: !1 }),
            (0, a.jsx)(dJ, { label: ed.intl.string(ec.default.DHr5On), usage: r, cached: !1 }),
            (0, a.jsxs)("div", {
                className: dZ.mf,
                children: [
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ed.intl.string(ec.default["8OUg09"]),
                    }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dY.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dY.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function d1(e) {
    let { project: t } = e,
        n = i.useRef(null);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(d0, { project: t }),
        children: (e) =>
            (0, a.jsx)(ex.D, {
                innerRef: n,
                className: dZ.Y$,
                "aria-label": ed.intl.string(ec.default.Z96gxQ),
                ...e,
                children: (0, a.jsx)(dX.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var d2 = n(990250);
function d3(e) {
    let { projectId: t, queued: n } = e,
        l = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
        r = (0, c.bG)([av.A], () => !av.A.isSaving(t), [t]),
        i = ed.intl.string(ec.default.hzgPbZ);
    return (0, a.jsxs)("div", {
        className: d2.nd,
        role: "dialog",
        "aria-label": i,
        "data-testid": "conjure-queued-card",
        children: [
            (0, a.jsxs)("div", {
                className: d2.wx,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-md/semibold", color: "text-default", children: i }),
                    (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: n.length }),
                ],
            }),
            (0, a.jsx)(nF.Ch, {
                className: d2.XG,
                children: (0, a.jsx)("ul", {
                    className: d2.p_,
                    children: n.map((e) =>
                        (0, a.jsx)(d5, { content: e.content, steerable: r, onAction: aB(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function d5(e) {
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
                  className: d2.o1,
                  children: [
                      n
                          ? (0, a.jsx)(rl.Q, {
                                variant: "primary",
                                textVariant: "body-xs/medium",
                                text: ed.intl.string(ec.default.CXtLD2),
                                "aria-describedby": r,
                                onClick: () => l("steer"),
                            })
                          : null,
                      (0, a.jsx)(rl.Q, {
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
              className: d2.AS,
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
              className: d2.AS,
              children: [
                  (0, a.jsx)(b.E, {
                      id: r,
                      ref: s,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: u ? void 0 : 3,
                      className: d2.Qs,
                      children: t,
                  }),
                  c
                      ? (0, a.jsx)(rl.Q, {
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
var d4 = n(181585);
function d7(e) {
    let { projectId: t, queued: n, className: l } = e,
        r = i.useRef(null),
        s = (function (e) {
            let t = e[e.length - 1];
            if (null != t) return "" !== t.content ? t.content : ed.intl.string(ec.default["07XimM"]);
        })(n);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: r,
        position: "top",
        align: "right",
        renderPopout: () => (0, a.jsx)(d3, { projectId: t, queued: n }),
        children: (e) =>
            (0, a.jsxs)(ex.D, {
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
                              className: d4.V,
                              children: s,
                          }),
                ],
            }),
    });
}
var d8 = n(997421);
function d6(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: s,
            recalling: o = !1,
            thinkingActivity: d,
            compacting: f,
            saving: m,
            projectUsage: h,
            connState: p,
            queued: g,
        } = e,
        x = (0, eL.Zv)(t),
        v = (0, c.bG)([tO.A], () => tO.A.getPublishStatus(t)?.publishing === !0, [t]),
        j = (0, c.bG)([tO.A], () => (0, tV.fc)(tO.A.getPublishStatus(t), tO.A.getPublishAdds(t)), [t]),
        [y, w] = i.useState(null),
        k = i.useCallback(
            (e) =>
                w(
                    (0, dq.E8)(e) || e === ed.intl.string(ec.default.mKK6wB) || e === ed.intl.string(ec.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        A = null == h ? null : (0, dq.uc)(h),
        C = null != s,
        I = s ?? (n ? l : void 0),
        S = n || r || C || !0 === m;
    return (0, a.jsxs)("div", {
        className: d8.jf,
        children: [
            (0, a.jsxs)("div", {
                className: d8.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || o || x || v
                        ? (0, a.jsx)(dB, {
                              activity: d,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: C,
                              recalling: o,
                              controlling: x,
                              publishPending: v && S,
                              publishing: v,
                              publishAdds: j,
                              spoken: y,
                              onSpokenChange: k,
                          })
                        : null,
                    null != I ? (0, a.jsx)(dH, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, a.jsx)(dV, { startedAt: I }) : null,
            0 === g.length ? null : (0, a.jsx)(d7, { projectId: t, queued: g, className: u()(d8.BP, d8.A1) }),
            null == h || null == A
                ? null
                : (0, a.jsxs)("span", {
                      className: d8.BP,
                      children: [
                          (0, a.jsx)(b.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": A.aria,
                              children: A.text,
                          }),
                          (0, a.jsx)(d1, { project: h }),
                      ],
                  }),
            "open" === p
                ? null
                : (0, a.jsx)(b.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ed.intl.formatToPlainString(ec.default["tCo+ZM"], { status: (0, dq.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: d8.XF,
                      children: (0, dq.Db)(p),
                  }),
        ],
    });
}
var d9 = n(698638),
    fe = n(608711);
function ft(e) {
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
        p = (0, c.bG)([av.A], () => av.A.getMessages(s), [s]),
        g = (0, c.bG)([e_.Ay], () => e_.Ay.getConnState(s), [s]),
        x = (0, c.bG)([av.A], () => av.A.getProjectUsage(s), [s]),
        v = (0, c.bG)([av.A], () => av.A.getThinkingActivity(s), [s]),
        b = (0, c.bG)([av.A], () => av.A.isCompacting(s), [s]),
        j = (0, c.bG)([av.A], () => av.A.isSaving(s), [s]),
        y = (0, c.bG)([r5.A], () => r5.A.getModelSettings(s), [s]),
        w = i.useRef(null),
        k = i.useRef(null),
        A = i.useRef(null),
        C = i.useRef(null),
        {
            stickToBottomRef: I,
            pinned: S,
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
                    for (let e of dL) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dL) t.removeEventListener(e, f);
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
        $ = i.useCallback(() => {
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
            (P(), T.current ? e() : A.current?.showLatest(e));
        }, [P, T]),
        O = i.useCallback(() => {
            (D(), A.current?.handleScroll());
            let e = C.current;
            null != e && (e.position = I.current ? null : (A.current?.snapshot() ?? null));
        }, [D, I]),
        F = i.useContext(ez.A) === s;
    i.useLayoutEffect(() => {
        if (!F) return;
        let e = { position: eW.A.getProjectView(s).chatScroll };
        return ((C.current = e), () => (0, eK.g7)(s, { chatScroll: e.position }));
    }, [F, s]);
    let U = i.useRef(!F);
    (i.useLayoutEffect(() => {
        if (U.current || !(0, nW.i_)(p)) return;
        U.current = !0;
        let e = eW.A.getProjectView(s).chatScroll;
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
                    r && (I.current ? M() : A.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [M, I]),
        i.useEffect(() => {
            (0, e_.ensureConnection)(s);
        }, [s]),
        (0, az.E1)(s, (0, nz.j)()));
    let G = (function (e) {
            let t = (0, e8.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([rS.A], () => (null == n ? null : (rS.A.getGuild(n)?.name ?? null))),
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
        B = (function (e) {
            let t = (0, c.bG)([aq.A], () => aq.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : aO.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = a$.A.getSubmitRequestURL();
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
        z =
            ((t = (0, c.bG)([ah.A], () => ah.A.getFailure(s))),
            (n = i.useCallback(() => (0, ap.CM)(s), [s])),
            null == t
                ? null
                : {
                      message: ed.intl.format(ec.default.Up6Ssw, { reason: t }),
                      retry: { text: ed.intl.string(ec.default["ywA+ET"]), onClick: n },
                  }),
        K = (0, c.bG)([ah.A], () => ah.A.getSetupStartedAt(s), [s]),
        W = i.useCallback(
            (e, t) => {
                ($(), (0, e_.dv)(s, e, t));
            },
            [$, s],
        ),
        H = i.useCallback(
            (e, t, n) => {
                (null != n && $(), (n ?? W)(e, t));
            },
            [$, W],
        ),
        V = i.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lD)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, e_.re)(e, l.nonce),
                        (function (e) {
                            let t = lD.get(e);
                            (lD.delete(e), lq(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(s) ||
                av.A.isThinking(s)) &&
                (0, e_.fu)(s);
        }, [s]),
        X = i.useCallback(
            (e) => {
                ($(), (0, lF.RQ)(s, e.implementation_prompt));
            },
            [$, s],
        ),
        Y = i.useCallback(
            (e) => {
                ($(), (0, lF.RQ)(s, e));
            },
            [$, s],
        ),
        [Z, Q] = (function (e) {
            let [t, n] = i.useState(() => aW(e)),
                [l, r] = i.useState(e),
                a = l !== e,
                s = a ? aW(e) : t;
            return (a && (r(e), n(s)), [s, n]);
        })(s),
        J = i.useCallback(() => W(ed.intl.string(ec.default["t5CN3+"])), [W]),
        ee = i.useCallback(
            (e, t, n) => {
                ($(), (0, lF.RQ)(s, e, { clarificationAnswers: t, attachments: n }));
            },
            [$, s],
        ),
        et = i.useCallback((e) => (0, r4.X)(s, e), [s]),
        en = i.useCallback((e) => (0, t5.vX)(s, e), [s]),
        el = i.useCallback((e) => (0, t8.gn)(s, "chat", Array.from(e), en), [s, en]),
        er = u?.status === "restoring",
        ea = "open" === g && !er,
        ei = p[p.length - 1],
        es = ei?.render_id ?? null,
        eu = null != ei && "assistant" === ei.role && null != ei.proposal,
        eo = ei?.role === "assistant" ? (ei.proposal ?? null) : null,
        ef = null != eo ? ei.id : null,
        em = i.useMemo(() => ai(p), [p]),
        eh = i.useRef(!1),
        ep = i.useRef(null),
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
            ep.current = null;
        }, [s]),
        i.useEffect(() => {
            (ea && null != em) || (ep.current = null);
        }, [ea, em]));
    let ev = i.useRef({
        canSend: ea,
        pendingProposalMessageId: ef,
        pendingPlanId: em,
        lastMessageKey: es,
        projectId: s,
    });
    i.useLayoutEffect(() => {
        ev.current = { canSend: ea, pendingProposalMessageId: ef, pendingPlanId: em, lastMessageKey: es, projectId: s };
    }, [ea, ef, em, es, s]);
    let eb = i.useCallback(async () => {
            let e = em ?? ef,
                t = null != e && ep.current?.key === e && ep.current.lastMessageKey === es;
            if (!eh.current && ea && !t) {
                eh.current = !0;
                try {
                    if (($(), null != eo && !(await aa(s, eo)))) return;
                    let e = ev.current;
                    if (!ex.current || !e.canSend || e.projectId !== s || e.pendingProposalMessageId !== ef) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && ep.current?.key === t && ep.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (ep.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, lF.RQ)(s, ed.intl.string(ec.default.Zc7gML)));
                } finally {
                    eh.current = !1;
                }
            }
        }, [ea, $, s, eo, ef, em, es]),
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
                })(p),
            [p],
        ),
        ek = null != ew && ew.id !== ej ? ew : null,
        eA = i.useCallback(() => {
            null != ek && ey(ek.id);
        }, [ek]),
        [eC, eI] = i.useState(null),
        eS = (function (e) {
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
        eN = ei?.appBuildRequest != null && (0, nW.BL)(ei) && ei.appBuildRequest.id !== eC ? ei.appBuildRequest : null,
        eE = eS.request ?? (null == ek ? eN : null),
        eM = null == eS.request ? ek : null,
        eP = null != eE && eE === eS.request,
        { close: eR, sent: eT } = eS,
        eL = eS.request?.id,
        eD = i.useCallback(() => {
            eP ? eR() : null != eE && eI(eE.id);
        }, [eE, eP, eR]),
        e$ = i.useCallback(
            (e) => {
                (null != eL && eT(eL),
                    (0, d.P0)({
                        text: ed.intl.formatToPlainString(ec.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eL, eT],
        ),
        eq = (function (e, t) {
            let n = (0, c.bG)([ax.A], () => ax.A.getSettings(e), [e]),
                l = aI(),
                r = i.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aR;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let a = (function (e, t, n, l) {
                                    let r = (0, nW.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, ag.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let a = aS(e);
                                    return null == a
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: a,
                                              askId: e.id,
                                              saved: aE(e.id, t, l),
                                              superseded: aN(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == a) continue;
                                let { needed: i, form: s } = aP(a, t);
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
        [eO, eF] = i.useState(null),
        eU = eM?.id ?? eE?.id,
        eG = null != ek || null != eE;
    i.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = eO?.firstElementChild;
        if (null == eO || null == e || !(0, t1.vq)(t, HTMLElement) || null == eU) return;
        function n() {
            I.current && M();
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
    }, [eO, eU, k, M, I]);
    let eB = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([av.A], () => av.A.hasLoadedHistory(s), [s]),
            historyUnavailable: (0, c.bG)([av.A], () => av.A.isHistoryUnavailable(s), [s]),
            connState: g,
        }),
        eH = !(0, nW.i_)(p),
        eV = "loading" === eB && eH,
        eX = i.useMemo(() => {
            for (let e = p.length - 1; e >= 0; e--) {
                let t = p[e];
                if ("assistant" === t.role && !(0, nW.BL)(t)) return t;
            }
        }, [p]),
        eY = null != eX,
        eZ = (0, as.XY)(s, h, eY, Z),
        eQ =
            ((l = (0, c.bG)([av.A], () => av.A.getMessages(s), [s])),
            (r = (0, c.bG)([av.A], () => av.A.getQueuedMessages(s), [s])),
            i.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(l, r),
                [l, r],
            )),
        eJ = null != eX ? (0, aF.S)(eX) : void 0,
        e0 = eu && ea ? eb : void 0,
        e1 = i.useCallback(() => {
            let e = ev.current;
            ex.current &&
                e.canSend &&
                e.projectId === s &&
                null != e.pendingPlanId &&
                (ep.current?.key !== e.pendingPlanId || ep.current.lastMessageKey !== e.lastMessageKey) &&
                ((ep.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                $(),
                (0, lF.RQ)(s, ed.intl.string(ec.default.EMgIuY)));
        }, [$, s]),
        [e2, e3] = i.useState(null),
        [e5, e4] = i.useState(eY);
    (e5 !== eY && (e4(eY), eY || e3(null)),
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
        }, [eY, eX?.steps, R]));
    let e7 = R ? e2 : "bottom",
        e6 = i.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), (0, nK.w)(e) ?? ed.intl.string(ec.default.t8skVB)) : "";
        }, [eX]),
        e9 = i.useMemo(() => (null != eX ? ((0, nK.lt)(eX.steps) ?? eX.todos) : void 0), [eX]),
        te = eX?.provisionalTodo,
        tt = null != eX && nH(eX),
        tn = i.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), a4((0, nK.Jf)(e, !0).tasks)) : void 0;
        }, [eX]);
    return (0, a.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: fe.TE,
        children: [
            ea
                ? (0, a.jsx)(nB.A, {
                      title: ed.intl.string(ec.default.gy7byi),
                      description: ed.intl.string(ec.default["dkv/WO"]),
                      icons: d9.ir,
                      onDrop: el,
                  })
                : null,
            (0, a.jsx)(lL, {
                onJumpToActivity: q,
                line: e6,
                placement: eY && "top" === e7 ? "top" : null,
                todos: e9,
                todosLive: tt,
                provisionalTodo: te,
                agents: tn,
            }),
            (0, a.jsxs)("div", {
                className: fe.JX,
                children: [
                    (0, a.jsx)(nF.Ch, {
                        ref: k,
                        onScroll: O,
                        scrollbarGutter: eV ? "both-edges" : "stable",
                        className: N ? fe.N$ : `${fe.N$} ${fe.hB}`,
                        children: (0, a.jsx)(aU.Fu.Provider, {
                            value: s,
                            children: (0, a.jsx)(d$, {
                                projectId: s,
                                messages: p,
                                emptyState: eB,
                                liveClarificationId: eM?.id,
                                onPickIdea: ea ? X : void 0,
                                onAskForIdeas: ea ? J : void 0,
                                draftHasText: Z,
                                onApprovePlan: ea ? e1 : void 0,
                                onRestoreVersion: er || eY ? void 0 : o,
                                onCardReply: ea ? Y : void 0,
                                scrollerRef: k,
                                stickToBottomRef: I,
                                pinned: S,
                                onUnpin: E,
                                onPinToBottom: _,
                                onScrollToBottom: M,
                                handleRef: A,
                                onShowsLatestChange: L,
                            }),
                        }),
                    }),
                    (0, a.jsx)("div", {
                        className: fe.NJ,
                        children: (0, a.jsx)(d6, {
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
                              ref: eF,
                              className: fe.B5,
                              children: (0, a.jsx)(
                                  r3,
                                  { projectId: s, clarification: eM, onSubmit: ea ? ee : void 0, onDismiss: eA },
                                  eM.id,
                              ),
                          }),
                    null == eE
                        ? null
                        : (0, a.jsx)("div", {
                              ref: eF,
                              className: fe.B5,
                              children: (0, a.jsx)(
                                  lV,
                                  { projectId: s, request: eE, canSend: ea, onDismiss: eD, onSent: eP ? e$ : void 0 },
                                  eE.id,
                              ),
                          }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: fe.Jx,
                children: [
                    (0, a.jsx)(lL, {
                        onJumpToActivity: q,
                        line: e6,
                        placement: eY && "bottom" === e7 ? "bottom" : null,
                        todos: e9,
                        todosLive: tt,
                        provisionalTodo: te,
                        agents: tn,
                    }),
                    null == eZ ? null : (0, a.jsx)(am, { pending: eZ }, eZ.publishTurnId),
                    null == z
                        ? null
                        : (0, a.jsx)("div", {
                              className: fe.qB,
                              children: (0, a.jsx)(nU.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: z.message,
                                  action: z.retry,
                              }),
                          }),
                    null == G
                        ? null
                        : (0, a.jsxs)("div", {
                              className: fe.Db,
                              children: [
                                  (0, a.jsx)(nU.w, { type: "warning", role: "status", message: G.message }),
                                  (0, a.jsx)("div", {
                                      className: fe.jU,
                                      children: (0, a.jsx)(eg.m, {
                                          text: ed.intl.string(ed.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, a.jsx)(tm.K, {
                                              "aria-label": ed.intl.string(ed.t.WAI6xu),
                                              icon: nG.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: G.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == B
                        ? null
                        : (0, a.jsx)("div", {
                              className: fe.qB,
                              children: (0, a.jsx)(nU.w, {
                                  type: B.blocked ? "critical" : "warning",
                                  role: B.blocked ? "alert" : "status",
                                  message: B.message,
                              }),
                          }),
                    null == eq.ask ? null : (0, a.jsx)(aD, { projectId: s, ask: eq.ask, onDismiss: eq.dismiss }),
                    (0, a.jsx)(oL, {
                        projectId: s,
                        escapeScopeRef: m,
                        canSend: ea,
                        running: eY,
                        restoring: er,
                        onSend: H,
                        onInterrupt: ea ? V : void 0,
                        onUploadFile: en,
                        onImport: f,
                        onSendToOtherProjects: eG ? void 0 : eS.open,
                        onApprove: e0,
                        questionOpen: eG,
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
var fn = n(283973);
function fl(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [e4.Ay],
            () => {
                let e = e4.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e4.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = i.useRef(null);
    if (null == l) return null;
    let s = ed.intl.string(ec.default["08CnFY"]);
    return (0, a.jsx)(tf.Q, {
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
            return (0, a.jsx)(tQ.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: fn.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var fr = n(761508),
    fa = n(209695);
function fi(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fs(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fu(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fo(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fc(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fd(e) {
    return ed.intl.string("preview" === e ? ec.default["2yLYlG"] : ec.default.eiAi57);
}
let ff = ["all", "preview", "stable", "web"];
function fm(e) {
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
function fh(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ed.intl.formatToPlainString(ec.default["XO/bN4"], {
              p50: fi(e.memory_p50_bytes ?? 0),
              p999: fi(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fp = {
    db: () => ec.default["7l+DFG"],
    db_preview: () => ec.default.FAuffi,
    runtime: () => ec.default["Gkl+ab"],
    runtime_preview: () => ec.default.ynpJzv,
    bot: () => ec.default["5/i0cj"],
    bot_preview: () => ec.default.m2jsnw,
};
var fg = n(911608),
    fx = n(177427),
    fv = n(400154);
function fb(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: fv.Mf, children: t });
}
function fj(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)("div", {
        className: fx.KE,
        children: [
            (0, a.jsx)("div", {
                className: fx.IQ,
                children:
                    "loading" === n
                        ? (0, a.jsx)(ly.y, { type: ly.t.PULSING_ELLIPSIS })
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
                                  children: ed.intl.formatToPlainString(ec.default.INVO50, { time: fo(t) }),
                              })
                            : null,
            }),
            (0, a.jsx)(p.$, { variant: "secondary", size: "sm", text: ed.intl.string(ec.default.oKEgiu), onClick: l }),
        ],
    });
}
function fy(e) {
    let { children: t } = e;
    return (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function fw(e) {
    let { title: t, children: n } = e;
    return (0, a.jsxs)("section", {
        className: fx.uW,
        "aria-label": t,
        children: [
            (0, a.jsx)(b.E, { variant: "body-xs/semibold", color: "text-muted", className: fx.Gf, children: t }),
            n,
        ],
    });
}
function fk(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: s } = e;
    return (0, a.jsxs)("div", {
        className: fx.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fx.x7,
                children: [
                    (0, a.jsxs)("span", {
                        className: fx.kS,
                        children: [i, (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, a.jsxs)("span", {
                        className: fx.kS,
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
function fA(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = i >= 0.9;
    return (0, a.jsxs)("div", {
        className: fx.N8,
        children: [
            (0, a.jsxs)("div", {
                className: fx.x7,
                children: [
                    (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, a.jsx)(fg.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fx.dh : void 0,
            }),
        ],
    });
}
function fC(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, a.jsx)(fk, {
            label: ed.intl.string(ec.default.SXP7pD),
            value: ed.intl.string(ec.default.E5hKVi),
            hint: fm(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, a.jsx)(fk, {
            label: ed.intl.string(ec.default.SXP7pD),
            value: "\u2014",
            hint: ed.intl.string(ec.default.AGvoMJ),
        });
    let l = fh(n);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fk, { label: ed.intl.string(ec.default["H/X+FI"]), value: fs(n.cpu_ms) }),
            null != l ? (0, a.jsx)(fk, { label: ed.intl.string(ec.default.lmFmMO), value: l }) : null,
        ],
    });
}
function fI(e) {
    let { analytics: t } = e,
        n = ed.intl.string(ec.default.LoZwWn);
    if ("ok" !== t.status) return (0, a.jsx)(fw, { title: n, children: (0, a.jsx)(fy, { children: fm(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fp[t] : null) ? ed.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, a.jsx)(fw, {
        title: n,
        children:
            0 === l.length
                ? (0, a.jsx)(fy, { children: ed.intl.string(ec.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, a.jsx)(
                          fk,
                          {
                              label: n,
                              value: ed.intl.formatToPlainString(ec.default["w/2voO"], { cpu: fs(t.cpu_ms) }),
                              hint: fh(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function fS(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, a.jsx)(i.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, a.jsx)(i.Fragment, { children: r("stable", l) }, "stable")),
        (0, a.jsx)(fw, {
            title: t,
            children: s.length > 0 ? s : (0, a.jsx)(fy, { children: ed.intl.string(ec.default.umcjif) }),
        })
    );
}
function fN(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(fk, {
                      label: ed.intl.formatToPlainString(ec.default["01ZMS4"], { env: fd(n) }),
                      value: ((t = l.connected), ed.intl.string(t ? ec.default.Wv025I : ec.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, a.jsx)(fk, {
                      label: ed.intl.string(ec.default["z1dh+F"]),
                      value: fu(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fo(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, a.jsx)(fk, { label: ed.intl.string(ec.default.Iz5GnJ), value: fu(l.guild_count) }),
                  (0, a.jsx)(fk, {
                      label: ed.intl.string(ec.default["7UqtNv"]),
                      value: fu(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ed.intl.formatToPlainString(ec.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fo(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default["x3+JXJ"]),
                            value: fu(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, a.jsx)(fk, { label: fd(n), value: ed.intl.string(ec.default.lTHQss) });
}
function fE(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, a.jsx)(fk, {
        label: fd(t),
        value: ed.intl.formatToPlainString(ec.default["Xq+wHT"], {
            requests: fu(n.requests),
            failures: fu(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ed.intl.formatToPlainString(ec.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fo(n.last_failure.at),
                  })
                : ed.intl.formatToPlainString(ec.default["7KlGT6"], { time: fo(n.since) }),
    });
}
function f_(e) {
    let { env: t, runtime: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(fk, {
                label: ed.intl.formatToPlainString(ec.default["92gVTm"], { env: fd(t) }),
                value: fu(n.connections),
            }),
            n.schedules.map((e) =>
                (0, a.jsx)(
                    fk,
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
                                  ? ed.intl.formatToPlainString(ec.default.wxAWNv, { time: fo(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function fM(e) {
    let { env: t, metrics: n } = e;
    return (0, a.jsx)(fk, {
        label: fd(t),
        value: ed.intl.formatToPlainString(ec.default.suAOj9, { calls: fu(n.calls), errors: fu(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fP(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, a.jsx)(fw, {
            title: t,
            children: (0, a.jsx)(fy, { children: ed.intl.string(ec.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, a.jsxs)(fw, {
        title: t,
        children: [
            (0, a.jsx)(fk, {
                label: ed.intl.string(ec.default.xtD4Zp),
                value: fu(n.requests),
                hint: ed.intl.formatToPlainString(ec.default["7KlGT6"], { time: fo(n.since) }),
            }),
            (0, a.jsx)(fk, { label: ed.intl.string(ec.default.gfRhR3), value: fu(n.errors), critical: n.errors > 0 }),
            r
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fA, {
                              label: ed.intl.string(ec.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fs,
                          }),
                          (0, a.jsx)(fk, {
                              label: ed.intl.string(ec.default.mSKImM),
                              value: fs(n.cpu_ms_total / n.requests),
                              hint: ed.intl.formatToPlainString(ec.default.JqMU05, {
                                  total: fs(n.cpu_ms_total),
                                  wall: fs(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, a.jsx)(fk, {
                      label: ed.intl.string(ec.default.LEJ5r3),
                      value: ed.intl.string(ec.default["2Ekb2b"]),
                      hint: ed.intl.string(ec.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, a.jsx)(fk, { label: ed.intl.string(ec.default.xvmL1D), value: fs(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, a.jsx)(fk, {
                      label: ed.intl.string(ec.default["4sQYwH"]),
                      value: fu(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, a.jsx)(fk, {
                label: ed.intl.string(ec.default.bQenOy),
                value: fu(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ed.intl.formatToPlainString(ec.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, a.jsx)(fk, { label: ed.intl.string(ec.default.xgpn4Y), value: fc(n.build) }) : null,
        ],
    });
}
function fR(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ed.intl.string(ec.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: fd("preview"), metrics: l },
                  { key: "stable", label: fd("stable"), metrics: n },
              ];
    return (0, a.jsx)(fw, {
        title: ed.intl.string(ec.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, a.jsx)(fk, { label: n, value: "\u2014" }, t)
                : (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)(fk, {
                                  label: ed.intl.formatToPlainString(ec.default.u7kJJ4, { env: n }),
                                  value: fi(l.r2_bytes),
                                  hint: ed.intl.formatToPlainString(
                                      l.r2_truncated ? ec.default.lH0oQw : ec.default.m9h02S,
                                      { count: fu(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, a.jsx)(fA, {
                                        label: ed.intl.formatToPlainString(ec.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: s.db_bytes,
                                        formatValue: fi,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function fT(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, a.jsxs)(fb, {
        children: [
            (0, a.jsx)(fj, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(fP, {
                              title: ed.intl.string(ec.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fP, {
                              title: ed.intl.string(ec.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, a.jsx)(fR, { status: t }),
                          null != t.bot
                              ? (0, a.jsx)(fS, {
                                    title: ed.intl.string(ec.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fN, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, a.jsx)(fS, {
                                    title: ed.intl.string(ec.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fE, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, a.jsx)(fS, {
                                    title: ed.intl.string(ec.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(f_, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, a.jsx)(fS, {
                                    title: ed.intl.string(ec.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, a.jsx)(fM, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, a.jsx)(fI, { analytics: t.analytics }) : null,
                          (0, a.jsxs)(fw, {
                              title: ed.intl.string(ec.default.fQMpFp),
                              children: [
                                  (0, a.jsx)(fk, {
                                      label: fd("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? fc(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, a.jsx)(fk, {
                                      label: fd("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? fc(t.deployments.stable_build)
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
var fL = n(207438),
    fD = n(683438),
    f$ = n(564218),
    fq = n(488412),
    fO = n(667931);
function fF(e, t) {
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
var fU = n(36986),
    fG = n(311540),
    fB = n(747653),
    fz = n(880449);
function fK(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var fW = n(296032),
    fH = n(872892);
let fV = { running: fH.Vf, ok: fH.mo, error: fH.Sr };
function fX(e) {
    let { status: t } = e;
    return (0, a.jsx)("span", { className: `${fH.Om} ${fV[t]}`, role: "img", "aria-label": fq.Pv[t] });
}
function fY(e, t) {
    (0, eO.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, a.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fZ(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, a.jsxs)(ex.D, {
        className: fH.nM,
        onClick: n,
        children: [
            (0, a.jsxs)("div", {
                className: fH.sU,
                children: [
                    (0, a.jsx)(fX, { status: (0, fO.lQ)(t) }),
                    (0, a.jsx)(b.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: fH._k,
                        children: t.name,
                    }),
                    (0, a.jsx)(b.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, fq.LK)(t),
                    }),
                ],
            }),
            (0, a.jsx)(b.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, fq.Tl)(t),
            }),
            null == l
                ? null
                : (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fQ(e) {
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
            (0, f$.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tf.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(tc.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(td.rX, {
                    children: (0, a.jsx)(td.Dr, {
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
            return (0, a.jsx)(tm.K, {
                ...e,
                buttonRef: l,
                icon: sv.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fJ(e) {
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
            ((t = (0, c.yK)([dg.A], () => dg.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [e4.Ay],
                () => {
                    let e = e4.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([fB.A], () => fB.A.getRecords())),
            (s = i.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, fz.x)(e) })),
                [l, r],
            )),
            (u = i.useMemo(() => fF(t, h), [t, h])),
            (o = i.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        fF(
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
                            for (; i < r.length && r[i].trace.started_at > e.started_at;) (a.push(fK(r[i])), (i += 1));
                            a.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(i)) a.push(fK(e));
                        return a;
                    })(u, o),
                [u, o],
            )),
            (f = i.useMemo(() => (0, fG.J)(fU.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return g.isEmpty
        ? (0, a.jsxs)("div", {
              className: fH.Ie,
              children: [
                  (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, a.jsx)(b.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, a.jsxs)("div", {
              className: fH.nd,
              children: [
                  (0, a.jsxs)("div", {
                      className: fH.Ko,
                      children: [
                          (0, a.jsx)("div", {
                              className: fH.fH,
                              children: (0, a.jsx)(fD.I, {
                                  query: h,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, a.jsx)(fQ, { projectId: m, traces: g.workerTraces }),
                      ],
                  }),
                  (0, a.jsxs)(nF.Ch, {
                      className: fH.XG,
                      children: [
                          (0, a.jsx)(fW.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, a.jsx)(b.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, a.jsx)("ul", {
                                    className: fH.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, a.jsx)(
                                            "li",
                                            {
                                                children: (0, a.jsx)(fZ, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eO.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, a.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            fY(e, t.trace.id);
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
var f0 = n(678708),
    f1 = n(414499),
    f2 = n(714800),
    f3 = n(81466),
    f5 = n(424383),
    f4 = n(816943),
    f7 = n(268791),
    f8 = n(514042),
    f6 = n(872351),
    f9 = n(708988),
    me = n(150934),
    mt = n(417270);
let mn = "Restart Agent",
    ml = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function mr(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function ma(e, t) {
    return { label: e, value: null != t && "" !== t ? fo(t) : "Unknown", icon: "calendar" };
}
function mi(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function ms(e, t, n, l) {
    let [r, a] = ml[n.status];
    return { label: e, value: `${mi(n.bytes)} of ${mi(n.max)} \xb7 ${r}`, hint: l, icon: t, state: a };
}
function mu(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fo(e.at);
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
let mo = { main: "Main vs Remote", wip: "WIP vs Remote" };
function mc(e) {
    let t = `container ${mr(e.local)} \xb7 remote ${mr(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: mo[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fu(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fu(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fu(n)} Ahead, ${fu(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let md = ["main", "wip"],
    mf = {
        checkout: f0.FolderIcon,
        edit: rn.PencilIcon,
        remote: f1.CloudIcon,
        commits: f2.ListNumberedIcon,
        calendar: f3.CalendarIcon,
        save: f5.SaveIcon,
        objects: uS.ServerIcon,
        download: f4.CloudDownloadIcon,
        size: f7.SpeedometerIcon,
        file: f8.FileIcon,
    },
    mm = {
        ok: [u$.CircleCheckIcon, nc.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [n2.WarningIcon, nc.A.colors.ICON_FEEDBACK_WARNING],
        error: [u0.CircleXIcon, nc.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [f6.ArrowSmallUpIcon, nc.A.colors.ICON_MUTED],
        behind: [f9.ArrowSmallDownIcon, nc.A.colors.ICON_MUTED],
    };
function mh(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([dg.A], () => dg.A.getGitInfoState(t), [t]),
            load: i.useCallback(() => (0, fL.DK)(t), [t]),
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
                    `Updated ${fo(r)}`,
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
    return (0, a.jsxs)(fw, {
        title: "Git",
        children: [
            (0, a.jsx)("div", {
                className: fv.Lj,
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
                    if (!e.running || null != e.localError) return [mu(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            mu(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fu(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = md.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(mc))
                        : l.push(
                              { label: "Main", value: mr(e.heads.main), icon: "remote" },
                              { label: "WIP", value: mr(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fu(e.commits) : "Unknown", icon: "commits" },
                            ma("Oldest Commit", e.oldest),
                            ma("Newest Commit", e.newest),
                            mu(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fu(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fu(t.loose)} loose (${fi(t.looseBytes)}) \xb7 ${fu(t.packed)} packed in ${n} (${fi(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fu(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fu(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != a && l.push(a),
                        null != e.localBytes &&
                            l.push(
                                ms(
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
                                  ms("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        s = mf[r],
                        [u, o] = null != i ? mm[i] : [null, void 0];
                    return (0, a.jsx)(
                        fk,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, a.jsx)(s, { size: "xs", color: nc.A.colors.ICON_MUTED }),
                            state: null != u ? (0, a.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function mp(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([dg.A], () => dg.A.getRestartAgentState(e), [e]),
                [n, l] = i.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                a = "restarted" === t.phase ? t.instanceSince : null,
                s = i.useRef(a);
            (i.useEffect(() => {
                null != a && a !== s.current && ((s.current = a), (0, fL.DK)(e));
            }, [e, a]),
                i.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = dg.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, fL.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cC.h.dispatch({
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
            let u = i.useCallback(() => (0, fL.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: mn,
                },
                restart: u,
            };
        })(t),
        d = i.useCallback(() => {
            (0, ei.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, a.jsxs)("div", {
        className: fv.Lj,
        children: [
            (0, a.jsxs)("div", {
                className: fv.nM,
                children: [
                    (0, a.jsx)(me.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, a.jsx)(p.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: mt.RetryIcon,
                        text: mn,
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
                            return `Restarted \xb7 new instance since ${fo(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fo(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function mg(e, t) {
    return (0, a.jsx)(fk, {
        label: e,
        value: ed.intl.formatToPlainString(ec.default.yHJxuP, { count: fu((0, dY.aM)(t)) }),
        hint: `${fu(t.input_tokens)} in \xb7 ${fu(t.output_tokens)} out \xb7 ${fu(t.cache_read_input_tokens)} cache read`,
    });
}
function mx(e) {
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
            turnRunning: C,
            handleForceCompaction: I,
            handleForceCompactionOverride: S,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, c.bG)([dg.A], () => dg.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([dg.A], () => dg.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([dg.A], () => dg.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([dg.A], () => dg.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([dg.A], () => dg.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([av.A], () => av.A.isThinking(h), [h])),
        (o = i.useCallback(() => (0, fL.Lj)(h), [h])),
        (d = i.useCallback(() => (0, fL.Lj)(h, !0), [h])),
        (f = i.useCallback(() => (0, fL.bq)(h), [h])),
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
        className: fv.Mf,
        children: [
            (0, a.jsx)(fj, { generatedAt: g?.generated_at ?? null, fetchState: x, onRefresh: v }),
            (0, a.jsx)(fw, {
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
                                  (0, a.jsx)(fk, {
                                      label: ed.intl.string(ec.default["9nqym2"]),
                                      value: fu((0, dY.a7)(E.cost_usd)),
                                      hint: ed.intl.formatToPlainString(ec.default.NCdUIh, { count: fu(E.turns) }),
                                  }),
                                  mg(ed.intl.string(ec.default.xtxP0e), E.orchestrator),
                                  mg(ed.intl.string(ec.default["9Sj3SX"]), E.codegen),
                                  mg(ed.intl.string(ec.default.ANCEo3), (0, dY.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, a.jsx)(fk, {
                                          label: ed.intl.string(ec.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fu(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, a.jsx)(fw, {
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
                                  mg(ed.intl.string(ec.default["7X3i9d"]), j.total),
                                  (0, a.jsx)(fk, {
                                      label: ed.intl.string(ec.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dY.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, a.jsxs)(fw, {
                title: ed.intl.string(ec.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)(fA, {
                                      label: ed.intl.string(ec.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: fu,
                                  }),
                                  (0, a.jsx)(fk, {
                                      label: ed.intl.string(ec.default.mRbSns),
                                      value: `${fu(y.tokensBefore)} \u{2192} ${fu(y.tokensAfter)}`,
                                      hint: ed.intl.formatToPlainString(ec.default.Vq3skS, {
                                          count: fu(y.retainedMessages),
                                          time: fo(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, a.jsx)(b.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? ed.intl.formatToPlainString(ec.default.GMLCNv, { ceiling: fu(P) })
                                      : ed.intl.string(ec.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default["4BX5KK"]),
                            value: `${fu(w.projected)} / ${fu(w.threshold)}`,
                            critical: !0,
                            hint: ed.intl.formatToPlainString(ec.default["6ngCax"], { time: fo(w.observedAt) }),
                        }),
                    (0, a.jsxs)("div", {
                        className: fv.Lj,
                        children: [
                            (0, a.jsx)(p.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ed.intl.string(ec.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: I,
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
                                    let t = fo(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return ed.intl.formatToPlainString(ec.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ec.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ec.default.YZb4hK
                                              : ec.default.ZoUSVK;
                                    return ed.intl.formatToPlainString(n, {
                                        reason: e.reason ?? "no reason given",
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
                        className: fv.Lj,
                        children: [
                            (0, a.jsx)(p.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ed.intl.string(ec.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || C,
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
                                    let t = fo(e.observedAt);
                                    return ed.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ec.default["76mfqO"] : ec.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, a.jsx)(mp, { projectId: h }),
                ],
            }),
            (0, a.jsx)(mh, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, a.jsxs)(fw, {
                    title: ed.intl.string(ec.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(fk, {
                                        label: ed.intl.string(ec.default.CLXHAs),
                                        value: fo(M.instance_since),
                                        hint: ed.intl.string(ec.default.UCwUEX),
                                    }),
                                    (0, a.jsx)(fk, {
                                        label: ed.intl.string(ec.default["8V8e1Z"]),
                                        value: fu(M.sockets),
                                    }),
                                    (0, a.jsx)(fk, {
                                        label: ed.intl.string(ec.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ed.intl.string(ec.default.Wv025I)
                                            : ed.intl.string(ec.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, a.jsx)(fk, {
                                            label: ed.intl.string(ec.default["3oUYnv"]),
                                            value: fu(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, a.jsx)(fC, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, a.jsxs)(fw, {
                    title: ed.intl.string(ec.default["LEIhp/"]),
                    children: [
                        (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default.IlDBN3),
                            value: fu(_.max_subagent_iterations),
                        }),
                        (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default["ZdzKR+"]),
                            value: ed.intl.formatToPlainString(ec.default.yHJxuP, {
                                count: fu(_.context_window_tokens),
                            }),
                        }),
                        (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default.cIhN2W),
                            value: ed.intl.formatToPlainString(ec.default.yHJxuP, {
                                count: fu(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, a.jsx)(fk, {
                            label: ed.intl.string(ec.default["+fOn/q"]),
                            value: fu(_.max_user_message_chars),
                        }),
                        (0, a.jsx)(fk, { label: ed.intl.string(ec.default.kIHga0), value: fu(_.max_build_attempts) }),
                        (0, a.jsx)(fk, { label: ed.intl.string(ec.default.Iw03yW), value: fu(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var mv = n(237528),
    mb = n(629584),
    mj = n(697361),
    my = n(531893);
function mw(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, a.jsx)("div", {
              className: my.ut,
              children: (0, a.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ed.intl.string(ec.default.h1SE6R),
              }),
          });
}
function mk(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, a.jsxs)("div", {
              className: my.qf,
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
              className: my.qf,
              children: [
                  (0, a.jsx)(b.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, a.jsx)(b.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function mA(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, a.jsx)("div", {
              className: my.ps,
              children: (0, a.jsx)(b.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ed.intl.string(ec.default.V7Ri8H),
              }),
          })
        : null;
}
var mC = n(109079);
let mI = i.memo(function (e) {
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
        className: mC.vK,
        children: [
            (0, a.jsx)(b.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: mC.Mt,
                selectable: !0,
                children: (0, mj.R)(n.ts) ?? n.ts,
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
                className: mC.dm,
                children: n.level,
            }),
            (0, a.jsxs)("div", {
                className: mC.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, a.jsx)("span", { className: mC.Cq, children: (0, a.jsx)(mv.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, a.jsx)("span", {
                            className: mC.Cq,
                            title: n.build ?? void 0,
                            children: (0, a.jsx)(mv.v, {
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
                                  (0, a.jsxs)(ex.D, {
                                      className: mC.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ed.intl.string(ec.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, a.jsx)(nZ.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, a.jsx)(nQ.ChevronSmallRightIcon, {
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
                                          className: mC.dF,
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
function mS(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([fa.A], () => fa.A.getLogs(t), [t]),
        l = (0, c.bG)([fa.A], () => fa.A.getHistoryState(t, "logs")),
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
                ff.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fd(e);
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
        className: mC.$F,
        children: [
            (0, a.jsxs)("div", {
                className: mC.y4,
                children: [
                    (0, a.jsx)(mb.I, {
                        look: "pill",
                        "aria-label": ed.intl.string(ec.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, a.jsx)("div", {
                        className: mC.KT,
                        children: (0, a.jsx)(fD.I, {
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
            n.length > 0 && (0, a.jsx)(mw, { state: l }),
            (0, a.jsxs)(nF.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: mC.sx,
                children: [
                    (0, a.jsx)(mA, { state: l }),
                    0 === n.length
                        ? (0, a.jsx)(mk, {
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
                          : d.map((e) => (0, a.jsx)(mI, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var mN = n(592465);
function mE(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eT.BQ)(),
        [r, s] = i.useState(() => (l && eP?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([dg.A], () => dg.A.getStatus(t), [t]),
        o = (0, c.bG)([dg.A], () => dg.A.getFetchState(t), [t]),
        f = i.useCallback(() => {
            ((0, fL.R7)(t), (0, fL.DK)(t));
        }, [t]);
    (i.useEffect(() => f(), [f]), i.useEffect(() => (0, e_.Rw)(t), [t]));
    let m = i.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eP || eP.projectId !== e) return null;
            let { traceId: t } = eP;
            return ((eP = null), t);
        })(t);
        return null != e && (fY(t, e), !0);
    }, [t, l]);
    (i.useEffect(() => {
        m();
    }, [m]),
        eR(t, () => {
            m() && s("trace");
        }));
    let h = i.useCallback(() => {
            (0, c2.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: dg.A.getStatus(t),
                        last_turn_usage: dg.A.getLastTurnUsage(t),
                        last_compaction: dg.A.getLastCompaction(t),
                        last_compaction_decline: dg.A.getLastCompactionDecline(t),
                        timing_traces: dg.A.getTimingTraces(t),
                        logs: fa.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: ed.intl.string(ec.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = ed.intl.string(ec.default["Q4FN+H"]);
    return (0, a.jsxs)("section", {
        className: mN.nd,
        "aria-label": p,
        children: [
            (0, a.jsxs)(tQ.Ay, {
                "aria-label": p,
                toolbar: (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(tQ.Ay.Icon, {
                            icon: cJ.CopyIcon,
                            tooltip: ed.intl.string(ec.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, a.jsx)(tQ.Ay.Icon, {
                            icon: nG.XSmallIcon,
                            tooltip: ed.intl.string(ed.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, a.jsx)(tQ.Ay.ChannelIcon, { icon: c1.BugIcon, "aria-hidden": !0 }),
                    (0, a.jsx)(tQ.Ay.Title, { children: p }),
                ],
            }),
            (0, a.jsxs)("div", {
                className: mN.rf,
                children: [
                    (0, a.jsxs)(fr.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ed.intl.string(ec.default.RvvWIh),
                        className: mN.vR,
                        children: [
                            (0, a.jsx)(fr.V.Item, { id: "logs", children: ed.intl.string(ec.default["+VRYCm"]) }),
                            (0, a.jsx)(fr.V.Item, { id: "worker", children: ed.intl.string(ec.default["50D0FZ"]) }),
                            (0, a.jsx)(fr.V.Item, { id: "agent", children: ed.intl.string(ec.default.UkbTK1) }),
                            l ? (0, a.jsx)(fr.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, a.jsx)(mS, { projectId: t })
                        : "worker" === r
                          ? (0, a.jsx)(fT, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, a.jsx)(fJ, { projectId: t })
                            : (0, a.jsx)(mx, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var m_ = n(365912),
    mM = n(873715);
n(884868);
let mP = Object.freeze({ x: -1, y: -1 });
function mR(e) {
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
var mT = n(192888);
function mL(e, t) {
    return (0, mT.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mR, () => ({ status: "failed" }));
}
var mD = n(108308);
function m$(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mq(e) {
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
function mO(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o } = T(u),
        d = (0, eL.Zv)(u),
        f = (0, eO.Rv)(),
        [m, h] = i.useState(null),
        [p, g] = i.useState(!1),
        [x, v] = i.useState(!1),
        [j, y] = i.useState(null),
        [w, k] = i.useState(!1),
        A = i.useRef(null),
        C = i.useRef(null),
        I = i.useRef(null),
        [S, N] = i.useState(null),
        [E, _] = i.useState(!1),
        [M, R] = i.useState(null),
        [L, D] = i.useState(null),
        $ = i.useRef(!1),
        [q, O] = i.useState(!1),
        F = (0, c.bG)([t3.A], () => t3.A.hasLayers()),
        U = o && !d && !f && !F;
    null == M || (U && M.projectId === u) || R(null);
    let G = M?.projectId ?? null;
    i.useEffect(() => {
        if (null != G) return () => (0, lF.xJ)(G, "design");
    }, [G]);
    let B = nn(r, U);
    i.useEffect(() => {
        if (!U || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void v(!0);
        (g(!0), v(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mM.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    g(!1);
                    let n = "completed" === t.status ? mq(t.response) : null;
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
        if (nt(z.current, B)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((z.current = B),
                (0, mM.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !V.current) return;
                    let t = mq(e.response);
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
        ((V.current = U), U || ((K.current = null), (W.current = null), (I.current = null), k(!1)));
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
                    mL(n, t).then((t) => {
                        if (((H.current = !1), V.current)) {
                            if ("picked" !== t.status || mB(t.target, en.current.rect, en.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? y(null)
                                    : "unsupported" === t.status && _(!0);
                            else {
                                let e = cB(t.target);
                                (N((t) => (mG(t, e) ? t : e)),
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
            let e = !$.current;
            (D({ at: M.at, label: M.label, draft: M.draft, instant: e }), O(e), R(null));
        }, [M]);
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
            let e = setTimeout(() => D(null), mF);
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
                    ((0, lF.xJ)(u, "design"),
                    ($.current = !1),
                    R({ projectId: u, target: e, anchor: t, draft: "", at: n, label: cB(e) }));
            },
            [u],
        ),
        er = i.useCallback((e, t) => ({ x: (e.clientX - t.left) / Q, y: (e.clientY - t.top) / Q }), [Q]),
        ea = i.useCallback(() => {
            let e = I.current;
            if (null == e) return;
            let t = A.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = C.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    i.useLayoutEffect(ea);
    let ei = i.useCallback(
            (e) => {
                if (null == B) return;
                if (((I.current = { x: e.clientX, y: e.clientY }), ea(), k(!0), null != M)) {
                    (Math.abs(e.clientX - M.at.x) > mU || Math.abs(e.clientY - M.at.y) > mU) && ($.current = !0);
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
                        n = null != e && mB(e, B, Q) ? null : e;
                    if (null != n) {
                        let e = cB(n);
                        N((t) => (mG(t, e) ? t : e));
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
                null != e && mL(e, mP);
            };
    }, [es, r]);
    let eu = i.useCallback(() => {
        (k(!1), y(null), (W.current = null), (K.current = null));
    }, []);
    i.useEffect(() => {
        if (!U || !w || !J || E || null != M) return;
        let e = I.current,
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
                            ? cU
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
                t2.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t2.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eh.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t1.vq)(t) ||
                ex.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, m_.J$)(e), !0);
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
                    el(j, cU, { x: (B?.left ?? 0) + j.rect.x * Q, y: (B?.top ?? 0) + j.rect.y * Q }));
            },
            [u, M, et, j, el, em, B, Q],
        ),
        eb = i.useCallback(
            (e) => {
                null == u ||
                    null == M ||
                    ((cG(M.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, e_.dv)(
                            u,
                            (function (e, t) {
                                let n,
                                    l,
                                    { kind: r, name: a } = cB(e),
                                    i = [r, a].filter((e) => "" !== e).join(": ");
                                return `${cz}${i}${cK}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                            })(M.target, M.draft),
                            e,
                        ),
                        Z(),
                        y(null)));
            },
            [u, M, Z],
        ),
        ej = i.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t5.vX)(u, e)), [u]),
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
        eC = M ?? (L?.instant === !0 ? null : L);
    return (0, t0.createPortal)(
        (0, a.jsxs)("div", {
            ref: ex,
            className: mD.Li,
            children: [
                (0, a.jsx)(lw.A, {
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
                                  className: mD.MT,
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
                              null != j && null == j.marker && null == M ? (0, a.jsx)(mz, { box: m$(j, B, Q) }) : null,
                              (0, a.jsx)("div", {
                                  ref: A,
                                  className: mD.aZ,
                                  children: (0, a.jsx)("div", {
                                      className: mD.xz,
                                      "data-shown": null != j && null == M ? "" : void 0,
                                      "data-instant": q ? "" : void 0,
                                      children: (0, a.jsxs)(b.E, {
                                          variant: "body-xs/medium",
                                          className: mD.Ux,
                                          children: [
                                              null == S
                                                  ? null
                                                  : (0, a.jsx)("span", { className: mD.Tl, children: S.kind }),
                                              null == S || "" === S.name
                                                  ? null
                                                  : (0, a.jsxs)("span", { className: mD.kh, children: [" ", S.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, a.jsx)("div", {
                                  ref: C,
                                  className: mD.Y,
                                  children: w ? (0, a.jsx)("div", { className: mD.u }) : null,
                              }),
                              null == eC
                                  ? null
                                  : (0, a.jsx)("div", {
                                        className: mD.aZ,
                                        style: { transform: `translate3d(${eC.at.x + 20}px, ${eC.at.y + 20}px, 0)` },
                                        children: (0, a.jsx)("div", {
                                            className: mD.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == M ? "" : void 0,
                                            children: (0, a.jsxs)(b.E, {
                                                variant: "body-xs/medium",
                                                className: mD.Ux,
                                                children: [
                                                    (0, a.jsx)("span", { className: mD.Tl, children: eC.label.kind }),
                                                    "" === eC.label.name
                                                        ? null
                                                        : (0, a.jsxs)("span", {
                                                              className: mD.kh,
                                                              children: [" ", eC.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != ek && null == ek.marker
                                  ? (0, a.jsx)("div", { className: mD.D0, style: m$(ek, B, Q), "aria-hidden": !0 })
                                  : null,
                              null == eA || null == u
                                  ? null
                                  : (0, a.jsx)(t9, {
                                        projectId: u,
                                        at: { x: eA.at.x + 20, y: eA.at.y + 20 },
                                        bounds: B,
                                        kind: eA.label.kind,
                                        value: eA.draft,
                                        canSubmit: null != M && cG(eA.draft),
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
let mF = 300,
    mU = 2;
function mG(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mB(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mz(e) {
    let { box: t } = e;
    return (0, a.jsx)("div", { className: mD.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mK = n(318774),
    mW = n(91242),
    mH = n(253932),
    mV = n(251363),
    mX = n(697744),
    mY = n(944142),
    mZ = n(532247),
    mQ = n(501628);
function mJ(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, mX.c)(),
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
            let l = (0, nz.j)();
            return (
                i.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = mH.Q_.useSetting();
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, a.jsx)("div", {
                className: mQ.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, a.jsx)(
                        "span",
                        {
                            className: mQ.PM,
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
function m0(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([mY.A], () => (s ? mY.A.getLiveReload(t) : null), [s, t]),
        o = (0, tD.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mZ.dv)(e),
                [r, a] = i.useState(null),
                [s, u] = i.useState(l),
                [o, d] = i.useState(t);
            s !== l && (u(l), d(t), a(null != l || o ? null : (0, mZ.QP)(e, s)));
            let f = (0, c.bG)(
                    [mW.A],
                    () => {
                        let e = mW.A.getFrame(n);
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
                        null != t.target && t.target === (0, mV.ow)(null, n) && e();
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
        h = f ? null : (0, mZ.h_)(d, u?.step ?? null, m);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(lw.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, a.jsx)("div", {
                      className: mQ.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, a.jsx)(mJ, { progress: h }),
                  })
                : null,
        ],
    });
}
let m1 = 0;
var m2 = n(782134),
    m3 = n(878014),
    m5 = n(357858),
    m4 = n(343030),
    m7 = n(759829),
    m8 = n(11411),
    m6 = n(206600),
    m9 = n(240666),
    he = n(306788);
function ht() {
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
var hn = n(462887),
    hl = n(38021),
    hr = n(927066);
let ha = [ho(1184276), ho(1710622), ho(2500140), ho(3158072)],
    hi = [ho(0xfbfbfc), ho(0xf2f3f5), ho(0xe8e9ed), ho(0xdcdee3)],
    hs = 1e3 / 30,
    hu = ht();
function ho(e) {
    return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (255 & e) / 255];
}
let hc = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,
    hd = `#version 300 es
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
function hf(e, t, n) {
    let l = e.createShader(t);
    return null == l
        ? null
        : (e.shaderSource(l, n), e.compileShader(l), !0 !== e.getShaderParameter(l, e.COMPILE_STATUS))
          ? (e.deleteShader(l), null)
          : l;
}
function hm(e) {
    let { className: t } = e,
        { theme: n } = (0, hl.wR)(),
        l = (0, hn.M)(n),
        r = (0, c.bG)([i8.Ay], () => i8.Ay.useReducedMotion),
        s = (0, nz.j)() && !r,
        o = i.useRef(null),
        [d] = i.useState(() => hu.take() ?? 7),
        f = i.useRef(d),
        [m, h] = i.useState(!1);
    return (i.useLayoutEffect(() => hu.hold(), []),
    i.useLayoutEffect(() => {
        let e = o.current;
        if (null == e || m) return;
        let t = (function (e) {
            let t = e.getContext("webgl2", { alpha: !1, antialias: !1, depth: !1, powerPreference: "low-power" });
            if (null == t) return null;
            let n = hf(t, t.VERTEX_SHADER, hc),
                l = null != n ? hf(t, t.FRAGMENT_SHADER, hd) : null,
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
        let n = l ? ha : hi,
            r = l ? 0.03 : 0.022,
            a = () => t.draw(f.current, n, r),
            i = null,
            u = null;
        (a(),
            hu.save(f.current),
            s &&
                (i = requestAnimationFrame(function e(t) {
                    ((i = requestAnimationFrame(e)),
                        (null != u && t - u < hs) ||
                            (null != u && ((f.current += ((t - u) / 1e3) * 0.1), hu.save(f.current)), (u = t), a()));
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
        ? (0, a.jsx)("div", { className: u()(t, hr.N), "aria-hidden": !0 })
        : (0, a.jsx)("canvas", { ref: o, className: u()(t, hr.J), "aria-hidden": !0 });
}
var hh = n(178630),
    hp = n(798556);
let hg = [
        [ec.default["3eDPxr"], ec.default["9roTln"]],
        [ec.default.swzUJ3, ec.default.h9rT1n],
        [ec.default["UNrBO+"], ec.default["S/2dV7"]],
        [ec.default["5BJABd"], ec.default.jJEtPS],
        [ec.default.UIr83d, ec.default["3MFXfs"]],
    ],
    hx = ht();
function hv(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        s = (0, nz.j)(),
        o = (0, c.bG)([av.A], () => null != r && null != ai(av.A.getMessages(r)), [r]) && !l,
        [d, f] = i.useState(!1),
        [m, h] = i.useState(!1),
        p = d || m || !s || o,
        { rotation: g, continued: x } = (function (e) {
            let [t] = i.useState(hx.take),
                [n, l] = i.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * hg.length),
                    previous: null,
                })),
                r = i.useRef(t?.nextRotateAt ?? null),
                { index: a } = n;
            return (
                i.useLayoutEffect(() => hx.hold(), []),
                i.useEffect(() => {
                    if (e) {
                        ((r.current = null), hx.save({ index: a, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 5e3;
                    ((r.current = t), hx.save({ index: a, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % hg.length, previous: e.index })));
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
        className: u()(t, hp.zr, { [hh.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-loading": l ? "" : void 0,
        children: [
            (0, a.jsx)(hm, { className: hp.Tp }),
            o
                ? (0, a.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: u()(hp.Qs, hp.Hu),
                      children: [
                          (0, a.jsx)("div", {
                              className: hp.L0,
                              children: (0, a.jsx)(he.TopicsIcon, {
                                  size: "md",
                                  color: nc.A.colors.ICON_SUBTLE,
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
                      className: u()(hp.Qs, hp.Xq, { [hp.Hu]: !v }),
                      "aria-label": ed.intl.string(ec.default.apJvcn),
                      "aria-live": p ? "polite" : "off",
                      tabIndex: 0,
                      onMouseOver: () => f(!0),
                      onMouseLeave: () => f(!1),
                      onFocus: y,
                      onBlur: () => h(!1),
                      children: [
                          (0, a.jsx)(b.E, {
                              className: hp.UP,
                              variant: "body-xs/semibold",
                              color: "text-muted",
                              children: ed.intl.string(ec.default["J/dKqN"]),
                          }),
                          (0, a.jsx)("div", {
                              className: hp.t$,
                              children: hg.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, g);
                                  return (0, a.jsxs)(
                                      "div",
                                      {
                                          className: hp.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, a.jsx)(b.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-default",
                                                  children: ed.intl.string(n),
                                              }),
                                              (0, a.jsx)(b.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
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
            l ? (0, a.jsx)(lw.A, { tag: "div", role: "status", children: ed.intl.string(ed.t.ZTNur7) }) : null,
        ],
    });
}
let hb = { width: 1 / 0, height: 1 / 0 };
function hj(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hb;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var hy = n(685364),
    hw = n(944100);
function hk(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let hA = { opacity: "", visibility: "", clipPath: "" };
var hC = n(924464);
function hI(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: o, landscape: d } = (0, c.cf)([t$.A], () => ({
            mobile: t$.A.isBuilderPreviewMobile(),
            landscape: t$.A.isBuilderPreviewLandscape(),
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
            r = hA;
        function a(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function i() {
            (null != l && a(l, hA), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = hw.A.getFrameEntry(n)?.container ?? null,
                        u = hw.A.getWinningTarget(n),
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
                                        null != l && ((n *= hk(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, hk(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = hw.A.subscribe(s);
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
                    s || (g.current = (0, hy.Tr)(e)),
                    () => {
                        e.classList.contains(hh.I0) || (0, hy.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, hy.eh)(e) });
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
            null != e && null != t && null != x && ((g.current = null), (0, hy.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        C = b.mobile
            ? hj(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        I = null == C ? void 0 : { width: C.width + (A?.borderWidth ?? 0), height: C.height + (A?.borderHeight ?? 0) };
    return (0, a.jsx)("div", {
        ref: f,
        className: hC.dw,
        children: (0, a.jsx)("div", {
            ref: m,
            className: u()(hC.hq, { [hh.Gt]: l, [hh.kH]: !s, [hh.I0]: r, [hh.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: I,
            children: (0, a.jsx)("div", { ref: p, className: u()(hC.R9, hh.hv), children: t }),
        }),
    });
}
var hS = n(347927);
function hN(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, a.jsxs)("div", {
        className: u()(hS.Bf, l && hS.Qx),
        children: [
            (0, a.jsxs)("div", {
                className: hS.Ux,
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
var hE = n(332383),
    h_ = n(957272);
let hM = u()(h_.qs, hh.Gt);
function hP(e) {
    let [t, n] = i.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        s = `${t}:${r}`;
    return !0 === e.moved ? (0, a.jsx)(hR, { ...e, onRetry: l }, s) : (0, a.jsx)(hT, { ...e, onRetry: l }, s);
}
function hR(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: s = !1, onRetry: u } = e,
        o = (0, tq.VA)(t, n),
        c = null != (0, m7.A)(o),
        { data: d, isLoading: f } = (0, tt.YY)(t),
        m = null != d && !(0, m3.D)(d),
        h = m || (null == d && f),
        [p, g] = i.useState(!1),
        [x, v] = i.useState(!1),
        b = i.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tR.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && u());
        }, [t, u]),
        j = i.useRef({ surface: n, launch: l });
    return (i.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    i.useEffect(() => {
        if (h || null != mW.A.getFrame(o)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tL.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, a.jsx)(hT, { ...e })
        : m
          ? (0, a.jsx)(hD, { state: m6.n.Error, framed: r, plainLoading: s, onRetry: b, retrying: x })
          : (0, a.jsx)(hD, { state: p ? m6.n.Error : m6.n.Loading, framed: r, plainLoading: s, onRetry: u });
}
function hT(e) {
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
        { frame: m, state: h } = (0, m6.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = i.useState(!1),
        x = i.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tR.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, m9.A)(t, n), h === m6.n.Launched)) {
        let e = (0, a.jsx)(m8.A, { frameId: m.id, level: m4.A.WithinAppContent, className: h_.Z7, overlay: r });
        return (0, ti.Q5)(n) ? (0, a.jsx)(hL, { frame: m, framed: s, plainLoading: d, children: e }) : e;
    }
    return u && h === m6.n.DoesNotSupportSurface
        ? (0, a.jsx)(hD, { state: m6.n.Error, framed: s, plainLoading: d, onRetry: x, retrying: p })
        : (0, a.jsx)(hD, { state: h, framed: s, plainLoading: d, isAutomod: o, projectId: c, onRetry: f });
}
function hL(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: s, nativeView: u } = (0, hE.X7)(t),
        o = i || s;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            o
                ? null
                : (0, a.jsx)("div", {
                      className: h_.bX,
                      children: l
                          ? (0, a.jsx)("div", { className: h_.qs, children: (0, a.jsx)(ly.y, {}) })
                          : (0, a.jsx)(hv, { className: h_.qs, framed: n, loading: !0 }),
                  }),
            (0, a.jsx)(hI, { frameId: t.id, framed: n, hidden: !o, instant: u, children: r }),
        ],
    });
}
function hD(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: s,
            retrying: u = !1,
        } = e,
        o = n ? hM : h_.qs;
    switch (t) {
        case m6.n.RenderingElsewhere:
            return (0, a.jsx)("div", {
                className: o,
                children: (0, a.jsx)(hN, {
                    title: ed.intl.string(ec.default["9kpdo7"]),
                    body: ed.intl.string(ec.default.iIA8Nj),
                }),
            });
        case m6.n.NoApplication:
            return (0, a.jsx)(hv, { className: h_.qs, framed: n, projectId: i });
        case m6.n.DoesNotSupportSurface:
            return (0, a.jsx)("div", {
                className: o,
                children: (0, a.jsx)(hN, {
                    wide: r,
                    title: ed.intl.string(r ? ec.default.JZvIcM : ec.default["7k4GyN"]),
                    body: ed.intl.string(r ? ec.default.VXcQmF : ec.default.zdIy3R),
                }),
            });
        case m6.n.Error:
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
                        className: h_.tj,
                        children: ed.intl.string(ec.default.e6GiAZ),
                    }),
                    (0, a.jsx)("div", {
                        className: h_.pb,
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
        case m6.n.AwaitingLaunch:
        case m6.n.Loading:
            return n && !l
                ? (0, a.jsx)(hv, { className: h_.qs, framed: !0, loading: !0 })
                : (0, a.jsx)("div", { className: l ? h_.qs : o, children: (0, a.jsx)(ly.y, {}) });
    }
}
var h$ = n(308528),
    hq = n(334738),
    hO = n(5206),
    hF = n(365971);
let hU = null,
    hG = new Map();
var hB = n(703462);
function hz(e) {
    let { message: t } = e;
    return (0, a.jsxs)("div", {
        className: u()(hB.fB, hh.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, a.jsx)(tp.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hK(e) {
    let { channel: t } = e,
        n = i.useRef(null);
    return (
        (0, hy.Ay)(n),
        (0, a.jsx)("div", {
            ref: n,
            className: u()(hB.gK, hh.Gt, hh.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, a.jsx)("div", {
                className: u()(hB.$w, hh.hv),
                children: (0, a.jsx)(hO.A, { channel: t, guild: null, chatInputType: oh.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hW(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eD.f)("ConjureDmPreview"),
        [u, o] = i.useState(null),
        d = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, c.bG)(
            [lY.A, tr.default],
            () =>
                null != d
                    ? lY.A.getChannel(d)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== hU) return null;
                            let l = hG.get(`${t}:${n}`),
                                r = null != l ? lY.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tr.default.getId(), l, r)
                      : null,
            [d, s, l, r],
        );
    ((t = f?.id ?? null),
        i.useEffect(() => {
            null != t && h$.A.preload(l0.ME, t);
        }, [t]),
        (n = (0, c.bG)([cF.A], () => cF.A.isFocused())),
        i.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hF.Xg)();
            return (
                (0, hq.yl)(t, e),
                () => {
                    (0, hq.dm)(t, e);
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
                      let n = tr.default.getId(),
                          l = await (0, eH.CN)(e);
                      if (null == n || tr.default.getId() !== n) return l;
                      hU !== n && (hG.clear(), (hU = n));
                      let r = `${e}:${t}`;
                      (hG.delete(r), hG.set(r, l));
                      let a = hG.keys().next();
                      return (hG.size > 8 && !0 !== a.done && hG.delete(a.value), l);
                  })(l, r)
                : (0, eH.CN)(l)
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
    }, [l, r, f, p, s]),
    p)
        ? (0, a.jsx)(hz, { message: ed.intl.string(ec.default["VP/O8s"]) })
        : null == f
          ? (0, a.jsx)(hv, { className: hB.fB, framed: !0, loading: !0 })
          : (0, a.jsx)(hK, { channel: f });
}
var hH = n(765671),
    hV = n(596977),
    hX = n(921853),
    hY = n(582063);
function hZ(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eH.vX)(t, n?.id ?? null);
    }
    let u = ed.intl.string(ec.default.Gl3XtE),
        o = ed.intl.string(ec.default["3FvcrY"]);
    return (0, a.jsxs)("div", {
        className: hY.aF,
        children: [
            (0, a.jsx)(eg.m, {
                text: u,
                position: "top",
                children: (0, a.jsx)(tm.K, {
                    icon: hX.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, a.jsx)("div", {
                className: hY.Dn,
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
            (0, a.jsx)(eg.m, {
                text: o,
                position: "top",
                children: (0, a.jsx)(tm.K, {
                    icon: nQ.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
let hQ = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hJ() {
    (0, d.P0)({ text: ed.intl.string(ec.default.jj3abP), variant: "critical" });
}
function h0(e) {
    let { projectId: t } = e,
        n = i.useRef(null),
        l = i.useRef(null),
        r = ed.intl.string(ec.default["xd/1IW"]);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(tf.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsx)(h1, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, a.jsx)("div", {
                        ref: n,
                        className: hY.m2,
                        children: (0, a.jsx)(eg.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, a.jsx)(tm.K, {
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
                accept: hQ.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hQ.includes(n.type)
                                ? n.size > n4.aI
                                    ? (0, d.P0)({ text: ed.intl.string(ec.default.T8Spiu), variant: "critical" })
                                    : (0, ll.M$)(t, n).catch(hJ)
                                : (0, d.P0)({ text: ed.intl.string(ec.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function h1(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([iy.A], () => iy.A.getBackground(t)),
        i = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, a.jsxs)(tc.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ed.intl.string(ec.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, a.jsxs)(td.rX, {
                children: [
                    (0, a.jsx)(td.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ed.intl.string(ec.default.uQpDky),
                        icon: rB.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, a.jsx)(td.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ed.intl.string(ec.default.AiAz8J),
                        icon: mt.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, ll.Og)(t).catch(hJ));
                        },
                    }),
                ],
            }),
            (0, a.jsx)(td.rX, {
                children: (0, a.jsx)(td.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ed.intl.string(ec.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, ll.Y1)(t, !i) || hJ();
                    },
                }),
            }),
        ],
    });
}
function h2(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: o, height: c } = (0, hH.Ay)(),
        { captures: d, selected: f } = ij(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eQ({ width: l - 48, height: r - 48 }, n) };
            let a = t.width / t.height,
                i = Math.min(l, r * a),
                s = i / 1920,
                u = eQ({ width: 1872, height: 1920 / a - 48 }, n);
            return { top: (r - i / a) / 2 + 24 * s, end: (l - i) / 2 + 24 * s, scale: u * s };
        })({ width: o, height: c }, f, l),
        h = i.useRef(null);
    return (
        (0, hy.Tf)(h),
        i.useEffect(() => (0, hV.L0)(), []),
        (0, a.jsxs)("div", {
            ref: h,
            className: u()(hY.JH, hh.Gt),
            children: [
                (0, a.jsx)(ik, { projectId: n, gameCaptures: !0 }),
                (0, a.jsx)("div", {
                    ref: s,
                    className: hY.dw,
                    children: (0, a.jsx)("div", {
                        className: hY.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, a.jsx)(hP, {
                            applicationId: t,
                            surface: ti.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, a.jsx)(h0, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, a.jsx)(hZ, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var h3 = n(869146),
    h5 = n(187645);
let h4 = [],
    h7 = u()(h5.t, h5.L);
function h8(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = h4 } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mW.A], () => (0, ti.Mm)(e, mW.A.getAllFrames()), [e]),
            r = (0, hE.Fh)(l, t),
            a = (0, c.bG)([h3.A], () => h3.A.getWindowOpen(l0.MLl.ACTIVITY_POPOUT)),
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
                        await tL.A.launchFrame({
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
        [mW.A],
        () =>
            (0, ti.Mm)(t, mW.A.getAllFrames())
                .filter((e) => (0, tq.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t0.createPortal)(
        (0, a.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, a.jsx)(m8.A, { frameId: e, level: m4.A.Backstage, className: h7 }, e)),
        }),
        document.body,
    );
}
function h6(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, a.jsx)(hN, {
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
var h9 = n(187097),
    pe = n(388664),
    pt = n(384739);
function pn(e) {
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
                        await (0, tR.qQ)(e);
                    } catch {
                        s.current && (a(!0), l(!1));
                        return;
                    }
                    ((0, pe.A)(await (0, pt.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, a.jsxs)(hN, {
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
var pl = n(652227);
let pr = u()(pl.qs, hh.Gt);
function pa(e) {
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
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: j,
            plainLoading: y = !1,
        } = e,
        w = (0, c.bG)([ah.A], () => null != g && null != ah.A.getSetupStartedAt(g), [g]),
        k = (0, c.bG)([ah.A], () => null != g && ah.A.isStarting(g), [g]),
        A = (function (e, t, n) {
            let { data: l, error: r } = (0, tt.YY)(n ? t : null),
                a = null != l && (0, m3.D)(l),
                s = n && null != t && (null != l ? !a : null == r);
            return (
                i.useEffect(() => {
                    a && null != e && cC.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [a, e]),
                i.useEffect(() => {
                    if (s && null != t)
                        return (
                            cC.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cC.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tR.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(g, t, (w || k) && "frame" === m && f.modes.includes("frame")),
        C = (0, c.bG)(
            [e4.Ay, tO.A],
            () => {
                if (null == g) return !1;
                let e = tO.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : e4.Ay.getProject(g)?.preview_supported_surfaces?.includes(eX.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        I = (0, uj.ss)(g),
        S = "settling" === I;
    if (d?.type === "checking")
        return y
            ? (0, a.jsx)("div", { className: pl.qs, children: (0, a.jsx)(ly.y, {}) })
            : (0, a.jsx)(hv, { className: pl.qs, framed: !0, loading: !0 });
    if (d?.type === "bot_install" && !S)
        return (0, a.jsx)("div", {
            className: pr,
            children: (0, a.jsx)(h6, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!o)
        return y
            ? (0, a.jsx)("div", { className: pl.qs, children: (0, a.jsx)(ly.y, {}) })
            : (0, a.jsx)(hv, { className: pl.qs, framed: !0, loading: w, projectId: g });
    if (null == t) return null;
    if (S)
        return (0, a.jsxs)("div", {
            className: u()(pr, pl.Lk),
            role: "status",
            children: [
                (0, a.jsx)(ly.y, {}),
                (0, a.jsx)(b.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ed.intl.string(ec.default["+1Em5x"]),
                }),
            ],
        });
    if (A && !v)
        return y
            ? (0, a.jsx)("div", { className: pl.qs, children: (0, a.jsx)(ly.y, {}) })
            : (0, a.jsx)(hv, { className: pl.qs, framed: !0, loading: !0 });
    let N = (0, e1.yf)(f, m);
    return (0, a.jsxs)(pi, {
        children: [
            (0, ti.Q5)(l) && !v
                ? (0, a.jsx)(h8, {
                      applicationId: t,
                      shownFrameId: N ? (0, tq.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            N
                ? v
                    ? (0, a.jsx)(ps, { projectId: g, onResume: j })
                    : (0, a.jsx)(hP, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: f.modes.includes("frame"),
                          moved: "settled" === I && f.modes.includes("frame"),
                          isAutomod: C,
                          projectId: g,
                          plainLoading: y,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, a.jsx)("div", {
                          className: pr,
                          children: (0, a.jsx)(hN, {
                              wide: !0,
                              title: ed.intl.string(ec.default["08U+YO"]),
                              body: ed.intl.string(ec.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != g
                      ? (0, a.jsx)("div", {
                            className: pl.qs,
                            children: (0, a.jsx)(pn, { projectId: g, applicationId: h }),
                        })
                      : (0, a.jsx)(h9.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, a.jsx)(h2, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(tq.ZN) })
                : null,
            "bot" === m && null != n && null != g ? (0, a.jsx)(hW, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function pi(e) {
    let { children: t } = e,
        [n] = i.useState(() => null == hx.take());
    return (0, a.jsx)("div", { "data-conjure-entrance": !0, className: u()(pl.RG, { [pl.Lj]: n }), children: t });
}
function ps(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, m5.Pu)(t),
        (0, a.jsx)("div", {
            className: pr,
            children: (0, a.jsx)(hN, {
                wide: !0,
                title: ed.intl.string(ec.default.MMWEH2),
                body: ed.intl.string(ec.default.iKSu55),
                children:
                    null != n
                        ? (0, a.jsx)(p.$, {
                              size: "sm",
                              variant: "primary",
                              icon: m2.PlayIcon,
                              text: ed.intl.string(ec.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var pu = n(175841),
    po = n(156548),
    pc = n(750506),
    pd = n(867193),
    pf = n(539197),
    pm = n(977020);
function ph(e) {
    let { projectId: t } = e,
        n = (0, pf.X2)(t),
        l = (function (e) {
            let [t, n] = i.useState(null);
            return (
                i.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, pf.Ie)(e);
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
        className: pm.$Q,
        style: { left: r, top: s, width: o, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [pf.t$]: "",
        children: [
            n.presses > 0
                ? (0, a.jsxs)(
                      i.Fragment,
                      {
                          children: [
                              (0, a.jsx)("div", { className: u()(pm.hN, pm.vW), style: f(n.pressX, n.pressY) }),
                              (0, a.jsx)("div", { className: u()(pm.hN, pm.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, a.jsx)("svg", {
                className: u()(pm.UE, { [pm.SP]: n.shown, [pm.Vq]: n.pressed, [pm.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, a.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var pp = n(417760);
function pg(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([av.A], () => null != e && av.A.isThinking(e)),
                [n, l] = i.useState(!1),
                [r, a] = i.useState(t);
            (t !== r && (a(t), t || l(!1)),
                i.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = i.useCallback(() => {
                null != e && (l(!0), (0, e_.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        o = (0, eL.CU)(n),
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
              className: u()(pp.M0, pp.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, a.jsx)(dO.i, { size: 12, color: "currentColor" })
                      : (0, a.jsx)(pu.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, a.jsx)(b.E, { variant: "body-sm/semibold", color: "none", className: pp.ID, children: f }),
                  d ? (0, a.jsx)(lw.A, { children: ed.intl.string(ec.default.fg1sor) }) : null,
                  d ? (0, a.jsx)("div", { className: pp.lC, children: m }) : null,
              ],
          })
        : (0, a.jsxs)("div", {
              className: pp.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, a.jsxs)("div", {
                      className: pp.sp,
                      children: [
                          (0, a.jsx)(pu.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, a.jsx)(dO.i, { size: 12, color: "currentColor" }) : null,
                          (0, a.jsxs)("div", {
                              className: pp.f4,
                              children: [
                                  (0, a.jsx)(b.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: pp.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, a.jsx)(b.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: pp.Rb,
                                            children: ed.intl.string(ec.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, a.jsx)("div", { className: pp.lC, children: m }) : null,
              ],
          });
}
function px(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eL.Zv)(null != n && n === l ? t : null),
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
        c = (0, eO.Rv)(),
        d = (0, po.cR)(s);
    i.useEffect(() => {
        u && d && null != s && (0, po.BL)(s);
    }, [u, d, s]);
    let [f, m] = i.useState(null),
        [h, p] = i.useState(null),
        [g, x] = i.useState(null),
        v = "idle" !== o;
    i.useEffect(() => {
        if (!v) return;
        function e() {
            let e = ne(r());
            m((t) => (nt(t, e) ? t : e));
            let t = null == h ? null : ne(h);
            (x((e) => (nt(e, t) ? e : t)), null != h && (0, pd.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, pd.C)(0));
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
            let [e] = i.useContext(pc.uY),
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
                      className: pp.D,
                      "data-phase": o,
                      children: (0, a.jsx)("div", {
                          className: pp.QF,
                          children: (0, a.jsx)(pg, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t0.createPortal)(
                (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(lw.A, {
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
                ? (0, t0.createPortal)(
                      (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)("div", {
                                  className: pp.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, a.jsx)(u4, {}),
                              }),
                              (0, a.jsx)("div", {
                                  className: pp.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, a.jsx)(ph, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var pv = n(621884),
    pb = n(853555),
    pj = n(327152);
let py = { width: 1280, height: 720 },
    pw = new Map(),
    pk = !1;
function pA() {
    let e = new Map();
    for (let t of new Set([...av.A.getActivityOrderedProjectIds(), ...(0, eL.T7)()])) {
        if (!(av.A.isThinking(t) || (0, eL.wK)(t)) || eV.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e4.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, ti.Rc)(t), (0, ti.Th)(t)].find(tq.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...pw]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            pw.delete(t),
            n.unregisterLookup(),
            hw.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, pj.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        pw.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = h5.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    pC(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (pw.set(e, l),
                    (l.unregisterLookup = (0, pb.Ng)(e, () => (0, mV.n5)(n, t))),
                    hw.A.registerFrameTarget(t, n, m4.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of pw) pC(t.element, e, t.frameId);
}
function pC(e, t, n) {
    if (mW.A.getFrame(n)?.surface.type === o.U.OVERLAY) {
        let l = eJ(e4.Ay.getProject(t));
        (e.classList.remove(h5.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, pj.Pn)(n, l));
        return;
    }
    let l = t$.A.isBuilderPreviewMobile();
    e.classList.toggle(h5.L, !l);
    let r = l ? hj(t$.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, pj.Pn)(n, r ?? py));
}
var pI = n(873727),
    pS = n(47671),
    pN = n(418842),
    pE = n(413599);
let p_ = 0;
var pM = n(487887);
let pP = null;
var pR = n(780338),
    pT = n(782603),
    pL = n(189714);
function pD(e) {
    let { projectId: t } = e,
        n = (0, pL.iI)(t),
        l = i.useRef(null),
        r = ed.intl.string(ed.t.h850Ss);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: l,
        animation: tf.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, a.jsx)(tc.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, a.jsx)(td.rX, {
                    children: (0, a.jsx)(td.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ed.intl.string(n ? ec.default.s9rCuH : ec.default["a+i/As"]),
                        action: () => (0, pL.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: s } = t;
            return (0, a.jsx)(tQ.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: s ? null : r,
                icon: n ? pR.BellSlashIcon : pT.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var p$ = n(541940);
function pq(e) {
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
        C = A?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([pE.A], () => (0, pI.x4)(pE.A.theme)),
            l = (0, c.bG)([pS.A], () => pS.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: a,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([i8.Ay], () => ({
                reducedMotion: i8.Ay.useReducedMotion,
                fontScale: (0, pI.U0)(),
                highContrast: i8.Ay.isHighContrastModeEnabled,
                forcedColors: i8.Ay.useForcedColors,
                underlineLinks: i8.Ay.alwaysShowLinkDecorations,
            })),
            d = mH.hH.useSetting(),
            f = (0, c.bG)([os.A], () => os.A.hidePersonalInformation),
            m = (0, pN.C)(),
            h = (0, c.bG)(
                [mW.A, t$.A],
                () =>
                    t$.A.isBuilderPreviewMobile() &&
                    mW.A.getFrame(t)?.applicationId === t$.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            p = i.useRef(!1),
            g = i.useRef(!1),
            x = i.useRef(null),
            v = i.useCallback(() => {
                let l = (0, mV.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let i = {
                    revision: ++p_,
                    baseTheme: n,
                    customTheme: (0, pI.Lq)(),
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
                (0, mT.W)(l, "set-env", i, {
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
                let n = (0, mV.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            i.useEffect(() => {
                function n(n) {
                    n.target === (0, mV.n5)(e, t) && ((x.current = null), j());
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
    })(w, C),
        i.useEffect(() => {
            if (null != t && p) return (0, pb.Ng)(t, () => (0, mV.n5)(w, C));
        }, [t, p, w, C]));
    let I = i.useCallback(() => (0, mV.ow)(w, C), [w, C]),
        S = i.useCallback(() => (j ? (0, mV.ow)(w, C) : w), [j, w, C]),
        N = m || h,
        E = null == f ? null : (0, a.jsx)("div", { className: p$.Fr, children: f });
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: u()(p$.Mh, o),
                children: [
                    d,
                    (0, a.jsxs)("div", {
                        className: p$.dw,
                        children: [
                            m ? E : null,
                            (0, a.jsxs)("div", {
                                className: u()(p$.Ji, { [p$.g3]: N }),
                                "data-conjure-full-bleed-canvas": N ? "" : void 0,
                                children: [
                                    (0, a.jsx)("div", { className: p$.qj }),
                                    h ? null : (0, a.jsx)("div", { className: p$.p0 }),
                                    m ? null : E,
                                    (0, a.jsxs)("div", {
                                        className: p$.jN,
                                        children: [
                                            y || !p
                                                ? null
                                                : (0, a.jsx)(px, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: S,
                                                      frameId: C,
                                                  }),
                                            (0, a.jsx)("div", {
                                                ref: k,
                                                id: g,
                                                role: null == g ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                className: p$.fm,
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
                          (0, a.jsx)(mO, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: I,
                              toggleRef: n,
                          }),
                          (0, a.jsx)(n$, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: I }),
                      ],
                  }),
        ],
    });
}
function pO(e) {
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
            chatOpen: C,
            onCloseChat: I,
            onRestoreVersion: S,
            onImportProject: N,
            debugOpen: E = !1,
            onCloseDebug: _,
            restoreState: M,
            previewReady: P,
            previewGate: R,
            availability: T,
            activeMode: L,
            widgetApplicationId: D,
            overlayWidgetSize: $,
            previewPaused: q = !1,
            onResumePreview: O,
        } = e;
    (0, pv.k)(w ? d : null, w ? D : null);
    let F = p.type === o.U.MAIN || (0, ti.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([t$.A], () => ({
            mobile: t$.A.isBuilderPreviewMobile(),
            landscape: t$.A.isBuilderPreviewLandscape(),
        }));
        i.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? pM.aX.LANDSCAPE : pM.aX.PORTRAIT), (pP = e));
                else {
                    if (pP !== e) return;
                    ((l = pM.aX.UNHANDLED), (pP = null));
                }
                cC.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(F ? m : null);
    let U = i.useRef(null),
        [G, B] = i.useState(0);
    ((t = w ? d : null),
        i.useEffect(() => {
            if (null == t) return;
            (0, nO.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, nO.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let z = (0, e1.yf)(T, L),
        K = null != m && (0, ti.Q5)(p);
    ((n = K ? m : null),
        (l = K && z ? (0, tq.VA)(m, p) : null),
        (r = i.useRef(l)),
        i.useEffect(() => {
            r.current = l;
        }),
        i.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, ti.Mm)(n)) e.id !== r.current && (0, tn.r)(e.id);
                };
        }, [n]),
        (s = i.useRef(0)),
        i.useLayoutEffect(() => {
            F && ((s.current = ++m1), (0, eH.HV)(m));
        }, [m, F]),
        i.useEffect(() => {
            if (!F) return;
            let e = s.current;
            return () => {
                e === m1 && (0, eH.HV)(null);
            };
        }, [m, F]),
        i.useEffect(() => {
            if (null != d && w)
                return (
                    pk ||
                        ((pk = !0),
                        av.A.addChangeListener(pA),
                        e4.Ay.addChangeListener(pA),
                        mW.A.addChangeListener(pA),
                        t$.A.addChangeListener(pA),
                        eV.A.addChangeListener(pA),
                        (0, eL.W3)(pA),
                        pA()),
                    (0, e_.y5)(d)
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
        H = (0, tJ.P)({ maxWidth: W, minWidth: 450 }),
        V = w && (C || F);
    return (0, a.jsx)("div", {
        className: p$.cL,
        children: (0, a.jsx)("div", {
            ref: U,
            className: p$.LB,
            children: (0, a.jsx)(pq, {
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
                paused: q,
                mainClassName: null == v ? void 0 : u()(p$.ez, { [p$.zt]: C }),
                content: (0, a.jsx)(pa, {
                    applicationId: m,
                    previewApplicationId: h,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: P,
                    previewGate: R,
                    availability: T,
                    activeMode: L,
                    widgetApplicationId: D,
                    overlayWidgetSize: $,
                    projectId: d,
                    paused: q,
                    onResume: O,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, a.jsx)(m0, { projectId: d, applicationId: m, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar:
                    null != d && V
                        ? (0, a.jsx)("div", {
                              className: C ? u()(p$.v7, { [p$.z4]: H, [p$.iu]: H && null != b }) : p$.LL,
                              children: (0, a.jsx)(tZ.A, {
                                  sidebarType: tZ.X.CallChatSidebar,
                                  maxWidth: W,
                                  capturePointer: !0,
                                  children: (0, a.jsx)("div", {
                                      className: p$.cO,
                                      children: E
                                          ? (0, a.jsx)(mE, { projectId: d, onClose: _ ?? (() => {}) }, d)
                                          : (0, a.jsxs)(a.Fragment, {
                                                children: [
                                                    (0, a.jsx)(mK.Ay, { projectId: d }),
                                                    (0, a.jsx)(pF, { projectId: d, onClose: I }),
                                                    (0, a.jsx)("div", {
                                                        className: p$.cb,
                                                        children: (0, a.jsx)(
                                                            ft,
                                                            {
                                                                projectId: d,
                                                                restoreState: M,
                                                                onRestoreVersion: S,
                                                                onImportProject: N,
                                                                escapeScopeRef: U,
                                                                visible: C,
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
function pF(e) {
    let { projectId: t, onClose: n } = e,
        l = ed.intl.string(ec.default.vLoFRs),
        r = ed.intl.string(ec.default.JD6Oit);
    return (0, a.jsx)(tQ.Ay, {
        "aria-label": l,
        toolbar: (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(fl, { projectId: t }),
                (0, a.jsx)(pD, { projectId: t }),
                (0, a.jsx)(tQ.Ay.Icon, { icon: tY.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, a.jsx)(tQ.Ay.Title, { children: l }),
    });
}
var pU = n(609731),
    pG = n(788120),
    pB = n(473935),
    pz = n(785389),
    pK = n(421682),
    pW = n(860402);
let pH = new Set();
var pV = n(530165),
    pX = n(127139),
    pY = n(167483),
    pZ = n(256616),
    pQ = n(719588),
    pJ = n(273569);
function p0(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function p1(e) {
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
        b = (0, pQ.A)(t, n),
        j = (0, uv.CU)(t),
        y = (0, uv.nO)(t),
        w = (0, pV.UC)(t),
        { pending: k, connect: A } = (function (e, t) {
            let [n, l] = i.useState(pH),
                r = i.useRef(pH),
                a = i.useCallback((e) => {
                    ((r.current = (0, pz.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: i.useCallback(
                    (n) => {
                        if (null == e) return;
                        let i = (0, pz.K9)(r.current, n.type);
                        null != i &&
                            ((r.current = i),
                            l(i),
                            (async function () {
                                let l = await (0, pW.JI)(e, n.type);
                                (a(n.type), "url" === l.type)
                                    ? (0, pK.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, pz.rq)(l.error)
                                              ? ed.intl.string(ec.default["jCQ/1B"])
                                              : ed.intl.string(ec.default.POxkSh),
                                      );
                            })().catch(() => a(n.type)));
                    },
                    [t, e, a],
                ),
            };
        })(t, p0),
        C = (0, c.bG)([ax.A], () => ax.A.getDeclaredConnections(t), [t]),
        I = (function (e) {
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
        })({ canRefresh: !1, refreshPending: !1, offers: i.useMemo(() => (0, pz.Xl)(C), [C]), connectPending: k }),
        S = i.useMemo(() => new Map(C.map((e) => [e.type, e])), [C]);
    return (0, a.jsxs)(tc.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onClose: v,
        onSelect: v,
        children: [
            h && (null != g || null != x)
                ? (0, a.jsx)(td.rX, {
                      children:
                          p && null != x
                              ? (0, a.jsx)(td.Dr, {
                                    id: "unpin-from-rail",
                                    label: ed.intl.string(ec.default.fQk4Zq),
                                    icon: pU.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: pU.PinUprightSlashIcon },
                                    action: x,
                                })
                              : p || null == g
                                ? null
                                : (0, a.jsx)(td.Dr, {
                                      id: "pin-to-rail",
                                      label: ed.intl.string(ec.default.ACVCM1),
                                      icon: pG.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: pG.PinUprightIcon },
                                      action: g,
                                  }),
                  })
                : null,
            null != m
                ? (0, a.jsx)(td.rX, {
                      children: (0, a.jsx)(td.Dr, { id: "remix", label: ed.intl.string(ec.default.SKQZHi), action: m }),
                  })
                : null,
            (0, a.jsxs)(td.rX, {
                children: [
                    r
                        ? (0, a.jsx)(td.Dr, {
                              id: "move",
                              label: ed.intl.string(ec.default.J9OF2X),
                              action: () => (0, pJ.A)(t, l),
                          })
                        : null,
                    (0, a.jsx)(td.Dr, { id: "export", label: ed.intl.string(ec.default.WsEEP7), action: s }),
                    (0, a.jsx)(td.Dr, { id: "history", label: ed.intl.string(ec.default["3hIVou"]), action: u }),
                ],
            }),
            c2.p5 || null != d
                ? (0, a.jsxs)(td.rX, {
                      children: [
                          c2.p5
                              ? (0, a.jsx)(td.Dr, {
                                    id: "copy-link",
                                    label: ed.intl.string(ed.t.WqhZss),
                                    icon: rz.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rz.LinkIcon },
                                    action: () => (0, pX.V)(l, t),
                                })
                              : null,
                          c2.p5
                              ? (0, a.jsx)(td.Dr, {
                                    id: "copy-project-id",
                                    label: ed.intl.string(ec.default["nm/zuU"]),
                                    icon: pB.IdIcon,
                                    leadingAccessory: { type: "icon", icon: pB.IdIcon },
                                    action: () => (0, pX.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, a.jsx)(td.sL, {
                                    id: "debug",
                                    label: ed.intl.string(ec.default.Mt5k9d),
                                    leftIcon: c1.BugIcon,
                                    leadingAccessory: { type: "icon", icon: c1.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || I.length > 0
                ? (0, a.jsxs)(td.rX, {
                      children: [
                          null != o
                              ? (0, a.jsx)(td.Dr, {
                                    id: "connect-tool",
                                    label: ed.intl.string(ec.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          I.map((e) =>
                              (0, a.jsx)(
                                  td.Dr,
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
                ? (0, a.jsxs)(td.rX, {
                      children: [
                          j
                              ? (0, a.jsx)(td.Dr, {
                                    id: "unpublish",
                                    label: ed.intl.string(ec.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e4.Ay.getProject(t);
                                        null != e && (0, pZ.A)({ project: e });
                                    },
                                })
                              : null,
                          y
                              ? (0, a.jsx)(td.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: ed.intl.string(ec.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e4.Ay.getProject(t);
                                        null != e && (0, pZ.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, a.jsx)(td.Dr, {
                              id: "delete",
                              label: ed.intl.string(ed.t.oyYWHE),
                              color: "danger",
                              action: b,
                          }),
                      ],
                  })
                : null,
            null != w
                ? (0, a.jsx)(td.rX, {
                      children: (0, a.jsx)(td.Dr, {
                          id: "unpublish-from-server",
                          label: ed.intl.string(ec.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e4.Ay.getProject(t);
                              null != e && (0, pY.A)({ project: e, target: w, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function p2(e) {
    let t = i.useRef(null),
        n = ed.intl.string(ed.t["UKOtz+"]);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tf.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(p1, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, a.jsx)(w.A.Icon, {
                ref: t,
                icon: sv.MoreHorizontalIcon,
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
var p3 = n(31300),
    p5 = n(646270),
    p4 = n(831453),
    p7 = n(358618),
    p8 = n(80291),
    p6 = n(152916),
    p9 = n(899434),
    ge = n(65051),
    gt = n(51906),
    gn = n(851767),
    gl = n(555755),
    gr = n(150981),
    ga = n(113494),
    gi = n(86147),
    gs = n(729475),
    gu = n(12470),
    go = n(811893),
    gc = n(387758),
    gd = n(715482),
    gf = n(429582),
    gm = n(475815);
function gh(e) {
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
            let n = (0, po.cR)(e?.id ?? null),
                l = (0, eL.Zv)(t),
                r = (0, c.bG)(
                    [h3.A, mW.A],
                    () => null != e && h3.A.getWindowOpen(l0.MLl.ACTIVITY_POPOUT) && mW.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tq.x1)(e) || r || l) return null;
            let a = (0, po.fl)(e.id);
            return null != a && (0, gm.Ub)(a) ? { active: n, toggle: () => (0, po.U8)(e.id) } : null;
        })(s, t),
        m = n ? m2.PlayIcon : ga.PauseIcon,
        h = f?.active === !0 ? gi.FullscreenExitIcon : gs.FullscreenEnterIcon,
        p = o ? gu.WindowReturnIcon : go.WindowLaunchIcon,
        g = ed.intl.string(ec.default.WjdaFw),
        x = (0, pb.UJ)(t),
        v = null != x ? (0, gf.FO)(x) : null;
    return (0, a.jsx)(tc.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ed.intl.string(ed.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, a.jsxs)(td.rX, {
            children: [
                (0, a.jsx)(td.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ed.intl.string(n ? ec.default.ZKd2Cw : ec.default.VHxerm),
                    subtext: i ? g : void 0,
                    disabled: l || i,
                    action: r,
                }),
                null != f
                    ? (0, a.jsx)(td.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ed.intl.string(f.active ? ed.t.Z7MyNB : ed.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, a.jsx)(td.Dr, {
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
                    ? (0, a.jsx)(td.Dr, {
                          id: "open-devtools",
                          icon: gc.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gc.AngleBracketsIcon },
                          label: ed.intl.string(ec.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gp(e) {
    let t = i.useRef(null),
        n = ed.intl.string(ed.t["UKOtz+"]);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tf.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, a.jsx)(gh, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: i } = l,
                { isShown: s } = r;
            return (0, a.jsx)(tQ.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? nZ.ChevronSmallDownIcon : gd.ChevronLargeDownIcon,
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
var gg = n(705609);
function gx(e) {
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
function gv(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, a.jsx)(tQ.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gb(e) {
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
        C,
        I,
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
            previewPaused: D,
            onTogglePreviewPaused: $,
            onTogglePopout: q,
            poppedOut: O,
            agentDrivingPreview: F,
            previewControlsBlocked: U,
            blockedPreviewControlLabel: G,
            previewPanelId: B,
            editToggle: z,
            solid: K = !1,
            hidePinnedAppOpen: W = !1,
        } = e,
        {
            previewTargetOptions: H,
            handleSelectPreviewTarget: V,
            previewFrame: X,
            refreshFrame: Y,
            isRefreshing: Z,
            handleRefresh: Q,
            mobilePreview: J,
            mobilePreviewLabel: ee,
            handleToggleMobilePreview: et,
            landscapePreview: en,
            rotatePreviewLabel: el,
            handleRotatePreview: er,
        } = _,
        ei = "frame" === M,
        es = (0, j.A)(X?.id),
        { pending: eu, refresh: eo } = (0, p8.A)(L),
        ef = ea(E.id) && !D,
        em =
            ((n = (0, tF.A)(E)),
            (l = (0, um.fL)(E)),
            (r = E?.application_id ?? null),
            (s = E?.id ?? null),
            (g = null != (h = P?.mode === "frame" && P.surface === o.U.APP_CHANNEL ? P : null)),
            (x = h?.view?.id ?? null),
            (v = h?.appChannel ?? null),
            (b = (0, c.bG)(
                [lY.A, cx.A, k.default, lZ.A, tO.A],
                () => {
                    if (!n || !g || null == l || null == r || null == s) return null;
                    let e = tO.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lY.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === l0.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    cx.A.can(l0.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != x) {
                        let n = e.filter((e) => e.view === x),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lX.m1)(e, k.default, lZ.A) === (0, ge.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != v) {
                        let e = (0, ge.A)(v);
                        return t.find((t) => (0, lX.m1)(t, k.default, lZ.A) === e)?.id ?? null;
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
        eh =
            ((t = P?.mode === "widget"),
            (y = (0, tF.A)(E)),
            (w = (0, c.bG)([tr.default], () => tr.default.getId())),
            (A = t && ("guild" === E.install_scope || E.owner_user_id === w)),
            (C = y && E.supported_surfaces?.includes(eX.q7.PROFILE_WIDGET) === !0),
            (I = (0, c.bG)(
                [e4.Ay, tT.A],
                () =>
                    "user" === E.install_scope &&
                    (e4.Ay.getIntegrationStatus(E.id) ?? tT.A.getIntegrationStatus(E.id))
                        ?.owner_authorization_revoked === !0,
                [E.id, E.install_scope],
            )),
            (S = A && C && !I),
            i.useEffect(() => {
                S && (0, gt.yO)((0, iQ.eO)(w));
            }, [S, w]),
            (N = (0, c.bG)(
                [gn.A],
                () => {
                    if (!S) return !1;
                    let e = gn.A.getUserProfile(w);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, sX.E)(e, E.application_id));
                },
                [S, w, E.application_id],
            )),
            t ? (A && !S ? "publish_first" : y && null != N ? (N ? "add" : "open") : null) : null),
        ep = i.useCallback(
            () =>
                (0, p9.D5)({
                    type: "profile_widget",
                    guildId: "guild" === E.install_scope ? (E.guild_id ?? void 0) : void 0,
                    applicationId: E.application_id,
                }),
            [E.application_id, E.guild_id, E.install_scope],
        ),
        ex = (0, gl.A)(E, ep, { showToast: d.P0, turnOnServerWidget: gr.A }),
        ev = ei ? (0, p6.A)(X) : null,
        eb = (0, c.bG)([tG.A], () => tG.A.isPinned(E.id), [E.id]),
        ej = ei && (0, tz._)(E, !0),
        ey = ed.intl.string(ec.default.B6hJQC),
        ew = null;
    if ("publish_first" === eh) {
        let e = ed.intl.string(ec.default.kDnsfQ);
        ew = (0, a.jsx)(eg.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, a.jsx)(p.$, {
                variant: "primary",
                size: "sm",
                text: ey,
                "aria-label": `${ey}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eh
            ? (ew = (0, a.jsx)(p.$, {
                  variant: "primary",
                  size: "sm",
                  text: ey,
                  loading: ex.adding,
                  disabled: ex.disabled,
                  onClick: ex.add,
              }))
            : "open" === eh
              ? (ew = (0, a.jsx)(p.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ed.intl.string(ec.default["+W6q0F"]),
                    onClick: ep,
                }))
              : em?.type === "app_channel"
                ? (ew = (0, a.jsx)(p.$, {
                      variant: "secondary",
                      size: "sm",
                      text: ed.intl.string(ec.default.BNaTA3),
                      onClick: () => (0, p9.D5)(em),
                  }))
                : ej &&
                  (eb
                      ? W ||
                        (ew = (0, a.jsx)(p.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ed.intl.string(ec.default.g9lhyb),
                            onClick: () => (0, tK.gD)(E.id),
                        }))
                      : (ew = (0, a.jsx)(p.$, {
                            variant: "primary",
                            size: "sm",
                            icon: pG.PinUprightIcon,
                            text: ed.intl.string(ec.default.srLfk0),
                            onClick: () => (0, tK.x9)(E.id, E.name),
                        })));
    let ek = null;
    "widget" === M
        ? null != L &&
          (ek = (0, a.jsx)(gv, {
              icon: f.RefreshIcon,
              label: ed.intl.string(ec.default["/nOi5n"]),
              disabled: eu,
              onClick: eo,
          }))
        : (0, tq.x1)(Y) &&
          (ek = (0, a.jsx)(gv, {
              icon: f.RefreshIcon,
              label: ed.intl.string(ec.default.FZIHQN),
              disabled: Z,
              onClick: Q,
          }));
    let eA = G(ee),
        eC = G(el),
        eI =
            null != z || null != ek || ei || es
                ? (0, a.jsxs)("div", {
                      className: K ? gg.RL : gg.Io,
                      children: [
                          z,
                          ei
                              ? (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(gv, {
                                            icon: J ? p3.ScreenIcon : p5.MobilePhoneIcon,
                                            label: eA,
                                            disabled: U,
                                            onClick: et,
                                        }),
                                        J
                                            ? (0, a.jsx)(tQ.Ay.Icon, {
                                                  icon: p4.RotateIcon,
                                                  tooltip: eC,
                                                  "aria-label": eC,
                                                  role: "switch",
                                                  "aria-checked": en,
                                                  selected: en,
                                                  disabled: U,
                                                  onClick: er,
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                          ek,
                          null != ev
                              ? (0, a.jsx)(gv, {
                                    icon: ev.muted ? p7.VoiceXIcon : tg.VoiceNormalIcon,
                                    label: ev.label,
                                    onClick: ev.toggle,
                                })
                              : null,
                          es
                              ? (0, a.jsx)(gv, {
                                    icon: m.DoorExitIcon,
                                    label: ed.intl.string(ec.default["/TlGcK"]),
                                    onClick: R,
                                })
                              : null,
                          ei
                              ? (0, a.jsx)(gp, {
                                    projectId: E.id,
                                    previewPaused: D,
                                    pauseDisabled: !D && F,
                                    onTogglePreviewPaused: $,
                                    drawing: ef,
                                    fullscreenFrame: D ? null : X,
                                    onTogglePopout: q,
                                    poppedOut: O,
                                    smallChevron: K,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, a.jsxs)("div", {
        className: u()(gg.M0, { [gg.fR]: K }),
        onFocus: K ? gx : void 0,
        children: [
            (0, a.jsx)(tM, {
                targets: H,
                activeTarget: P,
                projectName: E.name,
                onSelect: V,
                onAdd: T,
                panelId: B,
                solid: K,
            }),
            (0, a.jsxs)("div", { className: gg.o1, children: [K ? null : ew, eI, K ? ew : null] }),
        ],
    });
}
function gj(e) {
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
        g = c ? gu.WindowReturnIcon : go.WindowLaunchIcon;
    return (0, a.jsx)(tf.Y, {
        targetElementRef: f,
        position: "bottom",
        align: "right",
        animation: tf.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: i } = e;
            return (0, a.jsxs)(tc.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": ed.intl.string(ed.t.ogxXGq),
                onClose: i,
                onSelect: i,
                children: [
                    null != o || null != d
                        ? (0, a.jsxs)(td.rX, {
                              children: [
                                  null != o
                                      ? (0, a.jsx)(td.Dr, {
                                            id: "toggle-popout",
                                            label: ed.intl.string(c ? ed.t["NKV/MO"] : ed.t["3Zypbv"]),
                                            icon: g,
                                            leadingAccessory: { type: "icon", icon: g },
                                            action: o,
                                        })
                                      : null,
                                  null != d
                                      ? (0, a.jsx)(td.Dr, {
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
                        ? (0, a.jsxs)(td.rX, {
                              children: [
                                  null != s
                                      ? (0, a.jsx)(td.Dr, {
                                            id: "edit-app",
                                            label: ed.intl.string(ec.default.jMMrDM),
                                            icon: uI.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: uI.MagicWandIcon },
                                            action: s,
                                        })
                                      : null,
                                  null != u
                                      ? (0, a.jsx)(td.Dr, {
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
                    (0, a.jsx)(td.rX, {
                        children: n
                            ? (0, a.jsx)(td.Dr, {
                                  id: "unpin",
                                  label: ed.intl.string(ec.default.fQk4Zq),
                                  icon: pU.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: pU.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, a.jsx)(td.Dr, {
                                  id: "pin",
                                  label: ed.intl.string(ec.default.ACVCM1),
                                  icon: pG.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: pG.PinUprightIcon },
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
                icon: sv.MoreHorizontalIcon,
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
var gy = n(962998),
    gw = n(278416),
    gk = n(456106),
    gA = n(995273),
    gC = n(580342),
    gI = n(134431),
    gS = n(118512),
    gN = n(78921),
    gE = n(98329);
let g_ = {
        ...gN.P,
        name: gw.TagIcon,
        description: dX.CircleInformationIcon,
        icon: uJ.ImageIcon,
        cover: gk.ImageTextIcon,
        permission: sL.ShieldIcon,
    },
    gM = [
        { group: "added", label: () => ed.intl.string(ec.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => ed.intl.string(ec.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => ed.intl.string(ec.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => ed.intl.string(ec.default.TK2mQq), color: "text-feedback-warning" },
    ];
function gP(e) {
    let { change: t } = e,
        n = g_[t.icon];
    if ("cant_add" === t.group)
        return (0, a.jsxs)("li", {
            className: gE.ml,
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: gE.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: gE.xZ,
                    children: (0, a.jsx)(b.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, a.jsx)("div", {
                          className: gE.qn,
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
        className: gE.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: gE.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: l ? gE.Ep : gE.xZ,
                children: (0, a.jsx)(b.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, a.jsx)("div", {
                      className: gE.qn,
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
function gR(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, e8.Ay)(l, r),
        {
            changes: u,
            summaryItems: o,
            summaryLoading: c,
            pendingBotPermissions: f,
            viewPlacement: m,
            appChannelsLimitCaption: h,
            removedAppChannelIds: g,
        } = (0, gI._k)(l),
        x = o.length > 0 || c,
        j = u.length > 0,
        y = o.length > 0 || u.some((e) => "cant_add" !== e.group),
        w = y || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        k = i.useId(),
        A = `${k}-summary`,
        C = i.useRef(null);
    ((0, gC.A)(l),
        i.useEffect(() => {
            C.current?.focus({ preventScroll: !0 });
        }, []));
    let I = s?.status?.publishedAt,
        S = null == I ? 0 / 0 : Date.parse(I);
    return (0, a.jsxs)("div", {
        ref: C,
        className: gE.SW,
        role: "dialog",
        "aria-labelledby": k,
        tabIndex: -1,
        children: [
            (0, a.jsxs)("div", {
                className: gE.Qs,
                children: [
                    (0, a.jsxs)("div", {
                        className: gE.wx,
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
                              className: gE.TN,
                              children: [
                                  x
                                      ? (0, a.jsxs)("section", {
                                            className: gE.Os,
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
                                                          className: gE.QW,
                                                          children: o.map((e, t) =>
                                                              (0, a.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: gE.lW,
                                                                      children: [
                                                                          (0, a.jsx)("span", {
                                                                              className: gE.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, a.jsx)("div", {
                                                                              className: gE.g5,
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
                                                          className: gE.rD,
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
                                  gM.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = u.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${k}-${t}`;
                                      return (0, a.jsxs)(
                                          "section",
                                          {
                                              className: gE.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, a.jsx)(b.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, a.jsx)("ul", {
                                                      className: gE.Ge,
                                                      children: r.map((e) => (0, a.jsx)(gP, { change: e }, e.key)),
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
                className: gE.qr,
                children: [
                    (0, a.jsx)("div", {
                        className: gE.Ub,
                        children: Number.isNaN(S)
                            ? null
                            : (0, a.jsx)(b.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: ed.intl.formatToPlainString(ec.default.NuKw7I, { time: (0, gA.jb)(S) }),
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
                                    (0, gS.zv)(r, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tR.rj)(r, t),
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
                                        await (0, e8.FZ)(
                                            r,
                                            i,
                                            a,
                                            null == n ? void 0 : { viewMounts: n, removedAppChannelIds: l },
                                        );
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", r, e);
                                    } finally {
                                        (0, gS.zv)(r, !1);
                                    }
                                })(t, f, m, g));
                        },
                    }),
                ],
            }),
        ],
    });
}
function gT(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, gS.d8)(t),
        s = i.useCallback(() => {
            ((0, gS.GC)(), n.current?.focus());
        }, [n]);
    return (0, a.jsx)(tf.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, t1.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, gS.GC)();
        },
        renderPopout: () => (null == r ? null : (0, a.jsx)(gR, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var gL = n(323140);
function gD() {
    return (0, a.jsx)(ly.y, { type: ly.t.SPINNING_CIRCLE_SIMPLE, className: gL.Hv, itemClassName: gL.C5 });
}
function g$(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: u, text: o, hint: c } = n,
        d = (0, un.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, gI._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, gS.sB)(t.id),
        h = (0, gS.ZJ)(t.id),
        g = (0, pV.UC)(t.id),
        x = i.useRef(null),
        v = m || "publishing" === s,
        b = c ?? ("up_to_date" === s ? ed.intl.string(ec.default.fkonYz) : null);
    return null != r && ("guild" === t.install_scope || "secondary" !== f || v || h)
        ? (0, a.jsx)("div", {
              className: gL.As,
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, gy.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, dp.jA)(e, () =>
                                (0, a.jsx)(tc.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": ed.intl.string(ed.t.ogxXGq),
                                    onClose: dp.Z_,
                                    onSelect: dp.Z_,
                                    children: (0, a.jsx)(td.Dr, {
                                        id: "unpublish-from-server",
                                        label: ed.intl.string(ec.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, pY.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, a.jsx)(gT, {
                  projectId: t.id,
                  buttonRef: x,
                  children: (e) =>
                      (0, a.jsx)(eg.m, {
                          text: e ? null : b,
                          targetElementRef: x,
                          children: (0, a.jsx)(p.$, {
                              buttonRef: x,
                              size: "sm",
                              variant: v ? "primary" : f,
                              icon: v ? gD : void 0,
                              text:
                                  m && "publishing" !== s
                                      ? ed.intl.string(ec.default.Rhx0rn)
                                      : "secondary" === u
                                        ? ed.intl.string(ec.default["120EFN"])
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
var gq = n(845079),
    gO = n(631417);
function gF(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: i, draft: s = !1 } = e,
        u = ed.intl.string(ec.default.FzfmQ8);
    return (0, a.jsx)(w.A, {
        hideSearch: !0,
        toolbar: n,
        className: gO.wx,
        "aria-label": t,
        children: (0, a.jsxs)("div", {
            className: gO.QF,
            children: [
                null == r
                    ? (0, a.jsx)(uI.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nc.A.colors.ICON_STRONG,
                          className: gO.Kk,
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
                        ? (0, a.jsx)(eg.m, {
                              asContainer: !0,
                              text: u,
                              position: "bottom",
                              children: (0, a.jsx)(ex.D, {
                                  className: gO.FF,
                                  onClick: i,
                                  "aria-label": u,
                                  children: (0, a.jsx)(gq.A, { project: r, size: "title" }),
                              }),
                          })
                        : (0, a.jsx)(gq.A, { project: r, size: "title", className: gO.VJ })
                    : null,
                (0, a.jsx)(w.A.Title, { className: gO.Qw, wrapperClassName: gO.DD, children: t }),
                s
                    ? (0, a.jsxs)(b.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: gO.qY,
                          children: [
                              (0, a.jsx)(rn.PencilIcon, {
                                  size: "xxs",
                                  color: nc.A.colors.ICON_SUBTLE,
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
var gU = n(606128);
function gG(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: C, onBack: I, guildId: S, mode: N = "editor" } = e,
        E = "pinned" === N,
        [_, R] = i.useState(!1),
        L = E && !_,
        D = i.useContext(ez.A),
        [$] = i.useState(() => (null != D ? eW.A.getProjectView(D) : null)),
        [q, O] = i.useState(!E && ($?.chatOpen ?? !0)),
        [F, U] = i.useState(!E && ($?.debugOpen ?? !1));
    i.useEffect(() => {
        null != D && (0, eK.g7)(D, { chatOpen: q, debugOpen: F });
    }, [D, q, F]);
    let G = i.useCallback(
            (e) => {
                null != D && (0, eK.g7)(D, { previewSelection: e });
            },
            [D],
        ),
        B = (0, eT.Qy)(),
        z = (0, eD.f)("ConjureSelectedProjectScreen"),
        K = i.useCallback(() => O(!0), []),
        W = i.useCallback(() => {
            (U(!1), O(!0));
        }, []),
        { restoreState: H, handleRestoreVersion: Q } = (function (e, t) {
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
                                (0, eU.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (i &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: ed.intl.formatToPlainString(ec.default.Z4n6LX, {
                                                            title: (0, eF.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eG.c)(o, r);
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
        })(s, W),
        J = s?.id ?? null,
        el = (0, eB.bP)(),
        er = el?.blocking === !0 && el.projectId === J,
        {
            integrationStatus: eh,
            isPreviewApplicationLoading: ep,
            checkingIntegration: eg,
            previewReady: ex,
            hasFrame: ev,
        } = (function (e) {
            let [t, n] = i.useState(null),
                l = e?.id ?? null,
                r = i.useRef(l),
                a = i.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [e4.Ay, tT.A],
                    () => (null == l ? null : (e4.Ay.getIntegrationStatus(l) ?? tT.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, tt.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                p = (0, e1.Qg)({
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
                            await (0, tt.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, p, u]);
            let g = i.useCallback(async () => {
                if (null == l || r.current !== l) return;
                a.current?.abort();
                let e = new AbortController();
                ((a.current = e), n(null));
                try {
                    await ((0, tR.CG)(l)?.catch(() => (0, tR.U1)(l, e.signal)) ?? (0, tR.U1)(l, e.signal));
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
        })(s),
        eb =
            (0, c.bG)([tO.A], () => (null == J ? void 0 : tO.A.getPublishStatus(J)?.previewAppChannels), [J]) ??
            eh?.preview_app_channels,
        ej = (0, c.bG)([tO.A], () => (null == J ? void 0 : tO.A.getPublishStatus(J)?.views?.views), [J]),
        ey = (0, c.bG)([tO.A], () => (null == J ? null : (tO.A.getPublishStatus(J)?.publishState ?? null)), [J]),
        ew = (0, c.bG)(
            [e_.Ay],
            () => {
                if (null == J) return !1;
                let e = e_.Ay.getConnState(J);
                return "failed" === e || "closed" === e;
            },
            [J],
        ),
        ek = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, c.cf)(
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
        })(J),
        eA = (0, c.bG)([k.default], () => k.default.getCurrentUser()?.id),
        eC = (0, c.bG)([e_.Ay], () => null != J && e_.Ay.isAccessRefused(J, eA), [J, eA]),
        {
            availability: eI,
            activeMode: eN,
            setMode: eE,
            frameSurface: eM,
            frameSurfaceOptions: eP,
            setFrameSurface: eY,
            appChannel: eZ,
            setAppChannel: eQ,
            view: e2,
            setView: e3,
            frameLaunchParams: e5,
            widgetApplicationId: to,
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
                    previewAppChannels: m = ts,
                    previewViews: h = tu,
                    initialSelection: p,
                    onSelectionChange: g,
                } = e,
                [x, v] = i.useState(p?.mode ?? null),
                [b, j] = i.useState(p?.frameSurface ?? null),
                [y, w] = i.useState(p?.appChannel ?? null),
                [k, A] = i.useState(p?.view ?? null),
                [C, I] = i.useState(t);
            C !== t && (I(t), null != C && (v(null), j(null), w(null), A(null)));
            let S = i.useRef(g);
            (i.useLayoutEffect(() => {
                S.current = g;
            }),
                i.useEffect(() => {
                    S.current?.({ mode: x, frameSurface: b, appChannel: y, view: k });
                }, [x, b, y, k]));
            let N = null != n && n === t ? n : null,
                E = (0, c.bG)([tr.default], () => tr.default.getId()),
                { applicationWidgetConfig: _ } = (0, te.A)(E, N ?? void 0),
                M = _?.surfaces,
                P = (0, e1.yZ)({
                    widgetTop: M?.[e9.m.WIDGET_TOP] != null,
                    widgetBottom: M?.[e9.m.WIDGET_BOTTOM] != null,
                    miniProfile: M?.[e9.m.MINI_PROFILE] != null,
                }),
                R = null != N && (d ? P.hasMainCard : P.hasAny),
                { data: T } = (0, tt.YY)(n ?? void 0),
                L = null != n && T?.bot?.id != null,
                { data: D, isLoading: $ } = (0, tt.YY)(t ?? void 0),
                q = l || (0, tl.X)(D),
                O = null != t && $ && null == D,
                F = (0, e1.P5)(r, {
                    legacy: { hasFrame: q, hasProfileWidget: R, hasBotDm: L },
                    widgetResolvable: null != N,
                    botDmResolvable: L,
                }),
                U = h.length > 0,
                G = (0, e1.Xm)({
                    installScope: a,
                    ...F,
                    hasFrame: F.hasFrame || U,
                    hasOverlay: f,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                B = i.useMemo(() => (0, ta.ku)(r, h), [r, h]),
                {
                    frameSurface: z,
                    view: K,
                    appChannel: W,
                } = (0, ta.hv)({ frameSurface: b, appChannel: y, view: k }, B, m, h),
                H = K?.id ?? W,
                V = i.useMemo(() => (null == H ? void 0 : { customId: H }), [H]);
            return (
                i.useEffect(() => {
                    null != t && (0, ti.sY)(t, z, H);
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
                        n = B.map(ta.BR),
                        l = !U && (0 === e.length || B.includes(o.U.MAIN));
                    for (let r of (0, ti.Mm)(t)) {
                        let t = (0, ti._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === o.U.APP_CHANNEL ? l : !U) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tn.r)(r.id);
                    }
                }, [t, U, h, m, B]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, e1.Qs)(x, G),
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
            applicationId: s?.preview_application_id ?? null,
            previewApplicationId: s?.preview_application_id ?? null,
            declaredActivity: ev,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: eh?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: eh?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(eX.q7.OVERLAY) === !0,
            previewAppChannels: eb,
            previewViews: ej,
            initialSelection: $?.previewSelection,
            onSelectionChange: G,
        }),
        tc = eJ(s);
    ((0, e0.x)(J, (e) => {
        eI.modes.includes(e) && eE(e);
    }),
        eR(J, () => {
            (O(!0), U(!0));
        }));
    let td = eI.modes.includes("frame"),
        tf = (0, c.bG)([eV.A], () => eV.A.isPaused(J), [J]),
        tm = (function (e) {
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
                v = (0, c.bG)([t$.A], () => t$.A.isBuilderPreviewMobile()),
                b = ed.intl.string(v ? ec.default.tKGF0Q : ec.default.peqEOY),
                j = i.useCallback(() => (0, eH.GG)(!v), [v]),
                y = (0, c.bG)([t$.A], () => t$.A.isBuilderPreviewLandscape()),
                w = ed.intl.string(y ? ec.default.tunI2l : ec.default.DoNdjA),
                k = i.useCallback(() => (0, eH.Lw)(!y), [y]),
                A = (0, ti.jS)(t),
                C = d?.customId,
                I = i.useMemo(() => (0, ti.Op)(A, r, C), [A, r, C]),
                S = i.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === C ? [] : [(0, ti.Op)(A, e.surface, t)];
                        }),
                    [g, A, C],
                ),
                N = (0, tD.A)(t?.preview_application_id ?? null, I),
                E = (0, tD.A)(t?.preview_application_id ?? null, tq.ZN),
                _ = "overlay" === l ? E : N,
                M = (0, tq.x1)(_) && _.data.proxyTicketRefreshing,
                P = i.useCallback(() => {
                    if (null != _ && !M)
                        for (let e of "overlay" === l ? [_] : (0, ti.Mm)(_.applicationId))
                            (0, tq.x1)(e) && !e.data.proxyTicketRefreshing && tL.A.refreshProxyTicket(e.id);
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
                previewSurface: I,
                backgroundPreviewSurfaces: S,
                previewFrame: N,
                refreshFrame: _,
                isRefreshing: M,
                handleRefresh: P,
            };
        })({
            project: s,
            modes: eI.modes,
            activeMode: eN,
            frameSurface: eM,
            frameSurfaceOptions: eP,
            previewAppChannels: eb,
            previewViews: ej,
            frameLaunchParams: e5,
            setMode: eE,
            setFrameSurface: eY,
            setAppChannel: eQ,
            setView: e3,
        }),
        { previewSurface: th, backgroundPreviewSurfaces: tp, previewFrame: tg } = tm,
        tx = (0, j.A)(tg?.id),
        tv = (0, y.A)(tg),
        tb = td && !tf,
        tj = ea(J),
        ty = tv.isPoppedOut ? ec.default.pmkK8i : tf ? ec.default.Yet11p : null,
        tw = null != ty;
    function tk(e) {
        return null == ty ? e : ed.intl.formatToPlainString(ty, { label: e });
    }
    let tA = i.useCallback(() => O(!1), []),
        tC = i.useCallback(() => {
            (R(!0), O(!0));
        }, []);
    i.useEffect(() => {
        if (E) return (0, tB._9)(J, tC);
    }, [E, J, tC]);
    let tI = i.useCallback(() => {
            (null != J && et(J),
                tm.mobilePreview && tm.handleToggleMobilePreview(),
                eI.modes.includes("frame") &&
                    (eE("frame"), eM !== o.U.APP_CHANNEL && eP.includes(o.U.APP_CHANNEL) && eY(o.U.APP_CHANNEL)),
                R(!1),
                O(!1),
                U(!1));
        }, [J, tm, eI.modes, eE, eM, eP, eY]),
        tS = (0, c.bG)([tG.A], () => tG.A.isPinned(J), [J]),
        tN = (0, tz._)(s, td),
        t_ = i.useCallback(() => {
            null != s && (0, tK.x9)(s.id, s.name);
        }, [s]),
        tM = i.useCallback(() => {
            null != s && (0, tK.Kv)(s.id);
        }, [s]),
        {
            designFeedbackActive: tV,
            designFeedbackToggleRef: tY,
            agentDrivingPreview: tZ,
            designFeedbackLabel: tQ,
            handleToggleDesignFeedback: tJ,
        } = (function (e, t, n) {
            let { active: l } = T(e);
            i.useEffect(() => {
                null != e && l && !t && P(e);
            }, [e, l, t]);
            let r = i.useRef(null),
                a = (0, eL.Zv)(e),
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
        })(J, tb && (!tv.isPoppedOut || tj), W),
        [t0] = i.useState(() => A.isPlatformEmbedded && (0, tP.qM)());
    i.useEffect(() => {
        null != J && tj && !tb && et(J);
    }, [J, tj, tb]);
    let t1 = i.useCallback(() => {
            null != J &&
                (W(),
                (function (e) {
                    let t = Y(e);
                    if (null != t) {
                        t.active || Z(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = V.getState();
                    V.setState({ byProject: { ...n, [e]: X } });
                })(J),
                en(J, "marker"));
        }, [J, W]),
        t2 = i.useCallback(
            (e) => {
                if (null != J) {
                    W();
                    for (let t of ((ef = { projectId: J, text: e }), em)) t();
                }
            },
            [J, W],
        ),
        t3 = i.useCallback(() => {
            null != J && ee(J);
        }, [J]),
        t5 =
            tw && !tj
                ? tk(ed.intl.string(ec.default["XWU+XF"]))
                : ed.intl.string(tj ? ec.default.tuQ5f3 : tZ ? ec.default.agwlrD : ec.default["XWU+XF"]),
        t4 = tw ? tk(ed.intl.string(ec.default["cl/Jyl"])) : tQ,
        t7 = i.useCallback(() => {
            U((e) => !e && (O(!0), !0));
        }, []),
        t8 = i.useCallback(() => U(!1), []),
        t6 = i.useCallback(() => {
            null != J && (0, eH._j)(J);
        }, [J]),
        t9 = i.useCallback(() => {
            null != J && (tf ? (0, eH._j)(J) : (0, eH.di)(J, tg?.id));
        }, [J, tf, tg?.id]),
        ne = i.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = tg?.id), (0, e_.Bn)(e), (0, tn.r)(t), (0, eH.rO)(e)), I());
        }, [s, tg?.id, I]),
        nt =
            ((t = (0, eo.z)(s)),
            (l = i.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, eu.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, ei.A)({
                              title: ed.intl.formatToPlainString(ec.default["Gm+u1+"], { name: s.name }),
                              subtitle: ed.intl.string(ec.default.M7H3sJ),
                              confirmText: ed.intl.string(ec.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  K();
                                  try {
                                      await (0, es.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, d.P0)({ text: (0, es.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, K],
            )),
            { onExport: t, onImport: (r = (0, eu.yN)(l)).open, importInput: r.input }),
        nn = i.useCallback(async () => {
            null == J ||
                (await (async function (e, t) {
                    return (0, e7.Qq)(e4.Ay.getIntegrationStatus(e))
                        ? (await (0, e6.b)(e), e4.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, e8.vL)(e, t)) !== "failed";
                })(J, S)) ||
                (0, d.P0)({ text: ed.intl.string(ec.default.ThLkCA), variant: "critical" });
        }, [J, S]),
        nl = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eX._7)(e),
                a = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && a && t?.preview_ready === !0 && (0, e7.Qq)(t),
                u = (0, c.bG)([e_.Ay], () => null != l && e_.Ay.isPreviewBotReady(l), [l]),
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
        })(s, eh, eN)
            ? (0, e1.aN)(eN, {
                  installScope: s?.install_scope ?? null,
                  previewReady: ex,
                  integrationInstalled: eh?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: nn, loading: ep }
                : eg && null == eh
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nr = (0, c.bG)([e4.Ay], () => null != J && e4.Ay.isProjectDeleting(J), [J]);
    i.useEffect(() => {
        ((null == s && C) || nr) && I();
    }, [s, C, nr, I]);
    let na = (0, tU.A)(J, S, eg || ep),
        { publishOptions: ni, pendingChanges: ns } = na,
        nu = (0, tF.A)(s),
        no = i.useCallback(() => {
            null != s && (0, tW.A)(s, S);
        }, [s, S]),
        nc = "frame" === eN && !tf && (0, tq.x1)(tg) && (tv.isPoppedOut || tv.canPopout),
        nd = i.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: H?.status === "restoring",
                    onRestoreVersion: (e, t) => Q(e, t, !0),
                }),
                    (0, eO.mM)(async () => {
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
        }, [s, H?.status, Q]);
    (0, eq.z)(J, nd);
    let nf = null == s || eC ? void 0 : () => (0, tH.A)(s.id, { guildId: S, isPreview: !0, onOpenChat: K }),
        nm = eI.modes.includes("widget") && "available" === eI.profileState ? to : null,
        nh = null != ek,
        np = null == s || nh ? null : (0, a.jsx)(g$, { project: s, button: na }),
        ng = ed.intl.string(ec.default.FzfmQ8),
        nx = ed.intl.string(ec.default.xjJAQm),
        nv = ed.intl.string(ec.default.FZIHQN),
        nb = ed.intl.string(ec.default["/TlGcK"]),
        nj = (0, a.jsx)(gF, {
            title: s?.name ?? ed.intl.string(ec.default.G1WwgK),
            project: s,
            onOpenProjectSettings: L ? void 0 : nf,
            draft: !L && ns && !nh,
            actions:
                null == s
                    ? null
                    : L
                      ? (0, a.jsxs)("div", {
                            className: gL.FO,
                            children: [
                                (0, tq.x1)(tm.refreshFrame)
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: f.RefreshIcon,
                                          tooltip: nv,
                                          "aria-label": nv,
                                          disabled: tm.isRefreshing,
                                          onClick: tm.handleRefresh,
                                      })
                                    : null,
                                tx
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: m.DoorExitIcon,
                                          tooltip: nb,
                                          "aria-label": nb,
                                          onClick: ne,
                                      })
                                    : null,
                                (0, a.jsx)(gj, {
                                    projectId: s.id,
                                    pinned: tS,
                                    onPin: t_,
                                    onUnpin: tM,
                                    onEdit: eC ? void 0 : tC,
                                    onOpenSettings: nf,
                                    onTogglePopout: nc ? (tv.isPoppedOut ? tv.popIn : tv.popOut) : void 0,
                                    poppedOut: tv.isPoppedOut,
                                    onCloseApp: (0, tq.x1)(tg) ? ne : void 0,
                                }),
                            ],
                        })
                      : (0, a.jsxs)("div", {
                            className: gL.FO,
                            children: [
                                (0, a.jsx)(eS, { projectId: s.id, guildId: S }),
                                null != nf
                                    ? (0, a.jsx)(w.A.Icon, {
                                          icon: h.SettingsIcon,
                                          tooltip: ng,
                                          "aria-label": ng,
                                          onClick: nf,
                                      })
                                    : null,
                                (0, a.jsx)(p2, {
                                    projectId: s.id,
                                    projectName: s.name,
                                    guildId: S,
                                    isOwner: (0, e4.PV)(s),
                                    onExport: nt.onExport,
                                    onHistory: nd,
                                    onConnectTool: z ? () => (0, e$.A)(s.id) : void 0,
                                    onToggleDebug: B ? t7 : void 0,
                                    debugOpen: F,
                                    onRemix: nu && (null == ek || ek.disabled) && (0, e4.H_)(s) ? no : void 0,
                                    canPinToRail: tN,
                                    pinnedToRail: tS,
                                    onPinToRail: t_,
                                    onUnpinFromRail: tM,
                                }),
                                (0, a.jsxs)("div", {
                                    className: gL.Cl,
                                    children: [
                                        (0, a.jsx)(tX, { projectId: s.id }),
                                        np,
                                        E
                                            ? (0, a.jsx)(p.$, {
                                                  variant: "primary",
                                                  size: "sm",
                                                  text: ed.intl.string(ec.default["OqbD+H"]),
                                                  onClick: tI,
                                              })
                                            : null,
                                    ],
                                }),
                                q || eC
                                    ? null
                                    : (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)("div", { className: gL.YJ, "aria-hidden": !0 }),
                                              (0, a.jsx)(w.A.Icon, {
                                                  icon: g.PanelOpenIcon,
                                                  tooltip: nx,
                                                  "aria-label": nx,
                                                  onClick: K,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        ny = i.useId(),
        nw = (function (e, t) {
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
        })(eN, eM, eZ, e2),
        nk = td
            ? t0
                ? (0, a.jsx)(w.A.Icon, {
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: t5,
                      "aria-label": t5,
                      role: "switch",
                      "aria-checked": tj,
                      selected: tj,
                      disabled: (tw || tZ) && !tj,
                      onClick: tj ? t3 : t1,
                  })
                : (0, a.jsx)(w.A.Icon, {
                      ref: tY,
                      icon: x.ExperimentalDirectSelectIcon,
                      tooltip: t4,
                      "aria-label": t4,
                      role: "switch",
                      "aria-checked": tV,
                      selected: tV,
                      disabled: tw || tZ,
                      onClick: tJ,
                  })
            : null,
        nA =
            L || null == s || (null == ey ? !ew : "nothing_built" === ey)
                ? null
                : (0, a.jsx)(gb, {
                      solid: z,
                      editToggle: nk,
                      project: s,
                      toolbar: tm,
                      activeMode: eN,
                      activeTarget: nw,
                      onCloseApp: ne,
                      onAdd: t2,
                      widgetRefreshApplicationId: nm,
                      previewPaused: tf,
                      onTogglePreviewPaused: t9,
                      onTogglePopout: nc ? (tv.isPoppedOut ? tv.popIn : tv.popOut) : void 0,
                      poppedOut: tv.isPoppedOut,
                      agentDrivingPreview: tZ,
                      previewControlsBlocked: tw,
                      blockedPreviewControlLabel: tk,
                      previewPanelId: ny,
                      hidePinnedAppOpen: E,
                  });
    return (0, a.jsxs)("div", {
        className: u()(gL.nj, gU.T),
        children: [
            nt.importInput,
            (0, a.jsx)("main", {
                className: gL.JX,
                children: er
                    ? (0, a.jsx)("div", {
                          className: gL.j5,
                          children: (0, a.jsx)("div", {
                              className: gL.sD,
                              children: (0, a.jsx)(v.D, {
                                  variant: "heading-lg/semibold",
                                  children: ed.intl.string(ec.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, a.jsxs)("div", {
                            className: gL.j5,
                            children: [
                                nj,
                                (0, a.jsxs)("div", {
                                    className: gL.sD,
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
                                            onClick: () => (0, tR.EY)(S),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : eC
                        ? (0, a.jsxs)("div", {
                              className: gL.j5,
                              children: [
                                  nj,
                                  (0, a.jsx)("div", {
                                      className: gL.sD,
                                      children: (0, a.jsx)(v.D, {
                                          variant: "heading-lg/semibold",
                                          children: ed.intl.string(ec.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : null != ek
                          ? (0, a.jsx)(e8.bI.Provider, {
                                value: ni,
                                children: (0, a.jsxs)("div", {
                                    className: gL.j5,
                                    children: [
                                        nj,
                                        (0, a.jsxs)("div", {
                                            className: gL.$b,
                                            children: [
                                                (0, a.jsx)(v.D, { variant: "heading-lg/semibold", children: ek.title }),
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
                          : (0, a.jsx)(e8.bI.Provider, {
                                value: ni,
                                children: (0, a.jsx)(
                                    pO,
                                    {
                                        projectId: s.id,
                                        designFeedbackToggleRef: tY,
                                        applicationId: s.preview_application_id,
                                        previewApplicationId: s.preview_application_id,
                                        surface: th,
                                        frameLaunchParams: e5,
                                        backgroundPreviewSurfaces: tp,
                                        header: nj,
                                        controlBar: nA,
                                        solidToolbar: z,
                                        fullBleedApp: L,
                                        connectBuilder: !L,
                                        previewPanelId: null == nA ? void 0 : ny,
                                        previewPanelLabelledBy: null == nA || null == nw ? void 0 : tE(ny, nw),
                                        chatOpen: !L && q,
                                        onCloseChat: tA,
                                        debugOpen: B && F,
                                        onCloseDebug: t8,
                                        onRestoreVersion: Q,
                                        onImportProject: (0, e4.PV)(s) ? nt.onImport : void 0,
                                        restoreState: H,
                                        previewReady: ex,
                                        previewGate: nl,
                                        availability: eI,
                                        activeMode: eN,
                                        widgetApplicationId: to,
                                        overlayWidgetSize: tc,
                                        previewPaused: tf,
                                        onResumePreview: t6,
                                    },
                                    s.id,
                                ),
                            }),
            }),
        ],
    });
}
